import { NextResponse } from "next/server";
import { sendUserOtp } from "@/lib/userAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, purpose } = body;

    if (!identifier) {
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
      debugOtp: result.debugOtp, // Displayed in UI helper for easy testing
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to send verification code." },
      { status: 500 }
    );
  }
}
