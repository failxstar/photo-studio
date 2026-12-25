"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Expand, Play } from "lucide-react";
import media from "../../content/cms/portfolio-media.json";

const Lightbox = dynamic(() => import("./Lightbox").then((module) => module.Lightbox));

const PAGE_SIZE = 8;

export function PortfolioMedia({
  category,
  blurDataUrl,
  onOpen,
}: {
  category: string;
  blurDataUrl: string;
  onOpen?: () => void;
}) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<number | null>(null);
  const items = category === "All" ? media : media.filter((item) => item.category === category);
  if (!items.length) return null;

  return (
    <div className="space-y-5" data-portfolio-media="">
      <div className="animate-slide-fade grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {items.slice(0, limit).map((item, index) => (
          <button
            type="button"
            key={item.src}
            aria-label={`${item.video ? `Play reel (${item.duration})` : "View photo"}: ${item.alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              onOpen?.();
              setSelected(index);
            }}
            className="group relative aspect-[4/5] overflow-hidden bg-[var(--bg-stone)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 1023px) 50vw, (max-width: 1440px) 25vw, 340px"
              placeholder="blur"
              blurDataURL={blurDataUrl}
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />
            {item.video ? (
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-black/75 rounded-full px-3 py-1.5 text-xs tabular-nums font-medium text-white">
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                {item.duration}
              </span>
            ) : (
              <Expand className="absolute bottom-3 right-3 h-8 w-8 bg-black/65 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
      {limit < items.length && (
        <div className="text-center">
          <button type="button" className="btn-editorial-square" onClick={() => setLimit(limit + PAGE_SIZE)}>
            Show more ({items.length - limit} left)
          </button>
        </div>
      )}
      {selected !== null && (
        <Lightbox images={items} initialIndex={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
