export const PAGE_SIZE = 12;

export function parsePage(value: string): number | null {
  if (!/^\d{1,4}$/.test(value)) return null;
  const n = Number(value);
  return n >= 1 ? n : null;
}

export const totalPagesOf = (total: number) =>
  Math.max(1, Math.ceil(total / PAGE_SIZE));

export const pageHref = (basePath: string, n: number) =>
  n <= 1 ? basePath : `${basePath}/page/${n}`;