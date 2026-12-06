import { NextResponse, type NextRequest } from "next/server";
import { getArticlesBySlugs } from "@/db/public-queries";
import { safeDecode } from "@/lib/slug";

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("slugs") ?? "";
  const slugs = raw
    .split(",")
    .map((s) => safeDecode(s.trim()))
    .filter(Boolean)
    .slice(0, 50);

  const rows = await getArticlesBySlugs(slugs);
  const results = slugs
    .map((slug) => rows.find((r) => r.slug === slug))
    .filter((r) => r !== undefined);

  return NextResponse.json({ results }, { headers: { "Cache-Control": "no-store" } });
}