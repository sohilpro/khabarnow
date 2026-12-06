"use client";

import { useEffect } from "react";
import { BookOpen, Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCALES, stepScale, updateReader, useReaderSettings } from "@/lib/reader";

export function ReaderControls() {
  const { on, scale } = useReaderSettings();

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--reader-scale", String(scale));
    if (on) root.dataset.reader = "on";
    else delete root.dataset.reader;
    return () => {
      root.style.removeProperty("--reader-scale");
      delete root.dataset.reader;
    };
  }, [on, scale]);

  useEffect(() => {
    if (!on) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") updateReader({ on: false });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on]);

  const index = SCALES.indexOf(scale);

  return (
    <>
      <Button
        type="button"
        variant={on ? "default" : "outline"}
        size="sm"
        className="rounded-full"
        aria-pressed={on}
        onClick={() => updateReader({ on: !on })}
      >
        <BookOpen className="size-4" /> حالت خواندن
      </Button>

      <div className="flex items-center gap-1 rounded-full border px-1" role="group" aria-label="اندازه متن">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8"
          aria-label="کوچک‌تر کردن متن"
          disabled={index <= 0}
          onClick={() => stepScale(-1)}
        >
          <Minus className="size-4" />
        </Button>
        <span className="text-xs text-muted-foreground">اندازه متن</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-8"
          aria-label="بزرگ‌تر کردن متن"
          disabled={index >= SCALES.length - 1}
          onClick={() => stepScale(1)}
        >
          <Plus className="size-4" />
        </Button>
      </div>

      {on && (
        <button
          type="button"
          onClick={() => updateReader({ on: false })}
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-xl"
        >
          <X className="size-4" /> خروج از حالت خواندن
        </button>
      )}
    </>
  );
}