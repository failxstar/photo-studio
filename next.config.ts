import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Keep dev cache isolated from `next build` so warm dev restarts stay instant
  distDir: isDev ? ".next-dev" : ".next",
  poweredByHeader: false,
  async redirects() {
    return [
      ...["www.avisstudio.in", "photo-studio-three-gray.vercel.app", "photo-studio-iiu9.vercel.app"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
        destination: "https://avisstudio.in/:path*",
        permanent: true as const,
      })),
      {
        source: "/weddings/:slug",
        destination: "/portfolio/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  images: {
    // Serve pre-optimized local WebP images directly in dev for instant page loads; keep full AVIF/WebP pipeline in production
    unoptimized: isDev,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1600],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
