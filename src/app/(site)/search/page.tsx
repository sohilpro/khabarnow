import type { Metadata } from "next";
import { LiveSearch } from "@/components/news/live-search";
import { Container } from "@/components/shared/container";
import { WithParams } from "@/components/shared/with-params";
import { getCategories } from "@/db/queries";

export const metadata: Metadata = {
  title: "جستجو",
  robots: { index: false, follow: true },
};

type SearchParams = { q?: string | string[] };

async function SearchContent({ q }: SearchParams) {
  const raw = Array.isArray(q) ? q[0] : q;
  const initial = (raw ?? "").slice(0, 80);
  const categories = await getCategories();

  return (
    <Container className="max-w-3xl py-10 lg:py-14">
      <h1 className="mb-6 text-3xl font-black">جستجو در اخبار</h1>
      <LiveSearch initialQuery={initial} categories={categories} />
    </Container>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <WithParams params={searchParams}>
      {({ q }) => <SearchContent q={q} />}
    </WithParams>
  );
}