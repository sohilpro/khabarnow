"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleBookmark, useBookmarks } from "@/lib/bookmarks";

export function BookmarkButton({ slug }: { slug: string }) {
  const saved = useBookmarks().includes(slug);

  return (
    <Button
      type="button"
      variant={saved ? "default" : "outline"}
      size="sm"
      className="rounded-full"
      aria-pressed={saved}
      onClick={() => toggleBookmark(slug)}
    >
      {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
      {saved ? "ذخیره شد" : "ذخیره خبر"}
    </Button>
  );
}