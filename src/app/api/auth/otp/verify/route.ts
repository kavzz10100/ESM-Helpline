import { NextResponse } from "next/server";
import {
  verifyUserOtp,
  loginUserWithOtp,
  createUserToken,
  hasUserSessionSecret,
  USER_COOKIE_NAME,
} from "@/lib/userAuth";
import { syncUserRecordToProfileStore } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, otp, purpose } = body;

    if (!identifier || !otp) {
      return NextResponse.json(
        { success: false, error: "Identifier and OTP are required." },
        { status: 400 }
      );
    }

    const validPurpose = purpose === "register" || purpose === "reset_password" ? purpose : "login";

    if (validPurpose === "login") {
      if (!hasUserSessionSecret()) {
        return NextResponse.json(
          { success: false, error: "Account sign-in is unavailable until USER_SESSION_SECRET is configured." },
          { status: 503 }
        );
      }

      const loginResult = loginUserWithOtp(identifier, otp);
      if (!loginResult.success || !loginResult.user) {
        return NextResponse.json(
          { success: false, error: loginResult.error || "Invalid verification code." },
          { status: 400 }
        );
      }

      await syncUserRecordToProfileStore(loginResult.user);

      const token = createUserToken({
        id: loginResult.user.id,
        name: loginResult.user.name,
        email: loginResult.user.email,
        mobile: loginResult.user.mobile,
        authProvider: loginResult.user.authProvider,
      });

      const res = NextResponse.json({
        success: true,
        user: {
          id: loginResult.user.id,
          name: loginResult.user.name,
          email: loginResult.user.email,
          mobile: loginResult.user.mobile,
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
    }

    const valid = verifyUserOtp(identifier, otp, validPurpose);
    if (!valid) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired verification code." },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, message: "Code verified successfully." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to verify code." },
      { status: 500 }
    );
  }
}
