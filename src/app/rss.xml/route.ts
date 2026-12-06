import { siteConfig } from "@/config/site";
import { getLatestArticles } from "@/db/queries";
import { absoluteUrl } from "@/lib/url";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export async function GET() {
  const items = await getLatestArticles(30);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(siteConfig.name)}</title>
<link>${absoluteUrl("/")}</link>
<description>${esc(siteConfig.description)}</description>
<language>fa</language>
<atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (a) => `<item>
<title>${esc(a.title)}</title>
<link>${absoluteUrl(`/news/${a.slug}`)}</link>
<guid isPermaLink="true">${absoluteUrl(`/news/${a.slug}`)}</guid>
${a.publishedAt ? `<pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>` : ""}
<category>${esc(a.category.title)}</category>
<description>${esc(a.excerpt)}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=600",
    },
  });
}