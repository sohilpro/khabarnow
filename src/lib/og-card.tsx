import { ImageResponse } from "next/og";

function hsl(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const hex = (x: number) =>
    Math.round(255 * x).toString(16).padStart(2, "0");
  return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`;
}

/**
 * عمداً بدون متن فارسی: Satori (موتور next/og) از RTL پشتیبانی نمی‌کند.
 * عنوان فارسی در تگ‌های og:title می‌آید.
 */
export function renderOgCard({ hue, label }: { hue: number; label: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          background: `linear-gradient(135deg, ${hsl(hue, 65, 18)}, ${hsl((hue + 45) % 360, 75, 42)})`,
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: -140,
            top: -140,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: -100,
            bottom: -160,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 28px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.18)",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 4,
            }}
          >
            {label}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, letterSpacing: -2 }}>
            KHABARNOW
          </div>
          <div style={{ display: "flex", fontSize: 34, opacity: 0.8, marginTop: 8 }}>
            Modern Persian News
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}