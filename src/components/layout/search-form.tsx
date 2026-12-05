import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchForm({ className }: { className?: string }) {
  return (
    <form action="/search" role="search" className={cn("relative", className)}>
      <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        name="q"
        type="search"
        placeholder="جستجو در اخبار…"
        aria-label="جستجو"
        className="h-9 rounded-full bg-muted/50 ps-9"
      />
    </form>
  );
}