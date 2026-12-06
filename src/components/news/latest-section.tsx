import { ArticleCard } from "@/components/news/article-card";
import { SectionHeading } from "@/components/news/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { getLatestArticles } from "@/db/queries";

export async function LatestSection() {
  const items = await getLatestArticles(9, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="latest-news">
      <SectionHeading id="latest-news" title="تازه‌ترین اخبار" href="/news" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 0.07} className="flex">
            <ArticleCard article={a} className="w-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}