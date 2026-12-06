import { normalizePersian } from "@/lib/persian";

/** اسلاگ فارسی‌پسند: حروف فارسی، لاتین، عدد و خط تیره */
export function slugify(input: string): string {
  return normalizePersian(input)
    .replace(/[\u060C\u061B\u061F\u066A-\u066D\u06D4]/g, "")
    .replace(/[^\u0600-\u06FFa-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

/** پارامتر URL ممکن است درصدی‌کدشده بیاید */
export function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}