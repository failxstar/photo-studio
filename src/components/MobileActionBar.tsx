"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Phone, Plus, SquarePlay } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar({
  phoneDisplay,
}: {
  phoneHref?: string;
  phoneDisplay: string;
  whatsappNumber?: string;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isServices = pathname.startsWith("/services");
  const isPackages = pathname.startsWith("/pricing");
  const isGallery =
    pathname.startsWith("/portfolio") || pathname.startsWith("/weddings");
  const isContact = pathname.startsWith("/contact");

  const packageHref = isHome ? "#wedding-quotations" : "/pricing";

  function handlePackageClick(e: React.MouseEvent<HTMLAnchorElement>) {
    trackEvent("cta_click", { location: "mobile_dock_package" });
    if (isHome) {
      const target = document.getElementById("wedding-quotations");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  return (
    <div
      className="fixed bottom-[max(0.65rem,env(safe-area-inset-bottom))] inset-x-3 z-40 md:hidden pointer-events-none"
      role="region"
      aria-label="Mobile quick navigation"
    >
      <nav
        aria-label="Bottom mobile navigation"
        className="pointer-events-auto mx-auto max-w-md rounded-[28px] bg-[#161514]/95 backdrop-blur-lg border border-white/15 p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.45)] grid grid-cols-5 items-center gap-1"
      >
        <Link
          href="/"
          onClick={() => trackEvent("cta_click", { location: "mobile_dock_home" })}
          className={`flex flex-col items-center justify-center min-h-[54px] rounded-[22px] px-1 text-[11px] transition-colors no-underline ${
            isHome
              ? "bg-white/12 text-[#f6c453] font-medium"
              : "text-white/75 hover:text-white"
          }`}
          aria-current={isHome ? "page" : undefined}
        >
          <Home className="h-[19px] w-[19px] mb-0.5" strokeWidth={1.85} aria-hidden="true" />
          <span className="font-display tracking-wide leading-none">Home</span>
        </Link>

        <Link
          href="/services"
          onClick={() => trackEvent("cta_click", { location: "mobile_dock_services" })}
          className={`flex flex-col items-center justify-center min-h-[54px] rounded-[22px] px-1 text-[11px] transition-colors no-underline ${
            isServices
              ? "bg-white/12 text-[#f6c453] font-medium"
              : "text-white/75 hover:text-white"
          }`}
          aria-current={isServices ? "page" : undefined}
        >
          <LayoutGrid className="h-[19px] w-[19px] mb-0.5" strokeWidth={1.85} aria-hidden="true" />
          <span className="font-display tracking-wide leading-none">Services</span>
        </Link>

        <Link
          href={packageHref}
          onClick={handlePackageClick}
          className={`flex flex-col items-center justify-center min-h-[56px] rounded-[20px] px-1 text-[11px] font-medium transition-transform active:scale-95 no-underline bg-[#f6c453] text-[#161514] shadow-[0_6px_22px_rgba(246,196,83,0.42)] ${
            isPackages ? "ring-2 ring-white/80" : ""
          }`}
          aria-current={isPackages ? "page" : undefined}
          aria-label="View Wedding Packages"
        >
          <Plus className="h-5 w-5 mb-0.5 text-[#161514]" strokeWidth={2.3} aria-hidden="true" />
          <span className="font-display tracking-wide leading-none text-[#161514]">
            Package
          </span>
        </Link>

        <Link
          href="/portfolio"
          onClick={() => trackEvent("cta_click", { location: "mobile_dock_gallery" })}
          className={`flex flex-col items-center justify-center min-h-[54px] rounded-[22px] px-1 text-[11px] transition-colors no-underline ${
            isGallery
              ? "bg-white/12 text-[#f6c453] font-medium"
              : "text-white/75 hover:text-white"
          }`}
          aria-current={isGallery ? "page" : undefined}
        >
          <SquarePlay className="h-[19px] w-[19px] mb-0.5" strokeWidth={1.85} aria-hidden="true" />
          <span className="font-display tracking-wide leading-none">Gallery</span>
        </Link>

        <Link
          href="/contact"
          onClick={() => trackEvent("cta_click", { location: "mobile_dock_contact" })}
          className={`flex flex-col items-center justify-center min-h-[54px] rounded-[22px] px-1 text-[11px] transition-colors no-underline ${
            isContact
              ? "bg-white/12 text-[#f6c453] font-medium"
              : "text-white/75 hover:text-white"
          }`}
          aria-current={isContact ? "page" : undefined}
          aria-label={`Contact or call ${phoneDisplay}`}
        >
          <Phone className="h-[19px] w-[19px] mb-0.5" strokeWidth={1.85} aria-hidden="true" />
          <span className="font-display tracking-wide leading-none">Contact</span>
        </Link>
      </nav>
    </div>
  );
}
