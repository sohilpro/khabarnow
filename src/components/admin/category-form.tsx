"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Loader2, Save } from "lucide-react";
import { saveCategoryAction, type CategoryFormState } from "@/actions/admin-categories";
import { Field } from "@/components/admin/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/slug";

export type CategoryFormValues = {
  id?: number;
  title: string;
  slug: string;
  description: string;
  showOnHome: boolean;
};

export function CategoryForm({ initial }: { initial: CategoryFormValues }) {
  const [state, action, pending] = useActionState<CategoryFormState, FormData>(
    saveCategoryAction,
    null,
  );
  const [v, setV] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const errors = state?.errors ?? {};

  return (
    <form action={action} className="max-w-xl space-y-5 rounded-2xl border bg-card p-6">
      {v.id && <input type="hidden" name="id" value={v.id} />}

      {state?.message && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <Field label="عنوان" htmlFor="title" error={errors.title}>
        <Input
          id="title"
          name="title"
          value={v.title}
          onChange={(e) => {
            const title = e.target.value;
            setV((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
          }}
        />
      </Field>

      <Field
        label="نشانی (slug)"
        htmlFor="slug"
        error={errors.slug}
        hint={`/category/${v.slug || "…"}${v.id ? " — تغییر آن لینک‌های قبلی دسته را از کار می‌اندازد." : ""}`}
      >
        <Input
          id="slug"
          name="slug"
          value={v.slug}
          onChange={(e) => {
            setSlugTouched(true);
            setV((p) => ({ ...p, slug: e.target.value }));
          }}
          onBlur={() => setV((p) => ({ ...p, slug: slugify(p.slug) }))}
        />
      </Field>

      <Field label="توضیح کوتاه" htmlFor="description" error={errors.description} hint="در صفحه دسته‌بندی و سئو نمایش داده می‌شود.">
        <Textarea
          id="description"
          name="description"
          rows={3}
          value={v.description}
          onChange={(e) => setV((p) => ({ ...p, description: e.target.value }))}
        />
      </Field>

      <label className="flex cursor-pointer items-center gap-2.5 text-sm">
        <input
          type="checkbox"
          name="showOnHome"
          checked={v.showOnHome}
          onChange={(e) => setV((p) => ({ ...p, showOnHome: e.target.checked }))}
          className="size-4 accent-[var(--primary)]"
        />
        نمایش به‌صورت یک بخش در صفحه اصلی (حداکثر ۴ دسته اول)
      </label>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          ذخیره
        </Button>
        <Link href="/admin/categories" className="text-sm text-muted-foreground hover:text-foreground">
          انصراف
        </Link>
      </div>
    </form>
  );
}