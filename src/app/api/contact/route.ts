import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { contactSchema, normaliseMobile } from "@/lib/validation";
import { createContactEnquiry } from "@/lib/adminStore";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";
import { isSupabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  const rl = checkRateLimit("contact-enquiry", clientIp, {
    maxRequests: 6,
    windowMs: 15 * 60 * 1000,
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

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please correct the highlighted fields.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const d = parsed.data;
  if (d.website) {
    // Silent drop for bots hitting honeypot
    return NextResponse.json({ error: "Could not process this request." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Contact submission is temporarily unavailable. Your enquiry was NOT submitted." },
      { status: 503 }
    );
  }

  const ipHashSalt = process.env.IP_HASH_SALT;
  if (process.env.NODE_ENV === "production" && (!ipHashSalt || ipHashSalt.length < 32)) {
    return NextResponse.json(
      { error: "Contact submission is temporarily unavailable because server security settings are incomplete." },
      { status: 503 }
    );
  }

  // Basic IP rate limiting
  const ip = clientIp;
  const ipHash = createHash("sha256")
    .update(ip + (ipHashSalt ?? ""))
    .digest("hex");

  try {
    const result = await createContactEnquiry({
      fullName: d.fullName,
      mobile: normaliseMobile(d.mobile),
      email: d.email || null,
      subject: d.subject,
      message: d.message,
      ipHash,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to submit enquiry." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        enquiryId: result.enquiryId,
        message: "Your enquiry has been received. Response times are not guaranteed.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact enquiry persistence failed:", error);
    return NextResponse.json(
      { error: "Contact submission is temporarily unavailable. Your enquiry was NOT submitted." },
      { status: 503 }
    );
  }
}
