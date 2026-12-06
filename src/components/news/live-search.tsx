"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { formatPersianDate } from "@/lib/persian";

type Result = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string | null;
  category: { slug: string; title: string };
};

type Status = "idle" | "loading" | "done" | "error";

export function LiveSearch({
  initialQuery,
  categories,
}: {
  initialQuery: string;
  categories: { slug: string; title: string }[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Result[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const trimmed = query.trim();
  const active = trimmed.length >= 2;

  useEffect(() => {
    if (trimmed.length < 2) return;
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}`,
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error("bad response");
        const data = (await res.json()) as { results: Result[] };
        setResults(data.results);
        setStatus("done");
      } catch (error) {
        if ((error as Error).name !== "AbortError") setStatus("error");
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed]);

  function onChange(value: string) {
    setQuery(value);
    const v = value.trim();
    window.history.replaceState(
      null,
      "",
      v ? `?q=${encodeURIComponent(v)}` : window.location.pathname,
    );
  }

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="عنوان یا موضوع خبر را بنویسید…"
          aria-label="جستجو در اخبار"
          className="h-14 rounded-2xl ps-12 pe-12 text-base"
        />
        {active && status === "loading" && (
          <Loader2 className="absolute end-4 top-1/2 size-5 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>

      <div aria-live="polite" className="mt-6">
        {!active && (
          <div>
            <p className="mb-3 text-sm text-muted-foreground">
              حداقل دو حرف بنویسید یا از موضوعات زیر شروع کنید:
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="rounded-full border px-3.5 py-1.5 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        {active && status === "error" && (
          <p className="text-sm text-destructive">
            جستجو با خطا روبه‌رو شد. دوباره تلاش کنید.
          </p>
        )}

        {active && status === "done" && results.length === 0 && (
          <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
            نتیجه‌ای برای «{trimmed}» پیدا نشد.
          </p>
        )}

        {active && results.length > 0 && (
          <ul className="divide-y rounded-2xl border bg-card">
            {results.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/news/${r.slug}`}
                  className="block p-5 transition-colors hover:bg-accent/50"
                >
                  <span className="mb-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-bold text-primary">
                      {r.category.title}
                    </span>
                    {r.publishedAt && (
                      <span>{formatPersianDate(new Date(r.publishedAt))}</span>
                    )}
                  </span>
                  <span className="block font-bold leading-8">{r.title}</span>
                  <span className="mt-1 line-clamp-1 block text-sm text-muted-foreground">
                    {r.excerpt}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
