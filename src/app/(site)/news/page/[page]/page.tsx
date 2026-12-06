import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { NewsListing } from "@/components/news/listings";
import { parsePage } from "@/lib/pagination";
import { toPersianDigits } from "@/lib/persian";

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = parsePage((await params).page) ?? 1;
  return {
    title: `آخرین اخبار | صفحه ${toPersianDigits(n)}`,
    alternates: { canonical: `/news/page/${n}` },
  };
}

export default async function NewsPagedPage({ params }: Props) {
  const n = parsePage((await params).page);
  if (!n) notFound();
  if (n === 1) permanentRedirect("/news");
  return <NewsListing page={n} />;
}