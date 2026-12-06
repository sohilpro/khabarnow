import { categoryTheme, defaultTheme } from "@/config/category-theme";
import { getArticleBySlug } from "@/db/queries";
import { renderOgCard } from "@/lib/og-card";

export const alt = "KhabarNow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return renderOgCard(
    (article && categoryTheme[article.category.slug]) || defaultTheme,
  );
}