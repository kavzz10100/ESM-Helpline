import "server-only";
import { createHmac, pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export type AdminRole = "super_admin" | "admin" | "officer";

export const ALL_ADMIN_ROLES: AdminRole[] = ["super_admin", "admin", "officer"];
export const CONTENT_MANAGER_ROLES: AdminRole[] = ["super_admin", "admin"];
export const DESTRUCTIVE_ADMIN_ROLES: AdminRole[] = ["super_admin", "admin"];

export interface AdminSessionPayload {
  username: string;
  name: string;
  role: AdminRole;
  iat: number;
  exp: number;
}

export const ADMIN_COOKIE_NAME = "esm_admin_session";
const SESSION_DURATION_SECONDS = 24 * 60 * 60; // 24 hours

// Secret key for signing admin session tokens
function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.IP_HASH_SALT ||
    "esm-helpline-secure-admin-session-salt-2026-key"
  );
}

/**
 * Hash a password securely with PBKDF2 (SHA-512, 100,000 iterations)
 */
export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return { hash, salt };
}

/**
 * Verify a candidate password against stored hash and salt with constant-time equality check
 */
export function verifyPassword(password: string, hash: string, salt: string): boolean {
  try {
    const candidateHash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
    const hashBuf = Buffer.from(hash, "hex");
    const candidateBuf = Buffer.from(candidateHash, "hex");
    if (hashBuf.length !== candidateBuf.length) return false;
    return timingSafeEqual(hashBuf, candidateBuf);
  } catch {
    return false;
  }
}

/**
 * Create a signed admin session token: payloadBase64.signatureHex
 */
export function createAdminToken(user: { username: string; name: string; role: AdminRole }): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    username: user.username,
    name: user.name,
    role: user.role,
    iat: now,
    exp: now + SESSION_DURATION_SECONDS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", getSigningSecret()).update(payloadB64).digest("hex");
  return `${payloadB64}.${signature}`;
}

/**
 * Verify and decode an admin session token
 */
export function verifyAdminToken(token: string | undefined): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, signature] = parts;
  try {
    const expectedSig = createHmac("sha256", getSigningSecret()).update(payloadB64).digest("hex");
    const sigBuf = Buffer.from(signature, "hex");
    const expBuf = Buffer.from(expectedSig, "hex");

    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }

    const payload: AdminSessionPayload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) {
      return null; // Expired
    }

    return payload;
  } catch {
    return null;
  }
}

/**
 * Extract and verify admin session from Request headers or Next.js cookies
 */
export async function getAdminSession(req?: Request): Promise<AdminSessionPayload | null> {
  // 1. Check Request header if provided
  if (req) {
    const cookieHeader = req.headers.get("cookie");
    if (cookieHeader) {
      const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE_NAME}=([^;]+)`));
      if (match && match[1]) {
        const verified = verifyAdminToken(decodeURIComponent(match[1]));
        if (verified) return verified;
      }
    }
  }

  // 2. Next.js cookies() API
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminToken(token);
  } catch {
    return null;
  }
}

/**
 * Server-side Role-Based Access Control (RBAC) guard for API routes.
 */
export async function requireAdminRole(
  req: Request,
  allowedRoles: AdminRole[] = ALL_ADMIN_ROLES
): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession(req);
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized access" }, { status: 401 }),
    };
  }
  if (!allowedRoles.includes(session.role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Forbidden: insufficient role permissions for this operation." },
        { status: 403 }
      ),
    };
  }
  return { ok: true, session };
}

// Built-in configured credentials for staff access
export const defaultAdminUsers = [
  {
    username: process.env.ADMIN_USERNAME || "admin",
    name: "ESM Helpline Administrator",
    role: "super_admin" as AdminRole,
    // Default password: Admin@ESM2026! or custom from env
    ...hashPassword(process.env.ADMIN_PASSWORD || "Admin@ESM2026!", "esm-admin-salt-2026-fixed"),
  },
  {
    username: "officer",
    name: "Welfare Support Officer",
    role: "officer" as AdminRole,
    ...hashPassword("Officer@ESM2026!", "esm-officer-salt-2026-fixed"),
  },
];
