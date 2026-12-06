import type { Metadata } from "next";
import { NewsListing } from "@/components/news/listings";
import { WithParams } from "@/components/shared/with-params";

export const metadata: Metadata = {
  title: "آخرین اخبار",
  description: "تازه‌ترین اخبار سیاسی، اقتصادی، ورزشی، فناوری و فرهنگی در یک نگاه.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return <NewsListing page={1} />;
}