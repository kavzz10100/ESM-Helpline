import "server-only";
import { createClient } from "@supabase/supabase-js";

export class SupabaseUnavailableError extends Error {
  constructor(message = "Supabase is not configured.") {
    super(message);
    this.name = "SupabaseUnavailableError";
  }
}

export interface EnvVarCheck {
  name: string;
  present: boolean;
  valid: boolean;
  requirement: string;
}

export interface DatabaseHealthResult {
  ok: boolean;
  configured: boolean;
  missingEnvVars: string[];
  warnings: string[];
  latencyMs: number;
  error: string | null;
  errorCode: string | null;
}

function hasNonEmptyEnv(name: string): boolean {
  const val = process.env[name];
  return Boolean(val && val.trim().length > 0);
}

function isValidHttpUrl(value: string | undefined): boolean {
  if (!value || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Reports presence/validity of required server & client environment variables
 * without ever exposing secret values.
 */
export function getSupabaseEnvDiagnostics(): EnvVarCheck[] {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const publicUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return [
    {
      name: "SUPABASE_URL",
      present: hasNonEmptyEnv("SUPABASE_URL"),
      valid: isValidHttpUrl(supabaseUrl),
      requirement: "Required server-side Supabase project URL (used by getDb)",
    },
    {
      name: "SUPABASE_SERVICE_ROLE_KEY",
      present: hasNonEmptyEnv("SUPABASE_SERVICE_ROLE_KEY"),
      valid: Boolean(serviceRoleKey && serviceRoleKey.trim().length >= 20),
      requirement: "Required server-side Service Role key (RLS bypass)",
    },
    {
      name: "NEXT_PUBLIC_SUPABASE_URL",
      present: hasNonEmptyEnv("NEXT_PUBLIC_SUPABASE_URL"),
      valid: isValidHttpUrl(publicUrl),
      requirement: "Optional browser Supabase URL (used for Google OAuth sign-in)",
    },
    {
      name: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      present: hasNonEmptyEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
      valid: Boolean(anonKey && anonKey.trim().length >= 20),
      requirement: "Optional browser Supabase anon key (used for Google OAuth sign-in)",
    },
  ];
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
}

export function getDb() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export function getRequiredDb() {
  const db = getDb();
  if (!db) {
    throw new SupabaseUnavailableError(
      "Database persistence is unavailable. Configure Supabase before accepting or managing requests."
    );
  }
  return db;
}

/**
 * Secure server-side database health check.
 * Verifies required credentials and executes a harmless SELECT query against Supabase.
 */
export async function checkDatabaseHealth(): Promise<DatabaseHealthResult> {
  const start = Date.now();
  const missingEnvVars: string[] = [];
  const warnings: string[] = [];

  if (!hasNonEmptyEnv("SUPABASE_URL")) {
    missingEnvVars.push("SUPABASE_URL");
  } else if (!isValidHttpUrl(process.env.SUPABASE_URL)) {
    return {
      ok: false,
      configured: false,
      missingEnvVars,
      warnings,
      latencyMs: Date.now() - start,
      error: "SUPABASE_URL is present but is not a valid HTTP/HTTPS URL.",
      errorCode: "INVALID_SUPABASE_URL",
    };
  }

  if (!hasNonEmptyEnv("SUPABASE_SERVICE_ROLE_KEY")) {
    missingEnvVars.push("SUPABASE_SERVICE_ROLE_KEY");
  }

  if (!hasNonEmptyEnv("SUPABASE_URL") && hasNonEmptyEnv("NEXT_PUBLIC_SUPABASE_URL")) {
    warnings.push(
      "NEXT_PUBLIC_SUPABASE_URL is set, but server-side getDb() specifically requires SUPABASE_URL."
    );
  }

  if (missingEnvVars.length > 0) {
    return {
      ok: false,
      configured: false,
      missingEnvVars,
      warnings,
      latencyMs: Date.now() - start,
      error: `Missing required server environment variable(s): ${missingEnvVars.join(", ")}.`,
      errorCode: "MISSING_ENV_VARS",
    };
  }

  const db = getDb();
  if (!db) {
    return {
      ok: false,
      configured: false,
      missingEnvVars,
      warnings,
      latencyMs: Date.now() - start,
      error: "Failed to initialize Supabase client.",
      errorCode: "CLIENT_INIT_FAILED",
    };
  }

  try {
    const { error } = await db
      .from("service_requests")
      .select("request_id")
      .limit(1);

    if (error) {
      return {
        ok: false,
        configured: true,
        missingEnvVars: [],
        warnings,
        latencyMs: Date.now() - start,
        error: error.message || "Supabase query failed.",
        errorCode: error.code || "QUERY_FAILED",
      };
    }

    return {
      ok: true,
      configured: true,
      missingEnvVars: [],
      warnings,
      latencyMs: Date.now() - start,
      error: null,
      errorCode: null,
    };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      missingEnvVars: [],
      warnings,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : "Unexpected error while querying Supabase.",
      errorCode: "UNEXPECTED_ERROR",
    };
  }
}
