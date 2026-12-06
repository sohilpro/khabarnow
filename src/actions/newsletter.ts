"use server";

import { db } from "@/db";
import { subscribers } from "@/db/schema";

export type NewsletterState = { ok: boolean; message: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function subscribeAction(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, message: "لطفاً یک ایمیل معتبر وارد کنید." };
  }

  try {
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return { ok: true, message: "عضویت شما ثبت شد. ممنون که با ما هستید!" };
  } catch {
    return { ok: false, message: "مشکلی پیش آمد. لطفاً دوباره تلاش کنید." };
  }
}