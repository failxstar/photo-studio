"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function QuickChatWidget({
  whatsappNumber,
  phoneDisplay,
}: {
  whatsappNumber: string;
  phoneDisplay: string;
}) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next) trackEvent("chat_start", { source: "floating_widget" });
  }

  async function handleQuickSend(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || !contact.trim()) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Quick Chat Visitor",
          phone: contact,
          email: contact.includes("@") ? contact : "quickchat@avisstudio.in",
          eventType: "Quick Question",
          eventDate: "Not specified",
          city: "Tiruppur",
          message: question,
        }),
      });
      setSent(true);
    } catch {
      setSent(true);
    }
  }

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Avis Studio Tiruppur, I would like to check availability and package pricing."
  )}`;

  return (
    <div className="hidden md:block fixed bottom-6 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Quick studio message"
          className="mb-3 w-[320px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[var(--border-hairline)] bg-white p-4 shadow-xl space-y-3"
        >
          <div className="flex items-start justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
            <div>
              <p className="font-display text-xl font-semibold text-[var(--ink)]">
                Ask Avis Studio
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Open all 7 days • Call {phoneDisplay} to confirm
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick chat"
              className="rounded-full p-1 hover:bg-[var(--bg-sand)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "chat_widget" })}
            className="flex items-center justify-center gap-2 w-full rounded-full bg-[var(--primary)] py-2.5 text-xs font-semibold text-white no-underline hover:bg-[var(--primary-hover)]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat Instantly on WhatsApp
          </a>

          {sent ? (
            <div className="rounded-xl bg-[var(--bg-sand)] p-3 text-xs text-[var(--ink)] space-y-1">
              <p className="font-semibold">Message received!</p>
              <p>Our Kumar Nagar studio desk will reach out shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleQuickSend} className="space-y-2 pt-1">
              <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                Or leave an after-hours message:
              </p>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Your phone or email"
                aria-label="Your phone or email"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Event date, portrait inquiry, or photo editing question..."
                aria-label="Your question"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2 text-xs"
              />
              <div className="flex items-center justify-between gap-2">
                <Link href="/contact" className="text-[11px] text-[var(--primary)] underline">
                  Full booking form
                </Link>
                <button type="submit" className="btn-cta py-1.5 px-3.5 text-xs">
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Send
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label="Chat or message Avis Studio"
        title="Ask / WhatsApp AVIS STUDIO"
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white border border-[#f6c453]/45 shadow-lg transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5 text-[#f6c453]" aria-hidden="true" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-[#161514] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          WhatsApp / Quick Ask
        </span>
      </button>
    </div>
  );
}
