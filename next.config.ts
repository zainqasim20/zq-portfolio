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
  ...(staticExport ? { output: "export" as const } : {}),
  images: staticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"], qualities: [75, 90, 95], deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3200] },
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
