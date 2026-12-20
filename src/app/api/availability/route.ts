import { NextResponse } from "next/server";
import { getBookedDates } from "@/lib/cms";

export async function GET() {
  return NextResponse.json({ bookedDates: getBookedDates(), source: "cms" });
}
