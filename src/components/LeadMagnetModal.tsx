"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const STORAGE_KEY = "avis_lead_magnet_seen_v1";

export function LeadMagnetModal({
  leadMagnet,
}: {
  leadMagnet: {
    title: string;
    subtitle: string;
    buttonText: string;
    badge: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }

    const triggerOnce = () => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY)) return;
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore storage restrictions
      }
      setOpen(true);
    };

    const onScroll = () => {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
      if (scrolled > 0.58) {
        triggerOnce();
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 4) triggerOnce();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, leadMagnet: "tiruppur-wedding-guide" }),
    });
    setSubmitted(true);
    trackEvent("lead_magnet_download", { guide: "tiruppur-wedding-guide" });
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-magnet-heading"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-6 sm:p-8 space-y-4">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close planning guide offer"
          className="absolute top-4 right-4 rounded-full p-2 hover:bg-[var(--bg-sand)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-block rounded-full bg-[var(--bg-sand)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
          {leadMagnet.badge}
        </span>

        <h2
          id="lead-magnet-heading"
          className="font-display text-3xl font-semibold text-[var(--ink)]"
        >
          {leadMagnet.title}
        </h2>

        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          {leadMagnet.subtitle}
        </p>

        {submitted ? (
          <div className="rounded-xl bg-white border border-[var(--border-hairline)] p-4 space-y-3">
            <p className="text-sm font-semibold text-[var(--primary)]">
              Your guide is ready! Check your inbox for the confirmation link, or preview our Tiruppur Cost Guide right now:
            </p>
            <Link
              href="/blog/wedding-photography-cost-tiruppur"
              onClick={() => setOpen(false)}
              className="btn-cta w-full text-center text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Open 2026 Price & Checklist Guide
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 pt-1">
            <label htmlFor="lead-magnet-email" className="sr-only">
              Your email address
            </label>
            <input
              id="lead-magnet-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-full border border-[var(--border-hairline)] bg-white px-4 py-3 text-sm"
            />
            <button type="submit" className="btn-cta w-full text-sm">
              {leadMagnet.buttonText}
            </button>
            <p className="text-[11px] text-center text-[var(--ink-muted)]">
              Zero spam. Double opt-in protected. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
