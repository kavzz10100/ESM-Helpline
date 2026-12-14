import { NextResponse } from "next/server";
import { createUserToken, getUserSession, USER_COOKIE_NAME } from "@/lib/userAuth";
import { getSavedChecklists, getUserProfile, updateUserProfile } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const [profile, checklists] = await Promise.all([
    getUserProfile(session),
    getSavedChecklists(session),
  ]);

  return NextResponse.json({ success: true, profile, checklists });
}

export async function PATCH(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();

    if (typeof body.avatarUrl === "string" && body.avatarUrl.length > 350_000) {
      return NextResponse.json(
        { success: false, error: "Profile photo is too large. Please choose an image under 250 KB." },
        { status: 400 }
      );
    }

    if (typeof body.mobile === "string" && body.mobile.trim()) {
      const digits = body.mobile.replace(/\D/g, "");
      if (digits.length < 10) {
        return NextResponse.json(
          { success: false, error: "Please enter a valid 10-digit mobile number." },
          { status: 400 }
        );
      }
    }

    const updated = await updateUserProfile(session, {
      name: typeof body.name === "string" ? body.name : undefined,
      email: typeof body.email === "string" ? body.email : undefined,
      mobile: typeof body.mobile === "string" ? body.mobile : undefined,
      district: typeof body.district === "string" ? body.district : undefined,
      state: typeof body.state === "string" ? body.state : undefined,
      avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : undefined,
      serviceBranch: typeof body.serviceBranch === "string" ? body.serviceBranch : undefined,
      serviceCategory: typeof body.serviceCategory === "string" ? body.serviceCategory : undefined,
      rankServiceNo: typeof body.rankServiceNo === "string" ? body.rankServiceNo : undefined,
      echsPolyclinic: typeof body.echsPolyclinic === "string" ? body.echsPolyclinic : undefined,
      notifyEmail: typeof body.notifyEmail === "boolean" ? body.notifyEmail : undefined,
      notifySms: typeof body.notifySms === "boolean" ? body.notifySms : undefined,
    });

    const token = createUserToken({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      mobile: updated.mobile,
      authProvider: updated.authProvider,
    });

    const res = NextResponse.json({ success: true, profile: updated });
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
      { success: false, error: "Failed to save profile details." },
      { status: 500 }
    );
  }
}
