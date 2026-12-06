import Link from "next/link";
import { Eye } from "lucide-react";
import { getCategories, getMostViewedArticles } from "@/db/queries";
import { formatPersianNumber, toPersianDigits } from "@/lib/persian";

export async function SidebarSection() {
  const [popular, categories] = await Promise.all([
    getMostViewedArticles(5),
    getCategories(),
  ]);

  return (
    <div className="flex flex-col gap-6 lg:sticky lg:top-24">
      <section
        aria-labelledby="most-viewed"
        className="rounded-3xl border bg-card p-5"
      >
        <h2
          id="most-viewed"
          className="mb-5 flex items-center gap-2 text-base font-black"
        >
          <span className="h-5 w-1.5 rounded-full bg-primary" aria-hidden />
          پربازدیدترین‌ها
        </h2>
        <ol className="flex flex-col">
          {popular.map((a, i) => (
            <li
              key={a.id}
              className="group flex gap-4 border-b py-4 first:pt-0 last:border-0 last:pb-0"
            >
              <span className="w-9 shrink-0 text-center text-3xl font-black text-primary/30 transition-colors group-hover:text-primary">
                {toPersianDigits(i + 1)}
              </span>
              <div className="min-w-0">
                <Link
                  href={`/news/${a.slug}`}
                  className="line-clamp-2 text-sm font-bold leading-7 transition-colors hover:text-primary"
                >
                  {a.title}
                </Link>
                <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Eye className="size-3.5" aria-hidden />
                  {formatPersianNumber(a.views)} بازدید
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="topics"
        className="rounded-3xl border bg-card p-5"
      >
        <h2
          id="topics"
          className="mb-4 flex items-center gap-2 text-base font-black"
        >
          <span className="h-5 w-1.5 rounded-full bg-primary" aria-hidden />
          موضوعات
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-full border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
