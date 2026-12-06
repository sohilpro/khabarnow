import { NextResponse, type NextRequest } from "next/server";
import { incrementViews } from "@/db/public-queries";
import { checkRateLimit } from "@/lib/rate-limit";

const empty = (status = 204) => new NextResponse(null, { status });

export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || /bot|crawl|spider|slurp|headless|preview/i.test(ua)) return empty();

  let slug = "";
  try {
    const body = (await request.json()) as { slug?: unknown };
    slug = typeof body.slug === "string" ? body.slug.slice(0, 160) : "";
  } catch {
    /* بدنه نامعتبر */
  }
  if (!slug) return empty(400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`v:${ip}:${slug}`, 1, 30 * 60 * 1000).ok) return empty();

  await incrementViews(slug);
  return empty();
}