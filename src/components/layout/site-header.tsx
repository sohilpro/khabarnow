import Link from "next/link";
import { Suspense } from "react";
import { Menu, Rss, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { PersianDate } from "@/components/shared/persian-date";
import { MainNav } from "@/components/layout/main-nav";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchForm } from "@/components/layout/search-form";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getCategories } from "@/db/queries";
import { buildNavLinks } from "@/lib/nav";
import { BookmarksLink } from "@/components/layout/bookmarks-link";

export async function SiteHeader() {
  const links = buildNavLinks(await getCategories());
  return (
    <header data-site-chrome className="contents">
      <div className="hidden border-b bg-muted/40 text-xs text-muted-foreground md:block">
        <Container className="flex h-9 items-center justify-between">
          <Suspense fallback={null}>
            <PersianDate />
          </Suspense>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-foreground">
              درباره ما
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              تماس با ما
            </Link>
            <Link
              href="/rss.xml"
              className="flex items-center gap-1 hover:text-foreground"
            >
              <Rss className="size-3.5" aria-hidden /> RSS
            </Link>
          </div>
        </Container>
      </div>

      <div className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <Container className="flex h-16 items-center gap-3">
          <Suspense
            fallback={
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="باز کردن منو"
                disabled
              >
                <Menu className="size-5" />
              </Button>
            }
          >
            <MobileMenu links={links} />
          </Suspense>
          <Logo />

          <Suspense fallback={<div className="hidden h-9 flex-1 lg:block" />}>
            <MainNav links={links} className="ms-4 hidden flex-1 g:flex" />
          </Suspense>

          <div className="ms-auto flex items-center gap-1 lg:ms-0">
            <SearchForm className="hidden w-52 xl:block" />
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="xl:hidden"
              aria-label="جستجو"
            >
              <Link href="/search">
                <Search className="size-5" />
              </Link>
            </Button>
            <BookmarksLink />
            <ThemeToggle />
          </div>
        </Container>
      </div>
    </header>
  );
}
