import { and, eq, inArray } from "drizzle-orm";
import { db } from "./index";
import { articles } from "./schema";
import { baseQuery, published } from "./queries";

export async function getArticlesBySlugs(slugs: string[]) {
  if (slugs.length === 0) return [];
  return baseQuery().where(and(published, inArray(articles.slug, slugs)));
}

export async function incrementViews(slug: string) {
  // SQL مستقیم تا updated_at خبر تغییر نکند
  await db.$client.execute({
    sql: "UPDATE articles SET views = views + 1 WHERE slug = ? AND status = 'published'",
    args: [slug],
  });
}