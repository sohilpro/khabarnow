import type { NextConfig } from "next";

const libsqlFiles = [
  "./node_modules/@libsql/**/*",
  "./node_modules/libsql/**/*",
  "./node_modules/@neon-rs/**/*",
  "./node_modules/detect-libc/**/*",
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  serverExternalPackages: ["@libsql/client", "libsql"],
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // libsql باینری پلتفرم را به‌صورت پویا require می‌کند و ردیاب Next آن را نمی‌بیند
  outputFileTracingIncludes: {
    "/": libsqlFiles,
    "/**/*": libsqlFiles,
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
