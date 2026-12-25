"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import type { ReviewItem } from "@/lib/cms";

export function ReviewsDirectory({ reviews }: { reviews: ReviewItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(reviews.map((r) => r.service)))],
    [reviews]
  );
  const [filter, setFilter] = useState("All");

  const visible = useMemo(() => {
    if (filter === "All") return reviews;
    return reviews.filter((r) => r.service === filter);
  }, [reviews, filter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter reviews by service">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium cursor-pointer ${
              filter === cat
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--bg-sand)] text-[var(--ink)] hover:bg-[var(--border-hairline)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((rev) => (
          <article
            key={rev.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-white p-6 space-y-4"
          >
            <div className="space-y-3">
              {rev.photo && (
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[var(--bg-sand)]">
                  <Image
                    src={rev.photo}
                    alt={`${rev.reviewer} session highlight`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[center_12%]"
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <div role="img" className="flex items-center gap-0.5 text-amber-500" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
                  ))}
                </div>
                <span>{rev.source}</span>
              </div>

              <blockquote className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
                “{rev.quote}”
              </blockquote>
            </div>

            <div className="pt-3 border-t border-[var(--border-hairline)] text-xs">
              <p className="font-semibold text-[var(--ink)]">{rev.reviewer}</p>
              <p className="text-[var(--ink-muted)]">
                {rev.location} • {rev.service}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
