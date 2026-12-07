import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { count, eq } from "drizzle-orm";
import { admins } from "./schema";

function dbFile(): string | null {
  const url = process.env.DATABASE_URL ?? "file:./data/khabarnow.db";
  return url.startsWith("file:")
    ? path.resolve(/*turbopackIgnore: true*/ url.slice("file:".length))
    : null;
}

/** اگر دیتابیس وجود نداشت، دیتابیس نمونه داخل ایمیج را کپی می‌کند. */
function restoreDemoDb() {
  const target = dbFile();
  const source = process.env.SEED_DB_PATH;
  if (!target || !source || !fs.existsSync(source)) return;
  if (fs.existsSync(target) && fs.statSync(target).size > 0) return;

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  console.log("[bootstrap] demo database restored");
}

async function ensureAdmin() {
  const { db } = await import("./index");
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  const [row] = await db.select({ value: count() }).from(admins);

  if (email && password) {
    if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      console.warn("[bootstrap] ADMIN_PASSWORD ضعیف است؛ ادمین ساخته نشد.");
      return;
    }
    const [existing] = await db
      .select({ id: admins.id })
      .from(admins)
      .where(eq(admins.email, email))
      .limit(1);

    if (!existing) {
      await db.insert(admins).values({
        email,
        name: process.env.ADMIN_NAME?.trim() || "مدیر سایت",
        passwordHash: await bcrypt.hash(password, 12),
      });
      console.log(`[bootstrap] admin created: ${email}`);
    }
    return;
  }

  if ((row?.value ?? 0) === 0) {
    console.warn("[bootstrap] هیچ ادمینی وجود ندارد؛ ADMIN_EMAIL و ADMIN_PASSWORD را تنظیم کنید.");
  }
}

export async function bootstrap() {
  if (process.env.NODE_ENV === "production") {
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 16 || secret === "change-me") {
      throw new Error("AUTH_SECRET تنظیم نشده یا ضعیف است (حداقل ۱۶ کاراکتر).");
    }
  }

  restoreDemoDb();

  const { runMigrations } = await import("./migrate");
  await runMigrations();
  await ensureAdmin();
}