import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  createUserToken,
  hasUserSessionSecret,
  upsertGoogleUser,
  USER_COOKIE_NAME,
} from "@/lib/userAuth";
import { syncUserRecordToProfileStore } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!hasUserSessionSecret()) {
    return NextResponse.json(
      { success: false, error: "Session secret is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const accessToken = typeof body?.accessToken === "string" ? body.accessToken.trim() : "";

    if (!accessToken) {
      return NextResponse.json({ success: false, error: "Missing OAuth access token." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || process.env.SUPABASE_URL?.trim();
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

    if (!url || !anonKey) {
      return NextResponse.json({ success: false, error: "Supabase auth is not configured." }, { status: 503 });
    }

    const supabase = createClient(url, anonKey, { auth: { persistSession: false } });
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user || !data.user.email) {
      return NextResponse.json({ success: false, error: "Invalid Google OAuth session." }, { status: 401 });
    }

    const meta = data.user.user_metadata || {};
    const fullName =
      (typeof meta.full_name === "string" && meta.full_name) ||
      (typeof meta.name === "string" && meta.name) ||
      data.user.email.split("@")[0];
    const avatarUrl =
      (typeof meta.avatar_url === "string" && meta.avatar_url) ||
      (typeof meta.picture === "string" && meta.picture) ||
      "";

    const user = upsertGoogleUser({
      email: data.user.email,
      name: fullName,
      avatarUrl,
    });
    const profile = await syncUserRecordToProfileStore(user);

    const token = createUserToken({
      id: profile.id,
      name: profile.name,
      email: profile.email,
      mobile: profile.mobile,
      authProvider: "google",
    });

    const res = NextResponse.json({ success: true, user: profile });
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
    return NextResponse.json({ success: false, error: "Failed to complete Google sign-in." }, { status: 500 });
  }
}
