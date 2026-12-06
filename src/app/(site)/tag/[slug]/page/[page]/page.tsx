import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { TagListing } from "@/components/news/listings";
import { getTagBySlug } from "@/db/queries";
import { parsePage } from "@/lib/pagination";
import { toPersianDigits } from "@/lib/persian";

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const tag = await getTagBySlug(slug);
  const n = parsePage(page) ?? 1;
  if (!tag) return { title: "برچسب پیدا نشد", robots: { index: false } };
  return {
    title: `اخبار برچسب ${tag.title} | صفحه ${toPersianDigits(n)}`,
    alternates: { canonical: `/tag/${slug}/page/${n}` },
  };
}

export default async function TagPagedPage({ params }: Props) {
  const { slug, page } = await params;
  const n = parsePage(page);
  if (!n) notFound();
  if (n === 1) permanentRedirect(`/tag/${slug}`);
  return <TagListing slug={slug} page={n} />;
}