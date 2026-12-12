import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";
import {
  deleteSavedChecklist,
  getSavedChecklists,
  upsertSavedChecklist,
} from "@/lib/profileStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const checklists = await getSavedChecklists(session);
  return NextResponse.json({ success: true, checklists });
}

export async function POST(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json(
      { success: false, error: "Please sign in to save document checklists to your profile." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    if (!body?.serviceKey || !body?.title) {
      return NextResponse.json(
        { success: false, error: "Invalid checklist payload." },
        { status: 400 }
      );
    }

    const item = await upsertSavedChecklist(session, {
      serviceKey: String(body.serviceKey),
      title: String(body.title),
      officialAuthority: String(body.officialAuthority || ""),
      officialPortalUrl: String(body.officialPortalUrl || ""),
      checkedIds:
        body.checkedIds && typeof body.checkedIds === "object" ? body.checkedIds : {},
      completedCount: Number(body.completedCount || 0),
      totalCount: Number(body.totalCount || 0),
    });

    return NextResponse.json({ success: true, checklist: item });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save checklist." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ success: false, error: "Checklist ID required." }, { status: 400 });
  }

  await deleteSavedChecklist(session, id);
  return NextResponse.json({ success: true });
}
