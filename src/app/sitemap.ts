import type { MetadataRoute } from "next";
import { staticPages } from "@/config/static-pages";
import { getAllTags, getCategories, getSitemapArticles } from "@/db/queries";
import { absoluteUrl } from "@/lib/url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, tags, categories] = await Promise.all([
    getSitemapArticles(),
    getAllTags(),
    getCategories(),
  ]);

  return [
    { url: absoluteUrl("/"), changeFrequency: "hourly", priority: 1 },
    { url: absoluteUrl("/news"), changeFrequency: "hourly", priority: 0.9 },
    ...categories.map((c) => ({
      url: absoluteUrl(`/category/${c.slug}`),
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
    ...tags.map((t) => ({
      url: absoluteUrl(`/tag/${t.slug}`),
      changeFrequency: "daily" as const,
      priority: 0.5,
    })),
    ...articles.map((a) => ({
      url: absoluteUrl(`/news/${a.slug}`),
      lastModified: a.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...Object.keys(staticPages).map((slug) => ({
      url: absoluteUrl(`/${slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
