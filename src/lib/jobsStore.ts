import "server-only";
import fs from "fs";
import path from "path";
import {
  defaultVeteranJobs,
  isJobExpired,
  type ExperienceBucket,
  type JobCategory,
  type JobStatus,
  type QualificationBucket,
  type VeteranJobRecord,
} from "./jobsData";
import { getTodayIsoDate } from "./dateUtils";

const JOBS_STORE_FILE = path.join(process.cwd(), "data", "jobs-overrides.json");

interface JobsOverridesStore {
  added: VeteranJobRecord[];
  updated: Record<string, Partial<VeteranJobRecord>>;
  deletedIds: string[];
}

let cache: JobsOverridesStore | null = null;

function loadStore(): JobsOverridesStore {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(JOBS_STORE_FILE)) {
      const raw = fs.readFileSync(JOBS_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      cache = {
        added: Array.isArray(parsed.added) ? parsed.added : [],
        updated: parsed.updated && typeof parsed.updated === "object" ? parsed.updated : {},
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
      };
      return cache;
    }
  } catch (err) {
    console.error("Failed to load jobs overrides:", err);
  }
  cache = { added: [], updated: {}, deletedIds: [] };
  return cache;
}

function saveStore(data: JobsOverridesStore) {
  cache = data;
  try {
    const dir = path.dirname(JOBS_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(JOBS_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save jobs overrides:", err);
  }
}

export function slugifyJobTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function mergeJob(
  base: VeteranJobRecord,
  patch?: Partial<VeteranJobRecord>
): VeteranJobRecord {
  if (!patch) return base;
  return {
    ...base,
    ...patch,
    id: base.id,
  };
}

export function getAllVeteranJobs(options?: {
  includeUnpublished?: boolean;
}): VeteranJobRecord[] {
  const store = loadStore();
  const deletedSet = new Set(store.deletedIds);

  const baseList = defaultVeteranJobs
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => mergeJob(item, store.updated[item.id]));

  const addedList = store.added
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => mergeJob(item, store.updated[item.id]));

  const combined = [...addedList, ...baseList].filter((item) =>
    options?.includeUnpublished ? true : item.status === "published"
  );

  // Active opportunities before expired ones; within each group sort by updatedAt desc
  return combined.sort((a, b) => {
    const aExp = isJobExpired(a) ? 1 : 0;
    const bExp = isJobExpired(b) ? 1 : 0;
    if (aExp !== bExp) return aExp - bExp;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function getVeteranJobBySlug(
  slug: string,
  options?: { includeUnpublished?: boolean }
): VeteranJobRecord | undefined {
  return getAllVeteranJobs(options).find((j) => j.slug === slug);
}

export function getVeteranJobById(id: string): VeteranJobRecord | undefined {
  return getAllVeteranJobs({ includeUnpublished: true }).find((j) => j.id === id);
}

export interface CreateJobInput {
  jobTitle: string;
  slug?: string;
  organization: string;
  location: string;
  state: string;
  qualification: string;
  qualificationBucket: QualificationBucket;
  experience: string;
  experienceBucket: ExperienceBucket;
  jobType: string;
  category: JobCategory;
  eligibilityConditions: string;
  lastDateToApply?: string | null;
  deadlineNote?: string;
  officialApplicationLink: string;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate?: string;
  overview: string;
  applicationSteps?: string[];
  manuallyMarkedExpired?: boolean;
  status?: JobStatus;
}

export function createVeteranJob(input: CreateJobInput): VeteranJobRecord {
  const store = loadStore();
  const today = getTodayIsoDate();
  const existingSlugs = new Set(
    getAllVeteranJobs({ includeUnpublished: true }).map((j) => j.slug)
  );

  let baseSlug = slugifyJobTitle(input.slug || input.jobTitle) || `job-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (existingSlugs.has(uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const record: VeteranJobRecord = {
    id: `job-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: uniqueSlug,
    jobTitle: input.jobTitle.trim(),
    organization: input.organization.trim(),
    location: input.location.trim(),
    state: input.state.trim() || "All India",
    qualification: input.qualification.trim(),
    qualificationBucket: input.qualificationBucket,
    experience: input.experience.trim(),
    experienceBucket: input.experienceBucket,
    jobType: input.jobType.trim(),
    category: input.category,
    eligibilityConditions: input.eligibilityConditions.trim(),
    lastDateToApply: input.lastDateToApply ? input.lastDateToApply.trim() : null,
    deadlineNote: input.deadlineNote?.trim() || undefined,
    officialApplicationLink: input.officialApplicationLink.trim(),
    sourceName: input.sourceName.trim(),
    sourceUrl: input.sourceUrl.trim(),
    lastVerifiedDate: input.lastVerifiedDate || today,
    overview: input.overview.trim(),
    applicationSteps: input.applicationSteps?.filter((s) => s.trim().length > 0),
    manuallyMarkedExpired: Boolean(input.manuallyMarkedExpired),
    status: input.status || "published",
    updatedAt: new Date().toISOString(),
  };

  store.added = [record, ...store.added];
  saveStore(store);
  return record;
}

export function updateVeteranJob(
  id: string,
  patch: Partial<Omit<VeteranJobRecord, "id">>
): VeteranJobRecord | null {
  const store = loadStore();
  const existing = getVeteranJobById(id);
  if (!existing) return null;

  const cleanPatch: Partial<VeteranJobRecord> = {
    ...patch,
    updatedAt: new Date().toISOString(),
  };

  if (cleanPatch.slug && cleanPatch.slug !== existing.slug) {
    const normalized = slugifyJobTitle(cleanPatch.slug);
    const conflict = getAllVeteranJobs({ includeUnpublished: true }).some(
      (j) => j.id !== id && j.slug === normalized
    );
    cleanPatch.slug = conflict ? `${normalized}-${Date.now().toString().slice(-4)}` : normalized;
  }

  const addedIdx = store.added.findIndex((item) => item.id === id);
  if (addedIdx >= 0) {
    store.added[addedIdx] = mergeJob(store.added[addedIdx], cleanPatch);
    delete store.updated[id];
  } else {
    store.updated[id] = {
      ...(store.updated[id] || {}),
      ...cleanPatch,
    };
  }

  saveStore(store);
  return getVeteranJobById(id) ?? null;
}

export function deleteVeteranJob(id: string): boolean {
  const store = loadStore();
  const existing = getVeteranJobById(id);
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
