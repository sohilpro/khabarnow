"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitCommentAction, type CommentState } from "@/actions/comments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function CommentForm({ articleId }: { articleId: number }) {
  const [state, action, pending] = useActionState<CommentState, FormData>(
    submitCommentAction,
    null,
  );
  const [name, setName] = useState("");
  const [body, setBody] = useState("");

  if (state?.ok) {
    return (
      <p role="status" className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="size-5 shrink-0" aria-hidden />
        نظر شما ثبت شد و پس از تأیید تحریریه نمایش داده می‌شود.
      </p>
    );
  }

  return (
    <form action={action} className="space-y-4 rounded-2xl border bg-card p-5">
      <input type="hidden" name="articleId" value={articleId} />
      <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
        <label>
          وب‌سایت
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Input
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="نام شما"
        aria-label="نام"
        maxLength={40}
        required
      />
      <Textarea
        name="body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="دیدگاه خود را بنویسید…"
        aria-label="متن نظر"
        rows={4}
        maxLength={1000}
        required
      />

      {state?.error && (
        <p role="alert" className="text-sm text-destructive">{state.error}</p>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">نظرات پس از تأیید منتشر می‌شوند.</p>
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 -scale-x-100" />}
          ارسال نظر
        </Button>
      </div>
    </form>
  );
}