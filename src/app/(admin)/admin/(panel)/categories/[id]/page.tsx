import { notFound } from "next/navigation";
import { CategoryForm } from "@/components/admin/category-form";
import { WithParams } from "@/components/shared/with-params";
import { Skeleton } from "@/components/ui/skeleton";
import { getAdminCategory } from "@/db/admin-queries";

export const metadata = { title: "ویرایش دسته‌بندی" };

async function EditContent({ rawId }: { rawId: string }) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) notFound();

  const category = await getAdminCategory(id);
  if (!category) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">ویرایش دسته‌بندی</h1>
      <CategoryForm
        initial={{
          id: category.id,
          title: category.title,
          slug: category.slug,
          description: category.description,
          showOnHome: category.showOnHome,
        }}
      />
    </div>
  );
}

export default function EditCategoryPage({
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