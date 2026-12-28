import type { NextConfig } from "next";

// Two deploy targets:
//  • Vercel (default): full Next.js, image optimisation, /api/contact.
//  • GitHub Pages (STATIC_EXPORT=1): plain static files in /out. The contact
//    form falls back to the visitor's email app there.
const staticExport = process.env.STATIC_EXPORT === "1";

// Cache Components is intentionally off: every page here is static content
// read at build time, and keeping routes mounted in hidden <Activity> would
// keep WebGL contexts alive between pages.
const nextConfig: NextConfig = {
  ...(staticExport
    ? { output: "export" as const }
    : {
        // Media stays in the visitor's browser for a day; a changed file shows up after that.
        headers: async () => [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }],
      }),
  images: staticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"], qualities: [75, 90, 95], minimumCacheTTL: 86400, deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3200] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
