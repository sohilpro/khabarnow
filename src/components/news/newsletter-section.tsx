import { Mail } from "lucide-react";
import { NewsletterForm } from "@/components/news/newsletter-form";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function NewsletterSection() {
  return (
    <section aria-labelledby="newsletter">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-card to-card p-8 sm:p-12">
            <div className="pointer-events-none absolute -start-16 -top-16 size-64 rounded-full bg-primary/20 blur-3xl" aria-hidden />
            <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-start">
              <div className="max-w-lg">
                <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground lg:mb-5">
                  <Mail className="size-6" aria-hidden />
                </span>
                <h2 id="newsletter" className="text-2xl font-black sm:text-3xl">
                  خلاصه مهم‌ترین اخبار، هر صبح در ایمیل شما
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  با عضویت در خبرنامه، گزیده خبرهای روز را بدون هیچ تبلیغی دریافت کنید.
                </p>
              </div>
              <NewsletterForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}