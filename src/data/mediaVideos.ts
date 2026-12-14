export type MediaCategory =
  | "Service Walkthroughs"
  | "Veteran Reviews"
  | "Announcements & Promos";

export const MEDIA_CATEGORIES: MediaCategory[] = [
  "Service Walkthroughs",
  "Veteran Reviews",
  "Announcements & Promos",
];

export type MediaSourceType = "mp4" | "embed";

export interface MediaVideoItem {
  id: string;
  title: string;
  category: MediaCategory;
  duration: string;
  description: string;
  posterImage: string;
  sourceType: MediaSourceType;
  /** Local `/videos/...mp4` path or Supabase Storage public MP4 URL */
  videoUrl?: string;
  /** YouTube or Instagram URL (watch/share/embed links are normalized automatically) */
  embedUrl?: string;
  publishedDate: string;
  featured?: boolean;
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
  status?: "published" | "draft";
}

/**
 * Normalize common YouTube & Instagram URLs into iframe-ready embed URLs.
 */
export function normalizeMediaEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = u.pathname.replace(/^\/+/, "").split("/")[0];
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname.startsWith("/embed/")) return trimmed;
      if (u.pathname.startsWith("/shorts/")) {
        const id = u.pathname.split("/")[2];
        if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
      }
      const vid = u.searchParams.get("v");
      if (vid) return `https://www.youtube-nocookie.com/embed/${vid}`;
    }

    if (host === "instagram.com") {
      const cleanPath = u.pathname.replace(/\/+$/, "");
      if (cleanPath.endsWith("/embed")) return trimmed;
      if (/^\/(p|reel|tv)\/[^/]+$/.test(cleanPath)) {
        return `https://www.instagram.com${cleanPath}/embed`;
      }
    }
  } catch {
    // Fall back cleanly if a relative path or non-standard URL is provided
  }

  return trimmed;
}

/**
 * Effortlessly update or add videos here with:
 * - Local MP4 files placed inside `public/videos/` (e.g., `/videos/sparsh-dlc.mp4`)
 * - Public Supabase Storage video URLs
 * - YouTube or Instagram video links (`sourceType: "embed"`)
 */
export const defaultMediaVideos: MediaVideoItem[] = [
  {
    id: "walkthrough-sparsh-dlc",
    title: "SPARSH Login & Annual Digital Life Certificate Walkthrough",
    category: "Service Walkthroughs",
    duration: "04:15",
    description:
      "Step-by-step video walkthrough showing Jeevan Pramaan biometric submission, face authentication, and SPARSH PDV verification for defence pensioners.",
    posterImage: "/banners/life-certificate.webp",
    sourceType: "mp4",
    videoUrl: "/videos/sparsh-dlc-walkthrough.mp4",
    publishedDate: "2026-12-01",
    featured: true,
    relatedServiceHref: "/services/life-certificate",
    relatedServiceLabel: "Open Life Certificate Guide",
    status: "published",
  },
  {
    id: "walkthrough-echs-card",
    title: "ECHS 64KB Smart Card Application & Clinic Slip Guide",
    category: "Service Walkthroughs",
    duration: "03:45",
    description:
      "How Ex-Servicemen and dependents prepare PPO, discharge book, and Aadhaar records for ECHS 64KB card registration and polyclinic biometric collection.",
    posterImage: "/banners/echs-card.webp",
    sourceType: "mp4",
    videoUrl: "/videos/echs-card-guide.mp4",
    publishedDate: "2026-11-28",
    relatedServiceHref: "/services/echs-card",
    relatedServiceLabel: "Open ECHS Assistance Guide",
    status: "published",
  },
  {
    id: "review-veteran-family",
    title: "Veteran & Family Stories: Clear Pension & Record Support",
    category: "Veteran Reviews",
    duration: "02:50",
    description:
      "How structured checklist preparation helps retired JCOs, jawans, and Veer Naris resolve PPO migration and NOK name discrepancies without repeated travel.",
    posterImage: "/banners/about-veterans.webp",
    sourceType: "mp4",
    videoUrl: "/videos/veteran-community-stories.mp4",
    publishedDate: "2026-11-20",
    relatedServiceHref: "/services/sparsh-ppo-guidance",
    relatedServiceLabel: "Explore SPARSH Guidance",
    status: "published",
  },
  {
    id: "promo-esm-network-connect",
    title: "ESM Network Connect: State RSB Circulars & Community Alerts",
    category: "Announcements & Promos",
    duration: "01:40",
    description:
      "Overview of ESM Network's verified welfare briefings, 36-State ZSWO directory updates, and direct veteran support channels via WhatsApp Connect.",
    posterImage: "/banners/updates.webp",
    sourceType: "mp4",
    videoUrl: "/videos/esm-network-overview.mp4",
    publishedDate: "2026-12-05",
    relatedServiceHref: "/updates",
    relatedServiceLabel: "View All Welfare Circulars",
    status: "published",
  },
];
