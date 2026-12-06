import { Suspense } from "react";
import { CategorySection } from "@/components/news/category-section";
import { HeroSection } from "@/components/news/hero-section";
import { LatestSection } from "@/components/news/latest-section";
import { NewsletterSection } from "@/components/news/newsletter-section";
import { SidebarSection } from "@/components/news/sidebar-section";
import {
  CategorySkeleton,
  GridSkeleton,
  HeroSkeleton,
  SidebarSkeleton,
} from "@/components/news/skeletons";
import { VideoSection } from "@/components/news/video-section";
import { Container } from "@/components/shared/container";

const homeCategories = ["economy", "tech", "sports", "culture"] as const;

export default function HomePage() {
  return (
    <div className="pb-20">
      <Container className="pt-6 lg:pt-8">
        <Suspense fallback={<HeroSkeleton />}>
          <HeroSection />
        </Suspense>
      </Container>

      <Container className="mt-14 grid gap-10 lg:grid-cols-[1fr_340px]">
        <Suspense fallback={<GridSkeleton />}>
          <LatestSection />
        </Suspense>
        <aside aria-label="سایدبار">
          <Suspense fallback={<SidebarSkeleton />}>
            <SidebarSection />
          </Suspense>
        </aside>
      </Container>

      <Container className="mt-16 flex flex-col gap-16">
        {homeCategories.slice(0, 2).map((slug) => (
          <Suspense key={slug} fallback={<CategorySkeleton />}>
            <CategorySection slug={slug} />
          </Suspense>
        ))}
      </Container>

      <div className="mt-20">
        <Suspense fallback={<div className="h-96 bg-zinc-950" />}>
          <VideoSection />
        </Suspense>
      </div>

      <Container className="mt-16 flex flex-col gap-16">
        {homeCategories.slice(2).map((slug) => (
          <Suspense key={slug} fallback={<CategorySkeleton />}>
            <CategorySection slug={slug} />
          </Suspense>
        ))}
      </Container>

      <div className="mt-20">
        <NewsletterSection />
      </div>
    </div>
  );
}