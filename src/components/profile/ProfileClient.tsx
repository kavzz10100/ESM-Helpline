"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bell,
  Camera,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  Shield,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import type { ServiceChecklistConfig } from "@/lib/checklistData";
import { generateChecklistPdfBlob } from "@/lib/pdfChecklist";
import type {
  SavedChecklistItem,
  SavedDocumentItem,
  UserProfileData,
} from "@/lib/profileStore";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";
import { SITE_NAME } from "@/lib/site";

type ProfileTab =
  | "overview"
  | "requests"
  | "documents"
  | "personal"
  | "security"
  | "notifications";

export interface ProfileRequestSummary {
  request_id: string;
  service_slug: string;
  serviceTitle: string;
  status: string;
  public_note: string | null;
  created_at: string;
  updated_at: string;
}

const TABS: {
  id: ProfileTab;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "requests", label: "My Requests", icon: ClipboardList },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "personal", label: "Personal Details", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const BRANCH_OPTIONS = [
  "Army",
  "Navy",
  "Air Force",
  "CAPF / CRPF",
  "Coast Guard",
  "Assam Rifles",
];

const CATEGORY_OPTIONS = ["Ex-Serviceman", "Veer Nari", "Dependent"];

const DOC_TYPES = [
  "Discharge Book / PPO Copy",
  "ECHS Card / Slip",
  "Identity / NOK Record",
  "Welfare Form / Checklist",
  "Other Document",
];

const STATUS_BADGE: Record<string, { label: string; step: number; cls: string }> = {
  received: { label: "Received", step: 1, cls: "bg-blue-50 text-blue-800 border-blue-200" },
  in_review: { label: "Under Review", step: 2, cls: "bg-amber-50 text-amber-800 border-amber-200" },
  volunteer_assigned: { label: "Coordinator Assigned", step: 3, cls: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  awaiting_documents: { label: "Additional Info Needed", step: 4, cls: "bg-rose-50 text-rose-800 border-rose-200" },
  in_progress: { label: "Guidance in Progress", step: 5, cls: "bg-purple-50 text-purple-800 border-purple-200" },
  completed: { label: "Guidance Provided", step: 6, cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  closed: { label: "Closed", step: 7, cls: "bg-stone-100 text-stone-700 border-stone-200" },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function maskSensitive(value: string): string {
  const clean = value.trim();
  if (!clean) return "Not added";
  if (clean.length <= 4) return "••••";
  return `${"•".repeat(Math.min(8, clean.length - 4))}${clean.slice(-4)}`;
}

function formatDate(iso?: string): string {
  if (!iso) return "Active Member";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return "Active Member";
  }
}

export default function ProfileClient({
  initialProfile,
  initialChecklists,
  initialDocuments,
  initialRequests,
  checklistCatalog,
  sessionExp,
}: {
  initialProfile: UserProfileData;
  initialChecklists: SavedChecklistItem[];
  initialDocuments: SavedDocumentItem[];
  initialRequests: ProfileRequestSummary[];
  checklistCatalog: ServiceChecklistConfig[];
  sessionExp: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryTab = searchParams.get("tab");

  const resolveInitialTab = (tab: string | null): ProfileTab => {
    if (tab === "checklists") return "documents";
    if (tab === "service") return "personal";
    if (tab && TABS.some((t) => t.id === tab)) return tab as ProfileTab;
    return "overview";
  };

  const [activeTab, setActiveTab] = useState<ProfileTab>(() => resolveInitialTab(queryTab));

  useEffect(() => {
    setActiveTab(resolveInitialTab(queryTab));
  }, [queryTab]);

  const [profile, setProfile] = useState<UserProfileData>(initialProfile);
  const [name, setName] = useState(initialProfile.name);
  const [email, setEmail] = useState(initialProfile.email);
  const [mobile, setMobile] = useState(initialProfile.mobile);
  const [district, setDistrict] = useState(initialProfile.district);
  const [stateName, setStateName] = useState(initialProfile.state);
  const [avatarUrl, setAvatarUrl] = useState(initialProfile.avatarUrl);

  const [serviceBranch, setServiceBranch] = useState(initialProfile.serviceBranch);
  const [serviceCategory, setServiceCategory] = useState(initialProfile.serviceCategory);
  const [rankServiceNo, setRankServiceNo] = useState(initialProfile.rankServiceNo);
  const [echsPolyclinic, setEchsPolyclinic] = useState(initialProfile.echsPolyclinic);

  const [notifyEmail, setNotifyEmail] = useState(initialProfile.notifyEmail ?? true);
  const [notifySms, setNotifySms] = useState(initialProfile.notifySms ?? true);

  const [revealIdentifier, setRevealIdentifier] = useState(false);
  const [revealMobile, setRevealMobile] = useState(false);

  const [saving, setSaving] = useState(false);
  const [notifySaving, setNotifySaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [checklists, setChecklists] = useState<SavedChecklistItem[]>(initialChecklists);
  const [documents, setDocuments] = useState<SavedDocumentItem[]>(initialDocuments);
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [docUploading, setDocUploading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdSaving, setPwdSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const completeness = useMemo(() => {
    const checks = [
      Boolean(profile.name.trim()),
      Boolean(profile.email.trim()),
      Boolean(profile.mobile.trim()),
      Boolean(profile.district.trim()),
      Boolean(profile.state.trim()),
      Boolean(profile.serviceBranch.trim()),
      Boolean(profile.serviceCategory.trim()),
      Boolean(profile.echsPolyclinic.trim()),
    ];
    const done = checks.filter(Boolean).length;
    return { done, total: checks.length, pct: Math.round((done / checks.length) * 100) };
  }, [profile]);

  const switchTab = (tab: ProfileTab) => {
    setActiveTab(tab);
    setToast(null);
    router.replace(`/profile?tab=${tab}`, { scroll: false });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = async () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const nextUrl = canvas.toDataURL("image/jpeg", 0.82);
        setAvatarUrl(nextUrl);
        try {
          const res = await fetch("/api/profile", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ avatarUrl: nextUrl }),
          });
          const data = await res.json();
          if (res.ok && data.success) {
            setProfile(data.profile);
            setToast({ type: "success", text: "Profile photo updated." });
            window.dispatchEvent(new Event("esm-auth-changed"));
          }
        } catch {
          setToast({ type: "error", text: "Photo cropped locally — click Save Details to store it." });
        }
      };
      if (typeof reader.result === "string") {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setToast(null);
    const errors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!email.trim() || !email.includes("@")) {
      errors.email = "Please enter a valid email address.";
    }
    if (mobile.trim()) {
      const digits = mobile.replace(/\D/g, "");
      if (digits.length !== 10) {
        errors.mobile = "Mobile number must be 10 digits (or leave blank).";
      }
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          mobile,
          district,
          state: stateName,
          avatarUrl,
          serviceBranch,
          serviceCategory,
          rankServiceNo,
          echsPolyclinic,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setToast({ type: "error", text: data.error || "Could not save profile updates." });
        return;
      }

      setProfile(data.profile);
      setToast({ type: "success", text: "Personal & service details saved successfully." });
      window.dispatchEvent(new Event("esm-auth-changed"));
      router.refresh();
    } catch {
      setToast({ type: "error", text: "Network error while saving details." });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveNotifications = async (nextEmail: boolean, nextSms: boolean) => {
    setNotifyEmail(nextEmail);
    setNotifySms(nextSms);
    setNotifySaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notifyEmail: nextEmail, notifySms: nextSms }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProfile(data.profile);
        setToast({ type: "success", text: "Notification preferences updated." });
      } else {
        setToast({ type: "error", text: data.error || "Could not save notification preferences." });
      }
    } catch {
      setToast({ type: "error", text: "Network error updating preferences." });
    } finally {
      setNotifySaving(false);
    }
  };

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setToast(null);

    if (file.size > 280 * 1024) {
      setToast({
        type: "error",
        text: "Please upload files smaller than 280 KB (PDF, JPG, PNG, or WebP).",
      });
      return;
    }

    setDocUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const dataUrl = typeof reader.result === "string" ? reader.result : "";
        const res = await fetch("/api/profile/documents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            docType,
            mimeType: file.type,
            sizeBytes: file.size,
            dataUrl,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          setToast({ type: "error", text: data.error || "Failed to upload document." });
          return;
        }
        setDocuments((prev) => [data.document, ...prev]);
        setToast({ type: "success", text: `"${file.name}" saved to your document vault.` });
      } catch {
        setToast({ type: "error", text: "Network error uploading document." });
      } finally {
        setDocUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteDocument = async (id: string) => {
    setToast(null);
    try {
      const res = await fetch(`/api/profile/documents?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setToast({ type: "error", text: "Could not delete document." });
        return;
      }
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      setToast({ type: "success", text: "Document removed from your vault." });
    } catch {
      setToast({ type: "error", text: "Network error removing document." });
    }
  };

  const handleDownloadChecklist = (saved: SavedChecklistItem) => {
    const catalogConfig = checklistCatalog.find((c) => c.key === saved.serviceKey);
    if (!catalogConfig) {
      setToast({ type: "error", text: "Checklist definition unavailable for PDF export." });
      return;
    }
    const blob = generateChecklistPdfBlob(catalogConfig, saved.checkedIds || {}, "all");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ESM-Point-${saved.serviceKey}-Checklist.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDeleteChecklist = async (id: string) => {
    setToast(null);
    try {
      const res = await fetch(`/api/profile/checklists?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setToast({ type: "error", text: "Failed to remove saved checklist." });
        return;
      }
      setChecklists((prev) => prev.filter((item) => item.id !== id));
      setToast({ type: "success", text: "Saved checklist deleted." });
    } catch {
      setToast({ type: "error", text: "Network error deleting checklist." });
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setToast(null);
    const errors: Record<string, string> = {};
    if (newPassword.length < 6) {
      errors.newPassword = "New password must be at least 6 characters.";
    }
    if (newPassword !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setPwdSaving(true);
    try {
      const res = await fetch("/api/profile/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: profile.hasPassword ? currentPassword : "",
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setToast({ type: "error", text: data.error || "Could not update password." });
        return;
      }
      setProfile((prev) => ({ ...prev, hasPassword: true }));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setToast({ type: "success", text: "Account password updated." });
    } catch {
      setToast({ type: "error", text: "Network error updating password." });
    } finally {
      setPwdSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut().catch(() => {});
    } catch {
      // ignore client signout fallback
    }
    await fetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("esm-auth-changed"));
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-[82vh] bg-[#F7F8F2] py-8 sm:py-12">
      <div className="container-x">
        <h1 className="sr-only">{profile.name} — {SITE_NAME} Veteran Profile</h1>

        {/* Mobile Compact Glass-Green Header Card + Horizontal Scroll Tabs */}
        <div className="mb-6 space-y-4 lg:hidden">
          <div className="glass-green-strong rounded-2xl p-5 text-white">
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D5B66A] bg-[#10291D] text-lg font-extrabold text-[#E6CB84]">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarUrl} alt={profile.name} className="h-full w-full object-cover" />
                ) : (
                  <span>{getInitials(profile.name)}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-xl font-bold text-white">
                  {profile.name.trim().split(/\s+/)[0] || profile.name}
                </p>
                <p className="text-sm font-medium text-[#E6CB84]">
                  {profile.serviceCategory || "Ex-Serviceman"}
                  {profile.serviceBranch ? ` · ${profile.serviceBranch}` : ""}
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  Member since {formatDate(profile.createdAt)}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => switchTab("personal")}
                className="btn-brass btn-sm flex-1 text-sm font-bold"
              >
                Edit Profile
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="glass-green-light inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] px-4 text-sm font-semibold text-white"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          <nav
            aria-label="Profile Sections"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTab(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#183D2B] bg-[#183D2B] text-[#E6CB84]"
                      : "border-[#E5E9E1] bg-white text-[#202A24] hover:border-[#183D2B]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Split: Left Glass-Green Sidebar + Right Card Area */}
        <div className="grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start">
          {/* Desktop Glass-Green Sidebar */}
          <aside className="glass-green-strong hidden rounded-2xl p-6 text-white lg:sticky lg:top-24 lg:block">
            <div className="flex flex-col items-center border-b border-white/15 pb-6 text-center">
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[#D5B66A] bg-[#10291D] text-2xl font-extrabold text-[#E6CB84]">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarUrl} alt={profile.name} className="h-full w-full object-cover" />
                  ) : (
                    <span>{getInitials(profile.name)}</span>
                  )}
                </div>
                <label
                  htmlFor="sidebar-avatar-upload"
                  aria-label="Upload profile photo"
                  className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#10291D] bg-[#D5B66A] text-[#10291D] shadow-md transition-transform hover:scale-105"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <input
                    id="sidebar-avatar-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold text-white">
                {profile.name.trim().split(/\s+/)[0] || profile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#E6CB84]">
                {profile.serviceCategory || "Ex-Serviceman"}
                {profile.serviceBranch ? ` · ${profile.serviceBranch}` : ""}
              </p>
              <p className="mt-1 text-xs text-white/80">
                Member since {formatDate(profile.createdAt)}
              </p>

              <button
                type="button"
                onClick={() => switchTab("personal")}
                className="btn-brass btn-sm mt-4 w-full text-sm font-bold"
              >
                Edit Profile
              </button>
            </div>

            <nav aria-label="Profile Navigation" className="mt-5 space-y-1">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => switchTab(t.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                      active
                        ? "bg-white/[0.14] text-[#E6CB84]"
                        : "text-white/90 hover:bg-white/[0.08] hover:text-[#E6CB84]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                );
              })}

              <div className="my-3 border-t border-white/15" />

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#FECACA] transition-colors hover:bg-red-950/50 disabled:opacity-50"
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{signingOut ? "Signing out..." : "Logout"}</span>
              </button>
            </nav>
          </aside>

          {/* Main Right Content Area */}
          <div className="min-w-0 space-y-6">
            {toast && (
              <div
                role={toast.type === "error" ? "alert" : "status"}
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-base font-medium ${
                  toast.type === "error"
                    ? "border-red-300 bg-red-50 text-red-900"
                    : "border-emerald-300 bg-emerald-50 text-[#183D2B]"
                }`}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{toast.text}</span>
              </div>
            )}

            {/* 1. OVERVIEW */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <section className="card space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7A5D1E]">
                        Account Completeness
                      </p>
                      <h2 className="mt-1 font-heading text-2xl font-bold text-[#183D2B]">
                        Veteran Profile Summary
                      </h2>
                    </div>
                    <span className="rounded-full bg-[#EEF2EA] px-3.5 py-1 text-sm font-bold text-[#183D2B]">
                      {completeness.pct}% Complete ({completeness.done}/{completeness.total})
                    </span>
                  </div>

                  <progress
                    value={completeness.pct}
                    max={100}
                    aria-label="Profile completeness percentage"
                    className="checklist-progress"
                  />

                  <div className="grid gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
                    <Link
                      href="/request"
                      className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] px-4 py-3 text-base font-bold text-[#183D2B] no-underline transition-colors hover:border-[#183D2B] hover:bg-white"
                    >
                      <span>New Request</span>
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/document-checklist"
                      className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] px-4 py-3 text-base font-bold text-[#183D2B] no-underline transition-colors hover:border-[#183D2B] hover:bg-white"
                    >
                      <span>Checklist Builder</span>
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/track"
                      className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] px-4 py-3 text-base font-bold text-[#183D2B] no-underline transition-colors hover:border-[#183D2B] hover:bg-white"
                    >
                      <span>Track Request</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/echs-locator"
                      className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] px-4 py-3 text-base font-bold text-[#183D2B] no-underline transition-colors hover:border-[#183D2B] hover:bg-white"
                    >
                      <span>ECHS Locator</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </section>

                {/* Masked Identifiers & Service Profile Card */}
                <section className="card space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E9E1] pb-4">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-[#202A24]">
                        Service Particulars &amp; Protected Identifiers
                      </h3>
                      <p className="text-sm text-[#4B574E]">
                        Sensitive numbers are masked by default. Never include Aadhaar or bank OTPs here.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchTab("personal")}
                      className="btn-outline min-h-[44px] rounded-[10px] px-4 text-sm font-bold"
                    >
                      Update Details
                    </button>
                  </div>

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        Service / Dependent Category
                      </dt>
                      <dd className="mt-1 text-base font-bold text-[#202A24]">
                        {profile.serviceCategory || "Not selected"}
                        {profile.serviceBranch ? ` (${profile.serviceBranch})` : ""}
                      </dd>
                    </div>

                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        Rank / Service Number (Masked)
                      </dt>
                      <dd className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-base font-bold text-[#202A24]">
                          {profile.rankServiceNo
                            ? revealIdentifier
                              ? profile.rankServiceNo
                              : maskSensitive(profile.rankServiceNo)
                            : "Not added"}
                        </span>
                        {profile.rankServiceNo && (
                          <button
                            type="button"
                            onClick={() => setRevealIdentifier((v) => !v)}
                            aria-label={revealIdentifier ? "Hide service number" : "Reveal service number"}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#CFD8C9] bg-white px-2.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
                          >
                            {revealIdentifier ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Show</span>
                              </>
                            )}
                          </button>
                        )}
                      </dd>
                    </div>

                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        Registered Mobile (Masked)
                      </dt>
                      <dd className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-base font-bold text-[#202A24]">
                          {profile.mobile
                            ? revealMobile
                              ? profile.mobile
                              : maskSensitive(profile.mobile)
                            : "Not added"}
                        </span>
                        {profile.mobile && (
                          <button
                            type="button"
                            onClick={() => setRevealMobile((v) => !v)}
                            aria-label={revealMobile ? "Hide mobile number" : "Reveal mobile number"}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#CFD8C9] bg-white px-2.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
                          >
                            {revealMobile ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Show</span>
                              </>
                            )}
                          </button>
                        )}
                      </dd>
                    </div>

                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        ECHS Polyclinic &amp; District
                      </dt>
                      <dd className="mt-1 text-base font-bold text-[#202A24]">
                        {profile.echsPolyclinic || "Not set"}
                        {profile.district ? ` · ${profile.district}` : ""}
                      </dd>
                    </div>
                  </dl>
                </section>
              </div>
            )}

            {/* 2. MY REQUESTS */}
            {activeTab === "requests" && (
              <section className="card space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E9E1] pb-4">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                      My Assistance Requests
                    </h2>
                    <p className="text-base text-[#4B574E]">
                      Track case status, progress stages, and coordinator notes for requests linked to your account.
                    </p>
                  </div>
                  <Link href="/dashboard" className="btn btn-sm font-bold">
                    Open Full Tracker
                  </Link>
                </div>

                {initialRequests.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#CFD8C9] bg-[#F7F8F2] p-8 text-center">
                    <p className="font-heading text-lg font-bold text-[#202A24]">
                      No assistance requests linked yet
                    </p>
                    <p className="mt-2 text-base text-[#4B574E]">
                      Submit an assistance request or track an existing Request ID using your mobile number.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <Link href="/request" className="btn-brass btn-sm font-bold">
                        Request Assistance
                      </Link>
                      <Link href="/track" className="btn-outline btn-sm font-bold">
                        Track by Request ID
                      </Link>
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E5E9E1]">
                    {initialRequests.map((req) => {
                      const st = STATUS_BADGE[req.status] ?? STATUS_BADGE.received;
                      return (
                        <li key={req.request_id} className="py-5 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <span className="font-mono text-xs font-bold text-[#7A5D1E]">
                                {req.request_id}
                              </span>
                              <h3 className="mt-0.5 font-heading text-lg font-bold text-[#202A24]">
                                {req.serviceTitle}
                              </h3>
                              <p className="text-sm text-[#4B574E]">
                                Submitted {formatDate(req.created_at)}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${st.cls}`}
                            >
                              {st.label} (Step {st.step}/7)
                            </span>
                          </div>
                          {req.public_note && (
                            <p className="mt-3 rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] px-4 py-2.5 text-sm text-[#202A24]">
                              <strong className="text-[#183D2B]">Coordinator Note:</strong>{" "}
                              {req.public_note}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap gap-3">
                            <Link
                              href="/track"
                              className="text-sm font-bold text-[#183D2B] underline hover:text-[#7A5D1E]"
                            >
                              Open Request Tracker
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            )}

            {/* 3. DOCUMENTS & SAVED CHECKLISTS */}
            {activeTab === "documents" && (
              <div className="space-y-6">
                <section className="card space-y-5">
                  <div className="border-b border-[#E5E9E1] pb-4">
                    <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                      Document Preparation Vault
                    </h2>
                    <p className="text-base text-[#4B574E]">
                      Keep personal copies of your preparation checklists or service records handy (max 280 KB per file). Avoid storing unmasked banking OTPs.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div>
                      <label htmlFor="doc-type-select" className="label">
                        Document Category
                      </label>
                      <select
                        id="doc-type-select"
                        value={docType}
                        onChange={(e) => setDocType(e.target.value)}
                        className="input"
                      >
                        {DOC_TYPES.map((dt) => (
                          <option key={dt} value={dt}>
                            {dt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <label
                      htmlFor="doc-file-input"
                      className={`btn btn-brass cursor-pointer ${
                        docUploading ? "pointer-events-none opacity-60" : ""
                      }`}
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      <span>{docUploading ? "Uploading..." : "Upload File (PDF / Image)"}</span>
                      <input
                        id="doc-file-input"
                        type="file"
                        accept=".pdf,image/png,image/jpeg,image/webp"
                        onChange={handleDocumentUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {documents.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#CFD8C9] bg-[#F7F8F2] p-6 text-center">
                      <p className="text-base font-semibold text-[#202A24]">
                        No uploaded documents yet
                      </p>
                      <p className="mt-1 text-sm text-[#4B574E]">
                        Select a category above and upload a Discharge Book summary or prepared form copy.
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#E5E9E1]">
                      {documents.map((doc) => (
                        <li
                          key={doc.id}
                          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-heading text-base font-bold text-[#202A24]">
                              {doc.fileName}
                            </p>
                            <p className="text-sm text-[#4B574E]">
                              {doc.docType} · {(doc.sizeBytes / 1024).toFixed(0)} KB · Added{" "}
                              {formatDate(doc.uploadedAt)}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={doc.dataUrl}
                              download={doc.fileName}
                              className="btn-outline btn-sm inline-flex items-center gap-1.5 no-underline font-bold"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              <span>Download</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteDocument(doc.id)}
                              aria-label={`Delete ${doc.fileName}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-red-200 bg-white px-3.5 text-sm font-bold text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="card space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E9E1] pb-4">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-[#183D2B]">
                        Saved Document Checklists
                      </h3>
                      <p className="text-sm text-[#4B574E]">
                        Checklists saved from the Document Checklist Builder.
                      </p>
                    </div>
                    <Link href="/document-checklist" className="btn btn-sm font-bold">
                      Open Checklist Builder
                    </Link>
                  </div>

                  {checklists.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#CFD8C9] bg-[#F7F8F2] p-6 text-center">
                      <p className="text-base font-semibold text-[#202A24]">
                        No saved checklists yet
                      </p>
                      <p className="mt-1 text-sm text-[#4B574E]">
                        Mark ready records inside the Document Checklist Builder and save them here for PDF export.
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#E5E9E1]">
                      {checklists.map((saved) => (
                        <li
                          key={saved.id}
                          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <p className="font-heading text-base font-bold text-[#202A24]">
                              {saved.title}
                            </p>
                            <p className="text-sm text-[#4B574E]">
                              {saved.completedCount}/{saved.totalCount} records marked ready · Updated{" "}
                              {formatDate(saved.updatedAt)}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleDownloadChecklist(saved)}
                              className="btn-outline btn-sm inline-flex items-center gap-1.5 font-bold"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              <span>Download PDF</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteChecklist(saved.id)}
                              aria-label={`Delete ${saved.title}`}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-red-200 bg-white px-3.5 text-sm font-bold text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            )}

            {/* 4. PERSONAL & SERVICE DETAILS FORM */}
            {activeTab === "personal" && (
              <section className="card">
                <div className="border-b border-[#E5E9E1] pb-4">
                  <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                    Personal &amp; Service Details
                  </h2>
                  <p className="text-base text-[#4B574E]">
                    Update your contact information, service branch, and ECHS location details.
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="mt-6 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="prof-name" className="label">
                        Full Name *
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "err-name" : undefined}
                        className="input"
                      />
                      {fieldErrors.name && (
                        <p id="err-name" className="mt-1 text-sm font-semibold text-red-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prof-email" className="label">
                        Email Address *
                      </label>
                      <input
                        id="prof-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "err-email" : undefined}
                        className="input"
                      />
                      {fieldErrors.email && (
                        <p id="err-email" className="mt-1 text-sm font-semibold text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prof-mobile" className="label">
                        Mobile Number (10 digits)
                      </label>
                      <input
                        id="prof-mobile"
                        type="tel"
                        autoComplete="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit Indian mobile"
                        aria-invalid={Boolean(fieldErrors.mobile)}
                        aria-describedby={fieldErrors.mobile ? "err-mobile" : undefined}
                        className="input"
                      />
                      {fieldErrors.mobile && (
                        <p id="err-mobile" className="mt-1 text-sm font-semibold text-red-700">
                          {fieldErrors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prof-district" className="label">
                        District
                      </label>
                      <input
                        id="prof-district"
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder="e.g. Tiruvannamalai"
                        className="input"
                      />
                    </div>

                    <div>
                      <label htmlFor="prof-state" className="label">
                        State / UT
                      </label>
                      <input
                        id="prof-state"
                        type="text"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="e.g. Tamil Nadu"
                        className="input"
                      />
                    </div>

                    <div>
                      <label htmlFor="prof-branch" className="label">
                        Service Branch
                      </label>
                      <select
                        id="prof-branch"
                        value={serviceBranch}
                        onChange={(e) => setServiceBranch(e.target.value)}
                        className="input"
                      >
                        <option value="">Select branch</option>
                        {BRANCH_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="prof-cat" className="label">
                        Veteran / Beneficiary Category
                      </label>
                      <select
                        id="prof-cat"
                        value={serviceCategory}
                        onChange={(e) => setServiceCategory(e.target.value)}
                        className="input"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="prof-echs" className="label">
                        Parent ECHS Polyclinic City
                      </label>
                      <input
                        id="prof-echs"
                        type="text"
                        value={echsPolyclinic}
                        onChange={(e) => setEchsPolyclinic(e.target.value)}
                        placeholder="e.g. Vellore / Chennai"
                        className="input"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="prof-rank-service" className="label">
                        Rank / Last 4 of Service Reference (Optional — Stored Masked in Overview)
                      </label>
                      <input
                        id="prof-rank-service"
                        type={revealIdentifier ? "text" : "password"}
                        value={rankServiceNo}
                        onChange={(e) => setRankServiceNo(e.target.value)}
                        placeholder="Optional reference (do not share PINs or OTPs)"
                        className="input"
                      />
                      <button
                        type="button"
                        onClick={() => setRevealIdentifier((v) => !v)}
                        className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#183D2B] underline"
                      >
                        {revealIdentifier ? "Hide Reference Field" : "Show Reference Field"}
                      </button>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-brass min-w-[200px] text-base font-bold"
                    >
                      {saving ? "Saving Details..." : "Save Profile Details"}
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* 5. SECURITY & SESSION INFO */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <section className="card space-y-4">
                  <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                    Active Session &amp; Sign-In Method
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        Sign-In Provider
                      </p>
                      <p className="mt-1 text-base font-bold text-[#202A24]">
                        {profile.authProvider === "google" ? "Google OAuth + Portal Session" : "Email & Password"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                        Session Valid Until
                      </p>
                      <p className="mt-1 text-base font-bold text-[#202A24]">
                        {new Date(sessionExp).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-red-200 bg-white px-5 text-sm font-bold text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>{signingOut ? "Signing out..." : "Sign Out of This Device"}</span>
                    </button>
                  </div>
                </section>

                <section className="card space-y-5">
                  <div className="flex items-center gap-2.5 border-b border-[#E5E9E1] pb-4">
                    <Lock className="h-5 w-5 text-[#183D2B]" aria-hidden="true" />
                    <h3 className="font-heading text-xl font-bold text-[#202A24]">
                      {profile.hasPassword ? "Change Account Password" : "Set Portal Password"}
                    </h3>
                  </div>

                  <form onSubmit={handlePasswordUpdate} className="max-w-lg space-y-4" noValidate>
                    {profile.hasPassword && (
                      <div>
                        <label htmlFor="sec-cur-pwd" className="label">
                          Current Password
                        </label>
                        <input
                          id="sec-cur-pwd"
                          type="password"
                          autoComplete="current-password"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="input"
                        />
                      </div>
                    )}
                    <div>
                      <label htmlFor="sec-new-pwd" className="label">
                        New Password (min 6 characters)
                      </label>
                      <input
                        id="sec-new-pwd"
                        type="password"
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.newPassword)}
                        className="input"
                      />
                      {fieldErrors.newPassword && (
                        <p className="mt-1 text-sm font-semibold text-red-700">
                          {fieldErrors.newPassword}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="sec-cnf-pwd" className="label">
                        Confirm New Password
                      </label>
                      <input
                        id="sec-cnf-pwd"
                        type="password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        aria-invalid={Boolean(fieldErrors.confirmPassword)}
                        className="input"
                      />
                      {fieldErrors.confirmPassword && (
                        <p className="mt-1 text-sm font-semibold text-red-700">
                          {fieldErrors.confirmPassword}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={pwdSaving}
                      className="btn text-base font-bold"
                    >
                      {pwdSaving ? "Updating Password..." : "Update Password"}
                    </button>
                  </form>
                </section>
              </div>
            )}

            {/* 6. NOTIFICATIONS */}
            {activeTab === "notifications" && (
              <section className="card space-y-6">
                <div className="border-b border-[#E5E9E1] pb-4">
                  <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                    Communication &amp; Alert Preferences
                  </h2>
                  <p className="text-base text-[#4B574E]">
                    Choose how {SITE_NAME} notifies you when your assistance request status changes.
                  </p>
                </div>

                <div className="divide-y divide-[#E5E9E1]">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-heading text-base font-bold text-[#202A24]">
                        Email Status Updates
                      </p>
                      <p className="text-sm text-[#4B574E]">
                        Receive written guidance summaries and Request ID confirmations at {profile.email}.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifyEmail}
                      aria-label="Toggle email status updates"
                      disabled={notifySaving}
                      onClick={() => handleSaveNotifications(!notifyEmail, notifySms)}
                      className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors ${
                        notifyEmail ? "bg-[#183D2B]" : "bg-[#CFD8C9]"
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                          notifyEmail ? "translate-x-6" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-heading text-base font-bold text-[#202A24]">
                        SMS / Phone Request Updates
                      </p>
                      <p className="text-sm text-[#4B574E]">
                        Allow volunteer coordinators to follow up on your assistance requests by phone or SMS.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifySms}
                      aria-label="Toggle SMS and phone request updates"
                      disabled={notifySaving}
                      onClick={() => handleSaveNotifications(notifyEmail, !notifySms)}
                      className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors ${
                        notifySms ? "bg-[#183D2B]" : "bg-[#CFD8C9]"
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                          notifySms ? "translate-x-6" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
