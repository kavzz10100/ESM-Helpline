import "server-only";
import fs from "fs";
import path from "path";
import { defaultEchsFacilities, type EchsLocatorFacility } from "./echsData";

const ECHS_STORE_FILE = path.join(process.cwd(), "data", "echs-overrides.json");

interface EchsStoreOverrides {
  updated: Record<string, Partial<EchsLocatorFacility>>;
  added: EchsLocatorFacility[];
  deletedIds: string[];
}

let cache: EchsStoreOverrides | null = null;

function loadOverrides(): EchsStoreOverrides {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(ECHS_STORE_FILE)) {
      const raw = fs.readFileSync(ECHS_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      cache = {
        updated: parsed.updated || {},
        added: parsed.added || [],
        deletedIds: parsed.deletedIds || [],
      };
      return cache;
    }
  } catch (err) {
    console.error("Failed to load ECHS overrides:", err);
  }
  cache = { updated: {}, added: [], deletedIds: [] };
  return cache;
}

function saveOverrides(data: EchsStoreOverrides) {
  cache = data;
  try {
    const dir = path.dirname(ECHS_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(ECHS_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save ECHS overrides:", err);
  }
}

export function getAllEchsFacilities(): EchsLocatorFacility[] {
  const overrides = loadOverrides();
  const deletedSet = new Set(overrides.deletedIds);

  const baseList = defaultEchsFacilities
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => {
      const patch = overrides.updated[item.id];
      return patch ? { ...item, ...patch } : item;
    });

  const addedList = overrides.added.filter((item) => !deletedSet.has(item.id));
  return [...addedList, ...baseList];
}

export function addEchsFacility(
  facility: Omit<EchsLocatorFacility, "id" | "mapsUrl"> & { mapsUrl?: string }
): EchsLocatorFacility {
  const overrides = loadOverrides();
  const id = `echs-custom-${Date.now()}`;
  const query = encodeURIComponent(
    `${facility.name}, ${facility.address || facility.city}, India`
  );
  const newRecord: EchsLocatorFacility = {
    ...facility,
    id,
    mapsUrl: facility.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${query}`,
    lastVerifiedDate:
      facility.lastVerifiedDate || new Date().toISOString().split("T")[0],
  };

  overrides.added = [newRecord, ...overrides.added];
  saveOverrides(overrides);
  return newRecord;
}

export function updateEchsFacility(
  id: string,
  updates: Partial<EchsLocatorFacility>
): EchsLocatorFacility | null {
  const overrides = loadOverrides();
  const today = new Date().toISOString().split("T")[0];

  // Check added list first
  const addedIndex = overrides.added.findIndex((item) => item.id === id);
  if (addedIndex !== -1) {
    const updatedItem: EchsLocatorFacility = {
      ...overrides.added[addedIndex],
      ...updates,
      lastVerifiedDate: updates.lastVerifiedDate || today,
    };
    overrides.added[addedIndex] = updatedItem;
    saveOverrides(overrides);
    return updatedItem;
  }

  // Check default list
  const baseItem = defaultEchsFacilities.find((item) => item.id === id);
  if (!baseItem) return null;

  const currentPatch = overrides.updated[id] || {};
  const nextPatch: Partial<EchsLocatorFacility> = {
    ...currentPatch,
    ...updates,
    lastVerifiedDate: updates.lastVerifiedDate || today,
  };
  overrides.updated[id] = nextPatch;
  saveOverrides(overrides);
  return { ...baseItem, ...nextPatch };
}

export function deleteEchsFacility(id: string): boolean {
  const overrides = loadOverrides();
  const inAdded = overrides.added.some((item) => item.id === id);
  const inDefault = defaultEchsFacilities.some((item) => item.id === id);
  if (!inAdded && !inDefault) return false;

  if (inAdded) {
    overrides.added = overrides.added.filter((item) => item.id !== id);
  } else if (!overrides.deletedIds.includes(id)) {
    overrides.deletedIds.push(id);
  }
  saveOverrides(overrides);
  return true;
}

export function resetEchsStore(): EchsLocatorFacility[] {
  const empty: EchsStoreOverrides = { updated: {}, added: [], deletedIds: [] };
  saveOverrides(empty);
  return defaultEchsFacilities;
}
