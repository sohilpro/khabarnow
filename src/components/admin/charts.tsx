import { formatPersianNumber } from "@/lib/persian";

type Item = { label: string; value: number };

export function HBarChart({ items }: { items: Item[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="space-y-4">
      {items.map((i) => (
        <li key={i.label}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span>{i.label}</span>
            <span className="text-muted-foreground">{formatPersianNumber(i.value)}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${(i.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ColumnChart({ items }: { items: Item[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex h-52 items-end gap-2">
      {items.map((i) => (
        <div key={i.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-xs text-muted-foreground">{formatPersianNumber(i.value)}</span>
          <div
            className="w-full max-w-9 rounded-t-md bg-primary/80"
            style={{ height: `${Math.max(6, Math.round((i.value / max) * 130))}px` }}
          />
          <span className="text-[10px] text-muted-foreground">{i.label}</span>
        </div>
      ))}
    </div>
  );
}