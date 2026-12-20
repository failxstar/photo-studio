import React from "react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";

export function StudioMapCard({
  directionsUrl,
  street,
  landmark,
  cityLine,
}: {
  directionsUrl: string;
  street: string;
  landmark: string;
  cityLine: string;
}) {
  return (
    <a
      href={directionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open AVIS STUDIO location in Google Maps: ${street}, ${cityLine}`}
      className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#f4f1ea] no-underline transition-shadow hover:shadow-md"
    >
      {/* Crisp Vector Road Map Visual (scales identically at 1x, 2x, 3x DPR) */}
      <div className="relative h-56 w-full overflow-hidden bg-[#ebe7dc]">
        <svg
          viewBox="0 0 400 224"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Soft city blocks */}
          <rect width="400" height="224" fill="#ece8de" />
          <rect x="24" y="18" width="94" height="58" rx="6" fill="#e2ddd0" />
          <rect x="138" y="18" width="112" height="58" rx="6" fill="#e2ddd0" />
          <rect x="272" y="18" width="104" height="58" rx="6" fill="#e2ddd0" />
          <rect x="24" y="96" width="94" height="52" rx="6" fill="#e2ddd0" />
          <rect x="138" y="96" width="112" height="52" rx="6" fill="#dfdfd2" />
          <rect x="272" y="96" width="104" height="52" rx="6" fill="#e2ddd0" />
          <rect x="24" y="168" width="130" height="40" rx="6" fill="#e2ddd0" />
          <rect x="174" y="168" width="202" height="40" rx="6" fill="#e2ddd0" />

          {/* Secondary streets */}
          <line x1="128" y1="0" x2="128" y2="224" stroke="#ffffff" strokeWidth="7" />
          <line x1="262" y1="0" x2="262" y2="224" stroke="#ffffff" strokeWidth="5" />
          <line x1="0" y1="158" x2="400" y2="158" stroke="#ffffff" strokeWidth="6" />

          {/* Primary 60 Feet Road arterial */}
          <path
            d="M 0 86 L 400 86"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 0 86 L 400 86"
            stroke="#e4b85f"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />

          {/* Neighborhood & Road Labels */}
          <text
            x="40"
            y="89"
            fill="#5c564c"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.2"
          >
            60 FEET ROAD
          </text>
          <text
            x="284"
            y="48"
            fill="#7a7469"
            fontSize="8"
            fontWeight="600"
          >
            Bishop School
          </text>
          <text
            x="38"
            y="126"
            fill="#7a7469"
            fontSize="8"
            fontWeight="600"
          >
            Kumar Nagar East
          </text>
        </svg>

        {/* Top-left Google Maps launch badge */}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1a73e8] shadow-sm border border-black/10 group-hover:bg-white">
          <span>Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </span>

        {/* Center Studio Pin */}
        <div className="absolute left-1/2 top-[39%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="mb-1.5 rounded-full bg-[#1a1816] px-3 py-1 text-[11px] font-semibold text-[#f6c453] shadow-md whitespace-nowrap border border-[#c8963e]/70">
            AVIS STUDIO
          </div>
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-cta)] text-white shadow-lg ring-4 ring-white/90 transition-transform group-hover:scale-110">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Bottom Address & Tap-to-Navigate Strip */}
      <div className="flex items-center justify-between gap-3 bg-white px-4 py-3.5 border-t border-[var(--border-hairline)]">
        <div className="min-w-0 space-y-0.5">
          <p className="text-xs font-semibold text-[var(--ink)] truncate">
            {landmark}
          </p>
          <p className="text-[11px] text-[var(--ink-muted)] truncate">
            {street} • {cityLine}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-[11px] font-semibold text-[#f6c453] shrink-0 group-hover:bg-black transition-colors">
          <Navigation className="h-3 w-3" aria-hidden="true" />
          Directions
        </span>
      </div>
    </a>
  );
}
