import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { getReviews, getStudioConfig } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildBreadcrumbSchema, buildReviewsSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { GoogleReviewsWidget } from "@/components/GoogleReviewsWidget";
import { ReviewsDirectory } from "@/components/ReviewsDirectory";

export const metadata = pageMetadata({
  path: "/reviews",
  title: "Avis Studio Tiruppur Reviews | Weddings & Family Portraits",
  description:
    "Read what clients in Tiruppur, Coimbatore and Erode say about their wedding coverage, newborn sessions and album printing. Find Avis Studio on Google Maps.",
});

const HAPPY_CLIENT_FACES = [
  { src: "/images/ig-col-76.webp", alt: "Laughing monochrome newborn portrait at AVIS STUDIO" },
  { src: "/images/ig-col-92.webp", alt: "Peaceful sleeping newborn wrapped in red silk" },
  { src: "/images/ig-col-96.webp", alt: "Clean studio baby portrait in navy vest" },
  { src: "/images/ig-col-97.webp", alt: "Floral nest newborn milestone portrait at AVIS STUDIO" },
];

export default function ReviewsPage() {
  const studio = getStudioConfig();
  const reviews = getReviews();
  const blur = getBlurDataUrl();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Reviews", path: "/reviews" },
  ]);

  return (
    <div className="pt-28 pb-16 space-y-10">
      <JsonLd data={breadcrumb} />
      <JsonLd data={buildReviewsSchema(reviews, studio)} />
      <div className="container-editorial space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Verified Client Feedback
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Trusted by {studio.brand.clientsServed} Families Across Tamil Nadu
          </h1>
          <p className="text-base text-[var(--ink-muted)]">
            Filter verified Google Maps reviews covering weddings, kids &amp; baby shoots, albums, framing, and commercial portraits.
          </p>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {HAPPY_CLIENT_FACES.map((item) => (
            <div
              key={item.src}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL={blur}
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>

        <GoogleReviewsWidget
          rating={studio.brand.googleRating}
          reviewCount={studio.brand.googleReviewCount}
          reviewUrl={studio.brand.googleReviewUrl}
        />

        <ReviewsDirectory reviews={reviews} />

        <div className="rounded-2xl bg-[var(--primary)] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-semibold text-white">
              Ready to Check Your Date?
            </h2>
            <p className="text-sm text-white/80">
              {studio.brand.responsePromise}
            </p>
          </div>
          <Link href="/contact" className="btn-cta shrink-0">
            Check Date Availability
          </Link>
        </div>
      </div>
    </div>
  );
}
