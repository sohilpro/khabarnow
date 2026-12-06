import type { Metadata } from "next";
import { TagListing } from "@/components/news/listings";
import { getTagBySlug } from "@/db/queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);
  if (!tag) return { title: "برچسب پیدا نشد", robots: { index: false } };
  return {
    title: `اخبار برچسب ${tag.title}`,
    alternates: { canonical: `/tag/${slug}` },
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  return <TagListing slug={slug} page={1} />;
}