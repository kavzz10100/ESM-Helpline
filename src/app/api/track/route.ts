import { NextResponse } from "next/server";
import { trackSchema, normaliseMobile } from "@/lib/validation";
import { getRequestByIdAndMobile } from "@/lib/adminStore";
import { getService } from "@/lib/services";
import { getStageDetails, ORDERED_STAGES } from "@/lib/requestStages";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";
import { isSupabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";
const NOT_FOUND = {
  error: "No matching request found. Please verify your Request ID (e.g. HLP-7K9M2X4P) and 10-digit mobile number.",
};

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  const rl = checkRateLimit("track-request", clientIp, {
    maxRequests: 20,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please enter a valid Request ID (e.g. HLP-XXXXXXXX) and 10-digit mobile number.",
      },
      { status: 422 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Request tracking is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  let record;
  try {
    record = await getRequestByIdAndMobile(
      parsed.data.requestId,
      normaliseMobile(parsed.data.mobile)
    );
  } catch (error) {
    console.error("Request tracking lookup failed:", error);
    return NextResponse.json(
      { error: "Request tracking is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  if (!record) {
    return NextResponse.json(NOT_FOUND, { status: 404 });
  }

  const svc = getService(record.service_slug);
  const stage = getStageDetails(record.status);

  // Securely expose ONLY applicant-safe public fields
  // Never expose internal_notes, IP hashes, admin usernames, or other user PII
  return NextResponse.json({
    success: true,
    request: {
      request_id: record.request_id,
      service_slug: record.service_slug,
      service_name: svc?.title || record.service_slug.replace(/-/g, " ").toUpperCase(),
      service_category: svc?.category || "Welfare Support",
      applicant_name: record.full_name,
      relationship: record.relationship,
      preferred_contact: record.preferred_contact,
      status: record.status,
      status_label: stage.label,
      status_description: stage.description,
      next_action: stage.nextAction,
      current_step: stage.step,
      public_note: record.public_note,
      assigned_volunteer: record.assigned_to ? "Assigned (Active Coordinator)" : "Welfare Desk Intake",
      created_at: record.created_at,
      updated_at: record.updated_at,
      timeline_stages: ORDERED_STAGES.map((key) => {
        const s = getStageDetails(key);
        return {
          key: s.key,
          step: s.step,
          label: s.label,
          shortLabel: s.shortLabel,
          description: s.description,
        };
      }),
    },
  });
}
