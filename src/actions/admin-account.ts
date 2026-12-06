"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export type PasswordState = { ok?: boolean; error?: string } | null;

export async function changePasswordAction(
  _prev: PasswordState,
  formData: FormData,
): Promise<PasswordState> {
  const session = await requireAdmin();

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  const limit = checkRateLimit(`pw:${session.adminId}`, 5, 15 * 60 * 1000);
  if (!limit.ok) return { error: "تعداد تلاش‌ها زیاد است. کمی بعد دوباره امتحان کنید." };

  if (next.length < 10) return { error: "رمز جدید باید حداقل ۱۰ کاراکتر باشد." };
  if (!/[A-Za-z]/.test(next) || !/\d/.test(next)) {
    return { error: "رمز جدید باید هم حرف انگلیسی و هم عدد داشته باشد." };
  }
  if (next !== confirm) return { error: "تکرار رمز جدید با آن یکسان نیست." };
  if (next === current) return { error: "رمز جدید باید با رمز فعلی فرق داشته باشد." };

  const [admin] = await db.select().from(admins).where(eq(admins.id, session.adminId)).limit(1);
  if (!admin || !(await bcrypt.compare(current, admin.passwordHash))) {
    return { error: "رمز فعلی اشتباه است." };
  }

  await db
    .update(admins)
    .set({ passwordHash: await bcrypt.hash(next, 12) })
    .where(eq(admins.id, admin.id));

  return { ok: true };
}