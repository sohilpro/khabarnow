"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/lib/bookmarks";
import { toPersianDigits } from "@/lib/persian";

export function BookmarksLink() {
  const count = useBookmarks().length;

  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      aria-label={`خبرهای ذخیره‌شده${count ? ` (${toPersianDigits(count)})` : ""}`}
    >
      <Link href="/bookmarks" className="relative">
        <Bookmark className="size-5" />
        {count > 0 && (
          <span className="absolute -end-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
            {toPersianDigits(count)}
          </span>
        )}
      </Link>
    </Button>
  );
}