import type { Metadata } from "next";
import Link from "next/link";
import { getReviews, getStudioConfig } from "@/lib/cms";
import { GoogleReviewsWidget } from "@/components/GoogleReviewsWidget";
import { ReviewsDirectory } from "@/components/ReviewsDirectory";

export const metadata: Metadata = {
  title: "Client Reviews & Google Ratings | Avis Studio Tiruppur",
  description:
    "Read verified 4.9★ Google reviews from wedding couples, families, and portrait clients in Tiruppur, Coimbatore, and Erode.",
};

export default function ReviewsPage() {
  const studio = getStudioConfig();
  const reviews = getReviews();

  return (
    <div className="pt-28 pb-16 space-y-10">
      <div className="container-editorial space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Verified Client Feedback
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            Trusted by {studio.brand.clientsServed} Families Across Tiruppur & Kongu Nadu
          </h1>
          <p className="text-base text-[var(--ink-muted)]">
            Filter client reviews by wedding, engagement, newborn, or photo restoration below.
          </p>
        </header>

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
