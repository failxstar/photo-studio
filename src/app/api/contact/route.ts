import { NextResponse } from "next/server";
import studio from "../../../../content/cms/studio.json";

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
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    // Honeypot check (bots fill hidden field)
    if (body.websiteTrap && body.websiteTrap.trim().length > 0) {
      return NextResponse.json({ ok: true, emailSent: false });
    }

    if (!body.name?.trim() || !body.phone?.trim()) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    let emailSent = false;

    const summaryLines = [
      `New Inquiry from AVIS STUDIO Website`,
      `Name: ${body.name}`,
      `Phone / WhatsApp: ${body.phone}`,
      `Email: ${body.email || "-"}`,
      `Service: ${body.eventType || "-"}`,
      `Date: ${body.eventDate || "-"}`,
      `City: ${body.city || "-"}`,
      `Venue: ${body.venue || "-"}`,
      `Guests: ${body.guestCount || "-"}`,
      `Package: ${body.budget || "-"}`,
      `Notes: ${body.message || "-"}`,
    ].join("\n");

    // Optional Resend server-side email alert + auto-reply
    const resendKey = process.env.RESEND_API_KEY;
    const ownerEmail =
      process.env.STUDIO_NOTIFICATION_EMAIL || "bookings@avisstudio.in";
    const fromEmail =
      process.env.STUDIO_NOTIFICATION_FROM ||
      "AVIS STUDIO <bookings@avisstudio.in>";

    if (resendKey) {
      const sends: Promise<Response>[] = [
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [ownerEmail],
            subject: `New Inquiry: ${body.eventType || "Photography"} (${body.eventDate || "Flexible"}) — ${body.name}`,
            text: summaryLines,
          }),
        }),
      ];

      if (body.email && body.email.includes("@") && !body.email.endsWith("@avisstudio.in")) {
        sends.push(
          fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [body.email],
              subject: "We received your inquiry — AVIS STUDIO Tiruppur",
              text: [
                `Hi ${body.name},`,
                ``,
                `Thank you for contacting AVIS STUDIO (60 Feet Road, Kumar Nagar East, Tiruppur ${studio.brand.address.postalCode}).`,
                `We received your inquiry for ${body.eventType || "your session"} (${body.eventDate || "flexible date"}).`,
                ``,
                `Open all 7 days (9:30 AM – 8:30 PM). Call +91 95979 73182 or reply on WhatsApp to confirm your date.`,
                ``,
                `Warmly,`,
                `AVIS STUDIO Tiruppur`,
              ].join("\n"),
            }),
          })
        );
      }

      const results = await Promise.allSettled(sends);
      if (results.some((r) => r.status === "fulfilled" && r.value.ok)) {
        emailSent = true;
      }
    }

    return NextResponse.json({ ok: true, emailSent });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
