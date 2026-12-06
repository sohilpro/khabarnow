import { getAllSubscribers } from "@/db/admin-queries";
import { getSession } from "@/lib/auth";

function cell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await getSession();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const rows = await getAllSubscribers();
  const csv =
    "\uFEFF" +
    [
      "email,subscribed_at",
      ...rows.map((r) => `${cell(r.email)},${r.createdAt.toISOString()}`),
    ].join("\r\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="subscribers.csv"',
      "Cache-Control": "no-store",
    },
  });
}