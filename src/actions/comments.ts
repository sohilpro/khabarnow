"use server";

import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db";
import { articles, comments } from "@/db/schema";
import { checkRateLimit } from "@/lib/rate-limit";

export type CommentState = { ok?: boolean; error?: string } | null;

export async function submitCommentAction(
  _prev: CommentState,
  formData: FormData,
): Promise<CommentState> {
  // honeypot: ربات‌ها این فیلد پنهان را پر می‌کنند
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const articleId = Number(formData.get("articleId"));
  const name = String(formData.get("name") ?? "").trim().replace(/\s+/g, " ");
  const body = String(formData.get("body") ?? "").trim();

  if (name.length < 2 || name.length > 40) {
    return { error: "نام باید بین ۲ تا ۴۰ کاراکتر باشد." };
  }
  if (body.length < 5 || body.length > 1000) {
    return { error: "متن نظر باید بین ۵ تا ۱۰۰۰ کاراکتر باشد." };
  }
  if (/(https?:\/\/|www\.|\.(com|ir|net|org)\b)/i.test(`${name} ${body}`)) {
    return { error: "درج لینک در نظرات مجاز نیست." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`cm:${ip}`, 3, 10 * 60 * 1000).ok) {
    return { error: "تعداد نظرهای شما زیاد است. کمی بعد دوباره تلاش کنید." };
  }

  const [article] = await db
    .select({ id: articles.id })
    .from(articles)
    .where(and(eq(articles.id, articleId), eq(articles.status, "published")))
    .limit(1);
  if (!article) return { error: "خبر پیدا نشد." };

  await db.insert(comments).values({ articleId, name, body, status: "pending" });
  return { ok: true };
}