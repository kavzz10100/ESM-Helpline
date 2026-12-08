import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { indianStatesAndUTs } from "@/lib/statesData";
import { getManagedArticles } from "@/lib/contentStore";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { getAllVeteranJobs } from "@/lib/jobsStore";
import { isJobExpired } from "@/lib/jobsData";
import { testimonials } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: {
    path: string;
    priority: number;
    changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/echs-locator", priority: 0.9, changeFrequency: "weekly" },
    { path: "/document-checklist", priority: 0.9, changeFrequency: "weekly" },
    { path: "/welfare", priority: 0.9, changeFrequency: "weekly" },
    { path: "/updates", priority: 0.9, changeFrequency: "daily" },
    { path: "/veteran-jobs", priority: 0.9, changeFrequency: "daily" },
    { path: "/eligibility-checker", priority: 0.9, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faqs", priority: 0.7, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
  ];

  const managedArticles = getManagedArticles();

  return [
    ...staticPages.map((p) => ({
      url: `${site.url}${p.path}`,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...managedArticles.map((a) => ({
      url: `${site.url}/blog/${a.slug}`,
      lastModified: a.updated ?? a.published,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...indianStatesAndUTs.map((name) => {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      return {
        url: `${site.url}/welfare/${slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    }),
    ...getAllWelfareUpdates().map((u) => ({
      url: `${site.url}/updates/${u.slug}`,
      lastModified: u.lastVerifiedDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllVeteranJobs().filter((j) => !isJobExpired(j)).map((j) => ({
      url: `${site.url}/veteran-jobs/${j.slug}`,
      lastModified: j.lastVerifiedDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...(testimonials.length > 0
      ? [{
          url: `${site.url}/success-stories`,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        }]
      : []),
  ];
}
