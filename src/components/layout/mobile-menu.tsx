"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { SearchForm } from "@/components/layout/search-form";
import type { NavLink } from "@/lib/nav";
import { safeDecode } from "@/lib/slug";
import { cn } from "@/lib/utils";

export function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = safeDecode(usePathname());

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] gap-6 p-5">
        <SheetHeader className="p-0">
          <SheetTitle className="sr-only">منوی سایت</SheetTitle>
          <SheetDescription className="sr-only">
            دسترسی به دسته‌بندی‌ها و جستجو
          </SheetDescription>
          <Logo />
        </SheetHeader>

        <SearchForm />

        <nav aria-label="منوی موبایل" className="flex flex-col gap-1">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
                  active ? "bg-primary/10 text-primary" : "text-foreground/80",
                )}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
