import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/news/article-card";
import type { ArticleCard as ArticleCardData } from "@/db/queries";
import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { Pagination } from "@/components/shared/pagination";
import {
  countByCategory,
  countByTag,
  countPublished,
  getArticlesByCategory,
  getArticlesByTag,
  getCategoryBySlug,
  getLatestArticles,
  getTagBySlug,
} from "@/db/queries";
import { PAGE_SIZE, totalPagesOf } from "@/lib/pagination";
import { formatPersianNumber } from "@/lib/persian";

function ListingView({
  title,
  description,
  crumbs,
  items,
  total,
  page,
  basePath,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
  items: ArticleCardData[];
  total: number;
  page: number;
  basePath: string;
}) {
  return (
    <Container className="py-8 lg:py-12">
      <Breadcrumbs items={crumbs} />
      <header className="mb-10 mt-6 max-w-2xl">
        <h1 className="text-3xl font-black sm:text-4xl">{title}</h1>
        {description && (
          <p className="mt-3 leading-8 text-muted-foreground">{description}</p>
        )}
        <p className="mt-3 text-sm text-muted-foreground">
          {formatPersianNumber(total)} خبر
        </p>
      </header>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          هنوز خبری در این بخش منتشر نشده است.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPagesOf(total)} basePath={basePath} />
    </Container>
  );
}

const offsetOf = (page: number) => (page - 1) * PAGE_SIZE;

export async function NewsListing({ page }: { page: number }) {
  const [items, total] = await Promise.all([
    getLatestArticles(PAGE_SIZE, offsetOf(page)),
    countPublished(),
  ]);
  if (page > 1 && items.length === 0) notFound();

  return (
    <ListingView
      title="آخرین اخبار"
      description="همه خبرهای منتشرشده به ترتیب زمان."
      crumbs={[{ title: "آخرین اخبار" }]}
      items={items}
      total={total}
      page={page}
      basePath="/news"
    />
  );
}

export async function CategoryListing({ slug, page }: { slug: string; page: number }) {
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [items, total] = await Promise.all([
    getArticlesByCategory(slug, PAGE_SIZE, offsetOf(page)),
    countByCategory(slug),
  ]);
  if (page > 1 && items.length === 0) notFound();

  return (
    <ListingView
      title={category.title}
      description={category.description}
      crumbs={[{ title: category.title }]}
      items={items}
      total={total}
      page={page}
      basePath={`/category/${slug}`}
    />
  );
}

export async function TagListing({ slug, page }: { slug: string; page: number }) {
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();

  const [items, total] = await Promise.all([
    getArticlesByTag(slug, PAGE_SIZE, offsetOf(page)),
    countByTag(slug),
  ]);
  if (page > 1 && items.length === 0) notFound();

  return (
    <ListingView
      title={`برچسب: ${tag.title}`}
      crumbs={[{ title: `برچسب ${tag.title}` }]}
      items={items}
      total={total}
      page={page}
      basePath={`/tag/${slug}`}
    />
  );
}