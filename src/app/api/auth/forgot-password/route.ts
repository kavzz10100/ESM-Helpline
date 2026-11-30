import { NextResponse } from "next/server";
import { findUserByIdentifier, sendUserOtp } from "@/lib/userAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier } = body;

    if (!identifier) {
      return NextResponse.json(
        { success: false, error: "Please enter your registered mobile number or email address." },
        { status: 400 }
      );
    }

    const user = findUserByIdentifier(identifier);
    if (!user) {
      return NextResponse.json(
        { success: false, error: "No account found matching this identifier. Please verify or register." },
        { status: 404 }
      );
    }

    const otpResult = sendUserOtp(identifier, "reset_password");

    return NextResponse.json({
      success: true,
      message: `Password reset verification code sent to ${identifier}.`,
      debugOtp: otpResult.debugOtp,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Could not initiate password reset. Please try again." },
      { status: 500 }
    );
  }
}
