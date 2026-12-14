import fs from "fs";
import path from "path";
import {
  defaultMediaVideos,
  normalizeMediaEmbedUrl,
  type MediaVideoItem,
} from "@/data/mediaVideos";

const MEDIA_STORE_FILE = path.join(process.cwd(), "data", "media-videos.json");

let customVideosCache: MediaVideoItem[] | null = null;

function loadCustomVideos(): MediaVideoItem[] {
  if (customVideosCache !== null) return customVideosCache;
  try {
    if (fs.existsSync(MEDIA_STORE_FILE)) {
      const raw = fs.readFileSync(MEDIA_STORE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        customVideosCache = parsed;
        return customVideosCache;
      }
    }
  } catch (err) {
    console.error("Failed to read media-videos.json:", err);
  }
  customVideosCache = [];
  return customVideosCache;
}

function saveCustomVideos(items: MediaVideoItem[]) {
  customVideosCache = items;
  try {
    const dir = path.dirname(MEDIA_STORE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(MEDIA_STORE_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save media-videos.json:", err);
  }
}

export function getAllMediaVideos(opts?: { includeUnpublished?: boolean }): MediaVideoItem[] {
  const custom = loadCustomVideos();
  const mergedMap = new Map<string, MediaVideoItem>();
  for (const item of defaultMediaVideos) mergedMap.set(item.id, item);
  for (const item of custom) mergedMap.set(item.id, item);

  const all = Array.from(mergedMap.values());
  const filtered = opts?.includeUnpublished
    ? all
    : all.filter((v) => v.status !== "draft");

  return filtered.sort((a, b) => (a.publishedDate < b.publishedDate ? 1 : -1));
}

export function createMediaVideo(input: Omit<MediaVideoItem, "id">): MediaVideoItem {
  const custom = loadCustomVideos();
  const slug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
  const id = `${slug || "video"}-${Date.now().toString(36)}`;
  const item: MediaVideoItem = {
    ...input,
    id,
    embedUrl:
      input.sourceType === "embed" && input.embedUrl
        ? normalizeMediaEmbedUrl(input.embedUrl)
        : input.embedUrl,
    status: input.status ?? "published",
  };
  saveCustomVideos([item, ...custom]);
  return item;
}

export function deleteMediaVideo(id: string): boolean {
  const custom = loadCustomVideos();
  const next = custom.filter((v) => v.id !== id);
  if (next.length === custom.length) return false;
  saveCustomVideos(next);
  return true;
}
