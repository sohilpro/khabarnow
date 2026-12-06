"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ExternalLink, Loader2, Save } from "lucide-react";
import { saveArticleAction, type ArticleFormState } from "@/actions/admin-articles";
import { Field, selectClass } from "@/components/admin/field";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { RichEditor } from "@/components/admin/rich-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/slug";

export type ArticleFormValues = {
  id?: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  categoryId: string;
  authorId: string;
  status: "draft" | "published";
  isFeatured: boolean;
  isBreaking: boolean;
  tags: string;
};

export function ArticleForm({
  initial,
  categories,
  authors,
}: {
  initial: ArticleFormValues;
  categories: { id: number; title: string }[];
  authors: { id: number; name: string }[];
}) {
  const [state, action, pending] = useActionState<ArticleFormState, FormData>(
    saveArticleAction,
    null,
  );
  const [v, setV] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const errors = state?.errors ?? {};

  const set = <K extends keyof ArticleFormValues>(key: K, value: ArticleFormValues[K]) =>
    setV((prev) => ({ ...prev, [key]: value }));

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {v.id && <input type="hidden" name="id" value={v.id} />}
      <input type="hidden" name="content" value={v.content} />

      <div className="space-y-6">
        {state?.message && (
          <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {state.message}
          </p>
        )}

        <div className="space-y-5 rounded-2xl border bg-card p-6">
          <Field label="عنوان خبر" htmlFor="title" error={errors.title}>
            <Input
              id="title"
              name="title"
              value={v.title}
              onChange={(e) => {
                set("title", e.target.value);
                if (!slugTouched) set("slug", slugify(e.target.value));
              }}
              className="h-11 text-base font-bold"
            />
          </Field>

          <Field label="نشانی (slug)" htmlFor="slug" error={errors.slug} hint={`/news/${v.slug || "…"}`}>
            <Input
              id="slug"
              name="slug"
              value={v.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", e.target.value);
              }}
              onBlur={() => set("slug", slugify(v.slug))}
            />
          </Field>

          <Field label="خلاصه خبر (لید)" htmlFor="excerpt" error={errors.excerpt} hint="در کارت‌ها، نتایج جستجو و سئو نمایش داده می‌شود.">
            <Textarea id="excerpt" name="excerpt" rows={3} value={v.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          </Field>
        </div>

        <div className="rounded-2xl border bg-card p-6">
          <Field label="متن خبر" error={errors.content}>
            <RichEditor value={v.content} onChange={(html) => set("content", html)} />
          </Field>
        </div>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <Field label="وضعیت" htmlFor="status">
            <select id="status" name="status" value={v.status} onChange={(e) => set("status", e.target.value as "draft" | "published")} className={selectClass}>
              <option value="draft">پیش‌نویس</option>
              <option value="published">منتشر شده</option>
            </select>
          </Field>
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            ذخیره
          </Button>
          <div className="flex items-center justify-between text-sm">
            <Link href="/admin/articles" className="text-muted-foreground hover:text-foreground">
              انصراف
            </Link>
            {v.id && v.status === "published" && (
              <Link href={`/news/${v.slug}`} target="_blank" className="flex items-center gap-1 text-primary hover:underline">
                مشاهده <ExternalLink className="size-3.5" />
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <Field label="دسته‌بندی" htmlFor="categoryId" error={errors.categoryId}>
            <select id="categoryId" name="categoryId" value={v.categoryId} onChange={(e) => set("categoryId", e.target.value)} className={selectClass}>
              <option value="">انتخاب کنید…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </Field>
          <Field label="نویسنده" htmlFor="authorId" error={errors.authorId}>
            <select id="authorId" name="authorId" value={v.authorId} onChange={(e) => set("authorId", e.target.value)} className={selectClass}>
              <option value="">انتخاب کنید…</option>
              {authors.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </Field>
          <Field label="برچسب‌ها" htmlFor="tags" hint="با ویرگول جدا کنید؛ حداکثر ۸ برچسب.">
            <Input id="tags" name="tags" value={v.tags} onChange={(e) => set("tags", e.target.value)} placeholder="هوش مصنوعی، بازار" />
          </Field>
        </div>

        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <Field label="تصویر شاخص" error={errors.coverImage}>
            <ImageUploadField
              value={v.coverImage}
              alt={v.coverAlt}
              onChange={(url) => set("coverImage", url)}
              onAltChange={(alt) => set("coverAlt", alt)}
              error={errors.coverImage}
            />
          </Field>
        </div>

        <div className="space-y-3 rounded-2xl border bg-card p-5 text-sm">
          <label className="flex cursor-pointer items-center gap-2.5">
            <input type="checkbox" name="isFeatured" checked={v.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} className="size-4 accent-[var(--primary)]" />
            خبر ویژه (اسلایدر صفحه اصلی)
          </label>
          <label className="flex cursor-pointer items-center gap-2.5">
            <input type="checkbox" name="isBreaking" checked={v.isBreaking} onChange={(e) => set("isBreaking", e.target.checked)} className="size-4 accent-[var(--primary)]" />
            خبر فوری (نوار بالای سایت)
          </label>
        </div>
      </aside>
    </form>
  );
}