"use client";

export type ConversionEventName =
  | "cta_click"
  | "click_to_call"
  | "whatsapp_click"
  | "form_start"
  | "form_submit"
  | "quote_request"
  | "email_signup"
  | "gallery_view"
  | "chat_start"
  | "lead_magnet_download";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;
  try {
    const consent = window.localStorage.getItem("avis_cookie_consent");
    if (consent !== "accepted") return;

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, params);
    }
  } catch {
    // Never block UX on analytics failures
  }
}
