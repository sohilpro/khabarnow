import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { pageHref } from "@/lib/pagination";
import { toPersianDigits } from "@/lib/persian";
import { cn } from "@/lib/utils";

function buildPages(page: number, total: number): (number | "gap")[] {
  const set = new Set([1, total, page - 1, page, page + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}

const base =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm font-medium transition-colors";

export function Pagination({
  page,
  totalPages,
  basePath,
}: {
  page: number;
  totalPages: number;
  basePath: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="صفحه‌بندی" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={pageHref(basePath, page - 1)} rel="prev" className={cn(base, "gap-1 hover:border-primary hover:text-primary")}>
          <ChevronRight className="size-4" aria-hidden /> قبلی
        </Link>
      )}
      {buildPages(page, totalPages).map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`} className="px-1 text-muted-foreground">…</span>
        ) : (
          <Link
            key={p}
            href={pageHref(basePath, p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              base,
              p === page
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:border-primary hover:text-primary",
            )}
          >
            {toPersianDigits(p)}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link href={pageHref(basePath, page + 1)} rel="next" className={cn(base, "gap-1 hover:border-primary hover:text-primary")}>
          بعدی <ChevronLeft className="size-4" aria-hidden />
        </Link>
      )}
    </nav>
  );
}