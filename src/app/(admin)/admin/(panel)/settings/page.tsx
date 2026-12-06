import { Suspense } from "react";
import { PasswordForm } from "@/components/admin/password-form";
import { Skeleton } from "@/components/ui/skeleton";
import { getAdminAccount } from "@/db/admin-queries";
import { requireAdmin } from "@/lib/auth";

export const metadata = { title: "تنظیمات" };

async function SettingsContent() {
  const session = await requireAdmin();
  const account = await getAdminAccount(session.adminId);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black">تنظیمات</h1>

      <div className="max-w-md rounded-2xl border bg-card p-6">
        <h2 className="mb-4 font-black">حساب کاربری</h2>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">نام</dt>
            <dd className="font-medium">{account?.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">ایمیل</dt>
            <dd dir="ltr" className="font-medium">{account?.email}</dd>
          </div>
        </dl>
      </div>

      <PasswordForm />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <SettingsContent />
    </Suspense>
  );
}