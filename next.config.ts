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
        // Media links carry the file's fingerprint (?v=, lib/content.ts), so they are kept for a year; plain links for a day.
        headers: async () => [
          { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
          { source: "/media/:path*", has: [{ type: "query", key: "v" }], headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
        ],
        redirects: async () => [{ source: "/ai-lab", destination: "/motion#ai-lab", permanent: true }],
      }),
  images: staticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"], qualities: [75, 90, 95], minimumCacheTTL: 2678400 /* 31 days: Vercel's free plan converts about 5,000 images a month */, localPatterns: [{ pathname: "/media/**" }], deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3200] },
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
