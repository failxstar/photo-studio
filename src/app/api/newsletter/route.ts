import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email, leadMagnet } = (await request.json()) as {
      email?: string;
      leadMagnet?: string;
    };

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Mailchimp Double Opt-in ("status": "pending")
    const mcKey = process.env.MAILCHIMP_API_KEY;
    const mcList = process.env.MAILCHIMP_AUDIENCE_ID;
    const mcPrefix = process.env.MAILCHIMP_SERVER_PREFIX || "us21";

    if (mcKey && mcList) {
      await fetch(
        `https://${mcPrefix}.api.mailchimp.com/3.0/lists/${mcList}/members`,
        {
          method: "POST",
          headers: {
            Authorization: `apikey ${mcKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email_address: email,
            status: "pending", // Triggers double opt-in confirmation email
            tags: leadMagnet ? [leadMagnet] : ["newsletter"],
          }),
        }
      );
    }

    // ConvertKit Double Opt-in
    const ckKey = process.env.CONVERTKIT_API_KEY;
    const ckForm = process.env.CONVERTKIT_FORM_ID;
    if (ckKey && ckForm) {
      await fetch(
        `https://api.convertkit.com/v3/forms/${ckForm}/subscribe`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: ckKey,
            email,
            tags: leadMagnet ? [leadMagnet] : [],
          }),
        }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Please confirm your email via the double opt-in link sent to your inbox.",
    });
  } catch {
    return NextResponse.json(
      { message: "Subscription failed. Please try again." },
      { status: 500 }
    );
  }
}
