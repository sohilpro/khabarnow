import { Container } from "@/components/shared/container";
import { HeroSkeleton } from "@/components/news/skeletons";

export default function Loading() {
  return (
    <Container className="py-8">
      <HeroSkeleton />
    </Container>
  );
}