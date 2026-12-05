export const siteConfig = {
  name: "خبرنو",
  tagline: "خبر را تازه بخوانید",
  description:
    "خبرنو؛ آخرین اخبار سیاسی، اقتصادی، ورزشی، فناوری، فرهنگ و هنر، سلامت و جهان با طراحی مدرن و سریع.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "fa_IR",
  categories: [
    { slug: "politics", title: "سیاسی" },
    { slug: "economy", title: "اقتصادی" },
    { slug: "sports", title: "ورزشی" },
    { slug: "tech", title: "فناوری" },
    { slug: "culture", title: "فرهنگ و هنر" },
    { slug: "health", title: "سلامت" },
    { slug: "world", title: "جهان" },
  ],
} as const;

export type SiteCategory = (typeof siteConfig.categories)[number];