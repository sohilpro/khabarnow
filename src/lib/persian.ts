const CHAR_MAP: Record<string, string> = {
  "ك": "ک",
  "ي": "ی",
  "ى": "ی",
  "ة": "ه",
  "ۀ": "ه",
  "أ": "ا",
  "إ": "ا",
  "ؤ": "و",
};

/** یکسان‌سازی متن فارسی برای جستجو (ی/ک عربی، اعراب، ارقام، نیم‌فاصله) */
export function normalizePersian(input: string): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/[كيىةۀأإؤ]/g, (ch) => CHAR_MAP[ch] ?? ch)
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** زمان مطالعه به دقیقه (حدود ۱۸۰ کلمه در دقیقه) */
export function estimateReadingTime(html: string): number {
  const words = normalizePersian(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function formatPersianDate(
  date: Date | number,
  style: "short" | "medium" | "full" = "medium",
): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    dateStyle: style,
    timeZone: "Asia/Tehran",
  }).format(date);
}

export function formatPersianNumber(value: number): string {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export function formatPersianDateTime(date: Date | number): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Tehran",
  }).format(date);
}