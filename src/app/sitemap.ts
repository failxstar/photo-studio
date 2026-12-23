import type { MetadataRoute } from "next";
import {
  getBlogPosts,
  getGalleries,
  getLocations,
  getPricing,
  getServices,
} from "@/lib/cms";
import { getSiteUrl } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes = [
    "/",
    "/portfolio",
    "/services",
    "/pricing",
    "/about",
    "/reviews",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.85,
  }));

  const packageRoutes = getPricing().packages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const serviceRoutes = getServices().map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const locationRoutes = getLocations().map((l) => ({
    url: `${baseUrl}/areas/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const galleryRoutes = getGalleries().map((g) => ({
    url: `${baseUrl}/portfolio/${g.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = getBlogPosts().map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...packageRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...galleryRoutes,
    ...blogRoutes,
  ];
}
