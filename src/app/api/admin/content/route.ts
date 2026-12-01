import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import {
  deleteManagedFaq,
  getManagedArticles,
  getManagedFaqs,
  setArticleStatus,
  upsertManagedArticle,
  upsertManagedFaq,
} from "@/lib/contentStore";
import { recordAuditLog } from "@/lib/auditStore";

export const runtime = "nodejs";

const articleSchema = z.object({
  type: z.literal("article"),
  slug: z.string().trim().max(100).optional(),
  title: z.string().trim().min(5, "Article title must be at least 5 characters").max(200),
  description: z.string().trim().min(10, "Description must be at least 10 characters").max(500),
  category: z.enum([
    "Pension & SPARSH",
    "Life Certificate & Jeevan Pramaan",
    "Family Pension",
    "ECHS & Medical Benefits",
    "Ex-Servicemen Welfare Schemes",
    "NOK Documentation",
    "Defence Welfare Updates",
  ]),
  altText: z.string().trim().max(250).optional(),
  introductionText: z.string().trim().max(4000).optional(),
  status: z.enum(["published", "archived"]).optional(),
});

const faqSchema = z.object({
  type: z.literal("faq"),
  id: z.string().trim().optional(),
  q: z.string().trim().min(5, "Question must be at least 5 characters").max(300),
  a: z.string().trim().min(10, "Answer must be at least 10 characters").max(2000),
  status: z.enum(["published", "archived"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  return NextResponse.json({
    articles: getManagedArticles({ includeArchived: true }),
    faqs: getManagedFaqs({ includeArchived: true }),
  });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    if (body?.type === "article") {
      const parsed = articleSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid article data" },
          { status: 400 }
        );
      }
      const intro = parsed.data.introductionText
        ? parsed.data.introductionText.split("\n\n").map((s) => s.trim()).filter(Boolean)
        : undefined;
      const article = upsertManagedArticle({
        slug: parsed.data.slug,
        title: parsed.data.title,
        description: parsed.data.description,
        category: parsed.data.category,
        altText: parsed.data.altText,
        introduction: intro,
        status: parsed.data.status || "published",
      });
      recordAuditLog({
        category: "content_update",
        action: "BLOG_ARTICLE_SAVED",
        actor: auth.session.name,
        actorRole: auth.session.role,
        targetType: "article",
        targetId: article.slug,
        summary: `Saved blog article "${article.title}" (${article.status || "published"}).`,
      });
      return NextResponse.json({ success: true, article });
    }

    if (body?.type === "faq") {
      const parsed = faqSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid FAQ data" },
          { status: 400 }
        );
      }
      const faq = upsertManagedFaq({
        id: parsed.data.id,
        q: parsed.data.q,
        a: parsed.data.a,
        status: parsed.data.status || "published",
      });
      recordAuditLog({
        category: "content_update",
        action: "FAQ_SAVED",
        actor: auth.session.name,
        actorRole: auth.session.role,
        targetType: "faq",
        targetId: faq.id,
        summary: `Saved FAQ "${faq.q.slice(0, 80)}" (${faq.status}).`,
      });
      return NextResponse.json({ success: true, faq });
    }

    return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    if (body?.type === "article" && body.slug && (body.status === "published" || body.status === "archived")) {
      const ok = setArticleStatus(body.slug, body.status);
      if (!ok) return NextResponse.json({ error: "Article not found" }, { status: 404 });
      recordAuditLog({
        category: "content_update",
        action: "BLOG_ARTICLE_STATUS_CHANGED",
        actor: auth.session.name,
        actorRole: auth.session.role,
        targetType: "article",
        targetId: body.slug,
        summary: `Changed blog article ${body.slug} status to ${body.status}.`,
      });
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Invalid patch payload" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to update content status" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const type = searchParams.get("type");
  if (type === "faq" && id) {
    const ok = deleteManagedFaq(id);
    if (!ok) return NextResponse.json({ error: "FAQ not found" }, { status: 404 });
    recordAuditLog({
      category: "content_update",
      action: "FAQ_DELETED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "faq",
      targetId: id,
      summary: `Deleted FAQ ${id}.`,
    });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid delete parameters" }, { status: 400 });
}
