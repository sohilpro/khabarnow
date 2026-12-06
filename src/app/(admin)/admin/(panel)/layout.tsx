import { Suspense } from "react";
import { AdminGate } from "@/components/admin/admin-gate";
import { Skeleton } from "@/components/ui/skeleton";

export default function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense
      fallback={
        <div className="p-8">
          <Skeleton className="h-10 w-64" />
        </div>
      }
    >
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}