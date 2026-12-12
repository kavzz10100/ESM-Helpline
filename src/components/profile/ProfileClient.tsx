"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ServiceChecklistConfig } from "@/lib/checklistData";
import { generateChecklistPdfBlob } from "@/lib/pdfChecklist";
import type { SavedChecklistItem, UserProfileData } from "@/lib/profileStore";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

type ProfileTab = "personal" | "service" | "checklists" | "security";

const TABS: { id: ProfileTab; label: string }[] = [
  { id: "personal", label: "Personal Details" },
  { id: "service", label: "Service & Dependent Profile" },
  { id: "checklists", label: "Saved Checklists" },
  { id: "security", label: "Account & Security" },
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

const INPUT_CLASS =
  "min-h-[44px] w-full rounded-xl border border-[#CFD8C9] bg-white px-3.5 py-2.5 text-sm text-[#202A24] placeholder:text-[#4B574E]/75 transition-colors focus:border-[#183D2B] focus:outline-none focus:ring-2 focus:ring-[#D5B66A]/45";

const LABEL_CLASS =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-[#202A24]";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfileClient({
  initialProfile,
  initialChecklists,
  checklistCatalog,
}: {
  initialProfile: UserProfileData;
  initialChecklists: SavedChecklistItem[];
  checklistCatalog: ServiceChecklistConfig[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryTab = searchParams.get("tab") as ProfileTab | null;

  const [activeTab, setActiveTab] = useState<ProfileTab>(
    queryTab && TABS.some((t) => t.id === queryTab) ? queryTab : "personal"
  );

  useEffect(() => {
    if (queryTab && TABS.some((t) => t.id === queryTab)) {
      setActiveTab(queryTab);
    }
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

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const [checklists, setChecklists] = useState<SavedChecklistItem[]>(initialChecklists);
  const [expandedChecklistId, setExpandedChecklistId] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdSaving, setPwdSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const switchTab = (tab: ProfileTab) => {
    setActiveTab(tab);
    setFeedback(null);
    router.replace(`/profile?tab=${tab}`, { scroll: false });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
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
        setAvatarUrl(canvas.toDataURL("image/jpeg", 0.82));
      };
      if (typeof reader.result === "string") {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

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
        setFeedback({ type: "error", text: data.error || "Could not save profile updates." });
        return;
      }

      setProfile(data.profile);
      setFeedback({ type: "success", text: "Profile changes saved." });
      window.dispatchEvent(new Event("esm-auth-changed"));
      router.refresh();
    } catch {
      setFeedback({ type: "error", text: "Network error while saving profile." });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadSavedChecklist = (saved: SavedChecklistItem) => {
    const catalogConfig = checklistCatalog.find((c) => c.key === saved.serviceKey);
    if (!catalogConfig) {
      setFeedback({
        type: "error",
        text: "Checklist definition is unavailable for PDF generation.",
      });
      return;
    }
    const blob = generateChecklistPdfBlob(catalogConfig, saved.checkedIds || {}, "all");
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ESM-Helpline-Polur-${saved.serviceKey}-Checklist.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDeleteChecklist = async (id: string) => {
    setFeedback(null);
    try {
      const res = await fetch(`/api/profile/checklists?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setFeedback({ type: "error", text: "Failed to remove saved checklist." });
        return;
      }
      setChecklists((prev) => prev.filter((item) => item.id !== id));
      if (expandedChecklistId === id) setExpandedChecklistId(null);
    } catch {
      setFeedback({ type: "error", text: "Network error removing checklist." });
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (newPassword.length < 6) {
      setFeedback({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: "error", text: "New passwords do not match." });
      return;
    }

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
        setFeedback({ type: "error", text: data.error || "Could not update password." });
        return;
      }

      setProfile((prev) => ({ ...prev, hasPassword: true }));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({ type: "success", text: "Password updated cleanly." });
    } catch {
      setFeedback({ type: "error", text: "Network error updating password." });
    } finally {
      setPwdSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      try {
        const supabase = createSupabaseBrowserClient();
        await supabase.auth.signOut();
      } catch {
        // Supabase optional when signed in via email/OTP
      }
      window.dispatchEvent(new Event("esm-auth-changed"));
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="min-h-[calc(100dvh-5rem)] bg-[#FAF9F6] py-8 sm:py-12">
      {/* Aligned straight with Header Logo (left) and Request Assistance (right) */}
      <div className="container-x">
        {/* Clean Page Header Band (No Cards, Strictly No Icons) */}
        <div className="mb-8 border-b border-[#D8DFD2] pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
            ESM Helpline Polur · Veteran Portal Account
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl">
                {profile.name || "Member Profile"}
              </h1>
              <p className="mt-1 text-sm text-[#4B574E]">
                {profile.email || profile.mobile || "Manage personal details, service profile, and saved checklists."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-lg border border-[#183D2B]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#183D2B] no-underline transition-colors hover:bg-[#183D2B] hover:text-white"
              >
                My Requests Dashboard
              </Link>
              <Link
                href="/document-checklist"
                className="rounded-lg border border-[#C7A34F] bg-[#D5B66A] px-4 py-2.5 text-xs font-bold text-[#10291D] no-underline transition-colors hover:bg-[#DFC888]"
              >
                Document Checklist Builder
              </Link>
            </div>
          </div>
        </div>

        {/* Two-Column Dashboard Layout: Clean Page Content Without Nested Cards */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start lg:gap-14">
          <aside className="w-full shrink-0 md:w-[250px]">
            <nav
              aria-label="Profile sections"
              className="flex gap-1 overflow-x-auto border-b border-[#D8DFD2] pb-1 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:pb-0 md:pr-4"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => switchTab(tab.id)}
                    aria-current={active ? "page" : undefined}
                    className={`shrink-0 whitespace-nowrap px-4 py-3 text-left text-sm transition-colors md:w-full ${
                      active
                        ? "border-b-2 border-[#183D2B] bg-[#EEF2EA] font-bold text-[#183D2B] md:border-b-0 md:border-l-2"
                        : "border-b-2 border-transparent font-medium text-[#4B574E] hover:bg-white/80 hover:text-[#183D2B] md:border-b-0 md:border-l-2"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Panel: Structured Open Page Content (Zero Cards, Zero Icons) */}
          <div className="min-w-0 flex-1">
            {feedback && (
              <div
                role={feedback.type === "error" ? "alert" : "status"}
                className={`mb-6 border-l-4 px-4 py-3 text-sm font-medium ${
                  feedback.type === "error"
                    ? "border-red-600 bg-red-50 text-red-900"
                    : "border-[#183D2B] bg-[#EEF2EA] text-[#183D2B]"
                }`}
              >
                {feedback.text}
              </div>
            )}

            {/* TAB 1: PERSONAL DETAILS */}
            {activeTab === "personal" && (
              <section aria-labelledby="tab-personal-heading">
                <div className="border-b border-[#D8DFD2] pb-4">
                  <h2
                    id="tab-personal-heading"
                    className="font-heading text-2xl font-bold text-[#183D2B]"
                  >
                    Personal Details
                  </h2>
                  <p className="mt-1 text-sm text-[#4B574E]">
                    Keep your contact information and location up to date for faster coordination.
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="mt-6 space-y-8">
                  {/* Profile Photo Row */}
                  <div className="flex flex-wrap items-center gap-5 border-b border-[#E5E9E1] pb-6">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C7A34F] bg-[#183D2B] font-heading text-lg font-bold text-[#D5B66A]">
                      {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={avatarUrl}
                          alt={name || "Profile photo"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>{getInitials(name || profile.name)}</span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#202A24]">
                        Profile Photo
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="cursor-pointer rounded-lg border border-[#183D2B]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#183D2B] transition-colors hover:bg-[#183D2B] hover:text-white">
                          Upload Photo
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handlePhotoChange}
                            className="sr-only"
                          />
                        </label>
                        {avatarUrl && (
                          <button
                            type="button"
                            onClick={() => setAvatarUrl("")}
                            className="text-xs font-semibold text-[#4B574E] underline hover:text-red-700"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="profile-name" className={LABEL_CLASS}>
                        Full Name
                      </label>
                      <input
                        id="profile-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="profile-email" className={LABEL_CLASS}>
                        Email Address
                      </label>
                      <input
                        id="profile-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="profile-mobile" className={LABEL_CLASS}>
                        Mobile Number
                      </label>
                      <input
                        id="profile-mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit mobile number"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="profile-district" className={LABEL_CLASS}>
                        District
                      </label>
                      <input
                        id="profile-district"
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder="e.g. Tiruvannamalai (Polur)"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="profile-state" className={LABEL_CLASS}>
                        State / Union Territory
                      </label>
                      <input
                        id="profile-state"
                        type="text"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        placeholder="e.g. Tamil Nadu"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="border-t border-[#E5E9E1] pt-5">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn btn-primary px-6 py-3 text-sm font-bold disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Save Personal Details"}
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* TAB 2: SERVICE & DEPENDENT PROFILE */}
            {activeTab === "service" && (
              <section aria-labelledby="tab-service-heading">
                <div className="border-b border-[#D8DFD2] pb-4">
                  <h2
                    id="tab-service-heading"
                    className="font-heading text-2xl font-bold text-[#183D2B]"
                  >
                    Service &amp; Dependent Profile
                  </h2>
                  <p className="mt-1 text-sm text-[#4B574E]">
                    Helps tailor guidance across Army, Navy, Air Force, CAPF/CRPF, and Veer Nari welfare rules.
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="mt-6 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="profile-branch" className={LABEL_CLASS}>
                        Service Branch
                      </label>
                      <select
                        id="profile-branch"
                        value={serviceBranch}
                        onChange={(e) => setServiceBranch(e.target.value)}
                        className={INPUT_CLASS}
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
                      <label htmlFor="profile-category" className={LABEL_CLASS}>
                        Applicant Category
                      </label>
                      <select
                        id="profile-category"
                        value={serviceCategory}
                        onChange={(e) => setServiceCategory(e.target.value)}
                        className={INPUT_CLASS}
                      >
                        {CATEGORY_OPTIONS.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="profile-rank" className={LABEL_CLASS}>
                        Rank / Service Number (Optional)
                      </label>
                      <input
                        id="profile-rank"
                        type="text"
                        value={rankServiceNo}
                        onChange={(e) => setRankServiceNo(e.target.value)}
                        placeholder="Optional reference only"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="profile-echs" className={LABEL_CLASS}>
                        ECHS Polyclinic City
                      </label>
                      <input
                        id="profile-echs"
                        type="text"
                        value={echsPolyclinic}
                        onChange={(e) => setEchsPolyclinic(e.target.value)}
                        placeholder="e.g. Polur / Vellore"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <p className="border-l-2 border-[#C7A34F] pl-4 text-xs leading-relaxed text-[#4B574E]">
                    Do not store bank PINs, Aadhaar numbers, or full PPO credentials here.
                  </p>

                  <div className="border-t border-[#E5E9E1] pt-5">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn btn-primary px-6 py-3 text-sm font-bold disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Save Service Profile"}
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* TAB 3: SAVED CHECKLISTS */}
            {activeTab === "checklists" && (
              <section aria-labelledby="tab-checklists-heading">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D8DFD2] pb-4">
                  <div>
                    <h2
                      id="tab-checklists-heading"
                      className="font-heading text-2xl font-bold text-[#183D2B]"
                    >
                      Saved Document Checklists
                    </h2>
                    <p className="mt-1 text-sm text-[#4B574E]">
                      View and download checklists saved from the Document Checklist Builder.
                    </p>
                  </div>
                  <Link
                    href="/document-checklist"
                    className="rounded-lg bg-[#183D2B] px-4 py-2.5 text-xs font-bold text-white no-underline hover:bg-[#10291D]"
                  >
                    Create New Checklist
                  </Link>
                </div>

                {checklists.length === 0 ? (
                  <div className="mt-6 border-b border-[#E5E9E1] py-8">
                    <p className="font-heading text-lg font-bold text-[#202A24]">
                      No saved checklists yet
                    </p>
                    <p className="mt-1.5 max-w-xl text-sm text-[#4B574E]">
                      Open the Document Checklist Builder, mark ready documents, and click &ldquo;Save Checklist&rdquo;.
                    </p>
                    <Link
                      href="/document-checklist"
                      className="btn btn-brass mt-5 inline-flex px-5 py-2.5 text-xs font-bold"
                    >
                      Open Checklist Builder
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#D8DFD2] border-b border-[#D8DFD2]">
                    {checklists.map((item) => {
                      const catalog = checklistCatalog.find((c) => c.key === item.serviceKey);
                      const isExpanded = expandedChecklistId === item.id;
                      const pct =
                        item.totalCount > 0
                          ? Math.round((item.completedCount / item.totalCount) * 100)
                          : 0;

                      return (
                        <li key={item.id} className="py-6">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                                {item.officialAuthority || "Official Authority Guidance"}
                              </p>
                              <h3 className="mt-1 font-heading text-xl font-bold text-[#183D2B]">
                                {item.title}
                              </h3>
                              <p className="mt-1 text-xs font-medium text-[#4B574E]">
                                {item.completedCount} of {item.totalCount} documents marked ready ({pct}%) &middot; Updated{" "}
                                {new Date(item.updatedAt).toLocaleDateString("en-IN")}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedChecklistId(isExpanded ? null : item.id)
                                }
                                className="rounded-lg border border-[#CFD8C9] bg-white px-3.5 py-2 text-xs font-bold text-[#202A24] transition-colors hover:border-[#183D2B]"
                              >
                                {isExpanded ? "Hide Items" : "View Details"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDownloadSavedChecklist(item)}
                                className="rounded-lg bg-[#183D2B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#10291D]"
                              >
                                Download PDF
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteChecklist(item.id)}
                                className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          {isExpanded && catalog && (
                            <div className="mt-4 border-t border-[#E5E9E1] pt-4">
                              <ul className="divide-y divide-[#E5E9E1]">
                                {catalog.documents.map((doc) => {
                                  const checked = Boolean(item.checkedIds?.[doc.id]);
                                  return (
                                    <li
                                      key={doc.id}
                                      className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 text-sm"
                                    >
                                      <span className="font-medium text-[#202A24]">
                                        {doc.name}
                                      </span>
                                      <span
                                        className={`text-xs font-bold ${
                                          checked ? "text-[#183D2B]" : "text-[#4B574E]"
                                        }`}
                                      >
                                        {checked ? "Ready" : "Pending"}
                                      </span>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            )}

            {/* TAB 4: ACCOUNT & SECURITY */}
            {activeTab === "security" && (
              <section aria-labelledby="tab-security-heading" className="space-y-8">
                <div className="border-b border-[#D8DFD2] pb-4">
                  <h2
                    id="tab-security-heading"
                    className="font-heading text-2xl font-bold text-[#183D2B]"
                  >
                    Account &amp; Security
                  </h2>
                  <p className="mt-1 text-sm text-[#4B574E]">
                    Manage linked Google authentication, update your password, or sign out.
                  </p>
                </div>

                {/* Linked Google Account Indicator (Clean Inline Row, No Icons) */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E9E1] pb-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#202A24]">
                      Sign-In Method
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#4B574E]">
                      {profile.authProvider === "google"
                        ? `Linked Google Account (${profile.email})`
                        : `Email / Password Account (${profile.email})`}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#183D2B]/30 bg-white px-3.5 py-1 text-xs font-bold text-[#183D2B]">
                    {profile.authProvider === "google" ? "Google Linked" : "Standard Account"}
                  </span>
                </div>

                {/* Change Password Form */}
                <form onSubmit={handlePasswordUpdate} className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-[#202A24]">
                    {profile.hasPassword ? "Change Password" : "Set Portal Password"}
                  </h3>

                  {profile.hasPassword && (
                    <div>
                      <label htmlFor="sec-current-password" className={LABEL_CLASS}>
                        Current Password
                      </label>
                      <input
                        id="sec-current-password"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        className={INPUT_CLASS}
                      />
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sec-new-password" className={LABEL_CLASS}>
                        New Password
                      </label>
                      <input
                        id="sec-new-password"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        required
                        autoComplete="new-password"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="sec-confirm-password" className={LABEL_CLASS}>
                        Confirm New Password
                      </label>
                      <input
                        id="sec-confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        required
                        autoComplete="new-password"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={pwdSaving}
                      className="btn btn-primary px-6 py-3 text-sm font-bold disabled:opacity-60"
                    >
                      {pwdSaving
                        ? "Updating..."
                        : profile.hasPassword
                          ? "Change Password"
                          : "Set Password"}
                    </button>
                  </div>
                </form>

                {/* Sign Out Section */}
                <div className="border-t border-[#D8DFD2] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-heading text-base font-bold text-[#202A24]">
                        Sign Out of Session
                      </p>
                      <p className="mt-1 text-xs text-[#4B574E]">
                        Ends your current session on this browser.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="rounded-xl border border-red-300 bg-white px-5 py-2.5 text-sm font-bold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60"
                    >
                      {signingOut ? "Signing Out..." : "Sign Out"}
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
