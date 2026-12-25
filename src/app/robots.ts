import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/schema";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Let crawlers read the noindex directive on the confirmation page.
        disallow: ["/api/"],
      },
    ],
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/video-sitemap.xml`],
  };
}
