import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { requestSchema, normaliseMobile, CONSENT_VERSION } from "@/lib/validation";
import { createServiceRequest } from "@/lib/adminStore";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";
import { isSupabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

async function turnstileOk(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    return process.env.NODE_ENV === "production" ? null : true;
  }
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  const rl = checkRateLimit("submit-request", clientIp, {
    maxRequests: 8,
    windowMs: 15 * 60 * 1000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ error: "Could not process this request." }, { status: 400 }); // honeypot

  const ip = clientIp;
  const turnstileResult = await turnstileOk(d.turnstileToken, ip);
  if (turnstileResult === null) {
    return NextResponse.json(
      { error: "Request submission is temporarily unavailable because spam protection is not configured." },
      { status: 503 }
    );
  }
  if (!turnstileResult) {
    return NextResponse.json({ error: "Spam check failed. Please refresh the page and try again." }, { status: 400 });
  }

  const ipHashSalt = process.env.IP_HASH_SALT;
  if (process.env.NODE_ENV === "production" && (!ipHashSalt || ipHashSalt.length < 32)) {
    return NextResponse.json(
      { error: "Request submission is temporarily unavailable because server security settings are incomplete." },
      { status: 503 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Request submission is temporarily unavailable. Your request was NOT submitted." },
      { status: 503 }
    );
  }

  const ipHash = createHash("sha256").update(ip + (ipHashSalt ?? "")).digest("hex");

  const result = await createServiceRequest({
    serviceSlug: d.serviceSlug,
    fullName: d.fullName,
    relationship: d.relationship,
    mobile: normaliseMobile(d.mobile),
    email: d.email || null,
    location: d.location || null,
    preferredContact: d.preferredContact,
    preferredLanguage: d.preferredLanguage || null,
    message: d.message,
    consentVersion: CONSENT_VERSION,
    ipHash,
  });

  if (!result.success) {
    return NextResponse.json(
      { error: result.error || "We could not save your request. It was NOT submitted. Please try again." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, requestId: result.requestId }, { status: 201 });
}
