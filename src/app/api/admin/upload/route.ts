import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { CONTENT_MANAGER_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { recordAuditLog } from "@/lib/auditStore";

export const runtime = "nodejs";

const ALLOWED_IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const ALLOWED_VIDEO_EXT = new Set([".mp4", ".webm"]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "media").toLowerCase();
    const folder = folderRaw === "gallery" ? "gallery" : "media";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please choose a file to upload." }, { status: 400 });
    }

    const origExt = path.extname(file.name).toLowerCase();
    const isImage = ALLOWED_IMAGE_EXT.has(origExt);
    const isVideo = ALLOWED_VIDEO_EXT.has(origExt);
    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Supported formats: PNG, JPG, WEBP images or MP4/WEBM videos." },
        { status: 400 }
      );
    }

    const limit = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > limit) {
      return NextResponse.json(
        { error: `File exceeds ${isVideo ? "50 MB" : "10 MB"} limit.` },
        { status: 400 }
      );
    }

    const baseName = path
      .basename(file.name, origExt)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 40) || "asset";
    const filename = `${baseName}-${Date.now().toString(36)}${origExt}`;
    const targetDir = path.join(process.cwd(), "public", "uploads", folder);
    const targetPath = path.join(targetDir, filename);

    const bytes = Buffer.from(await file.arrayBuffer());
    try {
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(targetPath, bytes);
    } catch {
      return NextResponse.json(
        {
          error:
            "Server filesystem is read-only in this deployment. Upload your file to Supabase Storage / CDN and paste the public HTTPS URL directly.",
        },
        { status: 400 }
      );
    }

    const publicUrl = `/uploads/${folder}/${filename}`;
    recordAuditLog({
      category: "content_update",
      action: "ADMIN_FILE_UPLOADED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: folder,
      targetId: filename,
      summary: `Uploaded ${filename} (${Math.round(file.size / 1024)} KB) to ${publicUrl}`,
    });

    return NextResponse.json({ url: publicUrl, filename });
  } catch (err) {
    console.error("Admin upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
