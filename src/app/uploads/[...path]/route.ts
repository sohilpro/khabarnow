import fs from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { UPLOAD_ROOT } from "@/lib/upload";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: parts } = await params;
  const target = path.resolve(/*turbopackIgnore: true*/ UPLOAD_ROOT, ...parts);
  const type = TYPES[path.extname(target).toLowerCase()];

  if (!type || !target.startsWith(UPLOAD_ROOT + path.sep)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const data = await fs.readFile(/*turbopackIgnore: true*/ target);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
