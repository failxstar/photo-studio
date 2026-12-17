"use client";

import React, { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function BlogShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-hairline)]">
      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        Share Guide:
      </span>
      <a
        href={whatsappShare}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[var(--border-hairline)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--bg-sand)] no-underline"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-white px-4 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--bg-sand)] cursor-pointer"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[var(--primary)]" /> : <Share2 className="h-3.5 w-3.5" />}
        {copied ? "Link Copied" : "Copy Link"}
      </button>
    </div>
  );
}
