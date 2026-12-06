import { ArticleCard } from "@/components/news/article-card";
import { SectionHeading } from "@/components/news/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import { getArticlesByCategory } from "@/db/queries";

export async function CategorySection({ slug }: { slug: string }) {
  const category = siteConfig.categories.find((c) => c.slug === slug);
  if (!category) return null;

  const items = await getArticlesByCategory(slug, 4);
  if (items.length === 0) return null;

  const [lead, ...rest] = items;

  return (
    <section aria-labelledby={`cat-${slug}`}>
      <SectionHeading
        id={`cat-${slug}`}
        title={category.title}
        href={`/category/${slug}`}
      />
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <ArticleCard
            article={lead}
            variant="overlay"
            size="lg"
            className="aspect-[16/11] lg:aspect-[16/10]"
          />
        </Reveal>
        <div className="flex flex-col gap-5 lg:col-span-2">
          {rest.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08} className="border-b pb-5 last:border-0 last:pb-0">
              <ArticleCard article={a} variant="compact" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}