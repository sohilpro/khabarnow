import { and, count, desc, eq, like, sql } from "drizzle-orm";
import { db } from "./index";
import { articleTags, articles, authors, categories, subscribers, tags } from "./schema";
import { normalizePersian } from "../lib/persian";

export async function getDashboardData() {
  const [totals] = await db
    .select({
      published: sql<number>`coalesce(sum(case when ${articles.status} = 'published' then 1 else 0 end), 0)`,
      drafts: sql<number>`coalesce(sum(case when ${articles.status} = 'draft' then 1 else 0 end), 0)`,
      views: sql<number>`coalesce(sum(${articles.views}), 0)`,
    })
    .from(articles);

  const [subs] = await db.select({ value: count() }).from(subscribers);

  const byCategory = await db
    .select({
      title: categories.title,
      views: sql<number>`coalesce(sum(${articles.views}), 0)`,
      count: count(articles.id),
    })
    .from(categories)
    .leftJoin(articles, eq(articles.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(categories.sortOrder);

  // روز به وقت تهران (UTC+3:30)
  const dayExpr = sql<string>`strftime('%Y-%m-%d', ${articles.publishedAt} + 12600, 'unixepoch')`;
  const perDay = await db
    .select({ day: dayExpr, value: count() })
    .from(articles)
    .where(
      and(
        eq(articles.status, "published"),
        sql`${articles.publishedAt} >= unixepoch() - 1209600`,
      ),
    )
    .groupBy(dayExpr)
    .orderBy(dayExpr);

  const topViewed = await db
    .select({ id: articles.id, title: articles.title, views: articles.views })
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.views))
    .limit(5);

  const recent = await db
    .select({
      id: articles.id,
      title: articles.title,
      status: articles.status,
      createdAt: articles.createdAt,
      category: categories.title,
    })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .orderBy(desc(articles.createdAt), desc(articles.id))
    .limit(5);

  return {
    totals: totals ?? { published: 0, drafts: 0, views: 0 },
    subscribers: subs?.value ?? 0,
    byCategory,
    perDay,
    topViewed,
    recent,
  };
}

export async function listAdminArticles({
  q,
  status,
  page,
  pageSize = 15,
}: {
  q?: string;
  status?: string;
  page: number;
  pageSize?: number;
}) {
  const conditions = [];
  if (status === "published" || status === "draft") {
    conditions.push(eq(articles.status, status));
  }
  const nq = normalizePersian(q ?? "").replace(/[%_\\]/g, "");
  if (nq) conditions.push(like(articles.searchText, `%${nq}%`));
  const where = conditions.length ? and(...conditions) : undefined;

  const rows = await db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      status: articles.status,
      views: articles.views,
      publishedAt: articles.publishedAt,
      isFeatured: articles.isFeatured,
      isBreaking: articles.isBreaking,
      category: categories.title,
    })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(where)
    .orderBy(desc(articles.updatedAt), desc(articles.id))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const [t] = await db.select({ value: count() }).from(articles).where(where);
  return { rows, total: t?.value ?? 0, pageSize };
}

export async function getAdminArticle(id: number) {
  const [row] = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  if (!row) return null;

  const tagRows = await db
    .select({ title: tags.title })
    .from(articleTags)
    .innerJoin(tags, eq(articleTags.tagId, tags.id))
    .where(eq(articleTags.articleId, id));

  return { ...row, tagList: tagRows.map((t) => t.title) };
}

export async function getFormOptions() {
  const [cats, auths] = await Promise.all([
    db
      .select({ id: categories.id, title: categories.title })
      .from(categories)
      .orderBy(categories.sortOrder),
    db.select({ id: authors.id, name: authors.name }).from(authors).orderBy(authors.name),
  ]);
  return { categories: cats, authors: auths };
}