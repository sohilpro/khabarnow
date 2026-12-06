import { AdminShell } from "@/components/admin/admin-shell";
import { countPendingComments } from "@/db/admin-queries";
import { requireAdmin } from "@/lib/auth";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  const [session, pending] = await Promise.all([
    requireAdmin(),
    countPendingComments(),
  ]);
  return (
    <AdminShell name={session.name} pending={pending}>
      {children}
    </AdminShell>
  );
}