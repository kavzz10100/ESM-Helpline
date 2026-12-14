import "server-only";
import fs from "fs";
import path from "path";
import { getDb } from "./supabase";
import {
  findUserByIdentifier,
  getUsersMemoryMap,
  hashPassword,
  verifyPassword,
  type UserRecord,
  type UserSessionPayload,
} from "./userAuth";

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  mobile: string;
  district: string;
  state: string;
  avatarUrl: string;
  serviceBranch: string;
  serviceCategory: string;
  rankServiceNo: string;
  echsPolyclinic: string;
  notifyEmail: boolean;
  notifySms: boolean;
  createdAt?: string;
  authProvider: "email" | "google";
  hasPassword: boolean;
}

export interface SavedDocumentItem {
  id: string;
  userId: string;
  userEmail: string;
  fileName: string;
  docType: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  uploadedAt: string;
}

export interface SavedChecklistItem {
  id: string;
  userId: string;
  userEmail: string;
  serviceKey: string;
  title: string;
  officialAuthority: string;
  officialPortalUrl: string;
  checkedIds: Record<string, boolean>;
  completedCount: number;
  totalCount: number;
  savedAt: string;
  updatedAt: string;
}

const LOCAL_PROFILES_FILE = path.join(process.cwd(), "data", "user-profiles.json");

interface LocalStoreFile {
  profiles: Record<string, UserProfileData>;
  checklists: SavedChecklistItem[];
  documents: SavedDocumentItem[];
}

const globalStore = globalThis as unknown as {
  __esm_profile_store__?: LocalStoreFile;
};

function loadLocalStore(): LocalStoreFile {
  if (globalStore.__esm_profile_store__) {
    return globalStore.__esm_profile_store__;
  }
  try {
    if (fs.existsSync(LOCAL_PROFILES_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_PROFILES_FILE, "utf8"));
      globalStore.__esm_profile_store__ = {
        profiles: parsed?.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {},
        checklists: Array.isArray(parsed?.checklists) ? parsed.checklists : [],
        documents: Array.isArray(parsed?.documents) ? parsed.documents : [],
      };
      return globalStore.__esm_profile_store__;
    }
  } catch {
    // ignore read errors on read-only environments
  }
  globalStore.__esm_profile_store__ = { profiles: {}, checklists: [], documents: [] };
  return globalStore.__esm_profile_store__;
}

function saveLocalStore(store: LocalStoreFile) {
  globalStore.__esm_profile_store__ = store;
  try {
    const dir = path.dirname(LOCAL_PROFILES_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_PROFILES_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // ignore write errors in read-only serverless runtimes
  }
}

function profileKey(sessionOrEmail: { email?: string | null; id?: string }): string {
  return (sessionOrEmail.email || sessionOrEmail.id || "").trim().toLowerCase();
}

export function buildProfileFromUserRecord(user: UserRecord): UserProfileData {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    mobile: user.mobile || "",
    district: user.district || "",
    state: user.state || "",
    avatarUrl: user.avatarUrl || "",
    serviceBranch: user.serviceBranch || "",
    serviceCategory: user.serviceCategory || "Ex-Serviceman",
    rankServiceNo: user.rankServiceNo || "",
    echsPolyclinic: user.echsPolyclinic || "",
    notifyEmail: true,
    notifySms: true,
    createdAt: user.createdAt,
    authProvider: user.authProvider || "email",
    hasPassword: user.hasPassword ?? true,
  };
}

export async function syncUserRecordToProfileStore(user: UserRecord): Promise<UserProfileData> {
  const profile = buildProfileFromUserRecord(user);
  const store = loadLocalStore();
  const key = profileKey(profile);
  if (key) {
    const existing = store.profiles[key];
    store.profiles[key] = existing
      ? {
          ...existing,
          ...profile,
          mobile: profile.mobile || existing.mobile || "",
          district: existing.district || profile.district,
          state: existing.state || profile.state,
          serviceBranch: existing.serviceBranch || profile.serviceBranch,
          serviceCategory: existing.serviceCategory || profile.serviceCategory,
          rankServiceNo: existing.rankServiceNo || profile.rankServiceNo,
          echsPolyclinic: existing.echsPolyclinic || profile.echsPolyclinic,
          avatarUrl: profile.avatarUrl || existing.avatarUrl,
        }
      : profile;
    saveLocalStore(store);
  }

  const db = getDb();
  if (db) {
    try {
      await db.from("user_profiles").upsert(
        {
          id: user.id,
          email: user.email.toLowerCase(),
          full_name: store.profiles[key]?.name || user.name,
          mobile: store.profiles[key]?.mobile || user.mobile || "",
          district: store.profiles[key]?.district || "",
          state: store.profiles[key]?.state || "",
          avatar_url: store.profiles[key]?.avatarUrl || user.avatarUrl || "",
          service_branch: store.profiles[key]?.serviceBranch || user.serviceBranch || "",
          service_category: store.profiles[key]?.serviceCategory || user.serviceCategory || "Ex-Serviceman",
          rank_service_no: store.profiles[key]?.rankServiceNo || "",
          echs_polyclinic: store.profiles[key]?.echsPolyclinic || "",
          auth_provider: user.authProvider,
          has_password: user.hasPassword,
          password_hash: user.passwordHash || "",
          salt: user.salt || "",
        },
        { onConflict: "email" }
      );
    } catch {
      // Table may not be migrated yet; local store keeps app functional
    }
  }

  return store.profiles[key] || profile;
}

export async function getUserProfile(session: UserSessionPayload): Promise<UserProfileData> {
  const key = profileKey(session);
  const store = loadLocalStore();
  const memUser = session.email ? findUserByIdentifier(session.email) : findUserByIdentifier(session.mobile);

  const db = getDb();
  if (db && session.email) {
    try {
      const { data } = await db
        .from("user_profiles")
        .select("*")
        .eq("email", session.email.toLowerCase())
        .maybeSingle();

      if (data) {
        const dbProfile: UserProfileData = {
          id: data.id || session.id,
          name: data.full_name || session.name,
          email: data.email || session.email || "",
          mobile: data.mobile || session.mobile || "",
          district: data.district || "",
          state: data.state || "",
          avatarUrl: data.avatar_url || "",
          serviceBranch: data.service_branch || "",
          serviceCategory: data.service_category || "Ex-Serviceman",
          rankServiceNo: data.rank_service_no || "",
          echsPolyclinic: data.echs_polyclinic || "",
          notifyEmail: data.notify_email !== undefined ? Boolean(data.notify_email) : true,
          notifySms: data.notify_sms !== undefined ? Boolean(data.notify_sms) : true,
          createdAt: data.created_at || new Date(session.iat * 1000).toISOString(),
          authProvider: data.auth_provider === "google" ? "google" : "email",
          hasPassword: Boolean(data.has_password),
        };
        if (key) {
          store.profiles[key] = dbProfile;
          saveLocalStore(store);
        }
        return dbProfile;
      }
    } catch {
      // ignore DB fallback
    }
  }

  if (key && store.profiles[key]) {
    const existing = store.profiles[key];
    return {
      ...existing,
      notifyEmail: existing.notifyEmail ?? true,
      notifySms: existing.notifySms ?? true,
      createdAt: existing.createdAt ?? new Date(session.iat * 1000).toISOString(),
    };
  }

  if (memUser) {
    return buildProfileFromUserRecord(memUser);
  }

  return {
    id: session.id,
    name: session.name,
    email: session.email || "",
    mobile: session.mobile || "",
    district: "",
    state: "",
    avatarUrl: "",
    serviceBranch: "",
    serviceCategory: "Ex-Serviceman",
    rankServiceNo: "",
    echsPolyclinic: "",
    notifyEmail: true,
    notifySms: true,
    createdAt: new Date(session.iat * 1000).toISOString(),
    authProvider: session.authProvider || "email",
    hasPassword: session.authProvider !== "google",
  };
}

export async function updateUserProfile(
  session: UserSessionPayload,
  patch: Partial<
    Pick<
      UserProfileData,
      | "name"
      | "email"
      | "mobile"
      | "district"
      | "state"
      | "avatarUrl"
      | "serviceBranch"
      | "serviceCategory"
      | "rankServiceNo"
      | "echsPolyclinic"
      | "notifyEmail"
      | "notifySms"
    >
  >
): Promise<UserProfileData> {
  const current = await getUserProfile(session);
  const updated: UserProfileData = {
    ...current,
    name: patch.name !== undefined ? patch.name.trim() || current.name : current.name,
    email: patch.email !== undefined ? patch.email.trim().toLowerCase() || current.email : current.email,
    mobile: patch.mobile !== undefined ? patch.mobile.replace(/\D/g, "").slice(-10) : current.mobile,
    district: patch.district !== undefined ? patch.district.trim() : current.district,
    state: patch.state !== undefined ? patch.state.trim() : current.state,
    avatarUrl: patch.avatarUrl !== undefined ? patch.avatarUrl.trim() : current.avatarUrl,
    serviceBranch: patch.serviceBranch !== undefined ? patch.serviceBranch.trim() : current.serviceBranch,
    serviceCategory: patch.serviceCategory !== undefined ? patch.serviceCategory.trim() : current.serviceCategory,
    rankServiceNo: patch.rankServiceNo !== undefined ? patch.rankServiceNo.trim() : current.rankServiceNo,
    echsPolyclinic: patch.echsPolyclinic !== undefined ? patch.echsPolyclinic.trim() : current.echsPolyclinic,
    notifyEmail: patch.notifyEmail !== undefined ? Boolean(patch.notifyEmail) : current.notifyEmail ?? true,
    notifySms: patch.notifySms !== undefined ? Boolean(patch.notifySms) : current.notifySms ?? true,
  };

  // Sync in-memory auth map
  const usersMap = getUsersMemoryMap();
  const memUser =
    usersMap.get(current.id) ||
    (current.email ? findUserByIdentifier(current.email) : findUserByIdentifier(current.mobile));
  if (memUser) {
    memUser.name = updated.name;
    memUser.email = updated.email;
    memUser.mobile = updated.mobile;
    memUser.district = updated.district;
    memUser.state = updated.state;
    memUser.avatarUrl = updated.avatarUrl;
    memUser.serviceBranch = updated.serviceBranch;
    memUser.serviceCategory = updated.serviceCategory;
    memUser.rankServiceNo = updated.rankServiceNo;
    memUser.echsPolyclinic = updated.echsPolyclinic;
    usersMap.set(memUser.id, memUser);
  }

  const store = loadLocalStore();
  const oldKey = profileKey(current);
  const newKey = profileKey(updated);
  if (oldKey && oldKey !== newKey) delete store.profiles[oldKey];
  if (newKey) store.profiles[newKey] = updated;
  saveLocalStore(store);

  const db = getDb();
  if (db && updated.email) {
    try {
      await db.from("user_profiles").upsert(
        {
          id: updated.id,
          email: updated.email,
          full_name: updated.name,
          mobile: updated.mobile,
          district: updated.district,
          state: updated.state,
          avatar_url: updated.avatarUrl,
          service_branch: updated.serviceBranch,
          service_category: updated.serviceCategory,
          rank_service_no: updated.rankServiceNo,
          echs_polyclinic: updated.echsPolyclinic,
          notify_email: updated.notifyEmail,
          notify_sms: updated.notifySms,
          auth_provider: updated.authProvider,
          has_password: updated.hasPassword,
        },
        { onConflict: "email" }
      );
    } catch {
      // ignore if schema not applied
    }
  }

  return updated;
}

export async function changeUserPassword(
  session: UserSessionPayload,
  currentPassword: string | undefined,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: "New password must be at least 6 characters." };
  }

  const profile = await getUserProfile(session);
  const usersMap = getUsersMemoryMap();
  const memUser =
    usersMap.get(profile.id) ||
    (profile.email ? findUserByIdentifier(profile.email) : findUserByIdentifier(profile.mobile));

  if (profile.hasPassword) {
    if (!currentPassword) {
      return { success: false, error: "Please enter your current password." };
    }
    let valid = false;
    if (memUser && memUser.passwordHash && memUser.salt) {
      valid = verifyPassword(currentPassword, memUser.passwordHash, memUser.salt);
    } else {
      const db = getDb();
      if (db && profile.email) {
        const { data } = await db
          .from("user_profiles")
          .select("password_hash, salt")
          .eq("email", profile.email)
          .maybeSingle();
        if (data?.password_hash && data?.salt) {
          valid = verifyPassword(currentPassword, data.password_hash, data.salt);
        }
      }
    }
    if (!valid) {
      return { success: false, error: "Current password is incorrect." };
    }
  }

  const { hash, salt } = hashPassword(newPassword);
  if (memUser) {
    memUser.passwordHash = hash;
    memUser.salt = salt;
    memUser.hasPassword = true;
    usersMap.set(memUser.id, memUser);
  }

  const store = loadLocalStore();
  const key = profileKey(profile);
  if (key && store.profiles[key]) {
    store.profiles[key].hasPassword = true;
    saveLocalStore(store);
  }

  const db = getDb();
  if (db && profile.email) {
    try {
      await db
        .from("user_profiles")
        .update({ password_hash: hash, salt, has_password: true })
        .eq("email", profile.email);
    } catch {
      // ignore fallback
    }
  }

  return { success: true };
}

export async function getSavedChecklists(session: UserSessionPayload): Promise<SavedChecklistItem[]> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const db = getDb();
  if (db) {
    try {
      const { data } = await db
        .from("saved_checklists")
        .select("*")
        .eq("user_email", emailKey)
        .order("updated_at", { ascending: false });

      if (Array.isArray(data)) {
        return data.map((row) => ({
          id: row.id,
          userId: row.user_id,
          userEmail: row.user_email,
          serviceKey: row.service_key,
          title: row.title,
          officialAuthority: row.official_authority || "",
          officialPortalUrl: row.official_portal_url || "",
          checkedIds: (row.checked_ids as Record<string, boolean>) || {},
          completedCount: row.completed_count || 0,
          totalCount: row.total_count || 0,
          savedAt: row.saved_at,
          updatedAt: row.updated_at,
        }));
      }
    } catch {
      // fallback to local store
    }
  }

  const store = loadLocalStore();
  return store.checklists
    .filter((c) => c.userEmail === emailKey || c.userId === session.id)
    .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1));
}

export async function upsertSavedChecklist(
  session: UserSessionPayload,
  input: {
    serviceKey: string;
    title: string;
    officialAuthority: string;
    officialPortalUrl: string;
    checkedIds: Record<string, boolean>;
    completedCount: number;
    totalCount: number;
  }
): Promise<SavedChecklistItem> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const now = new Date().toISOString();
  const id = `chk-${session.id}-${input.serviceKey}`.replace(/[^a-zA-Z0-9_-]/g, "-");

  const item: SavedChecklistItem = {
    id,
    userId: session.id,
    userEmail: emailKey,
    serviceKey: input.serviceKey,
    title: input.title,
    officialAuthority: input.officialAuthority,
    officialPortalUrl: input.officialPortalUrl,
    checkedIds: input.checkedIds,
    completedCount: input.completedCount,
    totalCount: input.totalCount,
    savedAt: now,
    updatedAt: now,
  };

  const store = loadLocalStore();
  const idx = store.checklists.findIndex((c) => c.id === id);
  if (idx >= 0) {
    item.savedAt = store.checklists[idx].savedAt;
    store.checklists[idx] = item;
  } else {
    store.checklists.unshift(item);
  }
  saveLocalStore(store);

  const db = getDb();
  if (db) {
    try {
      await db.from("saved_checklists").upsert(
        {
          id,
          user_id: session.id,
          user_email: emailKey,
          service_key: input.serviceKey,
          title: input.title,
          official_authority: input.officialAuthority,
          official_portal_url: input.officialPortalUrl,
          checked_ids: input.checkedIds,
          completed_count: input.completedCount,
          total_count: input.totalCount,
          updated_at: now,
        },
        { onConflict: "id" }
      );
    } catch {
      // ignore if table not migrated yet
    }
  }

  return item;
}

export async function deleteSavedChecklist(session: UserSessionPayload, checklistId: string): Promise<boolean> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const store = loadLocalStore();
  store.checklists = store.checklists.filter(
    (c) => !(c.id === checklistId && (c.userEmail === emailKey || c.userId === session.id))
  );
  saveLocalStore(store);

  const db = getDb();
  if (db) {
    try {
      await db
        .from("saved_checklists")
        .delete()
        .eq("id", checklistId)
        .eq("user_email", emailKey);
    } catch {
      // ignore fallback
    }
  }
  return true;
}

export async function getUserDocuments(session: UserSessionPayload): Promise<SavedDocumentItem[]> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const db = getDb();
  if (db) {
    try {
      const { data } = await db
        .from("user_documents")
        .select("*")
        .eq("user_email", emailKey)
        .order("uploaded_at", { ascending: false });

      if (Array.isArray(data)) {
        return data.map((row) => ({
          id: row.id,
          userId: row.user_id,
          userEmail: row.user_email,
          fileName: row.file_name,
          docType: row.doc_type,
          mimeType: row.mime_type || "application/octet-stream",
          sizeBytes: row.size_bytes || 0,
          dataUrl: row.data_url,
          uploadedAt: row.uploaded_at,
        }));
      }
    } catch {
      // fallback to local store
    }
  }

  const store = loadLocalStore();
  return store.documents
    .filter((d) => d.userEmail === emailKey || d.userId === session.id)
    .sort((a, b) => (b.uploadedAt > a.uploadedAt ? 1 : -1));
}

export async function addUserDocument(
  session: UserSessionPayload,
  input: {
    fileName: string;
    docType: string;
    mimeType: string;
    sizeBytes: number;
    dataUrl: string;
  }
): Promise<SavedDocumentItem> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const now = new Date().toISOString();
  const id = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const item: SavedDocumentItem = {
    id,
    userId: session.id,
    userEmail: emailKey,
    fileName: input.fileName.trim().slice(0, 120),
    docType: input.docType.trim().slice(0, 60),
    mimeType: input.mimeType || "application/octet-stream",
    sizeBytes: input.sizeBytes,
    dataUrl: input.dataUrl,
    uploadedAt: now,
  };

  const store = loadLocalStore();
  store.documents.unshift(item);
  saveLocalStore(store);

  const db = getDb();
  if (db) {
    try {
      await db.from("user_documents").insert({
        id,
        user_id: session.id,
        user_email: emailKey,
        file_name: item.fileName,
        doc_type: item.docType,
        mime_type: item.mimeType,
        size_bytes: item.sizeBytes,
        data_url: item.dataUrl,
        uploaded_at: now,
      });
    } catch {
      // ignore if table not migrated
    }
  }

  return item;
}

export async function deleteUserDocument(session: UserSessionPayload, docId: string): Promise<boolean> {
  const emailKey = (session.email || session.id).trim().toLowerCase();
  const store = loadLocalStore();
  store.documents = store.documents.filter(
    (d) => !(d.id === docId && (d.userEmail === emailKey || d.userId === session.id))
  );
  saveLocalStore(store);

  const db = getDb();
  if (db) {
    try {
      await db
        .from("user_documents")
        .delete()
        .eq("id", docId)
        .eq("user_email", emailKey);
    } catch {
      // ignore fallback
    }
  }
  return true;
}
