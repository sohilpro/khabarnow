import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { absoluteUrl } from "@/lib/url";
import { cn } from "@/lib/utils";

export type Crumb = { title: string; href?: string };

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  const all: Crumb[] = [{ title: "خانه", href: "/" }, ...items];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
      <nav aria-label="مسیر صفحه" className={cn("text-sm text-muted-foreground", className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={`${c.title}-${i}`} className="flex items-center gap-1.5">
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className="transition-colors hover:text-primary">
                  {c.title}
                </Link>
              ) : (
                <span aria-current="page" className="line-clamp-1 text-foreground/80">
                  {c.title}
                </span>
              )}
              {i < all.length - 1 && <ChevronLeft className="size-3.5" aria-hidden />}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}