import { NextResponse } from "next/server";
import { sendUserOtp } from "@/lib/userAuth";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = checkRateLimit("otp-send", ip, { maxRequests: 5, windowMs: 10 * 60 * 1000 });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  try {
    const body = await req.json();
    const { identifier, purpose } = body;

    if (!identifier || typeof identifier !== "string") {
      return NextResponse.json(
        { success: false, error: "Please provide a valid mobile number or email address." },
        { status: 400 }
      );
    }

    const validPurpose = purpose === "register" || purpose === "reset_password" ? purpose : "login";
    const result = sendUserOtp(identifier, validPurpose);

    return NextResponse.json({
      success: true,
      message: result.message,
      ...(result.debugOtp ? { debugOtp: result.debugOtp } : {}),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to send verification code." },
      { status: 500 }
    );
  }
}
