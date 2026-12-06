import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { TagListing } from "@/components/news/listings";
import { WithParams } from "@/components/shared/with-params";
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

function PagedContent({ slug, page }: { slug: string; page: string }) {
  const n = parsePage(page);
  if (!n) notFound();
  if (n === 1) permanentRedirect(`/tag/${slug}`);
  return <TagListing slug={slug} page={n} />;
}

export default function TagPagedPage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ slug, page }) => <PagedContent slug={slug} page={page} />}
    </WithParams>
  );
}