import { NextResponse } from "next/server";
import { resetUserPassword } from "@/lib/userAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, otp, newPassword } = body;

    if (!identifier || !otp || !newPassword) {
      return NextResponse.json(
        { success: false, error: "Identifier, verification code, and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const result = resetUserPassword(identifier, otp, newPassword);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || "Failed to reset password." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password reset successfully. You can now log in with your new password.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while resetting password." },
      { status: 500 }
    );
  }
}
