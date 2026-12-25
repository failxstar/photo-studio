import React from "react";
import { ExternalLink, Star } from "lucide-react";
import studio from "../../content/cms/studio.json";

export function GoogleReviewsWidget({
  rating,
  reviewCount,
  reviewUrl,
}: {
  rating: number;
  reviewCount: number;
  reviewUrl: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-white px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-sand)] font-display text-xl font-bold text-[var(--primary)]">
          G
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[var(--ink)]">{rating.toFixed(1)}</span>
            <div className="flex items-center text-amber-500" aria-label={`${rating} stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
              ))}
            </div>
            <span className="text-xs text-[var(--ink-muted)]">
              ({reviewCount} verified Google Reviews)
            </span>
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            AVIS STUDIO • 60 Feet Road, Kumar Nagar East, Tiruppur {studio.brand.address.postalCode}
          </p>
        </div>
      </div>

      <a
        href={reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg-sand)] no-underline"
      >
        View Reviews on Google Maps
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
