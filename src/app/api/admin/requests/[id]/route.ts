import { NextResponse } from "next/server";
import { z } from "zod";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getServiceRequestById, updateServiceRequest } from "@/lib/adminStore";

export const runtime = "nodejs";

const requestIdSchema = z.string().regex(/^HLP-[A-Z0-9]{8}$/);
const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Follow-up date must be a valid calendar date.");
const requestUpdateSchema = z
  .object({
    status: z
      .enum([
        "received",
        "in_review",
        "volunteer_assigned",
        "awaiting_documents",
        "in_progress",
        "completed",
        "closed",
      ])
      .optional(),
    priority: z.enum(["low", "normal", "high", "urgent"]).optional(),
    follow_up_date: dateSchema.nullable().optional(),
    follow_up_note: z.string().trim().max(500).nullable().optional(),
    public_note: z.string().trim().max(500).nullable().optional(),
    internal_notes: z.string().trim().max(4000).nullable().optional(),
    assigned_to: z.string().trim().max(120).nullable().optional(),
  })
  .refine((updates) => Object.keys(updates).length > 0, "Provide at least one field to update.");

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  if (!requestIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid request ID." }, { status: 400 });
  }
  let data;
  try {
    data = await getServiceRequestById(id);
  } catch (error) {
    console.error("Admin request detail query failed:", error);
    return NextResponse.json({ error: "Service request details are temporarily unavailable." }, { status: 503 });
  }

  if (!data.request) {
    return NextResponse.json({ error: "Service request not found." }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;
  const { session } = auth;

  const { id } = await context.params;
  if (!requestIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Invalid request ID." }, { status: 400 });
  }

  try {
    const parsed = requestUpdateSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request update." },
        { status: 400 }
      );
    }

    const result = await updateServiceRequest(
      id,
      parsed.data,
      {
        username: session.username,
        name: session.name,
        role: session.role,
      }
    );

    if (!result.success) {
      const notFound = result.error?.toLowerCase().includes("not found");
      return NextResponse.json(
        { error: result.error || "Update failed." },
        { status: notFound ? 404 : 503 }
      );
    }

    return NextResponse.json({ success: true, request: result.request });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request payload or processing failure." },
      { status: 400 }
    );
  }
}
