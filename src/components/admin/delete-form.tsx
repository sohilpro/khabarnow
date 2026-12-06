"use client";

import { useActionState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import type { ActionState } from "@/actions/admin-articles";
import { Button } from "@/components/ui/button";

export function DeleteForm({
  action,
  id,
  label,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  id: number;
  label: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!window.confirm(`«${label}» حذف شود؟ این کار قابل بازگشت نیست.`)) {
          e.preventDefault();
        }
      }}
      className="inline-flex items-center gap-2"
    >
      <input type="hidden" name="id" value={id} />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        disabled={pending}
        aria-label={`حذف ${label}`}
        className="text-destructive hover:text-destructive"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
      </Button>
      {state?.message && <span className="text-xs text-destructive">{state.message}</span>}
    </form>
  );
}