import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGalleries, getGalleryBySlug } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildGallerySchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { GalleryDetailView } from "@/components/GalleryDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return getGalleries().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const gallery = getGalleryBySlug(slug);
  if (!gallery) return {};
  return pageMetadata({
    path: `/portfolio/${gallery.slug}`,
    title: `${gallery.title} | Avis Studio`,
    description: `${gallery.storyIntro} ${gallery.venue}.`,
    image: gallery.coverImage,
    imageAlt: gallery.coverAlt,
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getGalleries();
  const idx = all.findIndex((g) => g.slug === slug);
  if (idx === -1) notFound();

  const gallery = all[idx]!;
  const nextGallery = all[(idx + 1) % all.length]!;
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: gallery.coupleNames, path: `/portfolio/${gallery.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildGallerySchema(gallery)} />
      <GalleryDetailView
        gallery={gallery}
        nextGallery={nextGallery}
        blurDataUrl={getBlurDataUrl()}
      />
    </>
  );
}
