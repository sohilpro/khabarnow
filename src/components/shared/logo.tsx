import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - صفحه اصلی`}
      className={cn("flex items-center gap-2.5", className)}
    >
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-lg shadow-primary/30">
        خ
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-black tracking-tight">
          {siteConfig.name}
        </span>
        <span className="mt-1 hidden text-[10px] text-muted-foreground sm:block">
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}