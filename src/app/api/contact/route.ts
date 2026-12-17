import { NextResponse } from "next/server";

interface InquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  city?: string;
  venue?: string;
  guestCount?: string;
  budget?: string;
  message?: string;
  websiteTrap?: string;
  recaptchaToken?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    // 1. Honeypot check (bots fill hidden field)
    if (body.websiteTrap && body.websiteTrap.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (!body.name?.trim() || !body.phone?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    // 2. Optional Google reCAPTCHA v3 verification
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret && body.recaptchaToken) {
      const verifyRes = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: recaptchaSecret,
            response: body.recaptchaToken,
          }),
        }
      );
      const verifyData = (await verifyRes.json()) as {
        success?: boolean;
        score?: number;
      };
      if (!verifyData.success || (verifyData.score ?? 1) < 0.4) {
        return NextResponse.json(
          { error: "Spam verification failed. Please call +91 95979 73182." },
          { status: 403 }
        );
      }
    }

    // 3. Forward to Formspree if configured
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
    }

    // 4. Send instant studio notification + client auto-reply via Resend if configured
    const resendKey = process.env.RESEND_API_KEY;
    const ownerEmail =
      process.env.STUDIO_NOTIFICATION_EMAIL || "bookings@avisstudiotirupur.com";
    const fromEmail =
      process.env.STUDIO_NOTIFICATION_FROM ||
      "Avis Studio Tiruppur <bookings@avisstudiotirupur.com>";

    if (resendKey) {
      const ownerNotification = fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [ownerEmail],
          subject: `New Inquiry: ${body.eventType || "Photography"} (${body.eventDate || "Flexible"}) — ${body.name}`,
          text: [
            `New Lead from Avis Studio Website`,
            `Name: ${body.name}`,
            `Phone: ${body.phone}`,
            `Email: ${body.email}`,
            `Service: ${body.eventType || "-"}`,
            `Date: ${body.eventDate || "-"}`,
            `City: ${body.city || "-"}`,
            `Venue: ${body.venue || "-"}`,
            `Guests: ${body.guestCount || "-"}`,
            `Budget: ${body.budget || "-"}`,
            `Message: ${body.message || "-"}`,
          ].join("\n"),
        }),
      });

      const autoReply = fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [body.email],
          subject: "We received your inquiry — Avis Studio Tiruppur",
          text: [
            `Hi ${body.name},`,
            ``,
            `Thank you for reaching out to Avis Studio (Old 60 Feet Road, Kumar Nagar East, Tiruppur).`,
            `We have received your inquiry for ${body.eventType || "your session"} on ${body.eventDate || "your preferred date"}.`,
            ``,
            `Our team is checking date availability and will reply within 2 hours on weekdays (9 AM – 8 PM IST).`,
            `Need an immediate answer? Call or WhatsApp us on +91 95979 73182.`,
            ``,
            `Warmly,`,
            `Avis Studio Tiruppur`,
          ].join("\n"),
        }),
      });

      await Promise.allSettled([ownerNotification, autoReply]);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
