import { ArticleForm } from "@/components/admin/article-form";
import { getFormOptions } from "@/db/admin-queries";

export const metadata = { title: "خبر جدید" };

export default async function NewArticlePage() {
  const { categories, authors } = await getFormOptions();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">خبر جدید</h1>
      <ArticleForm
        categories={categories}
        authors={authors}
        initial={{
          title: "",
          slug: "",
          excerpt: "",
          content: "",
          coverImage: "",
          coverAlt: "",
          categoryId: "",
          authorId: authors[0] ? String(authors[0].id) : "",
          status: "draft",
          isFeatured: false,
          isBreaking: false,
          tags: "",
        }}
      />
    </div>
  );
}