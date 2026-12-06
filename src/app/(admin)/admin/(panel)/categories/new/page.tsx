import { CategoryForm } from "@/components/admin/category-form";

export const metadata = { title: "دسته‌بندی جدید" };

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">دسته‌بندی جدید</h1>
      <CategoryForm
        initial={{ title: "", slug: "", description: "", showOnHome: true }}
      />
    </div>
  );
}