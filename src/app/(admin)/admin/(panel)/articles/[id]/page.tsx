import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/article-form";
import { WithParams } from "@/components/shared/with-params";
import { Skeleton } from "@/components/ui/skeleton";
import { getAdminArticle, getFormOptions } from "@/db/admin-queries";

export const metadata = { title: "ویرایش خبر" };

async function EditContent({ rawId }: { rawId: string }) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) notFound();

  const [article, { categories, authors }] = await Promise.all([
    getAdminArticle(id),
    getFormOptions(),
  ]);
  if (!article) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">ویرایش خبر</h1>
      <ArticleForm
        categories={categories}
        authors={authors}
        initial={{
          id: article.id,
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          content: article.content,
          coverImage: article.coverImage,
          coverAlt: article.coverAlt,
          categoryId: String(article.categoryId),
          authorId: String(article.authorId),
          status: article.status,
          isFeatured: article.isFeatured,
          isBreaking: article.isBreaking,
          tags: article.tagList.join("، "),
        }}
      />
    </div>
  );
}

export default function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <WithParams params={params} fallback={<Skeleton className="h-96 w-full" />}>
      {({ id }) => <EditContent rawId={id} />}
    </WithParams>
  );
}