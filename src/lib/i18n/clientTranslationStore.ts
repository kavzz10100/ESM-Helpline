"use client";

import type { SupportedLang } from "./types";
import { enforcePureTargetScript, hasStaleMixedEnglish } from "./scriptPurity";

const STORAGE_PREFIX = "esm_tr_cache_v2_";
const MAX_PERSISTED_ENTRIES = 1800;
const BATCH_MAX_ITEMS = 45;
const MIN_REQUEST_GAP_MS = 180;
const DEFAULT_RETRY_AFTER_MS = 8000;
const MAX_RETRY_AFTER_MS = 60000;

// Synchronous in-memory cache hydrated once per language from localStorage
const memoryCaches = new Map<SupportedLang, Map<string, string>>();
const storageLoaded = new Set<SupportedLang>();

// Deduplicate identical in-flight string lookups per language
const inFlightStrings = new Map<string, Promise<string | null>>();

// Per-language pending batch queue
interface PendingItem {
  text: string;
  resolve: (value: string | null) => void;
}
const pendingQueues = new Map<SupportedLang, Map<string, PendingItem[]>>();
const flushTimers = new Map<SupportedLang, ReturnType<typeof setTimeout>>();

// Sequential network queue & graceful 429 backoff state
let networkChain: Promise<void> = Promise.resolve();
let lastNetworkCallAt = 0;
const cooldownUntil = new Map<SupportedLang, number>();
const consecutiveRateLimits = new Map<SupportedLang, number>();

function ensureCacheLoaded(lang: SupportedLang): Map<string, string> {
  let map = memoryCaches.get(lang);
  if (!map) {
    map = new Map<string, string>();
    memoryCaches.set(lang, map);
  }

  if (lang === "en" || storageLoaded.has(lang) || typeof window === "undefined") {
    return map;
  }

  storageLoaded.add(lang);
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (parsed && typeof parsed === "object") {
        let cleaned = false;
        for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
          if (typeof v === "string" && v.trim() && v.trim() !== k.trim()) {
            if (hasStaleMixedEnglish(lang, v)) {
              cleaned = true;
              continue;
            }
            map.set(k, v);
          }
        }
        if (cleaned) {
          persistCache(lang, map);
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return map;
}

function persistCache(lang: SupportedLang, map: Map<string, string>): void {
  if (lang === "en" || typeof window === "undefined") return;
  try {
    const entries = Array.from(map.entries());
    const slice =
      entries.length > MAX_PERSISTED_ENTRIES
        ? entries.slice(entries.length - MAX_PERSISTED_ENTRIES)
        : entries;
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${lang}`,
      JSON.stringify(Object.fromEntries(slice))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function hydrateLangCacheSync(lang: SupportedLang): Map<string, string> {
  return ensureCacheLoaded(lang);
}

export function getCachedTranslationSync(
  lang: SupportedLang,
  text: string
): string | undefined {
  if (lang === "en") return text;
  const map = ensureCacheLoaded(lang);
  return map.get(text);
}

export function isLanguageInCooldown(lang: SupportedLang): boolean {
  const until = cooldownUntil.get(lang) ?? 0;
  return Date.now() < until;
}

function parseRetryAfterMs(res: Response, bodyRetrySeconds?: unknown): number {
  const header = res.headers.get("Retry-After");
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(MAX_RETRY_AFTER_MS, Math.max(2000, Math.ceil(seconds * 1000)));
    }
    const dateMs = Date.parse(header);
    if (Number.isFinite(dateMs)) {
      const diff = dateMs - Date.now();
      if (diff > 0) return Math.min(MAX_RETRY_AFTER_MS, Math.max(2000, diff));
    }
  }
  if (typeof bodyRetrySeconds === "number" && Number.isFinite(bodyRetrySeconds) && bodyRetrySeconds > 0) {
    return Math.min(MAX_RETRY_AFTER_MS, Math.max(2000, Math.ceil(bodyRetrySeconds * 1000)));
  }
  return DEFAULT_RETRY_AFTER_MS;
}

function enqueueNetworkTask(task: () => Promise<void>): Promise<void> {
  const next = networkChain.then(async () => {
    const elapsed = Date.now() - lastNetworkCallAt;
    if (elapsed < MIN_REQUEST_GAP_MS) {
      await new Promise((r) => setTimeout(r, MIN_REQUEST_GAP_MS - elapsed));
    }
    try {
      await task();
    } finally {
      lastNetworkCallAt = Date.now();
    }
  });
  networkChain = next.catch(() => undefined);
  return next;
}

async function flushQueueForLang(lang: SupportedLang): Promise<void> {
  const queueMap = pendingQueues.get(lang);
  if (!queueMap || queueMap.size === 0) return;

  const entries = Array.from(queueMap.entries());
  queueMap.clear();

  const map = ensureCacheLoaded(lang);

  // Resolve any strings that arrived in cache while queued
  const uncachedEntries: [string, PendingItem[]][] = [];
  for (const [text, waiters] of entries) {
    const cached = map.get(text);
    if (cached) {
      waiters.forEach((w) => w.resolve(cached));
    } else {
      uncachedEntries.push([text, waiters]);
    }
  }

  if (uncachedEntries.length === 0) return;

  // Respect active 429 cooldown without looping
  if (isLanguageInCooldown(lang)) {
    uncachedEntries.forEach(([, waiters]) => waiters.forEach((w) => w.resolve(null)));
    return;
  }

  for (let i = 0; i < uncachedEntries.length; i += BATCH_MAX_ITEMS) {
    const chunk = uncachedEntries.slice(i, i + BATCH_MAX_ITEMS);

    if (isLanguageInCooldown(lang)) {
      chunk.forEach(([, waiters]) => waiters.forEach((w) => w.resolve(null)));
      continue;
    }

    const texts = chunk.map(([txt]) => txt);

    await enqueueNetworkTask(async () => {
      if (isLanguageInCooldown(lang)) {
        chunk.forEach(([, waiters]) => waiters.forEach((w) => w.resolve(null)));
        return;
      }

      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ targetLang: lang, texts }),
        });

        let payload: {
          translations?: Record<string, string>;
          rateLimited?: boolean;
          retryAfterSeconds?: number;
        } = {};
        try {
          payload = (await res.json()) as typeof payload;
        } catch {
          payload = {};
        }

        // Apply any returned partial/full translations immediately
        let updatedCache = false;
        if (payload.translations && typeof payload.translations === "object") {
          for (const [orig, tr] of Object.entries(payload.translations)) {
            if (typeof tr === "string" && tr.trim()) {
              const pure = enforcePureTargetScript(tr, lang);
              if (pure.trim() && pure.trim() !== orig.trim()) {
                map.set(orig, pure);
                updatedCache = true;
              }
            }
          }
          if (updatedCache) {
            persistCache(lang, map);
          }
        }

        if (res.status === 429 || payload.rateLimited) {
          const hits = (consecutiveRateLimits.get(lang) ?? 0) + 1;
          consecutiveRateLimits.set(lang, hits);
          const baseDelay = parseRetryAfterMs(res, payload.retryAfterSeconds);
          const backoffMultiplier = Math.min(4, Math.pow(1.5, hits - 1));
          const delayMs = Math.min(MAX_RETRY_AFTER_MS, Math.round(baseDelay * backoffMultiplier));
          cooldownUntil.set(lang, Date.now() + delayMs);
        } else if (res.ok) {
          consecutiveRateLimits.delete(lang);
          cooldownUntil.delete(lang);
        }

        for (const [orig, waiters] of chunk) {
          const tr = map.get(orig) ?? null;
          waiters.forEach((w) => w.resolve(tr));
        }
      } catch {
        for (const [orig, waiters] of chunk) {
          const tr = map.get(orig) ?? null;
          waiters.forEach((w) => w.resolve(tr));
        }
      }
    });
  }
}

/**
 * Batch-requests translations for an array of strings, deduplicating concurrent
 * identical lookups and respecting 429 cooldowns without tight retries.
 */
export async function requestBatchTranslations(
  lang: SupportedLang,
  texts: string[]
): Promise<Map<string, string>> {
  const result = new Map<string, string>();
  if (lang === "en" || texts.length === 0) return result;

  const map = ensureCacheLoaded(lang);
  const missing: string[] = [];

  for (const raw of texts) {
    const existing = map.get(raw);
    if (existing) {
      result.set(raw, existing);
    } else {
      missing.push(raw);
    }
  }

  if (missing.length === 0 || isLanguageInCooldown(lang)) {
    return result;
  }

  const uniqueMissing = Array.from(new Set(missing));
  const promises = uniqueMissing.map((text) => {
    const flightKey = `${lang}::${text}`;
    const existingPromise = inFlightStrings.get(flightKey);
    if (existingPromise) {
      return existingPromise.then((tr) => ({ text, tr }));
    }

    const promise = new Promise<string | null>((resolve) => {
      let langQueue = pendingQueues.get(lang);
      if (!langQueue) {
        langQueue = new Map<string, PendingItem[]>();
        pendingQueues.set(lang, langQueue);
      }
      const list = langQueue.get(text) ?? [];
      list.push({ text, resolve });
      langQueue.set(text, list);

      if (!flushTimers.has(lang)) {
        const timer = setTimeout(() => {
          flushTimers.delete(lang);
          void flushQueueForLang(lang);
        }, 25);
        flushTimers.set(lang, timer);
      }
    }).finally(() => {
      inFlightStrings.delete(flightKey);
    });

    inFlightStrings.set(flightKey, promise);
    return promise.then((tr) => ({ text, tr }));
  });

  const settled = await Promise.all(promises);
  for (const { text, tr } of settled) {
    if (tr) {
      result.set(text, tr);
    }
  }
  return result;
}
