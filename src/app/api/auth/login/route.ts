import { NextResponse } from "next/server";
import {
  loginUserWithPassword,
  loginUserWithOtp,
  createUserToken,
  hasUserSessionSecret,
  USER_COOKIE_NAME,
} from "@/lib/userAuth";
import { syncUserRecordToProfileStore } from "@/lib/profileStore";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!hasUserSessionSecret()) {
    return NextResponse.json(
      { success: false, error: "Account sign-in is unavailable until USER_SESSION_SECRET is configured." },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(req);
  const rl = checkRateLimit("user-login", clientIp, {
    maxRequests: 15,
    windowMs: 15 * 60 * 1000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  try {
    const body = await req.json();
    const { identifier, password, otp, mode } = body;

    if (!identifier) {
      return NextResponse.json(
        { success: false, error: "Please provide your email address or 10-digit mobile number." },
        { status: 400 }
      );
    }

    let result;
    if (mode === "otp" || (!password && otp)) {
      if (!otp) {
        return NextResponse.json(
          { success: false, error: "Please enter the 6-digit verification code." },
          { status: 400 }
        );
      }
      result = loginUserWithOtp(identifier, otp);
    } else {
      if (!password) {
        return NextResponse.json(
          { success: false, error: "Please enter your password." },
          { status: 400 }
        );
      }
      result = loginUserWithPassword(identifier, password);
    }

    if (!result.success || !result.user) {
      return NextResponse.json(
        { success: false, error: result.error || "Authentication failed. Please check your credentials." },
        { status: 401 }
      );
    }

    await syncUserRecordToProfileStore(result.user);

    const token = createUserToken({
      id: result.user.id,
      name: result.user.name,
      email: result.user.email,
      mobile: result.user.mobile,
      authProvider: result.user.authProvider,
    });

    const res = NextResponse.json({
      success: true,
      user: {
        id: result.user.id,
        name: result.user.name,
        email: result.user.email,
        mobile: result.user.mobile,
      },
    });

    res.cookies.set({
      name: USER_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
    });

    return res;
  } catch {
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
