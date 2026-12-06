import Link from "next/link";
import { getLatestArticles } from "@/db/queries";
import { formatPersianDate, toPersianDigits } from "@/lib/persian";

export default async function HomePage() {
  const latest = await getLatestArticles(8);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-extrabold">
        فاز ۳ آماده است: {toPersianDigits(latest.length)} خبر از دیتابیس
      </h1>
      <p className="mb-8 text-muted-foreground">
        این صفحه موقت است و در فاز بعد جایگزین می‌شود.
      </p>
      <ul className="divide-y rounded-xl border bg-card">
        {latest.map((a) => (
          <li key={a.id} className="flex items-center justify-between gap-4 p-4">
            <Link href={`/news/${a.slug}`} className="font-medium hover:text-primary">
              {a.title}
            </Link>
            <span className="shrink-0 text-xs text-muted-foreground">
              {a.category.title}
              {a.publishedAt ? ` · ${formatPersianDate(a.publishedAt)}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}