import type { Metadata } from "next";
import { CategoryListing } from "@/components/news/listings";
import { getCategories, getCategoryBySlug } from "@/db/queries";
import { WithParams } from "@/components/shared/with-params";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category)
    return { title: "دسته‌بندی پیدا نشد", robots: { index: false } };
  return {
    title: `اخبار ${category.title}`,
    description: category.description || undefined,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default function CategoryPage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ slug }) => <CategoryListing slug={slug} page={1} />}
    </WithParams>
  );
}
