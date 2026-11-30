import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.id,
      name: session.name,
      email: session.email,
      mobile: session.mobile,
      role: session.role,
    },
  });
}
