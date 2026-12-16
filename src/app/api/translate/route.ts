import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { enforcePureTargetScript } from "@/lib/i18n/scriptPurity";
import type { SupportedLang } from "@/lib/i18n/types";

export const runtime = "nodejs";

const TARGET_LANGS = ["ta", "te", "ml", "kn", "hi"] as const;
const SEPARATOR_TOKEN = "[[[ESM_BR_7429]]]";
const MAX_CACHE_ENTRIES = 12000;
const MIN_UPSTREAM_GAP_MS = 90;

const payloadSchema = z.object({
  targetLang: z.enum(TARGET_LANGS),
  texts: z.array(z.string().min(1).max(5000)).min(1).max(60),
});

interface UpstreamResponse {
  text: string | null;
  rateLimited: boolean;
  retryAfterSeconds: number;
}

const globalState = globalThis as unknown as {
  __esm_tr_cache_v2__?: Map<string, string>;
  __esm_tr_inflight_v2__?: Map<string, Promise<string | null>>;
  __esm_tr_upstream_chain__?: Promise<void>;
  __esm_tr_last_upstream_ms__?: number;
  __esm_tr_upstream_cooldown_until__?: number;
};

if (!globalState.__esm_tr_cache_v2__) {
  globalState.__esm_tr_cache_v2__ = new Map<string, string>();
}
if (!globalState.__esm_tr_inflight_v2__) {
  globalState.__esm_tr_inflight_v2__ = new Map<string, Promise<string | null>>();
}
if (!globalState.__esm_tr_upstream_chain__) {
  globalState.__esm_tr_upstream_chain__ = Promise.resolve();
}

const serverCache = globalState.__esm_tr_cache_v2__;
const inFlightTranslations = globalState.__esm_tr_inflight_v2__;

function setCache(key: string, val: string) {
  if (serverCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = serverCache.keys().next().value;
    if (firstKey) serverCache.delete(firstKey);
  }
  serverCache.set(key, val);
}

function enqueueUpstream<T>(fn: () => Promise<T>): Promise<T> {
  const prev = globalState.__esm_tr_upstream_chain__ ?? Promise.resolve();
  let resultPromise: Promise<T>;
  resultPromise = prev.then(async () => {
    const now = Date.now();
    const last = globalState.__esm_tr_last_upstream_ms__ ?? 0;
    const wait = last + MIN_UPSTREAM_GAP_MS - now;
    if (wait > 0) {
      await new Promise((r) => setTimeout(r, wait));
    }
    try {
      return await fn();
    } finally {
      globalState.__esm_tr_last_upstream_ms__ = Date.now();
    }
  });
  globalState.__esm_tr_upstream_chain__ = resultPromise.then(
    () => undefined,
    () => undefined
  );
  return resultPromise;
}

async function fetchGoogleTranslate(
  text: string,
  targetLang: string
): Promise<UpstreamResponse> {
  const cooldownUntil = globalState.__esm_tr_upstream_cooldown_until__ ?? 0;
  const now = Date.now();
  if (now < cooldownUntil) {
    return {
      text: null,
      rateLimited: true,
      retryAfterSeconds: Math.max(2, Math.ceil((cooldownUntil - now) / 1000)),
    };
  }

  return enqueueUpstream(async () => {
    const insideCooldown = globalState.__esm_tr_upstream_cooldown_until__ ?? 0;
    const tNow = Date.now();
    if (tNow < insideCooldown) {
      return {
        text: null,
        rateLimited: true,
        retryAfterSeconds: Math.max(2, Math.ceil((insideCooldown - tNow) / 1000)),
      };
    }

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(text)}`;

    try {
      const res = await fetch(url, {
        method: "GET",
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(7500),
      });

      if (res.status === 429) {
        const retryHdr = Number(res.headers.get("Retry-After") ?? "0");
        const retrySec =
          Number.isFinite(retryHdr) && retryHdr > 0
            ? Math.min(45, Math.max(5, Math.ceil(retryHdr)))
            : 12;
        globalState.__esm_tr_upstream_cooldown_until__ = Date.now() + retrySec * 1000;
        return { text: null, rateLimited: true, retryAfterSeconds: retrySec };
      }

      if (!res.ok) {
        return { text: null, rateLimited: false, retryAfterSeconds: 0 };
      }

      const json = (await res.json()) as unknown;
      if (!Array.isArray(json) || !Array.isArray(json[0])) {
        return { text: null, rateLimited: false, retryAfterSeconds: 0 };
      }

      const translated = (json[0] as unknown[])
        .map((segment) =>
          Array.isArray(segment) && typeof segment[0] === "string" ? segment[0] : ""
        )
        .join("")
        .trim();

      return {
        text: translated || null,
        rateLimited: false,
        retryAfterSeconds: 0,
      };
    } catch {
      return { text: null, rateLimited: false, retryAfterSeconds: 0 };
    }
  });
}

async function translateSingleDedup(
  text: string,
  targetLang: string
): Promise<UpstreamResponse> {
  const cacheKey = `${targetLang}::${text}`;
  const cached = serverCache.get(cacheKey);
  if (cached) {
    return { text: cached, rateLimited: false, retryAfterSeconds: 0 };
  }

  const existing = inFlightTranslations.get(cacheKey);
  if (existing) {
    const val = await existing;
    const cooldown = globalState.__esm_tr_upstream_cooldown_until__ ?? 0;
    return {
      text: val,
      rateLimited: !val && Date.now() < cooldown,
      retryAfterSeconds: Math.max(0, Math.ceil((cooldown - Date.now()) / 1000)),
    };
  }

  let rateLimited = false;
  let retryAfterSeconds = 0;
  const promise = (async () => {
    const res = await fetchGoogleTranslate(text, targetLang);
    rateLimited = res.rateLimited;
    retryAfterSeconds = res.retryAfterSeconds;
    if (res.text) {
      const purified = enforcePureTargetScript(res.text, targetLang as SupportedLang);
      setCache(cacheKey, purified);
      return purified;
    }
    return null;
  })().finally(() => {
    inFlightTranslations.delete(cacheKey);
  });

  inFlightTranslations.set(cacheKey, promise);
  const value = await promise;
  return { text: value, rateLimited, retryAfterSeconds };
}

async function translateBatchJoined(
  items: string[],
  targetLang: string
): Promise<{
  translations: Record<string, string>;
  rateLimited: boolean;
  retryAfterSeconds: number;
}> {
  const output: Record<string, string> = {};
  if (items.length === 0) {
    return { translations: output, rateLimited: false, retryAfterSeconds: 0 };
  }

  if (items.length === 1) {
    const res = await translateSingleDedup(items[0], targetLang);
    if (res.text) output[items[0]] = res.text;
    return {
      translations: output,
      rateLimited: res.rateLimited,
      retryAfterSeconds: res.retryAfterSeconds,
    };
  }

  const joined = items.join(`\n${SEPARATOR_TOKEN}\n`);
  const upstream = await fetchGoogleTranslate(joined, targetLang);

  if (upstream.rateLimited) {
    // Abort without hammering upstream with individual fallbacks on 429
    return {
      translations: output,
      rateLimited: true,
      retryAfterSeconds: upstream.retryAfterSeconds,
    };
  }

  if (upstream.text) {
    const parts = upstream.text.split(/\s*\[\[\[\s*ESM_BR_7429\s*\]\]\]\s*/i);
    if (parts.length === items.length) {
      items.forEach((orig, idx) => {
        const rawVal = parts[idx]?.trim();
        if (rawVal) {
          const val = enforcePureTargetScript(rawVal, targetLang as SupportedLang);
          setCache(`${targetLang}::${orig}`, val);
          output[orig] = val;
        }
      });
      return { translations: output, rateLimited: false, retryAfterSeconds: 0 };
    }
  }

  // Only fall back individually on delimiter mismatch (not on 429)
  let hitRateLimit = false;
  let retryAfterSec = 0;
  for (const orig of items) {
    if (hitRateLimit) break;
    const res = await translateSingleDedup(orig, targetLang);
    if (res.text) {
      output[orig] = res.text;
    }
    if (res.rateLimited) {
      hitRateLimit = true;
      retryAfterSec = Math.max(retryAfterSec, res.retryAfterSeconds);
      break;
    }
  }

  return {
    translations: output,
    rateLimited: hitRateLimit,
    retryAfterSeconds: retryAfterSec,
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid translation parameters." }, { status: 400 });
  }

  const { targetLang, texts } = parsed.data;
  const uniqueTexts = Array.from(new Set(texts));
  const results: Record<string, string> = {};
  const uncached: string[] = [];

  for (const txt of uniqueTexts) {
    const cached = serverCache.get(`${targetLang}::${txt}`);
    if (cached) {
      results[txt] = cached;
    } else {
      uncached.push(txt);
    }
  }

  // Serve pure cache hits without counting against external rate limit
  if (uncached.length === 0) {
    return NextResponse.json({ translations: results });
  }

  const clientIp = getClientIp(req);
  const rl = checkRateLimit("translate-api", clientIp, {
    maxRequests: 360,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) {
    return NextResponse.json(
      {
        translations: results,
        rateLimited: true,
        retryAfterSeconds: rl.retryAfterSeconds,
        error: `Too many requests. Please wait ${rl.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSeconds) },
      }
    );
  }

  // Group uncached items into bounded delimiter-joined chunks (~10 items / ~2800 chars)
  const chunks: string[][] = [];
  let currentChunk: string[] = [];
  let currentChars = 0;

  for (const item of uncached) {
    if (item.includes(SEPARATOR_TOKEN)) {
      const res = await translateSingleDedup(item, targetLang);
      if (res.text) results[item] = res.text;
      continue;
    }
    if (
      currentChunk.length >= 10 ||
      (currentChunk.length > 0 && currentChars + item.length > 2800)
    ) {
      chunks.push(currentChunk);
      currentChunk = [];
      currentChars = 0;
    }
    currentChunk.push(item);
    currentChars += item.length + SEPARATOR_TOKEN.length + 2;
  }
  if (currentChunk.length > 0) {
    chunks.push(currentChunk);
  }

  let anyRateLimited = false;
  let retryAfterSeconds = 0;

  for (const chunk of chunks) {
    const chunkRes = await translateBatchJoined(chunk, targetLang);
    Object.assign(results, chunkRes.translations);
    if (chunkRes.rateLimited) {
      anyRateLimited = true;
      retryAfterSeconds = Math.max(retryAfterSeconds, chunkRes.retryAfterSeconds);
      break;
    }
  }

  if (anyRateLimited) {
    const safeRetry = Math.max(5, retryAfterSeconds);
    return NextResponse.json(
      {
        translations: results,
        rateLimited: true,
        retryAfterSeconds: safeRetry,
      },
      {
        status: 429,
        headers: { "Retry-After": String(safeRetry) },
      }
    );
  }

  return NextResponse.json({ translations: results });
}
