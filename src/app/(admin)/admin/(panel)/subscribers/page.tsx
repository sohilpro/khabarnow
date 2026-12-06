import Link from "next/link";
import { Download, Search } from "lucide-react";
import { deleteSubscriberAction } from "@/actions/admin-subscribers";
import { DeleteForm } from "@/components/admin/delete-form";
import { WithParams } from "@/components/shared/with-params";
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
import { listSubscribers } from "@/db/admin-queries";
import { formatPersianDateTime, formatPersianNumber, toPersianDigits } from "@/lib/persian";

export const metadata = { title: "مشترکین خبرنامه" };

type SP = { q?: string; page?: string };

async function SubscribersList({ sp }: { sp: SP }) {
  const page = Math.max(1, Number(sp.page) || 1);
  const { rows, total, pageSize } = await listSubscribers({ q: sp.q, page });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const href = (p: number) => {
    const qs = new URLSearchParams();
    if (sp.q) qs.set("q", sp.q);
    if (p > 1) qs.set("page", String(p));
    const s = qs.toString();
    return `/admin/subscribers${s ? `?${s}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">
          مشترکین خبرنامه{" "}
          <span className="text-base font-medium text-muted-foreground">
            ({formatPersianNumber(total)})
          </span>
        </h1>
        <Button asChild variant="outline">
          <a href="/api/admin/subscribers/export" download>
            <Download className="size-4" /> خروجی CSV
          </a>
        </Button>
      </div>

      <form className="flex gap-2">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input name="q" dir="ltr" defaultValue={sp.q ?? ""} placeholder="جستجوی ایمیل…" className="ps-9 text-start" />
        </div>
        <Button type="submit" variant="outline">جستجو</Button>
      </form>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ایمیل</TableHead>
              <TableHead>تاریخ عضویت</TableHead>
              <TableHead className="text-end">حذف</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="py-10 text-center text-muted-foreground">
                  مشترکی پیدا نشد.
                </TableCell>
              </TableRow>
            )}
            {rows.map((s) => (
              <TableRow key={s.id}>
                <TableCell dir="ltr" className="text-start font-medium">
                  {s.email}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatPersianDateTime(s.createdAt)}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    <DeleteForm action={deleteSubscriberAction} id={s.id} label={s.email} />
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

export default function SubscribersPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  return (
    <WithParams params={searchParams} fallback={<Skeleton className="h-96 w-full" />}>
      {(sp) => <SubscribersList sp={sp} />}
    </WithParams>
  );
}