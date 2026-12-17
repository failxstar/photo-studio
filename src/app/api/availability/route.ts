import { NextResponse } from "next/server";
import { getBookedDates } from "@/lib/cms";

export async function GET() {
  const cmsDates = getBookedDates();
  const icalUrl = process.env.GOOGLE_CALENDAR_ICAL_URL;

  if (!icalUrl) {
    return NextResponse.json({ bookedDates: cmsDates, source: "cms" });
  }

  try {
    const res = await fetch(icalUrl, { next: { revalidate: 1800 } });
    if (!res.ok) {
      return NextResponse.json({ bookedDates: cmsDates, source: "cms-fallback" });
    }
    const text = await res.text();
    const matches = Array.from(
      text.matchAll(/DTSTART(?:;VALUE=DATE)?:(\d{4})(\d{2})(\d{2})/g)
    );
    const icalDates = matches.map((m) => `${m[1]}-${m[2]}-${m[3]}`);
    return NextResponse.json({
      bookedDates: Array.from(new Set([...cmsDates, ...icalDates])),
      source: "cms+google-calendar",
    });
  } catch {
    return NextResponse.json({ bookedDates: cmsDates, source: "cms-fallback" });
  }
}
