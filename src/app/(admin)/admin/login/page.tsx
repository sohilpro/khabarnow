import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/shared/logo";

export const metadata: Metadata = { title: "ورود" };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-sm rounded-3xl border bg-card p-8 shadow-xl shadow-primary/5">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <Logo />
          <h1 className="text-lg font-black">ورود به پنل مدیریت</h1>
        </div>
        <LoginForm />
        {process.env.NODE_ENV !== "production" && (
          <p dir="ltr" className="mt-6 text-center text-xs text-muted-foreground">
            dev: admin@khabarnow.local / Admin@12345
          </p>
        )}
      </div>
    </div>
  );
}