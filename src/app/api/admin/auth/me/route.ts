import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json(
      { authenticated: false, error: "Unauthorized access" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      username: session.username,
      name: session.name,
      role: session.role,
      expiresAt: session.exp,
    },
  });
}
