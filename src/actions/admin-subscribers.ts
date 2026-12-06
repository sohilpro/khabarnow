"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import type { ActionState } from "@/actions/admin-articles";
import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";

export async function deleteSubscriberAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();
  const id = Number(formData.get("id"));
  await db.delete(subscribers).where(eq(subscribers.id, id));
  revalidatePath("/admin", "layout");
  return null;
}