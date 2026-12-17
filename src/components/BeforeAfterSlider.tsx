"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
}: {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [position, setPosition] = useState(52);

  return (
    <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] select-none aspect-[4/3]">
      {/* After Image (Full background) */}
      <Image
        src={afterImage}
        alt="Color-graded final portrait edited by Avis Studio Tiruppur"
        fill
        sizes="(max-width: 1024px) 100vw, 896px"
        className="object-cover object-top"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage}
          alt="Unedited RAW image before retouching and color correction"
          fill
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover object-top"
        />
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white">
        {afterLabel}
      </span>

      {/* Divider Line */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-sm pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--ink)] border border-[var(--border-hairline)] shadow-md">
          <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {/* Accessible Range Control */}
      <label htmlFor="before-after-range" className="sr-only">
        Compare original RAW photo and edited photo
      </label>
      <input
        id="before-after-range"
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 touch-pan-y"
      />
    </div>
  );
}
