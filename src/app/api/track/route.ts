import { NextResponse } from "next/server";
import { trackSchema, normaliseMobile } from "@/lib/validation";
import { getRequestByIdAndMobile } from "@/lib/adminStore";

export const runtime = "nodejs";
const NOT_FOUND = { error: "No request found with those details. Please check the ID and mobile number." };

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json(NOT_FOUND, { status: 404 });

  const record = await getRequestByIdAndMobile(
    parsed.data.requestId,
    normaliseMobile(parsed.data.mobile)
  );

  if (!record) return NextResponse.json(NOT_FOUND, { status: 404 });

  // Only expose public fields to tracking user
  return NextResponse.json({
    request: {
      request_id: record.request_id,
      service_slug: record.service_slug,
      status: record.status,
      public_note: record.public_note,
      created_at: record.created_at,
      updated_at: record.updated_at,
    },
  });
}
