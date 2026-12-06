"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/lib/nav";
import { safeDecode } from "@/lib/slug";
import { cn } from "@/lib/utils";

export function MainNav({
  links,
  className,
}: {
  links: NavLink[];
  className?: string;
}) {
  const pathname = safeDecode(usePathname());

  return (
    <nav aria-label="دسته‌بندی‌ها" className={cn("flex items-center gap-1", className)}>
      {links.map((link) => {
        const active =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
              active ? "bg-primary/10 text-primary" : "text-muted-foreground",
            )}
          >
            {link.title}
          </Link>
        );
      })}
    </nav>
  );
}