"use client";

import { useActionState } from "react";
import { CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { changePasswordAction, type PasswordState } from "@/actions/admin-account";
import { Field } from "@/components/admin/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(
    changePasswordAction,
    null,
  );

  return (
    <form action={action} className="max-w-md space-y-5 rounded-2xl border bg-card p-6">
      <h2 className="font-black">تغییر رمز عبور</h2>

      <Field label="رمز فعلی" htmlFor="current">
        <Input id="current" name="current" type="password" dir="ltr" required autoComplete="current-password" className="text-start" />
      </Field>
      <Field label="رمز جدید" htmlFor="next" hint="حداقل ۱۰ کاراکتر، شامل حرف انگلیسی و عدد.">
        <Input id="next" name="next" type="password" dir="ltr" required minLength={10} autoComplete="new-password" className="text-start" />
      </Field>
      <Field label="تکرار رمز جدید" htmlFor="confirm">
        <Input id="confirm" name="confirm" type="password" dir="ltr" required autoComplete="new-password" className="text-start" />
      </Field>

      {state?.error && (
        <p role="alert" className="text-sm text-destructive">{state.error}</p>
      )}
      {state?.ok && (
        <p role="status" className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-4" aria-hidden /> رمز عبور با موفقیت تغییر کرد.
        </p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
        تغییر رمز
      </Button>
    </form>
  );
}