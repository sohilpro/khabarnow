import Link from "next/link";
import { ExternalLink, Pencil, Plus, Search } from "lucide-react";
import { deleteArticleAction } from "@/actions/admin-articles";
import { DeleteForm } from "@/components/admin/delete-form";
import { selectClass } from "@/components/admin/field";
import { WithParams } from "@/components/shared/with-params";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAdminArticles } from "@/db/admin-queries";
import { formatPersianDate, formatPersianNumber, toPersianDigits } from "@/lib/persian";

export const metadata = { title: "اخبار" };

type SP = { q?: string; status?: string; page?: string; saved?: string };

async function ArticlesList({ sp }: { sp: SP }) {
  const page = Math.max(1, Number(sp.page) || 1);
  const { rows, total, pageSize } = await listAdminArticles({
    q: sp.q,
    status: sp.status,
    page,
  });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const href = (p: number) => {
    const qs = new URLSearchParams();
    if (sp.q) qs.set("q", sp.q);
    if (sp.status) qs.set("status", sp.status);
    if (p > 1) qs.set("page", String(p));
    const s = qs.toString();
    return `/admin/articles${s ? `?${s}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">
          اخبار <span className="text-base font-medium text-muted-foreground">({formatPersianNumber(total)})</span>
        </h1>
        <Button asChild>
          <Link href="/admin/articles/new">
            <Plus className="size-4" /> خبر جدید
          </Link>
        </Button>
      </div>

      {sp.saved && (
        <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
          خبر با موفقیت ذخیره شد.
        </p>
      )}

      <form className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input name="q" defaultValue={sp.q ?? ""} placeholder="جستجو در عنوان و متن…" className="ps-9" />
        </div>
        <select name="status" defaultValue={sp.status ?? ""} className={`${selectClass} w-40`} aria-label="وضعیت">
          <option value="">همه وضعیت‌ها</option>
          <option value="published">منتشر شده</option>
          <option value="draft">پیش‌نویس</option>
        </select>
        <Button type="submit" variant="outline">فیلتر</Button>
      </form>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>عنوان</TableHead>
              <TableHead>دسته‌بندی</TableHead>
              <TableHead>وضعیت</TableHead>
              <TableHead>بازدید</TableHead>
              <TableHead>انتشار</TableHead>
              <TableHead className="text-end">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  خبری پیدا نشد.
                </TableCell>
              </TableRow>
            )}
            {rows.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="max-w-sm">
                  <Link href={`/admin/articles/${a.id}`} className="line-clamp-2 font-medium hover:text-primary">
                    {a.title}
                  </Link>
                  <span className="mt-1 flex gap-1.5">
                    {a.isFeatured && <Badge variant="outline">ویژه</Badge>}
                    {a.isBreaking && <Badge variant="outline">فوری</Badge>}
                  </span>
                </TableCell>
                <TableCell>{a.category}</TableCell>
                <TableCell>
                  <Badge variant={a.status === "published" ? "default" : "secondary"}>
                    {a.status === "published" ? "منتشر شده" : "پیش‌نویس"}
                  </Badge>
                </TableCell>
                <TableCell>{formatPersianNumber(a.views)}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {a.publishedAt ? formatPersianDate(a.publishedAt) : "—"}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    {a.status === "published" && (
                      <Button asChild variant="ghost" size="icon" aria-label="مشاهده در سایت">
                        <Link href={`/news/${a.slug}`} target="_blank">
                          <ExternalLink className="size-4" />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="ghost" size="icon" aria-label="ویرایش">
                      <Link href={`/admin/articles/${a.id}`}>
                        <Pencil className="size-4" />
                      </Link>
                    </Button>
                    <DeleteForm action={deleteArticleAction} id={a.id} label={a.title} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 text-sm">
          {page > 1 && (
            <Button asChild variant="outline" size="sm">
              <Link href={href(page - 1)}>قبلی</Link>
            </Button>
          )}
          <span className="text-muted-foreground">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </span>
          {page < totalPages && (
            <Button asChild variant="outline" size="sm">
              <Link href={href(page + 1)}>بعدی</Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ArticlesAdminPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  return (
    <WithParams params={searchParams} fallback={<Skeleton className="h-96 w-full" />}>
      {(sp) => <ArticlesList sp={sp} />}
    </WithParams>
  );
}