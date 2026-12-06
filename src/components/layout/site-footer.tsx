import Link from "next/link";
import { Mail, Rss } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { PersianYear } from "@/components/shared/persian-date";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import { getCategories } from "@/db/queries";
import { InstallButton } from "@/components/layout/install-button";

const usefulLinks = [
  { href: "/about", title: "درباره ما" },
  { href: "/contact", title: "تماس با ما" },
  { href: "/privacy", title: "حریم خصوصی" },
  { href: "/terms", title: "قوانین و مقررات" },
];

export async function SiteFooter() {
  const categories = await getCategories();
  return (
    <footer data-site-chrome className="mt-20 border-t bg-card/40">
      <Container className="grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="mt-5 flex gap-2">
            <Link
              href="/rss.xml"
              aria-label="خوراک RSS"
              className="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Rss className="size-4" />
            </Link>
            <Link
              href="/contact"
              aria-label="ارتباط با ما"
              className="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="size-4" />
            </Link>
            <InstallButton />
          </div>
        </div>

        <nav aria-label="دسته‌بندی‌ها">
          <h3 className="mb-4 text-sm font-bold">دسته‌بندی‌ها</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/category/${c.slug}`}
                  className="transition-colors hover:text-primary"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="پیوندهای مفید">
          <h3 className="mb-4 text-sm font-bold">پیوندهای مفید</h3>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {usefulLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="transition-colors hover:text-primary"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Separator />

      <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
        <p>
          © <PersianYear /> {siteConfig.name}؛ تمامی حقوق محفوظ است.
        </p>
        <p>ساخته‌شده با Next.js و Tailwind CSS</p>
      </Container>
    </footer>
  );
}
