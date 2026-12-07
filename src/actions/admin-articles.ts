"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  articleTags,
  articles,
  authors,
  categories,
  comments,
  tags,
} from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { estimateReadingTime, normalizePersian } from "@/lib/persian";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { slugify } from "@/lib/slug";

export type ArticleFormState = {
  message?: string;
  errors?: Record<string, string>;
} | null;

export type ActionState = { message?: string } | null;

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

function parseTags(raw: string) {
  const seen = new Map<string, string>();
  for (const part of raw.split(/[,،\n]/)) {
    const title = part.trim().replace(/\s+/g, " ");
    const slug = slugify(title);
    if (title && slug && title.length <= 30 && !seen.has(slug))
      seen.set(slug, title);
  }
  return [...seen.entries()]
    .slice(0, 8)
    .map(([slug, title]) => ({ slug, title }));
}

export async function saveArticleAction(
  _prev: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  await requireAdmin();

  const id = Number(formData.get("id")) || null;
  const title = text(formData, "title");
  const excerpt = text(formData, "excerpt");
  const categoryId = Number(formData.get("categoryId"));
  const authorId = Number(formData.get("authorId"));
  const coverImage = text(formData, "coverImage");
  const coverAlt = text(formData, "coverAlt");
  const status: "draft" | "published" =
    text(formData, "status") === "published" ? "published" : "draft";
  const isFeatured = formData.get("isFeatured") === "on";
  const isBreaking = formData.get("isBreaking") === "on";
  const slug = slugify(text(formData, "slug") || title);
  const content = sanitizeArticleHtml(String(formData.get("content") ?? ""));
  const tagList = parseTags(text(formData, "tags"));

  const errors: Record<string, string> = {};
  if (title.length < 5 || title.length > 200)
    errors.title = "عنوان باید بین ۵ تا ۲۰۰ کاراکتر باشد.";
  if (!slug) errors.slug = "نشانی (slug) معتبر نیست.";
  if (excerpt.length < 20 || excerpt.length > 400)
    errors.excerpt = "خلاصه باید بین ۲۰ تا ۴۰۰ کاراکتر باشد.";
  if (normalizePersian(content).length < 30)
    errors.content = "متن خبر خیلی کوتاه است.";
  if (coverImage && !/^\/(uploads|covers)\//.test(coverImage))
    errors.coverImage = "آدرس تصویر معتبر نیست.";

  const [category] = await db
    .select({ id: categories.id })
    .from(categories)
    .where(eq(categories.id, categoryId))
    .limit(1);
  const [author] = await db
    .select({ id: authors.id })
    .from(authors)
    .where(eq(authors.id, authorId))
    .limit(1);
  if (!category) errors.categoryId = "دسته‌بندی را انتخاب کنید.";
  if (!author) errors.authorId = "نویسنده را انتخاب کنید.";

  if (slug) {
    const [clash] = await db
      .select({ id: articles.id })
      .from(articles)
      .where(
        id
          ? and(eq(articles.slug, slug), ne(articles.id, id))
          : eq(articles.slug, slug),
      )
      .limit(1);
    if (clash) errors.slug = "این نشانی قبلاً استفاده شده است.";
  }

  const existing = id
    ? (await db.select().from(articles).where(eq(articles.id, id)).limit(1))[0]
    : undefined;
  if (id && !existing) return { message: "این خبر دیگر وجود ندارد." };

  if (Object.keys(errors).length > 0) {
    return { errors, message: "لطفاً خطاهای فرم را برطرف کنید." };
  }

  const values = {
    slug,
    title,
    excerpt,
    content,
    coverImage,
    coverAlt: coverAlt || title,
    categoryId,
    authorId,
    status,
    isFeatured,
    isBreaking,
    readingTime: estimateReadingTime(content),
    searchText: normalizePersian(`${title} ${excerpt} ${content}`),
    publishedAt:
      status === "published"
        ? (existing?.publishedAt ?? new Date())
        : (existing?.publishedAt ?? null),
  };

  await db.transaction(async (tx) => {
    let articleId = id;
    if (id) {
      await tx.update(articles).set(values).where(eq(articles.id, id));
    } else {
      const [row] = await tx
        .insert(articles)
        .values(values)
        .returning({ id: articles.id });
      articleId = row.id;
    }

    await tx.delete(articleTags).where(eq(articleTags.articleId, articleId!));
    for (const t of tagList) {
      let [tag] = await tx
        .select()
        .from(tags)
        .where(eq(tags.slug, t.slug))
        .limit(1);
      if (!tag) {
        [tag] = await tx
          .insert(tags)
          .values({ slug: t.slug, title: t.title })
          .returning();
      }
      await tx
        .insert(articleTags)
        .values({ articleId: articleId!, tagId: tag.id })
        .onConflictDoNothing();
    }
  });

  updateTag("articles");
  updateTag("tags");
  updateTag(`article:${slug}`);
  if (existing && existing.slug !== slug) updateTag(`article:${existing.slug}`);
  revalidatePath("/admin", "layout");

  redirect("/admin/articles?saved=1");
}

export async function deleteArticleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const [row] = await db
    .select({ slug: articles.slug })
    .from(articles)
    .where(eq(articles.id, id))
    .limit(1);
  if (!row) return { message: "خبر پیدا نشد." };

  await db.delete(comments).where(eq(comments.articleId, id));
  await db.delete(articleTags).where(eq(articleTags.articleId, id));
  await db.delete(articles).where(eq(articles.id, id));

  updateTag("articles");
  updateTag(`article:${row.slug}`);
  revalidatePath("/admin", "layout");
  return null;
}
