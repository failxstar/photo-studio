import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGalleries, getGalleryBySlug } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { GalleryDetailView } from "@/components/GalleryDetailView";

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
  return {
    title: gallery.title,
    description: `${gallery.storyIntro} Photographed at ${gallery.venue}.`,
    openGraph: {
      images: [gallery.coverImage],
    },
  };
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <GalleryDetailView
        gallery={gallery}
        nextGallery={nextGallery}
        blurDataUrl={getBlurDataUrl()}
      />
    </>
  );
}
