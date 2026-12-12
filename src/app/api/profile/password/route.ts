import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";
import { changeUserPassword } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const currentPassword =
      typeof body?.currentPassword === "string" ? body.currentPassword : undefined;
    const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";

    const result = await changeUserPassword(session, currentPassword, newPassword);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Password updated successfully." });
  } catch {
    return NextResponse.json(
      { success: false, error: "Could not update password." },
      { status: 500 }
    );
  }
}
