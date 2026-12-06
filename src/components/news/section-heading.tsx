import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  href,
  className,
}: {
  id?: string;
  title: string;
  href?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex items-center justify-between gap-4", className)}>
      <h2 id={id} className="flex items-center gap-3 text-xl font-black sm:text-2xl">
        <span className="h-7 w-1.5 rounded-full bg-primary" aria-hidden />
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          مشاهده همه
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        </Link>
      )}
    </div>
  );
}