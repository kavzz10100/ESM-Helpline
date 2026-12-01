import "server-only";
import fs from "fs";
import path from "path";
import {
  defaultWelfareUpdates,
  type UpdateCategory,
  type UpdateStatus,
  type WelfareUpdateRecord,
} from "./updatesData";
import { compareIsoDates, getTodayIsoDate } from "./dateUtils";

const UPDATES_STORE_FILE = path.join(process.cwd(), "data", "updates-overrides.json");

interface UpdatesOverridesStore {
  added: WelfareUpdateRecord[];
  updated: Record<string, Partial<WelfareUpdateRecord>>;
  deletedIds: string[];
}

let cache: UpdatesOverridesStore | null = null;

function loadStore(): UpdatesOverridesStore {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(UPDATES_STORE_FILE)) {
      const raw = fs.readFileSync(UPDATES_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      cache = {
        added: Array.isArray(parsed.added) ? parsed.added : [],
        updated: parsed.updated && typeof parsed.updated === "object" ? parsed.updated : {},
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
      };
      return cache;
    }
  } catch (err) {
    console.error("Failed to load updates overrides:", err);
  }
  cache = { added: [], updated: {}, deletedIds: [] };
  return cache;
}

function saveStore(data: UpdatesOverridesStore) {
  cache = data;
  try {
    const dir = path.dirname(UPDATES_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(UPDATES_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save updates overrides:", err);
  }
}

export function slugifyUpdateTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function mergeUpdate(
  base: WelfareUpdateRecord,
  patch?: Partial<WelfareUpdateRecord>
): WelfareUpdateRecord {
  if (!patch) return base;
  return {
    ...base,
    ...patch,
    id: base.id,
  };
}

export function getAllWelfareUpdates(options?: {
  includeUnpublished?: boolean;
}): WelfareUpdateRecord[] {
  const store = loadStore();
  const deletedSet = new Set(store.deletedIds);

  const baseList = defaultWelfareUpdates
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => mergeUpdate(item, store.updated[item.id]));

  const addedList = store.added
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => mergeUpdate(item, store.updated[item.id]));

  const combined = [...addedList, ...baseList].filter((item) =>
    options?.includeUnpublished ? true : item.status === "published"
  );

  // Sort newest publishedDate first, then updatedAt desc
  return combined.sort((a, b) => {
    const dateDiff = compareIsoDates(b.publishedDate, a.publishedDate);
    if (dateDiff !== 0) return dateDiff;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function getWelfareUpdateBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean }
): WelfareUpdateRecord | undefined {
  return getAllWelfareUpdates(options).find((u) => u.slug === slug);
}

export function getWelfareUpdateById(id: string): WelfareUpdateRecord | undefined {
  return getAllWelfareUpdates({ includeUnpublished: true }).find((u) => u.id === id);
}

export interface CreateUpdateInput {
  title: string;
  slug?: string;
  shortDescription: string;
  category: UpdateCategory;
  publishedDate: string;
  issuingAuthority: string;
  circularReference?: string;
  officialSourceUrl: string;
  pdfUrl?: string;
  lastVerifiedDate?: string;
  officialCircularText: string;
  esmHelplineSummary: string;
  actionSteps?: string[];
  featured?: boolean;
  status?: UpdateStatus;
}

export function createWelfareUpdate(input: CreateUpdateInput): WelfareUpdateRecord {
  const store = loadStore();
  const today = getTodayIsoDate();
  const existingSlugs = new Set(
    getAllWelfareUpdates({ includeUnpublished: true }).map((u) => u.slug)
  );

  let baseSlug = slugifyUpdateTitle(input.slug || input.title) || `update-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (existingSlugs.has(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const record: WelfareUpdateRecord = {
    id: `upd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: uniqueSlug,
    title: input.title.trim(),
    shortDescription: input.shortDescription.trim(),
    category: input.category,
    publishedDate: input.publishedDate || today,
    issuingAuthority: input.issuingAuthority.trim(),
    circularReference: input.circularReference?.trim() || undefined,
    officialSourceUrl: input.officialSourceUrl.trim(),
    pdfUrl: input.pdfUrl?.trim() || undefined,
    lastVerifiedDate: input.lastVerifiedDate || today,
    officialCircularText: input.officialCircularText.trim(),
    esmHelplineSummary: input.esmHelplineSummary.trim(),
    actionSteps: input.actionSteps?.filter((s) => s.trim().length > 0),
    featured: Boolean(input.featured),
    status: input.status || "published",
    updatedAt: new Date().toISOString(),
  };

  store.added = [record, ...store.added];
  saveStore(store);
  return record;
}

export function updateWelfareUpdate(
  id: string,
  patch: Partial<Omit<WelfareUpdateRecord, "id">>
): WelfareUpdateRecord | null {
  const store = loadStore();
  const existing = getWelfareUpdateById(id);
  if (!existing) return null;

  const cleanPatch: Partial<WelfareUpdateRecord> = {
    ...patch,
    updatedAt: new Date().toISOString(),
  };

  // Ensure slug uniqueness if changed
  if (cleanPatch.slug && cleanPatch.slug !== existing.slug) {
    const normalized = slugifyUpdateTitle(cleanPatch.slug);
    const conflict = getAllWelfareUpdates({ includeUnpublished: true }).some(
      (u) => u.id !== id && u.slug === normalized
    );
    cleanPatch.slug = conflict ? `${normalized}-${Date.now().toString().slice(-4)}` : normalized;
  }

  const addedIdx = store.added.findIndex((item) => item.id === id);
  if (addedIdx >= 0) {
    store.added[addedIdx] = mergeUpdate(store.added[addedIdx], cleanPatch);
    delete store.updated[id];
  } else {
    store.updated[id] = {
      ...(store.updated[id] || {}),
      ...cleanPatch,
    };
  }

  saveStore(store);
  return getWelfareUpdateById(id) ?? null;
}

export function deleteWelfareUpdate(id: string): boolean {
  const store = loadStore();
  const existing = getWelfareUpdateById(id);
  if (!existing) return false;

  const addedIdx = store.added.findIndex((item) => item.id === id);
  if (addedIdx >= 0) {
    store.added.splice(addedIdx, 1);
  } else if (!store.deletedIds.includes(id)) {
    store.deletedIds.push(id);
  }
  delete store.updated[id];
  saveStore(store);
  return true;
}
