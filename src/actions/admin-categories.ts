"use server";

import { and, eq, ne, sql } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionState } from "@/actions/admin-articles";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";

export type CategoryFormState = {
  message?: string;
  errors?: Record<string, string>;
} | null;

const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

function refresh() {
  updateTag("categories");
  updateTag("articles");
  revalidatePath("/admin", "layout");
}

export async function saveCategoryAction(
  _prev: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  await requireAdmin();

  const id = Number(formData.get("id")) || null;
  const title = text(formData, "title");
  const description = text(formData, "description");
  const showOnHome = formData.get("showOnHome") === "on";
  const slug = slugify(text(formData, "slug") || title);

  const errors: Record<string, string> = {};
  if (title.length < 2 || title.length > 40) errors.title = "عنوان باید بین ۲ تا ۴۰ کاراکتر باشد.";
  if (!slug) errors.slug = "نشانی (slug) معتبر نیست.";
  if (description.length > 200) errors.description = "توضیح حداکثر ۲۰۰ کاراکتر است.";

  if (slug) {
    const [clash] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(id ? and(eq(categories.slug, slug), ne(categories.id, id)) : eq(categories.slug, slug))
      .limit(1);
    if (clash) errors.slug = "این نشانی قبلاً استفاده شده است.";
  }

  if (id) {
    const [exists] = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, id)).limit(1);
    if (!exists) return { message: "این دسته‌بندی دیگر وجود ندارد." };
  }

  if (Object.keys(errors).length > 0) {
    return { errors, message: "لطفاً خطاهای فرم را برطرف کنید." };
  }

  if (id) {
    await db.update(categories).set({ title, slug, description, showOnHome }).where(eq(categories.id, id));
  } else {
    const [m] = await db
      .select({ value: sql<number>`coalesce(max(${categories.sortOrder}), -1)` })
      .from(categories);
    await db.insert(categories).values({
      title,
      slug,
      description,
      showOnHome,
      sortOrder: (m?.value ?? -1) + 1,
    });
  }

  refresh();
  redirect("/admin/categories?saved=1");
}

export async function moveCategoryAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const dir = formData.get("dir") === "up" ? -1 : 1;

  const rows = await db
    .select({ id: categories.id })
    .from(categories)
    .orderBy(categories.sortOrder, categories.id);

  const i = rows.findIndex((r) => r.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= rows.length) return;

  [rows[i], rows[j]] = [rows[j], rows[i]];

  await db.transaction(async (tx) => {
    for (const [index, r] of rows.entries()) {
      await tx.update(categories).set({ sortOrder: index }).where(eq(categories.id, r.id));
    }
  });

  refresh();
}

export async function deleteCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const [used] = await db
    .select({ n: sql<number>`count(*)` })
    .from(articles)
    .where(eq(articles.categoryId, id));

  if ((used?.n ?? 0) > 0) {
    return { message: "این دسته‌بندی خبر دارد؛ ابتدا اخبار آن را به دسته دیگری منتقل کنید." };
  }

  await db.delete(categories).where(eq(categories.id, id));
  refresh();
  return null;
}