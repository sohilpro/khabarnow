import type { Metadata } from "next";
import { TagListing } from "@/components/news/listings";
import { getTagBySlug } from "@/db/queries";
import { WithParams } from "@/components/shared/with-params";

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

export default function TagPage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ slug }) => <TagListing slug={slug} page={1} />}
    </WithParams>
  );
}