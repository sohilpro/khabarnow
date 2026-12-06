import Link from "next/link";
import { Play } from "lucide-react";
import { ArticleCover } from "@/components/news/article-cover";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { getArticlesByCategory } from "@/db/queries";
import { toPersianDigits } from "@/lib/persian";

export async function VideoSection() {
  const items = await getArticlesByCategory("culture", 4);
  if (items.length === 0) return null;

  const [lead, ...rest] = items;

  return (
    <section
      aria-labelledby="videos"
      className="bg-zinc-950 py-14 text-zinc-50"
    >
      <Container>
        <div className="mb-8 flex items-center gap-3">
          <span className="h-7 w-1.5 rounded-full bg-primary" aria-hidden />
          <h2 id="videos" className="text-xl font-black sm:text-2xl">
            ویدیو و گزارش تصویری
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <Link
              href={`/news/${lead.slug}`}
              className="group relative block aspect-video overflow-hidden rounded-3xl"
            >
              <ArticleCover
                src={lead.coverImage}
                alt={lead.coverAlt}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 transition-transform duration-300 group-hover:scale-110 sm:size-20">
                <Play className="size-7 fill-current" aria-hidden />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-6 text-lg font-black leading-8 sm:text-2xl">
                {lead.title}
              </span>
            </Link>
          </Reveal>

          <ul className="flex flex-col gap-4">
            {rest.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <li>
                  <Link
                    href={`/news/${a.slug}`}
                    className="group flex gap-4 rounded-2xl bg-white/5 p-3 transition-colors hover:bg-white/10"
                  >
                    <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded-xl">
                      <ArticleCover
                        src={a.coverImage}
                        alt={a.coverAlt}
                        sizes="128px"
                        className="absolute inset-0"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-black/30">
                        <Play className="size-6 fill-white text-white" aria-hidden />
                      </span>
                    </span>
                    <span className="flex min-w-0 flex-col justify-center gap-1">
                      <span className="line-clamp-2 text-sm font-bold leading-7">
                        {a.title}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {toPersianDigits(a.readingTime + 1)}:۰۰
                      </span>
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}