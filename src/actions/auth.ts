"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { endSession, startSession } from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";

export type LoginState = { error?: string } | null;

// برای یکسان نگه داشتن زمان پاسخ وقتی ایمیل وجود ندارد
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "ایمیل و رمز عبور را وارد کنید." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${ip}:${email}`;

  const limit = checkRateLimit(key, 5, 15 * 60 * 1000);
  if (!limit.ok) {
    const minutes = Math.ceil(limit.retryAfterMs / 60000);
    return { error: `تعداد تلاش‌ها زیاد است. حدود ${minutes} دقیقه دیگر دوباره تلاش کنید.` };
  }

  const [admin] = await db.select().from(admins).where(eq(admins.email, email)).limit(1);
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH);

  if (!admin || !valid) return { error: "ایمیل یا رمز عبور اشتباه است." };

  resetRateLimit(key);
  await startSession({ adminId: admin.id, name: admin.name });
  redirect("/admin");
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}