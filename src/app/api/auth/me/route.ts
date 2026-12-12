import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";
import { getUserProfile } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
  }

  const profile = await getUserProfile(session);

  return NextResponse.json({
    authenticated: true,
    user: {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      mobile: profile.mobile,
      avatarUrl: profile.avatarUrl,
      serviceCategory: profile.serviceCategory,
      serviceBranch: profile.serviceBranch,
      authProvider: profile.authProvider,
      role: session.role,
    },
  });
}
