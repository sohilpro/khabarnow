import { and, count, desc, eq, ne } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./index";
import { safeDecode } from "../lib/slug";
import { articleTags, articles, authors, categories, comments, tags } from "./schema";

export const card = {
  id: articles.id,
  slug: articles.slug,
  title: articles.title,
  excerpt: articles.excerpt,
  coverImage: articles.coverImage,
  coverAlt: articles.coverAlt,
  views: articles.views,
  readingTime: articles.readingTime,
  publishedAt: articles.publishedAt,
  isFeatured: articles.isFeatured,
  isBreaking: articles.isBreaking,
  category: { slug: categories.slug, title: categories.title },
  author: { slug: authors.slug, name: authors.name },
};

export const published = eq(articles.status, "published");

export function baseQuery() {
  return db
    .select(card)
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .innerJoin(authors, eq(articles.authorId, authors.id));
}

export type ArticleCard = Awaited<ReturnType<typeof getLatestArticles>>[number];

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return db.select().from(categories).orderBy(categories.sortOrder);
}

export async function getLatestArticles(limit = 12, offset = 0) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return baseQuery()
    .where(published)
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getFeaturedArticles(limit = 5) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return baseQuery()
    .where(and(published, eq(articles.isFeatured, true)))
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getBreakingHeadlines(limit = 8) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return db
    .select({ slug: articles.slug, title: articles.title })
    .from(articles)
    .where(and(published, eq(articles.isBreaking, true)))
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getMostViewedArticles(limit = 5) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return baseQuery()
    .where(published)
    .orderBy(desc(articles.views))
    .limit(limit);
}

export async function getArticlesByCategory(
  categorySlug: string,
  limit = 12,
  offset = 0,
) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return baseQuery()
    .where(and(published, eq(categories.slug, categorySlug)))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getArticleBySlug(slug: string) {
  "use cache";
  cacheLife("minutes");
  slug = safeDecode(slug);
  cacheTag("articles", `article:${slug}`);

  const [row] = await db
    .select({
      ...card,
      content: articles.content,
      authorBio: authors.bio,
      categoryId: articles.categoryId,
      updatedAt: articles.updatedAt,
    })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .innerJoin(authors, eq(articles.authorId, authors.id))
    .where(and(published, eq(articles.slug, slug)))
    .limit(1);

  if (!row) return null;

  const articleTagRows = await db
    .select({ slug: tags.slug, title: tags.title })
    .from(articleTags)
    .innerJoin(tags, eq(articleTags.tagId, tags.id))
    .where(eq(articleTags.articleId, row.id));

  return { ...row, tags: articleTagRows };
}

export async function countPublished() {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  const [r] = await db.select({ value: count() }).from(articles).where(published);
  return r?.value ?? 0;
}

export async function countByCategory(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  const [r] = await db
    .select({ value: count() })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(and(published, eq(categories.slug, slug)));
  return r?.value ?? 0;
}

export async function countByTag(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  slug = safeDecode(slug);
  const [r] = await db
    .select({ value: count() })
    .from(articleTags)
    .innerJoin(articles, eq(articleTags.articleId, articles.id))
    .innerJoin(tags, eq(articleTags.tagId, tags.id))
    .where(and(published, eq(tags.slug, slug)));
  return r?.value ?? 0;
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  const [row] = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);
  return row ?? null;
}

export async function getTagBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("tags");
  slug = safeDecode(slug);
  const [row] = await db.select().from(tags).where(eq(tags.slug, slug)).limit(1);
  return row ?? null;
}

export async function getAllTags() {
  "use cache";
  cacheLife("hours");
  cacheTag("tags");
  return db.select().from(tags).orderBy(tags.title);
}

export async function getArticlesByTag(slug: string, limit = 12, offset = 0) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  slug = safeDecode(slug);
  return baseQuery()
    .innerJoin(articleTags, eq(articleTags.articleId, articles.id))
    .innerJoin(tags, eq(articleTags.tagId, tags.id))
    .where(and(published, eq(tags.slug, slug)))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getRelatedArticles(
  articleId: number,
  categoryId: number,
  limit = 3,
) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return baseQuery()
    .where(
      and(
        published,
        eq(articles.categoryId, categoryId),
        ne(articles.id, articleId),
      ),
    )
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getSitemapArticles() {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");
  return db
    .select({
      slug: articles.slug,
      updatedAt: articles.updatedAt,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .where(published)
    .orderBy(desc(articles.publishedAt));
}

/** برای generateStaticParams (هنگام build؛ بدون کش) */
export async function getAllPublishedSlugs() {
  return db
    .select({ slug: articles.slug })
    .from(articles)
    .where(published)
    .limit(500);
}

export async function getHomeCategories(limit = 4) {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return db
    .select()
    .from(categories)
    .where(eq(categories.showOnHome, true))
    .orderBy(categories.sortOrder)
    .limit(limit);
}

export async function getApprovedComments(articleId: number) {
  "use cache";
  cacheLife("minutes");
  cacheTag(`comments:${articleId}`);
  return db
    .select({
      id: comments.id,
      name: comments.name,
      body: comments.body,
      createdAt: comments.createdAt,
    })
    .from(comments)
    .where(and(eq(comments.articleId, articleId), eq(comments.status, "approved")))
    .orderBy(desc(comments.createdAt), desc(comments.id))
    .limit(100);
}