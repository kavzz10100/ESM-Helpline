import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";
import { addUserDocument, deleteUserDocument, getUserDocuments } from "@/lib/profileStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const documents = await getUserDocuments(session);
  return NextResponse.json({ success: true, documents });
}

export async function POST(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const fileName = typeof body.fileName === "string" ? body.fileName.trim() : "";
    const docType = typeof body.docType === "string" ? body.docType.trim() : "General Document";
    const mimeType = typeof body.mimeType === "string" ? body.mimeType : "application/octet-stream";
    const sizeBytes = typeof body.sizeBytes === "number" ? body.sizeBytes : 0;
    const dataUrl = typeof body.dataUrl === "string" ? body.dataUrl : "";

    if (!fileName || !dataUrl.startsWith("data:")) {
      return NextResponse.json(
        { success: false, error: "Please select a valid PDF or image file." },
        { status: 400 }
      );
    }

    if (dataUrl.length > 420_000) {
      return NextResponse.json(
        { success: false, error: "File is too large. Please upload files under 280 KB." },
        { status: 400 }
      );
    }

    const saved = await addUserDocument(session, {
      fileName,
      docType,
      mimeType,
      sizeBytes,
      dataUrl,
    });

    return NextResponse.json({ success: true, document: saved });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to save uploaded document." },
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
    return NextResponse.json({ success: false, error: "Document ID is required." }, { status: 400 });
  }

  await deleteUserDocument(session, id);
  return NextResponse.json({ success: true });
}
