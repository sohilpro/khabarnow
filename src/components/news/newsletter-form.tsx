"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { subscribeAction, type NewsletterState } from "@/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState<NewsletterState, FormData>(
    subscribeAction,
    null,
  );

  return (
    <form action={formAction} className="w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          name="email"
          type="email"
          required
          dir="ltr"
          placeholder="email@example.com"
          aria-label="ایمیل"
          className="h-11 rounded-full bg-background px-5 text-start"
        />
        <Button type="submit" size="lg" disabled={pending} className="h-11 rounded-full px-6">
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Send className="size-4 -scale-x-100" />
          )}
          عضویت
        </Button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 flex min-h-5 items-center gap-1.5 text-sm ${
          state?.ok ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"
        }`}
      >
        {state?.ok && <CheckCircle2 className="size-4" aria-hidden />}
        {state?.message}
      </p>
    </form>
  );
}