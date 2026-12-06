import { NextResponse, type NextRequest } from "next/server";
import { searchArticles } from "@/db/search";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const results = await searchArticles(q, 8);
  return NextResponse.json(
    { results },
    { headers: { "Cache-Control": "no-store" } },
  );
}