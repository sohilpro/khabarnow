import Link from "next/link";
import { SearchForm } from "@/components/layout/search-form";
import { Button } from "@/components/ui/button";

export function NotFoundView() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-5 px-4 py-16 text-center">
      <p className="text-8xl font-black text-primary/25">۴۰۴</p>
      <h1 className="text-2xl font-black">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
      <p className="text-sm leading-7 text-muted-foreground">
        ممکن است آدرس اشتباه باشد یا این خبر دیگر منتشر نشده باشد. می‌توانید در اخبار جستجو کنید.
      </p>
      <SearchForm className="w-full" />
      <Button asChild>
        <Link href="/">بازگشت به صفحه اصلی</Link>
      </Button>
    </div>
  );
}