import { NextResponse } from "next/server";
import { registerUser, createUserToken, hasUserSessionSecret, USER_COOKIE_NAME } from "@/lib/userAuth";
import { checkRateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!hasUserSessionSecret()) {
    return NextResponse.json(
      { success: false, error: "Account registration is unavailable until USER_SESSION_SECRET is configured." },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(req);
  const rl = checkRateLimit("user-register", clientIp, {
    maxRequests: 8,
    windowMs: 15 * 60 * 1000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl.retryAfterSeconds);
  }

  try {
    const body = await req.json();
    const { name, email, mobile, password } = body;

    if (!name || !mobile || !password) {
      return NextResponse.json(
        { success: false, error: "Please enter your name, mobile number, and password." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const result = registerUser({
      name: String(name).trim(),
      email: email ? String(email).trim() : `${mobile.replace(/\D/g, "")}@esmhelpline.in`,
      mobile: String(mobile).trim(),
      password: String(password),
    });

    if (!result.success || !result.user) {
      return NextResponse.json(
        { success: false, error: result.error || "Registration failed." },
        { status: 400 }
      );
    }

    const token = createUserToken({
      id: result.user.id,
      name: result.user.name,
      email: result.user.email,
      mobile: result.user.mobile,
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
      { success: false, error: "An unexpected error occurred during registration." },
      { status: 500 }
    );
  }
}
