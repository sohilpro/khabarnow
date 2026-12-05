import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PersianDate } from "@/components/shared/persian-date";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[120vh] max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center">
      <Badge>فاز ۲ با موفقیت اجرا شد</Badge>
      <h1 className="text-5xl font-extrabold tracking-tight">
        {siteConfig.name}
      </h1>
      <p className="text-lg text-muted-foreground">{siteConfig.tagline}</p>
      <div className="flex gap-3">
        <Button>شروع کنیم</Button>
        <Button variant="outline">مشاهده اخبار</Button>
      </div>
      <p className="min-h-5 text-sm text-muted-foreground">
        <Suspense fallback={null}>
          <PersianDate />
        </Suspense>
      </p>
    </div>
  );
}