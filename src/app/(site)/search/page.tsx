import type { Metadata } from "next";
import { LiveSearch } from "@/components/news/live-search";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "جستجو",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const initial = (Array.isArray(q) ? q[0] : q) ?? "";

  return (
    <Container className="max-w-3xl py-10 lg:py-14">
      <h1 className="mb-6 text-3xl font-black">جستجو در اخبار</h1>
      <LiveSearch initialQuery={initial.slice(0, 80)} />
    </Container>
  );
}