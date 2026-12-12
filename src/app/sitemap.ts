import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/services";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { getManagedArticles } from "@/lib/contentStore";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { getAllVeteranJobs } from "@/lib/jobsStore";
import { isJobExpired } from "@/lib/jobsData";

export const dynamic = "force-dynamic";

// Fixed baseline date for static & timeless pages so lastModified is not regenerated on every request
const STATIC_LAST_MODIFIED = "2026-12-10";

const REDIRECTING_PATHS = new Set([
  "/state-wise-welfare",
  "/blog/life-certificate-for-defence-pensioners",
  "/blog/after-a-pensioners-death-first-steps-for-families",
  "/blog/echs-membership-basics",
]);

function normalizeDate(value?: string): string {
  if (!value) return STATIC_LAST_MODIFIED;
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed.slice(0, 10);
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed)
    ? STATIC_LAST_MODIFIED
    : new Date(parsed).toISOString().slice(0, 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: {
    path: string;
    priority: number;
    changeFrequency:
      | "always"
      | "hourly"
      | "daily"
      | "weekly"
      | "monthly"
      | "yearly"
      | "never";
  }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/welfare", priority: 0.8, changeFrequency: "monthly" },
    { path: "/eligibility-checker", priority: 0.8, changeFrequency: "yearly" },
    { path: "/document-checklist", priority: 0.8, changeFrequency: "yearly" },
    { path: "/echs-locator", priority: 0.8, changeFrequency: "yearly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/updates", priority: 0.7, changeFrequency: "daily" },
    { path: "/veteran-jobs", priority: 0.7, changeFrequency: "daily" },
    { path: "/about", priority: 0.5, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
    { path: "/faqs", priority: 0.5, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
    { path: "/request", priority: 0.5, changeFrequency: "yearly" },
  ];

  const managedArticles = getManagedArticles();
  const welfareStates = getAllWelfareStates();
  const welfareUpdates = getAllWelfareUpdates();
  const activeJobs = getAllVeteranJobs().filter((job) => !isJobExpired(job));

  const entries: MetadataRoute.Sitemap = [
    ...staticPages.map((p) => ({
      url: `${SITE_URL}${p.path || "/"}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...welfareStates.map((state) => ({
      url: `${SITE_URL}/welfare/${state.slug}`,
      lastModified: normalizeDate(state.rsb?.lastUpdatedDate),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...managedArticles.map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: normalizeDate(article.updated ?? article.published),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...welfareUpdates.map((update) => ({
      url: `${SITE_URL}/updates/${update.slug}`,
      lastModified: normalizeDate(update.lastVerifiedDate ?? update.publishedDate),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    ...activeJobs.map((job) => ({
      url: `${SITE_URL}/veteran-jobs/${job.slug}`,
      lastModified: normalizeDate(job.updatedAt ?? job.lastVerifiedDate),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];

  return entries.filter((item) => {
    const pathname = item.url.replace(SITE_URL, "") || "/";
    return !REDIRECTING_PATHS.has(pathname);
  });
}
