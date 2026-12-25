"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  Phone,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const EVENT_TYPES = [
  "Wedding Photography & Videography",
  "Engagement / Reception / Pre & Post-Wedding",
  "Puberty Ceremony / Baby Shower",
  "Studio, Kids, Newborn & Maternity",
  "Commercial, Garment, Textile & Industrial",
  "HD Albums, Photo Framing & Customized Gifts",
];

const BUDGET_RANGES = [
  "₹50,000 — Essential Wedding (50-Sheet Album)",
  "₹80,000 — Wedding + Candid (2 Albums)",
  "₹1,20,000 — Premium Wedding (Most Popular)",
  "₹1,80,000 — Grand Signature (Dual Crew + 3 Albums)",
  "Studio / Commercial / Printing Quote",
];

function getCalendarDays(year: number, monthIndex: number) {
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay();
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<{ iso: string; day: number } | null> = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    cells.push({ iso: `${year}-${mm}-${dd}`, day: d });
  }
  return cells;
}

export function BookingForm({
  phoneDisplay,
  phoneHref,
  responsePromise,
  whatsappNumber = "919597973182",
  web3formsKey = "",
}: {
  bookedDates?: string[];
  phoneDisplay: string;
  phoneHref: string;
  responsePromise: string;
  whatsappNumber?: string;
  web3formsKey?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPackage = searchParams.get("package") || "";
  const initialService = searchParams.get("service") || "";

  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [step, setStep] = useState(1);
  const [started, setStarted] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(initialService || EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [city, setCity] = useState("Tiruppur");
  const [venue, setVenue] = useState("");
  const [guestCount, setGuestCount] = useState("150–300 guests");
  const matchedInitialBudget = useMemo(() => {
    if (!initialPackage) return BUDGET_RANGES[2];
    return (
      BUDGET_RANGES.find((r) =>
        r.toLowerCase().includes(initialPackage.toLowerCase())
      ) || `Selected Package: ${initialPackage}`
    );
  }, [initialPackage]);

  const [budget, setBudget] = useState(matchedInitialBudget);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialService) setEventType(initialService);
    if (initialPackage) setBudget(matchedInitialBudget);
  }, [initialService, initialPackage, matchedInitialBudget]);

  const calendarCells = useMemo(
    () => getCalendarDays(calYear, calMonth),
    [calYear, calMonth]
  );

  const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  function markStarted() {
    if (!started) {
      setStarted(true);
      trackEvent("form_start", { form: "quick_booking" });
    }
  }

  function prevMonth() {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  }

  function buildWhatsAppUrl() {
    const lines = [
      "Hi AVIS STUDIO Tiruppur, please check availability:",
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service: ${eventType}`,
      `City: ${city || "Tiruppur"}`,
      `Date: ${eventDate || "Flexible / To be confirmed"}`,
      budget ? `Package: ${budget}` : null,
      venue.trim() ? `Venue: ${venue.trim()}` : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines)}`;
  }

  function goToStepTwo() {
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone / WhatsApp number to continue.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 1) {
      goToStepTwo();
      return;
    }

    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please share your name and phone number so we can reply.");
      return;
    }

    setSubmitting(true);
    const waUrl = buildWhatsAppUrl();
    try {
      // Open WhatsApp synchronously in user click context so browsers don't block it
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      // fallback link available on thank-you page
    }

    try {
      const payload = {
        eventType,
        eventDate: eventDate || "Flexible / To be decided",
        city,
        venue,
        guestCount,
        budget,
        name,
        phone,
        email: email.trim() || "booking@avisstudio.in",
        message,
        websiteTrap,
      };

      const activeKey =
        web3formsKey || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";

      const [apiRes, w3Res] = await Promise.all([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        activeKey && !websiteTrap.trim()
          ? (() => {
              const formData = new FormData();
              formData.append("access_key", activeKey);
              formData.append(
                "subject",
                `New Inquiry: ${eventType} (${payload.eventDate}) — ${name}`
              );
              formData.append("from_name", "AVIS STUDIO Website");
              formData.append("name", name);
              formData.append("phone", phone);
              formData.append("email", payload.email);
              formData.append("service", eventType);
              formData.append("date", payload.eventDate);
              formData.append("city", city);
              formData.append("venue", venue || "-");
              formData.append("guests", guestCount);
              formData.append("package", budget);
              formData.append("notes", message || "-");
              return fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
              })
                .then(async (r) => {
                  const json = (await r.json().catch(() => null)) as
                    | { success?: boolean }
                    | null;
                  return Boolean(r.ok && json?.success);
                })
                .catch(() => false);
            })()
          : Promise.resolve(false),
      ]);

      const data = (await apiRes.json()) as {
        ok?: boolean;
        emailSent?: boolean;
        error?: string;
      };
      if (!apiRes.ok) throw new Error(data.error || "Unable to submit inquiry.");

      const emailDelivered = Boolean(w3Res || data.emailSent);

      trackEvent("form_submit", {
        form: "quick_booking",
        event_type: eventType,
        city,
      });

      router.push(
        `/thank-you?name=${encodeURIComponent(name)}&service=${encodeURIComponent(eventType)}&emailSent=${emailDelivered ? "1" : "0"}`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry.");
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Step {step} of 2
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
            Check Date Availability & Request Quote
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-sand)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)]">
          <Clock className="h-3.5 w-3.5 text-[var(--accent-cta)]" aria-hidden="true" />
          <span>{responsePromise}</span>
        </div>
      </div>

      {/* 2-Step Progress */}
      <div role="group" className="grid grid-cols-2 gap-3" aria-label="Form progress">
        {["1. Name, Phone & Date", "2. Package & Details"].map((label, i) => {
          const num = i + 1;
          const active = num <= step;
          return (
            <div key={label} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  active ? "bg-[var(--primary)]" : "bg-[var(--border-hairline)]"
                }`}
              />
              <span className="block text-[11px] font-medium text-[var(--ink-muted)]">
                {label}
              </span>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" onFocus={markStarted}>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteTrap">Leave this empty</label>
          <input
            id="websiteTrap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteTrap}
            onChange={(e) => setWebsiteTrap(e.target.value)}
          />
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Karthik / Divya"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 95979 73182"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium mb-1.5">
                  Service / Event Type
                </label>
                <select
                  id="eventType"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                >
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-1.5">
                  City (Across Tamil Nadu)
                </label>
                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Tiruppur, Coimbatore, Erode, Chennai..."
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Interactive Availability Calendar */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                  <Calendar className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Select Date {eventDate ? `(${eventDate})` : "(Optional)"}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevMonth}
                    aria-label="Previous month"
                    className="rounded-full border border-[var(--border-hairline)] bg-white px-2.5 py-1 text-xs cursor-pointer"
                  >
                    Prev
                  </button>
                  <span className="text-xs font-semibold min-w-[100px] text-center">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={nextMonth}
                    aria-label="Next month"
                    className="rounded-full border border-[var(--border-hairline)] bg-white px-2.5 py-1 text-xs cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[var(--ink-muted)]">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((cell, idx) => {
                  if (!cell) return <div key={`empty-${idx}`} />;
                  const isSelected = eventDate === cell.iso;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      onClick={() => setEventDate(cell.iso)}
                      aria-label={`Select ${cell.iso}`}
                      className={`rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[var(--primary)] text-white"
                          : "bg-white hover:bg-[var(--bg-sand)] text-[var(--ink)] border border-[var(--border-hairline)]/60"
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-[var(--ink)]">
                Select Package / Budget
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BUDGET_RANGES.map((range) => {
                  const selected = budget === range;
                  return (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setBudget(range)}
                      className={`rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--primary)] bg-[var(--primary)]/5 font-semibold text-[var(--primary)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:bg-[var(--bg-sand)]"
                      }`}
                    >
                      {range}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="venue" className="block text-sm font-medium mb-1.5">
                  Mandapam / Venue (Optional)
                </label>
                <input
                  id="venue"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Greenfields or At Studio"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="guestCount" className="block text-sm font-medium mb-1.5">
                  Guest / Family Size
                </label>
                <select
                  id="guestCount"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                >
                  <option value="1–10 people (Studio / Portrait)">1–10 people (Studio / Portrait)</option>
                  <option value="50–150 guests (Intimate Ceremony)">50–150 guests (Intimate Ceremony)</option>
                  <option value="150–300 guests">150–300 guests</option>
                  <option value="300–600+ guests (Grand Wedding)">300–600+ guests (Grand Wedding)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  Email (Optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Short Note (Optional)
                </label>
                <input
                  id="message"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Morning muhurtham, reception, or album inquiry"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-800">
            {error}
          </p>
        )}

        {/* Quick WhatsApp + Step/Submit Actions (harmonious obsidian + gold, zero green) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
          <div className="flex items-center gap-3">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-outline py-2.5 px-5 text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <a
                href={phoneHref}
                onClick={() => trackEvent("click_to_call", { location: "booking_form" })}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {phoneDisplay}
              </a>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  location: "booking_form_direct",
                  step,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-black transition-colors no-underline"
            >
              <MessageCircle className="h-4 w-4 text-[#f6c453]" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>

            {step === 1 ? (
              <button
                key="btn-step-next"
                type="button"
                onClick={goToStepTwo}
                className="btn-cta py-2.5 px-6 text-sm"
              >
                Next: Package & Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                key="btn-step-submit"
                type="submit"
                disabled={submitting}
                className="btn-cta py-2.5 px-6 text-sm"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Sending Email & WhatsApp..." : "Send Email & WhatsApp"}
              </button>
            )}
          </div>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Open all 7 days • Call to confirm. We never share your phone number.
        </p>
      </form>
    </div>
  );
}
