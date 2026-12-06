import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CategoryListing } from "@/components/news/listings";
import { getCategoryBySlug } from "@/db/queries";
import { parsePage } from "@/lib/pagination";
import { toPersianDigits } from "@/lib/persian";

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const category = await getCategoryBySlug(slug);
  const n = parsePage(page) ?? 1;
  if (!category) return { title: "دسته‌بندی پیدا نشد", robots: { index: false } };
  return {
    title: `اخبار ${category.title} | صفحه ${toPersianDigits(n)}`,
    alternates: { canonical: `/category/${slug}/page/${n}` },
  };
}

export default async function CategoryPagedPage({ params }: Props) {
  const { slug, page } = await params;
  const n = parsePage(page);
  if (!n) notFound();
  if (n === 1) permanentRedirect(`/category/${slug}`);
  return <CategoryListing slug={slug} page={n} />;
}