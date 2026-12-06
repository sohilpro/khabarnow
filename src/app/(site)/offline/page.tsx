import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = {
  title: "آفلاین",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <Container className="flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-4 py-16 text-center">
      <WifiOff className="size-12 text-muted-foreground" aria-hidden />
      <h1 className="text-2xl font-black">اتصال اینترنت برقرار نیست</h1>
      <p className="text-sm leading-7 text-muted-foreground">
        این صفحه قبلاً دیده نشده و در حافظه دستگاه نیست. اتصال خود را بررسی کنید و دوباره تلاش کنید؛
        صفحه‌هایی که قبلاً باز کرده‌اید بدون اینترنت هم در دسترس هستند.
      </p>
    </Container>
  );
}