import { ArticleCard } from "@/components/news/article-card";
import { HeroSlider, type HeroSlide } from "@/components/news/hero-slider";
import { getFeaturedArticles, getLatestArticles } from "@/db/queries";
import { formatPersianDate, toPersianDigits } from "@/lib/persian";

export async function HeroSection() {
  const [featured, latest] = await Promise.all([
    getFeaturedArticles(5),
    getLatestArticles(4),
  ]);

  const source = featured.length > 0 ? featured : latest;
  const slides: HeroSlide[] = source.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
    categorySlug: a.category.slug,
    categoryTitle: a.category.title,
    dateLabel: a.publishedAt ? formatPersianDate(a.publishedAt) : "",
    readingLabel: `${toPersianDigits(a.readingTime)} دقیقه مطالعه`,
  }));

  if (slides.length === 0) return null;

  return (
    <section aria-label="خبرهای برجسته" className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <HeroSlider slides={slides} />
      </div>
      <aside className="rounded-3xl border bg-card p-5">
        <h2 className="mb-5 flex items-center gap-2 text-base font-black">
          <span className="size-2 animate-pulse rounded-full bg-primary" aria-hidden />
          آخرین خبرها
        </h2>
        <div className="flex flex-col gap-5">
          {latest.map((a) => (
            <ArticleCard
              key={a.id}
              article={a}
              variant="compact"
              className="border-b pb-5 last:border-0 last:pb-0"
            />
          ))}
        </div>
      </aside>
    </section>
  );
}