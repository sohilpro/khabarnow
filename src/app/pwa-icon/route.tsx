import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

const ALLOWED = [180, 192, 512];

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const requested = Number(params.get("size"));
  const size = ALLOWED.includes(requested) ? requested : 192;
  const maskable = params.get("maskable") === "1";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #ff7a59, #d9434f)",
          borderRadius: maskable ? 0 : Math.round(size * 0.22),
          color: "white",
          fontSize: Math.round(size * (maskable ? 0.46 : 0.6)),
          fontWeight: 800,
        }}
      >
        K
      </div>
    ),
    {
      width: size,
      height: size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}