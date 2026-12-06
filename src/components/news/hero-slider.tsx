"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  categorySlug: string;
  categoryTitle: string;
  dateLabel: string;
  readingLabel: string;
};

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback(
    (n: number) => setIndex(((n % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearTimeout(id);
  }, [index, paused, count]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="اخبار ویژه"
      className="relative h-[420px] overflow-hidden rounded-3xl bg-muted lg:h-auto lg:min-h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.slug}
            aria-hidden={!active}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={s.coverImage}
              alt={s.coverAlt}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className={cn(
                "object-cover transition-transform duration-[7000ms] ease-out",
                active ? "scale-110" : "scale-100",
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6 pb-16 text-white sm:p-8 sm:pb-16">
              <Link
                href={`/category/${s.categorySlug}`}
                tabIndex={active ? 0 : -1}
                className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground"
              >
                {s.categoryTitle}
              </Link>
              <h2 className="max-w-3xl text-2xl font-black leading-[1.7] sm:text-3xl lg:text-4xl">
                <Link
                  href={`/news/${s.slug}`}
                  tabIndex={active ? 0 : -1}
                  className="transition-colors hover:text-primary-foreground/80"
                >
                  {s.title}
                </Link>
              </h2>
              <p className="line-clamp-2 hidden max-w-2xl text-sm leading-7 text-white/80 sm:block">
                {s.excerpt}
              </p>
              <div className="flex items-center gap-4 text-xs text-white/70">
                <span>{s.dateLabel}</span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden />
                  {s.readingLabel}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {count > 1 && (
        <>
          <div className="absolute bottom-5 start-6 z-10 flex items-center gap-2 sm:start-8">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`اسلاید ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-10 bg-primary" : "w-5 bg-white/40 hover:bg-white/70",
                )}
              />
            ))}
          </div>
          <div className="absolute bottom-4 end-6 z-10 flex gap-2 sm:end-8">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="اسلاید قبلی"
              className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30"
            >
              <ChevronRight className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="اسلاید بعدی"
              className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30"
            >
              <ChevronLeft className="size-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}