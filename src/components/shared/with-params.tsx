import { Suspense, type ReactNode } from "react";
import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function PageFallback() {
  return (
    <Container className="py-10">
      <Skeleton className="mb-4 h-8 w-64" />
      <Skeleton className="mb-3 h-5 w-full max-w-2xl" />
      <Skeleton className="h-5 w-full max-w-xl" />
    </Container>
  );
}

async function Resolved<T>({
  params,
  children,
}: {
  params: Promise<T>;
  children: (value: T) => ReactNode;
}) {
  return <>{children(await params)}</>;
}

export function WithParams<T>({
  params,
  children,
  fallback,
}: {
  params: Promise<T>;
  children: (value: T) => ReactNode;
  fallback?: ReactNode;
}) {
  return (
    <Suspense fallback={fallback ?? <PageFallback />}>
      <Resolved params={params}>{children}</Resolved>
    </Suspense>
  );
}