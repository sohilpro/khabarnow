import { BreakingTicker } from "@/components/layout/breaking-ticker";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getBreakingHeadlines } from "@/db/queries";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const headlines = await getBreakingHeadlines(8);
  const items = headlines.map((h) => ({
    title: h.title,
    href: `/news/${h.slug}`,
  }));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        پرش به محتوای اصلی
      </a>
      <SiteHeader />
      <BreakingTicker items={items} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}