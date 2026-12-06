export type NavLink = { href: string; title: string };

export function buildNavLinks(
  categories: { slug: string; title: string }[],
): NavLink[] {
  return [
    { href: "/", title: "خانه" },
    ...categories.map((c) => ({ href: `/category/${c.slug}`, title: c.title })),
  ];
}