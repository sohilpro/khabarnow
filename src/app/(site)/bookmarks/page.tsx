import type { Metadata } from "next";
import { BookmarksView } from "@/components/news/bookmarks-view";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "خبرهای ذخیره‌شده",
  robots: { index: false, follow: false },
};

export default function BookmarksPage() {
  return (
    <Container className="py-8 lg:py-12">
      <Breadcrumbs items={[{ title: "خبرهای ذخیره‌شده" }]} />
      <h1 className="mb-2 mt-6 text-3xl font-black">خبرهای ذخیره‌شده</h1>
      <p className="mb-10 text-sm text-muted-foreground">
        این فهرست فقط روی همین مرورگر نگهداری می‌شود.
      </p>
      <BookmarksView />
    </Container>
  );
}