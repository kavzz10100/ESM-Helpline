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
  authProvider?: "email" | "google";
  iat: number;
  exp: number;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  mobile: string;
  district?: string;
  state?: string;
  avatarUrl?: string;
  serviceBranch?: string;
  serviceCategory?: string;
  rankServiceNo?: string;
  echsPolyclinic?: string;
  authProvider: "email" | "google";
  hasPassword: boolean;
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
  const secret = process.env.USER_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("USER_SESSION_SECRET must be configured with at least 32 characters.");
  }
  return secret;
}

export function hasUserSessionSecret(): boolean {
  return Boolean(process.env.USER_SESSION_SECRET && process.env.USER_SESSION_SECRET.length >= 32);
}

export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return { hash, salt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  if (!hash || !salt) return false;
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

export function createUserToken(user: {
  id: string;
  name: string;
  email?: string | null;
  mobile: string;
  authProvider?: "email" | "google";
}): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: UserSessionPayload = {
    id: user.id,
    name: user.name,
    email: user.email || null,
    mobile: user.mobile,
    role: "user",
    authProvider: user.authProvider || "email",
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

export function getUsersMemoryMap(): Map<string, UserRecord> {
  return usersMap;
}

function cleanMobile(mobile: string): string {
  return mobile.replace(/\D/g, "").slice(-10);
}

export function findUserByIdentifier(identifier: string): UserRecord | null {
  const cleanId = identifier.trim().toLowerCase();
  const mobileClean = cleanMobile(cleanId);

  for (const user of usersMap.values()) {
    if (user.email && user.email.toLowerCase() === cleanId) return user;
    if (mobileClean.length === 10 && user.mobile && cleanMobile(user.mobile) === mobileClean) return user;
  }
  return null;
}

export function sendUserOtp(
  identifier: string,
  purpose: "register" | "login" | "reset_password"
): { success: boolean; message: string; debugOtp?: string } {
  const cleanKey = identifier.trim().toLowerCase();
  const otp = String(randomInt(100000, 999999));
  const expiresAt = Date.now() + 10 * 60 * 1000;

  otpsMap.set(`${cleanKey}:${purpose}`, { otp, purpose, expiresAt });

  return {
    success: true,
    message: `Verification code sent to ${identifier}.`,
    ...(process.env.NODE_ENV !== "production" ? { debugOtp: otp } : {}),
  };
}

export function verifyUserOtp(
  identifier: string,
  otp: string,
  purpose: "register" | "login" | "reset_password"
): boolean {
  const cleanKey = identifier.trim().toLowerCase();
  const entry = otpsMap.get(`${cleanKey}:${purpose}`);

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

function mapRegistrationCategory(rawCategory?: string): {
  serviceBranch: string;
  serviceCategory: string;
} {
  const value = (rawCategory || "").trim();
  if (value === "Dependent") {
    return { serviceBranch: "", serviceCategory: "Dependent" };
  }
  if (value === "Army" || value === "Navy" || value === "Air Force" || value === "CAPF") {
    return {
      serviceBranch: value === "CAPF" ? "CAPF / CRPF" : value,
      serviceCategory: "Ex-Serviceman",
    };
  }
  return { serviceBranch: "", serviceCategory: value || "Ex-Serviceman" };
}

export function registerUser(input: {
  name: string;
  email: string;
  mobile?: string;
  serviceCategory?: string;
  password?: string;
}): { success: boolean; user?: UserRecord; error?: string } {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanMob = input.mobile ? cleanMobile(input.mobile) : "";

  if (!input.name.trim()) return { success: false, error: "Full name is required." };
  if (!cleanEmail || !cleanEmail.includes("@")) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (input.mobile && cleanMob.length !== 10) {
    return { success: false, error: "Please enter a valid 10-digit mobile number." };
  }

  if (findUserByIdentifier(cleanEmail)) {
    return { success: false, error: "An account with this email address already exists. Please sign in." };
  }
  if (cleanMob.length === 10 && findUserByIdentifier(cleanMob)) {
    return { success: false, error: "An account with this mobile number already exists. Please sign in." };
  }

  const pwd = input.password || "Veteran@" + randomInt(1000, 9999);
  const { hash, salt } = hashPassword(pwd);
  const mapped = mapRegistrationCategory(input.serviceCategory);

  const newUser: UserRecord = {
    id: `usr-${Date.now()}-${randomInt(100, 999)}`,
    name: input.name.trim(),
    email: cleanEmail,
    mobile: cleanMob,
    district: "",
    state: "",
    avatarUrl: "",
    serviceBranch: mapped.serviceBranch,
    serviceCategory: mapped.serviceCategory,
    rankServiceNo: "",
    echsPolyclinic: "",
    authProvider: "email",
    hasPassword: Boolean(input.password),
    passwordHash: hash,
    salt,
    verified: true,
    createdAt: new Date().toISOString(),
  };

  usersMap.set(newUser.id, newUser);
  return { success: true, user: newUser };
}

export function upsertGoogleUser(input: {
  email: string;
  name?: string;
  avatarUrl?: string;
}): UserRecord {
  const cleanEmail = input.email.trim().toLowerCase();
  const existing = findUserByIdentifier(cleanEmail);
  if (existing) {
    existing.authProvider = "google";
    if (!existing.avatarUrl && input.avatarUrl) {
      existing.avatarUrl = input.avatarUrl;
    }
    if ((!existing.name || existing.name === "Veteran Member") && input.name) {
      existing.name = input.name.trim();
    }
    usersMap.set(existing.id, existing);
    return existing;
  }

  const newUser: UserRecord = {
    id: `usr-g-${Date.now()}-${randomInt(100, 999)}`,
    name: input.name?.trim() || cleanEmail.split("@")[0],
    email: cleanEmail,
    mobile: "",
    district: "",
    state: "",
    avatarUrl: input.avatarUrl || "",
    serviceBranch: "",
    serviceCategory: "Ex-Serviceman",
    rankServiceNo: "",
    echsPolyclinic: "",
    authProvider: "google",
    hasPassword: false,
    passwordHash: "",
    salt: "",
    verified: true,
    createdAt: new Date().toISOString(),
  };
  usersMap.set(newUser.id, newUser);
  return newUser;
}

export function loginUserWithPassword(
  identifier: string,
  password: string
): { success: boolean; user?: UserRecord; error?: string } {
  const user = findUserByIdentifier(identifier);
  if (!user) {
    return { success: false, error: "No account found matching this email or mobile number." };
  }
  if (!user.hasPassword) {
    return {
      success: false,
      error: "This account uses Google Sign-In. Please continue with Google or set a password in Account & Security.",
    };
  }

  const valid = verifyPassword(password, user.passwordHash, user.salt);
  if (!valid) {
    return { success: false, error: "Incorrect password. Please verify and try again." };
  }

  return { success: true, user };
}

export function loginUserWithOtp(
  identifier: string,
  otp: string
): { success: boolean; user?: UserRecord; error?: string } {
  const validOtp = verifyUserOtp(identifier, otp, "login");
  if (!validOtp) {
    return { success: false, error: "Invalid or expired OTP. Please try again." };
  }

  let user = findUserByIdentifier(identifier);
  if (!user) {
    const cleanMob = cleanMobile(identifier);
    const isEmail = identifier.includes("@");
    const regResult = registerUser({
      name: "Veteran Member",
      email: isEmail ? identifier : `${cleanMob}@esmhelpline.in`,
      mobile: cleanMob.length === 10 ? cleanMob : "",
      password: "Veteran@Verified2026",
    });
    if (!regResult.success || !regResult.user) {
      return { success: false, error: "Could not create session for verified user." };
    }
    user = regResult.user;
  }

  return { success: true, user };
}

export function resetUserPassword(
  identifier: string,
  otp: string,
  newPassword: string
): { success: boolean; error?: string } {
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
  user.hasPassword = true;
  usersMap.set(user.id, user);

  return { success: true };
}
