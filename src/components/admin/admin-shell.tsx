import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logoutAction } from "@/actions/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

export function AdminShell({
  name,
  pending,
  children,
}: {
  name: string;
  pending: number;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-e">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
            مدیریت
          </span>
        </div>
        <AdminNav pending={pending} />
        <div className="hidden flex-1 lg:block" />
        <div className="hidden flex-col gap-2 border-t p-4 lg:flex">
          <p className="truncate px-1 text-sm font-bold">{name}</p>
          <Button asChild variant="ghost" size="sm" className="justify-start">
            <Link href="/" target="_blank">
              <ExternalLink className="size-4" /> مشاهده سایت
            </Link>
          </Button>
          <form action={logoutAction}>
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="w-full justify-start text-destructive hover:text-destructive"
            >
              <LogOut className="size-4" /> خروج
            </Button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex items-center justify-between border-b bg-card px-4 py-2 lg:hidden">
          <span className="text-sm font-bold">{name}</span>
          <form action={logoutAction}>
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="text-destructive"
            >
              <LogOut className="size-4" /> خروج
            </Button>
          </form>
        </div>
        <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
