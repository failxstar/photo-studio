import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Allow the booking fallback and the optional, consent-gated analytics providers.
// Next Image, inline CSS and progress indicators require inline styles.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'none'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://www.facebook.com https://*.clarity.ms https://c.bing.com",
  "connect-src 'self' https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms https://www.facebook.com https://connect.facebook.net https://c.bing.com",
  "frame-src https://www.googletagmanager.com",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  // Keep dev cache isolated from `next build` so warm dev restarts stay instant
  distDir: isDev ? ".next-dev" : ".next",
  poweredByHeader: false,
  experimental: {
    inlineCss: true,
    sri: { algorithm: "sha256" },
  },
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
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          ...(!isDev ? [
            { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          ] : []),
        ],
      },
      // The production build adds hashes after static generation. Keep the large
      // per-document script policies off of image, font and video responses.
      ...(!isDev ? [{
        source: "/((?!_next/|api/|images/|videos/|captions/|.*\\.).*)",
        headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy }],
      }] : []),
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
