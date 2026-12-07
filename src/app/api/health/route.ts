import { NextResponse, connection } from "next/server";
import { db } from "@/db";

export async function GET() {
  await connection();
  try {
    await db.$client.execute("SELECT 1");
    return NextResponse.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
}