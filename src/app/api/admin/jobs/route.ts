import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import {
  EXPERIENCE_BUCKETS,
  JOB_CATEGORIES,
  QUALIFICATION_BUCKETS,
} from "@/lib/jobsData";
import {
  createVeteranJob,
  deleteVeteranJob,
  getAllVeteranJobs,
  updateVeteranJob,
} from "@/lib/jobsStore";
import { recordAuditLog } from "@/lib/auditStore";

const urlSchema = z
  .string()
  .trim()
  .url("Must be a valid URL")
  .refine(
    (val) => val.startsWith("https://") || val.startsWith("http://"),
    "URL must start with https:// or http://"
  );

const optionalIsoDateSchema = z
  .string()
  .trim()
  .nullable()
  .optional()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine(
    (val) => !val || /^\d{4}-\d{2}-\d{2}$/.test(val),
    "Last date to apply must be YYYY-MM-DD"
  );

const createJobSchema = z.object({
  jobTitle: z.string().trim().min(5, "Job title must be at least 5 characters").max(200),
  slug: z.string().trim().max(100).optional(),
  organization: z.string().trim().min(2, "Organization is required").max(200),
  location: z.string().trim().min(2, "Location is required").max(200),
  state: z.string().trim().min(2, "State is required").max(100),
  qualification: z.string().trim().min(2, "Qualification is required").max(300),
  qualificationBucket: z.enum(QUALIFICATION_BUCKETS),
  experience: z.string().trim().min(2, "Experience is required").max(300),
  experienceBucket: z.enum(EXPERIENCE_BUCKETS),
  jobType: z.string().trim().min(2, "Job type is required").max(120),
  category: z.enum(JOB_CATEGORIES),
  eligibilityConditions: z.string().trim().min(10, "Eligibility conditions are required").max(2000),
  lastDateToApply: optionalIsoDateSchema,
  deadlineNote: z.string().trim().max(300).optional(),
  officialApplicationLink: urlSchema,
  sourceName: z.string().trim().min(2, "Source name is required").max(200),
  sourceUrl: urlSchema,
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  overview: z.string().trim().min(10, "Overview is required").max(4000),
  applicationSteps: z.array(z.string().trim().max(400)).optional(),
  manuallyMarkedExpired: z.boolean().optional(),
  status: z.enum(["published", "draft", "archived"]).optional(),
});

const patchJobSchema = z.object({
  id: z.string().trim().min(1, "Job ID is required"),
  jobTitle: z.string().trim().min(5).max(200).optional(),
  slug: z.string().trim().max(100).optional(),
  organization: z.string().trim().min(2).max(200).optional(),
  location: z.string().trim().min(2).max(200).optional(),
  state: z.string().trim().min(2).max(100).optional(),
  qualification: z.string().trim().min(2).max(300).optional(),
  qualificationBucket: z.enum(QUALIFICATION_BUCKETS).optional(),
  experience: z.string().trim().min(2).max(300).optional(),
  experienceBucket: z.enum(EXPERIENCE_BUCKETS).optional(),
  jobType: z.string().trim().min(2).max(120).optional(),
  category: z.enum(JOB_CATEGORIES).optional(),
  eligibilityConditions: z.string().trim().min(10).max(2000).optional(),
  lastDateToApply: optionalIsoDateSchema,
  deadlineNote: z.string().trim().max(300).optional(),
  officialApplicationLink: urlSchema.optional(),
  sourceName: z.string().trim().min(2).max(200).optional(),
  sourceUrl: urlSchema.optional(),
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  overview: z.string().trim().min(10).max(4000).optional(),
  applicationSteps: z.array(z.string().trim().max(400)).optional(),
  manuallyMarkedExpired: z.boolean().optional(),
  status: z.enum(["published", "draft", "archived"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const jobs = getAllVeteranJobs({ includeUnpublished: true });
  return NextResponse.json({ jobs });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createJobSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid job payload" },
        { status: 400 }
      );
    }

    const created = createVeteranJob(parsed.data);
    recordAuditLog({
      category: "content_update",
      action: "VETERAN_JOB_CREATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "veteran_job",
      targetId: created.id,
      summary: `Published veteran opportunity "${created.jobTitle}" (${created.status}).`,
    });
    return NextResponse.json({ success: true, job: created }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create job listing";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = patchJobSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid job payload" },
        { status: 400 }
      );
    }

    const { id, ...patch } = parsed.data;
    const updated = updateVeteranJob(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Job listing not found" }, { status: 404 });
    }

    recordAuditLog({
      category: "content_update",
      action: "VETERAN_JOB_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "veteran_job",
      targetId: updated.id,
      summary: `Updated veteran opportunity "${updated.jobTitle}" (status: ${updated.status}${
        updated.manuallyMarkedExpired ? ", marked expired" : ""
      }).`,
    });

    return NextResponse.json({ success: true, job: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update job listing";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing job id" }, { status: 400 });
  }

  const deleted = deleteVeteranJob(id);
  if (!deleted) {
    return NextResponse.json({ error: "Job listing not found" }, { status: 404 });
  }

  recordAuditLog({
    category: "content_update",
    action: "VETERAN_JOB_DELETED",
    actor: auth.session.name,
    actorRole: auth.session.role,
    targetType: "veteran_job",
    targetId: id,
    summary: `Deleted veteran opportunity ${id}.`,
  });

  return NextResponse.json({ success: true });
}
