import { and, desc, eq, like } from "drizzle-orm";
import { db } from "./index";
import { articles, categories } from "./schema";
import { normalizePersian } from "../lib/persian";

export async function searchArticles(raw: string, limit = 8) {
  const q = normalizePersian(raw).replace(/[%_\\]/g, "").slice(0, 60);
  if (q.length < 2) return [];

  const terms = q.split(" ").filter(Boolean).slice(0, 5);

  return db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      excerpt: articles.excerpt,
      publishedAt: articles.publishedAt,
      category: { slug: categories.slug, title: categories.title },
    })
    .from(articles)
    .innerJoin(categories, eq(articles.categoryId, categories.id))
    .where(
      and(
        eq(articles.status, "published"),
        ...terms.map((t) => like(articles.searchText, `%${t}%`)),
      ),
    )
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}