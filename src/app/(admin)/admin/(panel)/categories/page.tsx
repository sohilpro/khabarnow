import Link from "next/link";
import { ArrowDown, ArrowUp, Pencil, Plus } from "lucide-react";
import { deleteCategoryAction, moveCategoryAction } from "@/actions/admin-categories";
import { DeleteForm } from "@/components/admin/delete-form";
import { WithParams } from "@/components/shared/with-params";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAdminCategories } from "@/db/admin-queries";
import { formatPersianNumber } from "@/lib/persian";

export const metadata = { title: "دسته‌بندی‌ها" };

function MoveButton({
  id,
  dir,
  disabled,
}: {
  id: number;
  dir: "up" | "down";
  disabled: boolean;
}) {
  return (
    <form action={moveCategoryAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="dir" value={dir} />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        disabled={disabled}
        aria-label={dir === "up" ? "انتقال به بالا" : "انتقال به پایین"}
      >
        {dir === "up" ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
      </Button>
    </form>
  );
}

async function CategoriesList({ saved }: { saved?: string }) {
  const rows = await listAdminCategories();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">دسته‌بندی‌ها</h1>
        <Button asChild>
          <Link href="/admin/categories/new">
            <Plus className="size-4" /> دسته‌بندی جدید
          </Link>
        </Button>
      </div>

      {saved && (
        <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
          دسته‌بندی ذخیره شد.
        </p>
      )}

      <p className="text-sm text-muted-foreground">
        ترتیب این لیست همان ترتیب منوی سایت و فوتر است.
      </p>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ترتیب</TableHead>
              <TableHead>عنوان</TableHead>
              <TableHead>نشانی</TableHead>
              <TableHead>تعداد خبر</TableHead>
              <TableHead>صفحه اصلی</TableHead>
              <TableHead className="text-end">عملیات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((c, i) => (
              <TableRow key={c.id}>
                <TableCell>
                  <div className="flex">
                    <MoveButton id={c.id} dir="up" disabled={i === 0} />
                    <MoveButton id={c.id} dir="down" disabled={i === rows.length - 1} />
                  </div>
                </TableCell>
                <TableCell className="font-medium">{c.title}</TableCell>
                <TableCell dir="ltr" className="text-start text-muted-foreground">
                  {c.slug}
                </TableCell>
                <TableCell>{formatPersianNumber(c.count)}</TableCell>
                <TableCell>
                  {c.showOnHome ? <Badge>نمایش</Badge> : <Badge variant="secondary">پنهان</Badge>}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <Button asChild variant="ghost" size="icon" aria-label="ویرایش">
                      <Link href={`/admin/categories/${c.id}`}>
                        <Pencil className="size-4" />
                      </Link>
                    </Button>
                    <DeleteForm action={deleteCategoryAction} id={c.id} label={c.title} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default function CategoriesAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  return (
    <WithParams params={searchParams} fallback={<Skeleton className="h-96 w-full" />}>
      {({ saved }) => <CategoriesList saved={saved} />}
    </WithParams>
  );
}