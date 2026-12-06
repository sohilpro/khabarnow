import Link from "next/link";
import { Zap } from "lucide-react";
import { Container } from "@/components/shared/container";

type TickerItem = { title: string; href: string };

export function BreakingTicker({ items }: { items: TickerItem[] }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];

  return (
    <section data-site-chrome aria-label="اخبار فوری" className="border-b bg-card/50">
      <Container className="flex items-center gap-3 py-2">
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          <Zap className="size-3.5" aria-hidden />
          فوری
        </span>

        <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
          <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {loop.map((item, i) => (
              <li
                key={`${item.href}-${i}`}
                aria-hidden={i >= items.length}
                className="pe-10"
              >
                <Link
                  href={item.href}
                  tabIndex={i >= items.length ? -1 : undefined}
                  className="text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}