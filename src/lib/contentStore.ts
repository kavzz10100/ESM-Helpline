import "server-only";
import fs from "fs";
import path from "path";
import { articles as defaultArticles, type Article, type BlogCategory } from "./articles";
import { faqs as defaultFaqs } from "./faqs";

export interface ManagedFaqItem {
  id: string;
  q: string;
  a: string;
  status: "published" | "archived";
  updatedAt: string;
}

export interface ManagedArticleItem extends Article {
  status?: "published" | "archived";
}

interface ContentOverridesStore {
  addedArticles: ManagedArticleItem[];
  updatedArticles: Record<string, Partial<ManagedArticleItem>>;
  archivedArticleSlugs: string[];
  addedFaqs: ManagedFaqItem[];
  updatedFaqs: Record<string, Partial<ManagedFaqItem>>;
  deletedFaqIds: string[];
}

const CONTENT_STORE_FILE = path.join(process.cwd(), "data", "content-overrides.json");
let cache: ContentOverridesStore | null = null;

function loadStore(): ContentOverridesStore {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(CONTENT_STORE_FILE)) {
      const raw = fs.readFileSync(CONTENT_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      cache = {
        addedArticles: Array.isArray(parsed.addedArticles) ? parsed.addedArticles : [],
        updatedArticles: parsed.updatedArticles || {},
        archivedArticleSlugs: Array.isArray(parsed.archivedArticleSlugs)
          ? parsed.archivedArticleSlugs
          : [],
        addedFaqs: Array.isArray(parsed.addedFaqs) ? parsed.addedFaqs : [],
        updatedFaqs: parsed.updatedFaqs || {},
        deletedFaqIds: Array.isArray(parsed.deletedFaqIds) ? parsed.deletedFaqIds : [],
      };
      return cache;
    }
  } catch (err) {
    console.error("Failed to load content overrides:", err);
  }
  cache = {
    addedArticles: [],
    updatedArticles: {},
    archivedArticleSlugs: [],
    addedFaqs: [],
    updatedFaqs: {},
    deletedFaqIds: [],
  };
  return cache;
}

function saveStore(data: ContentOverridesStore) {
  cache = data;
  try {
    const dir = path.dirname(CONTENT_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CONTENT_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save content overrides:", err);
  }
}

export function getManagedArticles(options?: {
  includeArchived?: boolean;
}): ManagedArticleItem[] {
  const store = loadStore();
  const archivedSet = new Set(store.archivedArticleSlugs);

  const base = defaultArticles.map((a) => {
    const patch = store.updatedArticles[a.slug];
    const merged: ManagedArticleItem = {
      ...a,
      ...(patch || {}),
      status: archivedSet.has(a.slug) ? "archived" : patch?.status || "published",
    };
    return merged;
  });

  const added = store.addedArticles.map((a) => ({
    ...a,
    ...(store.updatedArticles[a.slug] || {}),
    status: archivedSet.has(a.slug)
      ? ("archived" as const)
      : store.updatedArticles[a.slug]?.status || a.status || ("published" as const),
  }));

  const combined = [...added, ...base];
  return options?.includeArchived
    ? combined
    : combined.filter((a) => a.status !== "archived");
}

export function getManagedArticleBySlug(slug: string): ManagedArticleItem | undefined {
  return getManagedArticles({ includeArchived: false }).find((a) => a.slug === slug);
}

export function upsertManagedArticle(input: {
  slug?: string;
  title: string;
  description: string;
  category: Exclude<BlogCategory, "All">;
  published?: string;
  image?: string;
  altText?: string;
  introduction?: string[];
  sources?: { label: string; url: string; note?: string }[];
  status?: "published" | "archived";
}): ManagedArticleItem {
  const store = loadStore();
  const today = new Date().toISOString().slice(0, 10);
  const slug =
    (input.slug || input.title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 80) || `post-${Date.now()}`;

  const existingBase = defaultArticles.find((a) => a.slug === slug);
  const existingAddedIdx = store.addedArticles.findIndex((a) => a.slug === slug);

  if (input.status === "archived") {
    if (!store.archivedArticleSlugs.includes(slug)) {
      store.archivedArticleSlugs.push(slug);
    }
  } else {
    store.archivedArticleSlugs = store.archivedArticleSlugs.filter((s) => s !== slug);
  }

  if (existingBase) {
    store.updatedArticles[slug] = {
      ...(store.updatedArticles[slug] || {}),
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      updated: today,
      ...(input.altText ? { altText: input.altText.trim() } : {}),
      ...(input.introduction ? { introduction: input.introduction } : {}),
      status: input.status || "published",
    };
    saveStore(store);
    return getManagedArticles({ includeArchived: true }).find((a) => a.slug === slug)!;
  }

  if (existingAddedIdx >= 0) {
    store.addedArticles[existingAddedIdx] = {
      ...store.addedArticles[existingAddedIdx],
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      updated: today,
      altText: input.altText?.trim() || store.addedArticles[existingAddedIdx].altText,
      introduction:
        input.introduction || store.addedArticles[existingAddedIdx].introduction,
      status: input.status || "published",
    };
    saveStore(store);
    return store.addedArticles[existingAddedIdx];
  }

  const newArticle: ManagedArticleItem = {
    slug,
    title: input.title.trim(),
    description: input.description.trim(),
    published: input.published || today,
    updated: today,
    category: input.category,
    image: input.image || "/navy.png",
    altText: input.altText?.trim() || `${input.title.trim()} — ESM Helpline Polur guide`,
    introduction:
      input.introduction && input.introduction.length > 0
        ? input.introduction
        : [input.description.trim()],
    body: [
      {
        id: "overview",
        h: "Key Guidance & Verification Notes",
        p: input.introduction && input.introduction.length > 0
          ? input.introduction
          : [input.description.trim()],
      },
    ],
    sources:
      input.sources && input.sources.length > 0
        ? input.sources
        : [{ label: "Department of Ex-Servicemen Welfare", url: "https://desw.gov.in/" }],
    faqs: [],
    status: input.status || "published",
  };

  store.addedArticles.unshift(newArticle);
  saveStore(store);
  return newArticle;
}

export function setArticleStatus(slug: string, status: "published" | "archived"): boolean {
  const store = loadStore();
  const exists = getManagedArticles({ includeArchived: true }).some((a) => a.slug === slug);
  if (!exists) return false;

  if (status === "archived") {
    if (!store.archivedArticleSlugs.includes(slug)) {
      store.archivedArticleSlugs.push(slug);
    }
  } else {
    store.archivedArticleSlugs = store.archivedArticleSlugs.filter((s) => s !== slug);
  }
  saveStore(store);
  return true;
}

export function getManagedFaqs(options?: {
  includeArchived?: boolean;
}): ManagedFaqItem[] {
  const store = loadStore();
  const deletedSet = new Set(store.deletedFaqIds);

  const base: ManagedFaqItem[] = defaultFaqs.map((f, idx) => {
    const id = `faq-base-${idx + 1}`;
    const patch = store.updatedFaqs[id];
    return {
      id,
      q: patch?.q ?? f.q,
      a: patch?.a ?? f.a,
      status: patch?.status ?? "published",
      updatedAt: patch?.updatedAt ?? "2026-11-01T00:00:00.000Z",
    };
  });

  const added = store.addedFaqs.map((f) => ({
    ...f,
    ...(store.updatedFaqs[f.id] || {}),
  }));

  const combined = [...added, ...base].filter((f) => !deletedSet.has(f.id));
  return options?.includeArchived
    ? combined
    : combined.filter((f) => f.status !== "archived");
}

export function upsertManagedFaq(input: {
  id?: string;
  q: string;
  a: string;
  status?: "published" | "archived";
}): ManagedFaqItem {
  const store = loadStore();
  const now = new Date().toISOString();

  if (input.id) {
    const addedIdx = store.addedFaqs.findIndex((f) => f.id === input.id);
    if (addedIdx >= 0) {
      store.addedFaqs[addedIdx] = {
        ...store.addedFaqs[addedIdx],
        q: input.q.trim(),
        a: input.a.trim(),
        status: input.status || store.addedFaqs[addedIdx].status,
        updatedAt: now,
      };
      saveStore(store);
      return store.addedFaqs[addedIdx];
    }

    store.updatedFaqs[input.id] = {
      ...(store.updatedFaqs[input.id] || {}),
      q: input.q.trim(),
      a: input.a.trim(),
      status: input.status || "published",
      updatedAt: now,
    };
    saveStore(store);
    return getManagedFaqs({ includeArchived: true }).find((f) => f.id === input.id)!;
  }

  const created: ManagedFaqItem = {
    id: `faq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    q: input.q.trim(),
    a: input.a.trim(),
    status: input.status || "published",
    updatedAt: now,
  };
  store.addedFaqs.unshift(created);
  saveStore(store);
  return created;
}

export function deleteManagedFaq(id: string): boolean {
  const store = loadStore();
  const exists = getManagedFaqs({ includeArchived: true }).some((f) => f.id === id);
  if (!exists) return false;

  const addedIdx = store.addedFaqs.findIndex((f) => f.id === id);
  if (addedIdx >= 0) {
    store.addedFaqs.splice(addedIdx, 1);
  } else if (!store.deletedFaqIds.includes(id)) {
    store.deletedFaqIds.push(id);
  }
  delete store.updatedFaqs[id];
  saveStore(store);
  return true;
}
