import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  return <AdminShell name={session.name}>{children}</AdminShell>;
}