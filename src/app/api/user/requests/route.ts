import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(
    {
      error:
        "Account-wide request history is unavailable until applicant accounts use persistent, contact-verified authentication. Track an individual request with its Request ID and registered mobile number at /track.",
    },
    { status: 503 }
  );
}
