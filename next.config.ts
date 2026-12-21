import type { NextConfig } from "next";

// Cache Components is intentionally off: every page here is static content
// read at build time, and keeping routes mounted in hidden <Activity> would
// keep WebGL contexts and ScrollTriggers alive between pages.
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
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
