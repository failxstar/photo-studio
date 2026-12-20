import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = (await request.json()) as { email?: string };

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you! Our Tiruppur studio team has noted your request.",
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to process request. Please call +91 95979 73182." },
      { status: 500 }
    );
  }
}
