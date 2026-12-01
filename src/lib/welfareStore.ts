import fs from "fs";
import path from "path";
import {
  allStatesWelfareData,
  universalCentralSchemes,
  type StateWelfareRecord,
  type DistrictOfficeRecord,
  type WelfareSchemeRecord,
  type StateRSBRecord,
} from "./welfareData";

const OVERRIDES_FILE = path.join(process.cwd(), "data", "welfare-overrides.json");

// In-memory cache for overrides
let overridesCache: Record<string, Partial<StateWelfareRecord>> | null = null;

function loadOverrides(): Record<string, Partial<StateWelfareRecord>> {
  if (overridesCache !== null) {
    return overridesCache;
  }
  try {
    if (fs.existsSync(OVERRIDES_FILE)) {
      const raw = fs.readFileSync(OVERRIDES_FILE, "utf8");
      overridesCache = JSON.parse(raw);
      return overridesCache || {};
    }
  } catch (err) {
    console.error("Failed to load welfare overrides:", err);
  }
  overridesCache = {};
  return overridesCache;
}

function saveOverrides(overrides: Record<string, Partial<StateWelfareRecord>>) {
  overridesCache = overrides;
  try {
    const dir = path.dirname(OVERRIDES_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(overrides, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save welfare overrides:", err);
  }
}

/**
 * Merge base state data with admin overrides
 */
function applyOverrides(base: StateWelfareRecord, override?: Partial<StateWelfareRecord>): StateWelfareRecord {
  if (!override) return base;
  return {
    ...base,
    ...override,
    rsb: {
      ...base.rsb,
      ...(override.rsb || {}),
    },
    // If districts or schemes were updated, prefer updated list
    districts: override.districts || base.districts,
    schemes: override.schemes || base.schemes,
    circularsAndForms: override.circularsAndForms || base.circularsAndForms,
    lastUpdatedDate: override.lastUpdatedDate || base.lastUpdatedDate,
  };
}

/**
 * Get all 36 States and UTs with applied overrides
 */
export function getAllWelfareStates(): StateWelfareRecord[] {
  const overrides = loadOverrides();
  return allStatesWelfareData.map((st) => applyOverrides(st, overrides[st.slug]));
}

/**
 * Get a specific state by slug
 */
export function getStateWelfare(slug: string): StateWelfareRecord | undefined {
  const norm = slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const targetSlug = norm === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : norm;

  const base = allStatesWelfareData.find(
    (s) => s.slug === targetSlug || s.slug.replace(/-/g, "") === targetSlug.replace(/-/g, "")
  );
  if (!base) return undefined;

  const overrides = loadOverrides();
  return applyOverrides(base, overrides[base.slug]);
}

/**
 * Admin: Update a state's records (RSB info, districts, schemes, verification status)
 */
export function updateStateWelfare(
  slug: string,
  updates: {
    rsb?: Partial<StateRSBRecord>;
    districts?: DistrictOfficeRecord[];
    schemes?: WelfareSchemeRecord[];
    verificationSummary?: string;
  }
): StateWelfareRecord | null {
  const norm = slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const targetSlug = norm === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : norm;

  const base = allStatesWelfareData.find((s) => s.slug === targetSlug);
  if (!base) return null;

  const overrides = loadOverrides();
  const currentOverride = overrides[base.slug] || {};

  const newOverride: Partial<StateWelfareRecord> = {
    ...currentOverride,
    lastUpdatedDate: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    ...(updates.verificationSummary ? { verificationSummary: updates.verificationSummary } : {}),
  };

  if (updates.rsb) {
    newOverride.rsb = {
      ...(base.rsb),
      ...(currentOverride.rsb || {}),
      ...updates.rsb,
      lastUpdatedDate: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
  }

  if (updates.districts) {
    newOverride.districts = updates.districts;
    newOverride.totalZsbCount = updates.districts.length;
  }

  if (updates.schemes) {
    newOverride.schemes = updates.schemes;
  }

  overrides[base.slug] = newOverride;
  saveOverrides(overrides);

  return applyOverrides(base, newOverride);
}

/**
 * Admin: Reset a state back to default
 */
export function resetStateWelfare(slug: string): StateWelfareRecord | null {
  const norm = slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const targetSlug = norm === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : norm;

  const base = allStatesWelfareData.find((s) => s.slug === targetSlug);
  if (!base) return null;

  const overrides = loadOverrides();
  if (overrides[base.slug]) {
    delete overrides[base.slug];
    saveOverrides(overrides);
  }

  return base;
}

export { universalCentralSchemes };
export type { StateWelfareRecord, DistrictOfficeRecord, WelfareSchemeRecord, StateRSBRecord };
