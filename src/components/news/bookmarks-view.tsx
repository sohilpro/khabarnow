"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, X } from "lucide-react";
import { ArticleCard } from "@/components/news/article-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ArticleCard as ArticleCardData } from "@/db/queries";
import { toggleBookmark, useBookmarks } from "@/lib/bookmarks";

type ApiItem = Omit<ArticleCardData, "publishedAt"> & { publishedAt: string | null };

export function BookmarksView() {
  const slugs = useBookmarks();
  const key = slugs.join(",");
  const [data, setData] = useState<{ key: string; items: ArticleCardData[] } | null>(null);

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/bookmarks?slugs=${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((r) => r.json() as Promise<{ results: ApiItem[] }>)
      .then((d) =>
        setData({
          key,
          items: d.results.map((a) => ({
            ...a,
            publishedAt: a.publishedAt ? new Date(a.publishedAt) : null,
          })),
        }),
      )
      .catch(() => {});
    return () => controller.abort();
  }, [key]);

  if (slugs.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed p-12 text-center">
        <Bookmark className="size-10 text-muted-foreground" aria-hidden />
        <p className="text-muted-foreground">هنوز خبری ذخیره نکرده‌اید.</p>
        <Button asChild>
          <Link href="/news">مشاهده آخرین اخبار</Link>
        </Button>
      </div>
    );
  }

  const items = data?.key === key ? data.items.filter((a) => slugs.includes(a.slug)) : null;

  if (!items) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.slice(0, 6).map((s) => (
          <Skeleton key={s} className="h-72 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => (
        <div key={a.id} className="flex flex-col gap-2">
          <ArticleCard article={a} className="flex-1" />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="self-end text-muted-foreground"
            onClick={() => toggleBookmark(a.slug)}
          >
            <X className="size-4" /> حذف از ذخیره‌ها
          </Button>
        </div>
      ))}
    </div>
  );
}