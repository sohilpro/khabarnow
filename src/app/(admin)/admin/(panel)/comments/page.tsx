import Link from "next/link";
import { Check, X } from "lucide-react";
import { deleteCommentAction, setCommentStatusAction } from "@/actions/admin-comments";
import { DeleteForm } from "@/components/admin/delete-form";
import { WithParams } from "@/components/shared/with-params";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { listAdminComments } from "@/db/admin-queries";
import { formatPersianDateTime, formatPersianNumber, toPersianDigits } from "@/lib/persian";
import { cn } from "@/lib/utils";

export const metadata = { title: "نظرات" };

type SP = { status?: string; page?: string };

const tabs = [
  { key: "pending", title: "در انتظار تأیید" },
  { key: "approved", title: "تأییدشده" },
  { key: "rejected", title: "ردشده" },
  { key: "all", title: "همه" },
];

const statusLabel = {
  pending: "در انتظار",
  approved: "تأییدشده",
  rejected: "ردشده",
} as const;

function StatusButton({
  id,
  status,
  children,
  className,
}: {
  id: number;
  status: "approved" | "rejected";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <form action={setCommentStatusAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <Button type="submit" variant="outline" size="sm" className={className}>
        {children}
      </Button>
    </form>
  );
}

async function CommentsList({ sp }: { sp: SP }) {
  const status = sp.status ?? "pending";
  const page = Math.max(1, Number(sp.page) || 1);
  const { rows, total, pageSize } = await listAdminComments({ status, page });
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const href = (s: string, p = 1) =>
    `/admin/comments?status=${s}${p > 1 ? `&page=${p}` : ""}`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">
        نظرات{" "}
        <span className="text-base font-medium text-muted-foreground">
          ({formatPersianNumber(total)})
        </span>
      </h1>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.key}
            href={href(t.key)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              status === t.key
                ? "border-primary bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.title}
          </Link>
        ))}
      </div>

      {rows.length === 0 && (
        <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          نظری در این بخش وجود ندارد.
        </p>
      )}

      <ul className="space-y-4">
        {rows.map((c) => (
          <li key={c.id} className="rounded-2xl border bg-card p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="flex items-center gap-3">
                <span className="font-bold">{c.name}</span>
                <Badge variant={c.status === "approved" ? "default" : "secondary"}>
                  {statusLabel[c.status]}
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground">
                {formatPersianDateTime(c.createdAt)}
              </span>
            </div>

            <p className="whitespace-pre-wrap text-sm leading-8">{c.body}</p>

            <p className="mt-3 text-xs text-muted-foreground">
              روی خبر:{" "}
              <Link href={`/news/${c.articleSlug}`} target="_blank" className="text-primary hover:underline">
                {c.articleTitle}
              </Link>
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {c.status !== "approved" && (
                <StatusButton id={c.id} status="approved">
                  <Check className="size-4 text-emerald-500" /> تأیید
                </StatusButton>
              )}
              {c.status !== "rejected" && (
                <StatusButton id={c.id} status="rejected">
                  <X className="size-4" /> رد
                </StatusButton>
              )}
              <DeleteForm action={deleteCommentAction} id={c.id} label={`نظر ${c.name}`} />
            </div>
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 text-sm">
          {page > 1 && (
            <Button asChild variant="outline" size="sm">
              <Link href={href(status, page - 1)}>قبلی</Link>
            </Button>
          )}
          <span className="text-muted-foreground">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </span>
          {page < totalPages && (
            <Button asChild variant="outline" size="sm">
              <Link href={href(status, page + 1)}>بعدی</Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default function CommentsAdminPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  return (
    <WithParams params={searchParams} fallback={<Skeleton className="h-96 w-full" />}>
      {(sp) => <CommentsList sp={sp} />}
    </WithParams>
  );
}