import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Keep dev cache isolated from `next build` so warm dev restarts stay instant
  distDir: isDev ? ".next-dev" : ".next",
  images: {
    // Serve pre-optimized local WebP images directly in dev for instant page loads; keep full AVIF/WebP pipeline in production
    unoptimized: isDev,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
