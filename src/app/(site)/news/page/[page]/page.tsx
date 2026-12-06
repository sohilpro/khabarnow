import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { NewsListing } from "@/components/news/listings";
import { parsePage } from "@/lib/pagination";
import { toPersianDigits } from "@/lib/persian";
import { WithParams } from "@/components/shared/with-params";

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = parsePage((await params).page) ?? 1;
  return {
    title: `آخرین اخبار | صفحه ${toPersianDigits(n)}`,
    alternates: { canonical: `/news/page/${n}` },
  };
}

function PagedContent({ page }: { page: string }) {
  const n = parsePage(page);
  if (!n) notFound();
  if (n === 1) permanentRedirect("/news");
  return <NewsListing page={n} />;
}

export default function NewsPagedPage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ page }) => <PagedContent page={page} />}
    </WithParams>
  );
}