import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { staticPages } from "@/config/static-pages";
import { WithParams } from "@/components/shared/with-params";

type Props = { params: Promise<{ pageSlug: string }> };

export function generateStaticParams() {
  return Object.keys(staticPages).map((pageSlug) => ({ pageSlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = staticPages[(await params).pageSlug];
  if (!page) return { title: "صفحه پیدا نشد", robots: { index: false } };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${(await params).pageSlug}` },
  };
}

function StaticContent({ pageSlug }: { pageSlug: string }) {
  const page = staticPages[pageSlug];
  if (!page) notFound();

  return (
    <Container className="max-w-3xl py-10 lg:py-14">
      <Breadcrumbs items={[{ title: page.title }]} />
      <h1 className="mb-8 mt-6 text-3xl font-black">{page.title}</h1>
      <div className="article-body">
        {page.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </Container>
  );
}

export default function StaticPage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ pageSlug }) => <StaticContent pageSlug={pageSlug} />}
    </WithParams>
  );
}