import { and, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./index";
import { articleTags, articles, authors, categories, tags } from "./schema";

const card = {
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

const published = eq(articles.status, "published");

function baseQuery() {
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
  cacheTag("articles", `article:${slug}`);

  const [row] = await db
    .select({
      ...card,
      content: articles.content,
      authorBio: authors.bio,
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