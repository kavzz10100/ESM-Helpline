import "server-only";
import { createHmac, pbkdf2Sync, randomBytes, randomInt, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const USER_COOKIE_NAME = "esm_user_session";
const SESSION_DURATION_SECONDS = 30 * 24 * 60 * 60; // 30 days

export interface UserSessionPayload {
  id: string;
  name: string;
  email: string | null;
  mobile: string;
  role: "user";
  iat: number;
  exp: number;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  mobile: string;
  passwordHash: string;
  salt: string;
  verified: boolean;
  createdAt: string;
}

interface OtpEntry {
  otp: string;
  purpose: "register" | "login" | "reset_password";
  expiresAt: number;
}

// Global in-memory storage across hot reloads in dev
const globalUsers = globalThis as unknown as {
  __esm_users__?: Map<string, UserRecord>;
  __esm_otps__?: Map<string, OtpEntry>;
};

if (!globalUsers.__esm_users__) {
  globalUsers.__esm_users__ = new Map<string, UserRecord>();
}
if (!globalUsers.__esm_otps__) {
  globalUsers.__esm_otps__ = new Map<string, OtpEntry>();
}

const usersMap = globalUsers.__esm_users__;
const otpsMap = globalUsers.__esm_otps__;

function getSigningSecret(): string {
  return (
    process.env.USER_SESSION_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    process.env.IP_HASH_SALT ||
    "esm-helpline-user-session-secret-key-2026"
  );
}

export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return { hash, salt };
}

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

// Pre-seed demo user if not present
function ensureSeedUser() {
  if (usersMap.size === 0) {
    const { hash, salt } = hashPassword("Veteran@2026", "esm-user-fixed-salt-2026");
    const seedUser: UserRecord = {
      id: "usr-veteran-01",
      name: "Subedar Major R. Ramasamy",
      email: "veteran@esmhelpline.in",
      mobile: "9840123456",
      passwordHash: hash,
      salt: salt,
      verified: true,
      createdAt: new Date().toISOString(),
    };
    usersMap.set(seedUser.id, seedUser);
  }
}

ensureSeedUser();

export function createUserToken(user: { id: string; name: string; email?: string | null; mobile: string }): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: UserSessionPayload = {
    id: user.id,
    name: user.name,
    email: user.email || null,
    mobile: user.mobile,
    role: "user",
    iat: now,
    exp: now + SESSION_DURATION_SECONDS,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", getSigningSecret()).update(payloadB64).digest("hex");
  return `${payloadB64}.${signature}`;
}

export function verifyUserToken(token: string | undefined): UserSessionPayload | null {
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

    const payload: UserSessionPayload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function getUserSession(req?: Request): Promise<UserSessionPayload | null> {
  if (req) {
    const cookieHeader = req.headers.get("cookie");
    if (cookieHeader) {
      const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${USER_COOKIE_NAME}=([^;]+)`));
      if (match && match[1]) {
        const verified = verifyUserToken(decodeURIComponent(match[1]));
        if (verified) return verified;
      }
    }
  }

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(USER_COOKIE_NAME)?.value;
    return verifyUserToken(token);
  } catch {
    return null;
  }
}

// Normalise mobile to 10 digits
function cleanMobile(mobile: string): string {
  return mobile.replace(/\D/g, "").slice(-10);
}

// Find user by email or mobile
export function findUserByIdentifier(identifier: string): UserRecord | null {
  ensureSeedUser();
  const cleanId = identifier.trim().toLowerCase();
  const mobileClean = cleanMobile(cleanId);

  for (const user of usersMap.values()) {
    if (user.email.toLowerCase() === cleanId) return user;
    if (mobileClean.length === 10 && cleanMobile(user.mobile) === mobileClean) return user;
  }
  return null;
}

// Send OTP
export function sendUserOtp(
  identifier: string,
  purpose: "register" | "login" | "reset_password"
): { success: boolean; message: string; debugOtp?: string } {
  const cleanKey = identifier.trim().toLowerCase();
  // Generate 6 digit OTP
  const otp = String(randomInt(100000, 999999));
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

  otpsMap.set(`${cleanKey}:${purpose}`, { otp, purpose, expiresAt });

  return {
    success: true,
    message: `Verification code sent to ${identifier}.`,
    ...(process.env.NODE_ENV !== "production" ? { debugOtp: otp } : {}),
  };
}

// Verify OTP
export function verifyUserOtp(
  identifier: string,
  otp: string,
  purpose: "register" | "login" | "reset_password"
): boolean {
  const cleanKey = identifier.trim().toLowerCase();
  const entry = otpsMap.get(`${cleanKey}:${purpose}`);

  // Optional non-production test OTP only when explicitly enabled
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.ALLOW_DEV_OTP === "true" &&
    otp.trim() === "123456"
  ) {
    otpsMap.delete(`${cleanKey}:${purpose}`);
    return true;
  }

  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpsMap.delete(`${cleanKey}:${purpose}`);
    return false;
  }

  if (entry.otp === otp.trim()) {
    otpsMap.delete(`${cleanKey}:${purpose}`);
    return true;
  }

  return false;
}

// Register user
export function registerUser(input: {
  name: string;
  email: string;
  mobile: string;
  password?: string;
}): { success: boolean; user?: UserRecord; error?: string } {
  ensureSeedUser();
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanMob = cleanMobile(input.mobile);

  if (!input.name.trim()) return { success: false, error: "Name is required." };
  if (cleanMob.length !== 10) return { success: false, error: "Valid 10-digit mobile number is required." };

  if (findUserByIdentifier(cleanEmail)) {
    return { success: false, error: "An account with this email address already exists. Please sign in." };
  }
  if (findUserByIdentifier(cleanMob)) {
    return { success: false, error: "An account with this mobile number already exists. Please sign in." };
  }

  const pwd = input.password || "Veteran@" + randomInt(1000, 9999);
  const { hash, salt } = hashPassword(pwd);

  const newUser: UserRecord = {
    id: `usr-${Date.now()}-${randomInt(100, 999)}`,
    name: input.name.trim(),
    email: cleanEmail,
    mobile: cleanMob,
    passwordHash: hash,
    salt,
    verified: true,
    createdAt: new Date().toISOString(),
  };

  usersMap.set(newUser.id, newUser);
  return { success: true, user: newUser };
}

// Login with password
export function loginUserWithPassword(
  identifier: string,
  password: string
): { success: boolean; user?: UserRecord; error?: string } {
  ensureSeedUser();
  const user = findUserByIdentifier(identifier);
  if (!user) {
    return { success: false, error: "No account found matching this email or mobile number." };
  }

  const valid = verifyPassword(password, user.passwordHash, user.salt);
  if (!valid) {
    return { success: false, error: "Incorrect password. Please verify and try again." };
  }

  return { success: true, user };
}

// Login with OTP
export function loginUserWithOtp(
  identifier: string,
  otp: string
): { success: boolean; user?: UserRecord; error?: string } {
  ensureSeedUser();
  const validOtp = verifyUserOtp(identifier, otp, "login");
  if (!validOtp) {
    return { success: false, error: "Invalid or expired OTP. Please try again." };
  }

  let user = findUserByIdentifier(identifier);
  if (!user) {
    // Automatically register if veteran is logging in with verified OTP
    const cleanMob = cleanMobile(identifier);
    const regResult = registerUser({
      name: "Veteran Member",
      email: identifier.includes("@") ? identifier : `${cleanMob}@esmhelpline.in`,
      mobile: cleanMob.length === 10 ? cleanMob : "9840123456",
      password: "Veteran@Verified2026",
    });
    if (!regResult.success || !regResult.user) {
      return { success: false, error: "Could not create session for verified user." };
    }
    user = regResult.user;
  }

  return { success: true, user };
}

// Reset password
export function resetUserPassword(
  identifier: string,
  otp: string,
  newPassword: string
): { success: boolean; error?: string } {
  ensureSeedUser();
  const validOtp = verifyUserOtp(identifier, otp, "reset_password");
  if (!validOtp) {
    return { success: false, error: "Invalid or expired verification code." };
  }

  const user = findUserByIdentifier(identifier);
  if (!user) {
    return { success: false, error: "User account not found." };
  }

  if (newPassword.length < 6) {
    return { success: false, error: "Password must be at least 6 characters." };
  }

  const { hash, salt } = hashPassword(newPassword);
  user.passwordHash = hash;
  user.salt = salt;
  usersMap.set(user.id, user);

  return { success: true };
}
