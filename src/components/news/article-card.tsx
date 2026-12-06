import Link from "next/link";
import { Clock } from "lucide-react";
import { ArticleCover } from "@/components/news/article-cover";
import type { ArticleCard as ArticleCardData } from "@/db/queries";
import { formatPersianDate, toPersianDigits } from "@/lib/persian";
import { cn } from "@/lib/utils";

export function CategoryBadge({
  slug,
  title,
  className,
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  return (
    <Link
      href={`/category/${slug}`}
      className={cn(
        "relative z-20 inline-flex w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground",
        className,
      )}
    >
      {title}
    </Link>
  );
}

function Meta({
  article,
  className,
}: {
  article: ArticleCardData;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground",
        className,
      )}
    >
      {article.publishedAt && (
        <time dateTime={new Date(article.publishedAt).toISOString()}>
          {formatPersianDate(article.publishedAt)}
        </time>
      )}
      <span className="flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden />
        {toPersianDigits(article.readingTime)} دقیقه
      </span>
    </div>
  );
}

type Props = {
  article: ArticleCardData;
  variant?: "default" | "compact" | "overlay";
  size?: "md" | "lg";
  className?: string;
};

export function ArticleCard({
  article,
  variant = "default",
  size = "md",
  className,
}: Props) {
  const href = `/news/${article.slug}`;

  if (variant === "overlay") {
    return (
      <article
        className={cn(
          "group relative isolate overflow-hidden rounded-2xl bg-muted",
          className,
        )}
      >
        <ArticleCover
          src={article.coverImage}
          alt={article.coverAlt}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <Link href={href} aria-label={article.title} className="absolute inset-0 z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex flex-col items-start gap-2 p-5 text-white">
          <CategoryBadge
            slug={article.category.slug}
            title={article.category.title}
            className="pointer-events-auto bg-primary text-primary-foreground"
          />
          <h3
            className={cn(
              "line-clamp-3 font-black leading-[1.7]",
              size === "lg" ? "text-xl sm:text-2xl" : "text-base",
            )}
          >
            {article.title}
          </h3>
          <Meta article={article} className="text-white/70" />
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className={cn("group relative flex gap-4", className)}>
        <ArticleCover
          src={article.coverImage}
          alt={article.coverAlt}
          sizes="96px"
          className="size-24 shrink-0 rounded-xl"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Link
            href={`/category/${article.category.slug}`}
            className="relative z-20 w-fit text-xs font-bold text-primary hover:underline"
          >
            {article.category.title}
          </Link>
          <h3 className="line-clamp-2 text-sm font-bold leading-7">
            <Link
              href={href}
              className="transition-colors after:absolute after:inset-0 group-hover:text-primary"
            >
              {article.title}
            </Link>
          </h3>
          <Meta article={article} />
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5",
        className,
      )}
    >
      <ArticleCover
        src={article.coverImage}
        alt={article.coverAlt}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/10]"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <CategoryBadge
          slug={article.category.slug}
          title={article.category.title}
        />
        <h3 className="line-clamp-2 text-lg font-bold leading-8">
          <Link
            href={href}
            className="transition-colors after:absolute after:inset-0 group-hover:text-primary"
          >
            {article.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
          {article.excerpt}
        </p>
        <Meta article={article} className="mt-auto pt-1" />
      </div>
    </article>
  );
}