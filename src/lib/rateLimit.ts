import "server-only";
import { NextResponse } from "next/server";

interface RateLimitEntry {
  timestamps: number[];
}

const globalRateStore = globalThis as unknown as {
  __esm_rate_limit__?: Map<string, RateLimitEntry>;
};

if (!globalRateStore.__esm_rate_limit__) {
  globalRateStore.__esm_rate_limit__ = new Map<string, RateLimitEntry>();
}

const store = globalRateStore.__esm_rate_limit__;

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Sliding-window in-memory rate limiter keyed by bucket + client identifier.
 */
export function checkRateLimit(
  bucket: string,
  identifier: string,
  options: { maxRequests: number; windowMs: number }
): RateLimitResult {
  const key = `${bucket}:${identifier}`;
  const now = Date.now();
  const windowStart = now - options.windowMs;

  const entry = store.get(key) || { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= options.maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + options.windowMs - now) / 1000));
    store.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });

  // Periodic cleanup if map grows large
  if (store.size > 5000) {
    for (const [k, v] of store.entries()) {
      const valid = v.timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) store.delete(k);
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, options.maxRequests - recent.length),
    retryAfterSeconds: 0,
  };
}

export function rateLimitExceededResponse(retryAfterSeconds: number, message?: string) {
  return NextResponse.json(
    {
      error:
        message ||
        `Too many requests. Please wait ${retryAfterSeconds} seconds before trying again.`,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(retryAfterSeconds),
      },
    }
  );
}
