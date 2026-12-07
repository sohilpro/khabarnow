import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export const UPLOAD_ROOT = path.resolve(
  /*turbopackIgnore: true*/ process.env.UPLOAD_DIR ?? "./data/uploads",
);

const MAX_SIZE = 5 * 1024 * 1024;

function detectType(buf: Buffer): "jpg" | "png" | "gif" | "webp" | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (
    buf
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  )
    return "png";
  if (buf.subarray(0, 4).toString("ascii") === "GIF8") return "gif";
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  )
    return "webp";
  return null;
}

export async function saveUpload(file: File): Promise<string> {
  if (file.size === 0) throw new Error("فایل خالی است.");
  if (file.size > MAX_SIZE)
    throw new Error("حجم تصویر باید کمتر از ۵ مگابایت باشد.");

  const buf = Buffer.from(await file.arrayBuffer());
  const ext = detectType(buf);
  if (!ext) throw new Error("فقط تصاویر JPG، PNG، WebP و GIF مجاز است.");

  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, "0");
    const dir = path.join(/*turbopackIgnore: true*/ UPLOAD_ROOT, year, month);
  await fs.mkdir(dir, { recursive: true });

  const name = `${crypto.randomUUID()}.${ext}`;
  await fs.writeFile(path.join(dir, name), buf);
  return `/uploads/${year}/${month}/${name}`;
}
