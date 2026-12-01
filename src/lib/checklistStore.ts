import "server-only";
import fs from "fs";
import path from "path";
import {
  defaultServiceChecklists,
  type ChecklistDocumentItem,
  type ChecklistServiceKey,
  type ServiceChecklistConfig,
} from "./checklistData";

const OVERRIDES_FILE = path.join(process.cwd(), "data", "checklist-overrides.json");

let cache: Record<string, Partial<ServiceChecklistConfig>> | null = null;

function loadOverrides(): Record<string, Partial<ServiceChecklistConfig>> {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(OVERRIDES_FILE)) {
      const raw = fs.readFileSync(OVERRIDES_FILE, "utf8");
      cache = JSON.parse(raw) || {};
      return cache!;
    }
  } catch (err) {
    console.error("Failed to load checklist overrides:", err);
  }
  cache = {};
  return cache;
}

function saveOverrides(overrides: Record<string, Partial<ServiceChecklistConfig>>) {
  cache = overrides;
  try {
    const dir = path.dirname(OVERRIDES_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(overrides, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save checklist overrides:", err);
  }
}

function mergeConfig(
  base: ServiceChecklistConfig,
  override?: Partial<ServiceChecklistConfig>
): ServiceChecklistConfig {
  if (!override) return base;
  return {
    ...base,
    ...override,
    documents: override.documents ?? base.documents,
    lastUpdatedDate: override.lastUpdatedDate ?? base.lastUpdatedDate,
  };
}

export function getAllServiceChecklists(): ServiceChecklistConfig[] {
  const overrides = loadOverrides();
  return defaultServiceChecklists.map((base) => mergeConfig(base, overrides[base.key]));
}

export function getServiceChecklist(key: ChecklistServiceKey): ServiceChecklistConfig | undefined {
  const base = defaultServiceChecklists.find((c) => c.key === key);
  if (!base) return undefined;
  const overrides = loadOverrides();
  return mergeConfig(base, overrides[base.key]);
}

export function updateServiceChecklist(
  key: ChecklistServiceKey,
  updates: {
    title?: string;
    summary?: string;
    officialAuthority?: string;
    officialPortalLabel?: string;
    officialPortalUrl?: string;
    documents?: ChecklistDocumentItem[];
  }
): ServiceChecklistConfig | null {
  const base = defaultServiceChecklists.find((c) => c.key === key);
  if (!base) return null;

  const overrides = loadOverrides();
  const prev = overrides[key] || {};
  const updatedDate = new Date().toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const nextOverride: Partial<ServiceChecklistConfig> = {
    ...prev,
    ...(updates.title ? { title: updates.title } : {}),
    ...(updates.summary ? { summary: updates.summary } : {}),
    ...(updates.officialAuthority ? { officialAuthority: updates.officialAuthority } : {}),
    ...(updates.officialPortalLabel ? { officialPortalLabel: updates.officialPortalLabel } : {}),
    ...(updates.officialPortalUrl ? { officialPortalUrl: updates.officialPortalUrl } : {}),
    ...(updates.documents ? { documents: updates.documents } : {}),
    lastUpdatedDate: updatedDate,
  };

  overrides[key] = nextOverride;
  saveOverrides(overrides);

  return mergeConfig(base, nextOverride);
}

export function resetServiceChecklist(key: ChecklistServiceKey): ServiceChecklistConfig | null {
  const base = defaultServiceChecklists.find((c) => c.key === key);
  if (!base) return null;

  const overrides = loadOverrides();
  if (overrides[key]) {
    delete overrides[key];
    saveOverrides(overrides);
  }
  return base;
}
