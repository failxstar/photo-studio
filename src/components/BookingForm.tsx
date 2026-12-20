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
  "₹50,000 — Essential Wedding (Traditional + 50-Sheet Album)",
  "₹80,000 — Wedding + Candid (2 Albums + Post-Wedding)",
  "₹1,20,000 — Premium Wedding (Most Popular • 80-Sheet + Teaser)",
  "₹1,80,000 — Grand Signature (Dual Crew + Pre & Post + 120-Sheet)",
  "Studio Portrait / Commercial / Printing Quote",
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
  bookedDates: initialBookedDates,
  phoneDisplay,
  phoneHref,
  responsePromise,
}: {
  bookedDates: string[];
  phoneDisplay: string;
  phoneHref: string;
  responsePromise: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPackage = searchParams.get("package") || "";
  const initialService = searchParams.get("service") || "";

  const now = new Date();
  const [bookedDates, setBookedDates] = useState<string[]>(initialBookedDates);
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  const [step, setStep] = useState(1);
  const [started, setStarted] = useState(false);

  const [eventType, setEventType] = useState(initialService || EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [city, setCity] = useState("Tiruppur");
  const [venue, setVenue] = useState("");
  const [guestCount, setGuestCount] = useState("150–300 guests");
  const [budget, setBudget] = useState(
    initialPackage
      ? `Selected Package: ${initialPackage}`
      : BUDGET_RANGES[2]
  );

  useEffect(() => {
    if (initialService) setEventType(initialService);
    if (initialPackage) setBudget(`Selected Package: ${initialPackage}`);
  }, [initialService, initialPackage]);

  useEffect(() => {
    fetch("/api/availability")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { bookedDates?: string[] } | null) => {
        if (data?.bookedDates?.length) {
          setBookedDates(data.bookedDates);
        }
      })
      .catch(() => {});
  }, []);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState(""); // Honeypot field

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const bookedSet = useMemo(() => new Set(bookedDates), [bookedDates]);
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
      trackEvent("form_start", { form: "multi_step_booking" });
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError("Please share your name, phone number, and email so we can reply.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType,
          eventDate: eventDate || "Flexible / To be decided",
          city,
          venue,
          guestCount,
          budget,
          name,
          phone,
          email,
          message,
          websiteTrap,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "Unable to submit inquiry.");

      trackEvent("form_submit", {
        form: "multi_step_booking",
        event_type: eventType,
        city,
      });

      router.push(
        `/thank-you?name=${encodeURIComponent(name)}&service=${encodeURIComponent(eventType)}`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send inquiry.");
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Step {step} of 4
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

      {/* Step Progress */}
      <div className="grid grid-cols-4 gap-2" aria-label="Form progress">
        {["Event & Date", "Venue & Size", "Budget", "Your Details"].map((label, i) => {
          const num = i + 1;
          const active = num <= step;
          return (
            <div key={label} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  active ? "bg-[var(--primary)]" : "bg-[var(--border-hairline)]"
                }`}
              />
              <span className="hidden sm:block text-[11px] text-[var(--ink-muted)]">
                {num}. {label}
              </span>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" onFocus={markStarted}>
        {/* Honeypot anti-spam field */}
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

        {/* Step 1: Event Type, Location & Interactive Calendar */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium mb-1.5">
                  What are we photographing?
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
                  City / Service Area
                </label>
                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Tiruppur, Coimbatore, Chennai, Madurai, or anywhere in Tamil Nadu"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Interactive Availability Calendar */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                  <Calendar className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Select Event / Shoot Date {eventDate ? `(${eventDate})` : "(Optional)"}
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
                  <span className="text-xs font-semibold min-w-[110px] text-center">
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
                  const isBooked = bookedSet.has(cell.iso);
                  const isSelected = eventDate === cell.iso;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      disabled={isBooked}
                      onClick={() => setEventDate(cell.iso)}
                      aria-label={
                        isBooked
                          ? `${cell.iso} unavailable`
                          : `Select ${cell.iso}`
                      }
                      className={`rounded-lg py-2 text-xs font-medium transition-colors ${
                        isBooked
                          ? "bg-stone-200 text-stone-400 line-through cursor-not-allowed"
                          : isSelected
                            ? "bg-[var(--primary)] text-white cursor-pointer"
                            : "bg-white hover:bg-[var(--bg-sand)] text-[var(--ink)] border border-[var(--border-hairline)]/60 cursor-pointer"
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[var(--ink-muted)]">
                Crossed-out dates are already reserved. For urgent weekday studio shoots, call {phoneDisplay}.
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Venue & Guest Count */}
        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="venue" className="block text-sm font-medium mb-1.5">
                Mandapam / Venue Name (or &ldquo;At Avis Studio&rdquo;)
              </label>
              <input
                id="venue"
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g., Velan Hotel Greenfields or Studio"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="guestCount" className="block text-sm font-medium mb-1.5">
                Approximate Guest / Family Size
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
        )}

        {/* Step 3: Budget Range */}
        {step === 3 && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-[var(--ink)]">
              Estimated Photography / Editing Investment
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUDGET_RANGES.map((range) => {
                const selected = budget === range;
                return (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setBudget(range)}
                    className={`rounded-xl border p-4 text-left text-sm transition-colors cursor-pointer ${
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
        )}

        {/* Step 4: Contact Details */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Your Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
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
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                Email Address (for instant confirmation & brochure) *
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                Tell us about your ceremony timings, style, or editing needs
              </label>
              <textarea
                id="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Morning muhurtham, evening reception, candid + film, or studio portrait timing..."
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-800">
            {error}
          </p>
        )}

        {/* Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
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
              Prefer calling? {phoneDisplay}
            </a>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="btn-cta py-2.5 px-6 text-sm"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="btn-cta py-3 px-7 text-sm"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Sending Request..." : "Confirm & Request Quote"}
            </button>
          )}
        </div>

        <p className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Protected by spam filtering & instant auto-reply confirmation. We never share your phone number.
        </p>
      </form>
    </div>
  );
}
