"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { StudioConfig } from "@/lib/cms";
import { trackEvent } from "@/lib/analytics";

const LEFT_LINKS = [
  { href: "/services/wedding-photography", label: "Weddings" },
  { href: "/services/portrait-studio-sessions", label: "Studio" },
  { href: "/services/commercial-industrial-photography", label: "Commercial" },
  { href: "/pricing", label: "Packages" },
];

const RIGHT_LINKS = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Journal" },
];

export function Header({ studio }: { studio: StudioConfig }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 160 && y > lastY.current + 8 && !mobileOpen) {
        setHidden(true);
      } else if (y < lastY.current - 8 || y < 90) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        overDarkHero
          ? "bg-black/90 text-white border-b border-white/10"
          : "bg-white/95 backdrop-blur-md text-[var(--ink)] border-b border-[var(--border-hairline)]"
      }`}
    >
      <div className="container-editorial flex h-16 md:h-24 items-center justify-between gap-3">
        {/* Left Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary left navigation">
          {LEFT_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={`font-label text-[11px] uppercase tracking-[0.18em] transition-colors no-underline ${
                  active
                    ? overDarkHero
                      ? "text-white underline underline-offset-8"
                      : "text-[var(--accent-cta)] underline underline-offset-8"
                    : overDarkHero
                      ? "text-white/85 hover:text-white"
                      : "text-[var(--ink)] hover:text-[var(--ink-muted)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Brand Mark with subtle logo emblem (min-w-0 prevents right-edge icon clipping on 320px-375px screens) */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 leading-none no-underline min-w-0 flex-1 lg:flex-initial"
          aria-label={`${studio.brand.name} Home`}
        >
          <span className="h-7 w-7 sm:h-9 sm:w-9 rounded-full overflow-hidden border border-[#f6c453]/45 bg-[#121213] shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avis-logo.webp"
              alt=""
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="min-w-0 flex flex-col items-start lg:items-center text-left lg:text-center">
            <span className="font-display text-base sm:text-2xl lg:text-3xl font-semibold tracking-wide uppercase truncate max-w-full">
              {studio.brand.name}
            </span>
            <span
              className={`font-label text-[6.5px] sm:text-[8.5px] lg:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.22em] mt-0.5 truncate max-w-full ${
                overDarkHero ? "text-white/75" : "text-[var(--ink-muted)]"
              }`}
            >
              Tiruppur • {studio.brand.tagline}
            </span>
          </span>
        </Link>

        {/* Right Navigation + Contact CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-6" aria-label="Primary right navigation">
            {RIGHT_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  className={`font-label text-[11px] uppercase tracking-[0.18em] transition-colors no-underline ${
                    active
                      ? overDarkHero
                        ? "text-white underline underline-offset-8"
                        : "text-[var(--accent-cta)] underline underline-offset-8"
                      : overDarkHero
                        ? "text-white/85 hover:text-white"
                        : "text-[var(--ink)] hover:text-[var(--ink-muted)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => trackEvent("cta_click", { location: "header" })}
            className={`font-label text-[11px] uppercase tracking-[0.18em] px-4 py-2 border transition-colors no-underline ${
              overDarkHero
                ? "border-white/70 text-white hover:bg-white hover:text-black"
                : "border-[var(--ink)] bg-[var(--ink)] text-white hover:bg-[var(--accent-cta)] hover:border-[var(--accent-cta)]"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile WhatsApp + Call + Drawer Toggle */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <a
            href={`https://wa.me/${studio.brand.whatsappNumber}?text=${encodeURIComponent(
              "Hi AVIS STUDIO Tiruppur, I would like to check availability and package pricing."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "mobile_header" })}
            aria-label="Message AVIS STUDIO on WhatsApp"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-current/25"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={studio.brand.phoneHref}
            onClick={() => trackEvent("click_to_call", { location: "mobile_header" })}
            aria-label={`Call ${studio.brand.phoneDisplay}`}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-current/25"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-current/25"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-nav-drawer"
        inert={!mobileOpen}
        className={`lg:hidden overflow-y-auto transition-all duration-300 bg-white text-[var(--ink)] border-b border-[var(--border-hairline)] ${
          mobileOpen ? "max-h-[calc(100dvh-4rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none overflow-hidden"
        }`}
      >
        <nav className="container-editorial py-5 flex flex-col gap-1" aria-label="Mobile navigation">
          {[...LEFT_LINKS, ...RIGHT_LINKS].map(
            (item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="py-3 font-label text-xs uppercase tracking-[0.18em] border-b border-[var(--border-hairline)]/60 no-underline text-[var(--ink)]"
              >
                {item.label}
              </Link>
            )
          )}
          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_click", { location: "mobile_menu" })}
              className="btn-cta w-full text-center"
            >
              Check Date Availability
            </Link>
            <a
              href={studio.brand.phoneHref}
              onClick={() => trackEvent("click_to_call", { location: "mobile_menu" })}
              className="btn-outline w-full text-center"
            >
              Call {studio.brand.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
