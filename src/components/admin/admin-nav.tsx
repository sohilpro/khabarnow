"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FilePlus2,
  FolderTree,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Newspaper,
  Settings,
} from "lucide-react";
import { toPersianDigits } from "@/lib/persian";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", title: "داشبورد", icon: LayoutDashboard, exact: true },
  { href: "/admin/articles", title: "اخبار", icon: Newspaper, exact: false },
  { href: "/admin/articles/new", title: "خبر جدید", icon: FilePlus2, exact: true },
  { href: "/admin/comments", title: "نظرات", icon: MessageSquare, exact: false },
  { href: "/admin/categories", title: "دسته‌بندی‌ها", icon: FolderTree, exact: false },
  { href: "/admin/subscribers", title: "مشترکین", icon: Mail, exact: false },
  { href: "/admin/settings", title: "تنظیمات", icon: Settings, exact: true },
];

export function AdminNav({ pending }: { pending: number }) {
  const pathname = usePathname();

  return (
    <nav aria-label="منوی مدیریت" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:pb-0">
      {items.map(({ href, title, icon: Icon, exact }) => {
        const active = exact
          ? pathname === href
          : pathname.startsWith(href) &&
            !(href === "/admin/articles" && pathname === "/admin/articles/new");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon className="size-4.5" aria-hidden />
            {title}
            {href === "/admin/comments" && pending > 0 && (
              <span className="ms-auto rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
                {toPersianDigits(pending)}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}