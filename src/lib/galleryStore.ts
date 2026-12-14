import "server-only";
import fs from "fs";
import path from "path";
import { gallery as defaultGallery, type GalleryItem } from "@/lib/content";

export interface ManagedGalleryItem extends GalleryItem {
  id: string;
  isDefault?: boolean;
  createdAt?: string;
}

interface GalleryStoreData {
  added: ManagedGalleryItem[];
  removedSrcs: string[];
}

const GALLERY_STORE_FILE = path.join(process.cwd(), "data", "gallery-items.json");
let cache: GalleryStoreData | null = null;

function loadStore(): GalleryStoreData {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(GALLERY_STORE_FILE)) {
      const raw = fs.readFileSync(GALLERY_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      cache = {
        added: Array.isArray(parsed.added) ? parsed.added : [],
        removedSrcs: Array.isArray(parsed.removedSrcs) ? parsed.removedSrcs : [],
      };
      return cache;
    }
  } catch (err) {
    console.error("Failed to read gallery-items.json:", err);
  }
  cache = { added: [], removedSrcs: [] };
  return cache;
}

function saveStore(data: GalleryStoreData) {
  cache = data;
  try {
    const dir = path.dirname(GALLERY_STORE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(GALLERY_STORE_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save gallery-items.json:", err);
  }
}

export function getAllGalleryItems(): ManagedGalleryItem[] {
  const store = loadStore();
  const removed = new Set(store.removedSrcs);
  const builtIn: ManagedGalleryItem[] = defaultGallery
    .filter((item) => !removed.has(item.src))
    .map((item, idx) => ({
      ...item,
      id: `default-${idx}`,
      isDefault: true,
    }));

  return [...store.added, ...builtIn];
}

export function createGalleryItem(input: {
  src: string;
  alt: string;
  caption?: string;
}): ManagedGalleryItem {
  const store = loadStore();
  const item: ManagedGalleryItem = {
    id: `gal-${Date.now().toString(36)}`,
    src: input.src.trim(),
    alt: input.alt.trim(),
    caption: input.caption?.trim() || undefined,
    createdAt: new Date().toISOString(),
  };
  saveStore({
    ...store,
    added: [item, ...store.added],
    removedSrcs: store.removedSrcs.filter((s) => s !== item.src),
  });
  return item;
}

export function deleteGalleryItem(id: string): boolean {
  const store = loadStore();
  const inAdded = store.added.some((g) => g.id === id);
  if (inAdded) {
    saveStore({
      ...store,
      added: store.added.filter((g) => g.id !== id),
    });
    return true;
  }

  if (id.startsWith("default-")) {
    const idx = Number(id.replace("default-", ""));
    const target = defaultGallery[idx];
    if (target) {
      saveStore({
        ...store,
        removedSrcs: Array.from(new Set([...store.removedSrcs, target.src])),
      });
      return true;
    }
  }
  return false;
}
