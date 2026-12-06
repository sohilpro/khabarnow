"use server";

import { eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import type { ActionState } from "@/actions/admin-articles";
import { db } from "@/db";
import { comments } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function setCommentStatusAction(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const raw = String(formData.get("status"));
  const status = raw === "approved" || raw === "rejected" || raw === "pending" ? raw : null;
  if (!status) return;

  const [row] = await db
    .select({ articleId: comments.articleId })
    .from(comments)
    .where(eq(comments.id, id))
    .limit(1);
  if (!row) return;

  await db.update(comments).set({ status }).where(eq(comments.id, id));
  updateTag(`comments:${row.articleId}`);
  revalidatePath("/admin", "layout");
}

export async function deleteCommentAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const [row] = await db
    .select({ articleId: comments.articleId })
    .from(comments)
    .where(eq(comments.id, id))
    .limit(1);
  if (!row) return { message: "نظر پیدا نشد." };

  await db.delete(comments).where(eq(comments.id, id));
  updateTag(`comments:${row.articleId}`);
  revalidatePath("/admin", "layout");
  return null;
}