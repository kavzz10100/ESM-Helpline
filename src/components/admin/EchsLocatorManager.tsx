"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Edit3,
  ExternalLink,
  HeartPulse,
  Hospital,
  Plus,
  RotateCcw,
  Save,
  Search,
  Stethoscope,
  Trash2,
  X,
} from "lucide-react";
import type {
  EchsFacilityCategory,
  EchsLocatorFacility,
} from "@/lib/echsData";

interface StateOption {
  slug: string;
  name: string;
}

const emptyFormState = {
  id: "",
  name: "",
  facilityCategory: "polyclinic" as EchsFacilityCategory,
  subType: "",
  stateSlug: "tamil-nadu",
  district: "",
  city: "",
  address: "",
  phone: "",
  mobile: "",
  email: "",
  officerInCharge: "",
  specialtiesText: "",
  specialtiesNote: "",
  referralRequired: false,
  sourceTitle: "Official ECHS Regional Centres & Empanelment Directory",
  sourceUrl: "https://www.echs.gov.in/",
  lastVerifiedDate: new Date().toISOString().split("T")[0],
  verificationStatus: "Verified Official Record" as
    | "Verified Official Record"
    | "Published Record — Confirm Current Status",
};

export function EchsLocatorManager() {
  const [facilities, setFacilities] = useState<EchsLocatorFacility[]>([]);
  const [states, setStates] = useState<StateOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [stateFilter, setStateFilter] = useState<string>("all");

  const [showEditor, setShowEditor] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyFormState);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/echs");
      if (res.ok) {
        const data = await res.json();
        setFacilities(data.facilities || []);
        setStates(data.states || []);
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to load ECHS directory." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredFacilities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return facilities.filter((f) => {
      if (stateFilter !== "all" && f.stateSlug !== stateFilter) return false;
      if (categoryFilter !== "all" && f.facilityCategory !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.district.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.address.toLowerCase().includes(q)
      );
    });
  }, [facilities, searchQuery, stateFilter, categoryFilter]);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setForm({
      ...emptyFormState,
      lastVerifiedDate: new Date().toISOString().split("T")[0],
    });
    setShowEditor(true);
    setStatusMsg(null);
  };

  const handleOpenEdit = (f: EchsLocatorFacility) => {
    setIsEditing(true);
    setForm({
      id: f.id,
      name: f.name,
      facilityCategory: f.facilityCategory,
      subType: f.subType || "",
      stateSlug: f.stateSlug,
      district: f.district,
      city: f.city,
      address: f.address,
      phone: f.phone || "",
      mobile: f.mobile || "",
      email: f.email || "",
      officerInCharge: f.officerInCharge || "",
      specialtiesText: f.publishedSpecialties.join(", "),
      specialtiesNote: f.specialtiesNote || "",
      referralRequired: f.referralRequired,
      sourceTitle: f.sourceTitle,
      sourceUrl: f.sourceUrl,
      lastVerifiedDate: f.lastVerifiedDate,
      verificationStatus: f.verificationStatus,
    });
    setShowEditor(true);
    setStatusMsg(null);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);

    const stateObj = states.find((s) => s.slug === form.stateSlug);
    const payload = {
      id: isEditing ? form.id : undefined,
      name: form.name,
      facilityCategory: form.facilityCategory,
      subType: form.subType || undefined,
      stateSlug: form.stateSlug,
      stateName: stateObj?.name || form.stateSlug,
      district: form.district,
      city: form.city || form.district,
      address: form.address,
      phone: form.phone || null,
      mobile: form.mobile || null,
      email: form.email || null,
      officerInCharge: form.officerInCharge || null,
      publishedSpecialties: form.specialtiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      specialtiesNote: form.specialtiesNote,
      referralRequired: form.referralRequired,
      sourceTitle: form.sourceTitle,
      sourceUrl: form.sourceUrl,
      lastVerifiedDate: form.lastVerifiedDate,
      verificationStatus: form.verificationStatus,
    };

    try {
      const res = await fetch("/api/admin/echs", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMsg({
          type: "success",
          text: data.message || "Facility saved successfully.",
        });
        setShowEditor(false);
        await loadData();
      } else {
        setStatusMsg({ type: "error", text: data.error || "Save failed." });
      }
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (f: EchsLocatorFacility) => {
    if (!confirm(`Remove "${f.name}" from ECHS Locator?`)) return;
    try {
      const res = await fetch(`/api/admin/echs?id=${encodeURIComponent(f.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMsg({ type: "success", text: data.message });
        await loadData();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to remove facility." });
    }
  };

  const handleReset = async () => {
    if (
      !confirm(
        "Reset all ECHS Locator facilities back to verified defaults? Custom additions will be removed."
      )
    ) {
      return;
    }
    try {
      const res = await fetch("/api/admin/echs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (res.ok) {
        setStatusMsg({
          type: "success",
          text: "Reset ECHS directory back to verified defaults.",
        });
        await loadData();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to reset." });
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="p-5 rounded-xl bg-white border border-[#E5E7EB] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-[#946A20]" />
            <span>ECHS Polyclinic &amp; Empanelled Hospital Manager</span>
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Add, edit, or verify ECHS Polyclinics, Empanelled Hospitals, and Regional Centres without editing code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/echs-locator"
            target="_blank"
            className="py-2 px-3 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-[#202938] text-xs font-semibold flex items-center gap-1.5"
          >
            <span>Open Public Locator</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#946A20]" />
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-2 text-xs font-bold text-red-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brass-600 hover:bg-brass-500 px-4 py-2 text-xs font-bold text-[#202938]"
          >
            <Plus className="h-4 w-4" />
            <span>Add ECHS Facility</span>
          </button>
        </div>
      </div>

      {/* Feedback Message */}
      {statusMsg && (
        <div
          className={`flex items-center justify-between rounded-xl p-3.5 text-xs font-semibold border ${
            statusMsg.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            {statusMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            className="underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Add / Edit Form Panel */}
      {showEditor && (
        <form
          onSubmit={handleSubmitForm}
          className="rounded-xl border border-brass-500/40 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
            <h3 className="font-sans text-base font-bold text-[#202938]">
              {isEditing ? "Edit Facility Record" : "Add New ECHS Facility"}
            </h3>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="text-[#64748B] hover:text-[#202938]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Facility Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Pune ECHS Polyclinic / Command Hospital"
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Facility Category *
              </label>
              <select
                value={form.facilityCategory}
                onChange={(e) => {
                  const val = e.target.value as EchsFacilityCategory;
                  setForm({
                    ...form,
                    facilityCategory: val,
                    referralRequired: val === "empanelled-hospital",
                  });
                }}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs font-bold text-[#202938]"
              >
                <option value="polyclinic">ECHS Polyclinic</option>
                <option value="empanelled-hospital">Empanelled Hospital</option>
                <option value="regional-station-hq">
                  Regional Centre / Station HQ
                </option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Sub-Type / Tier
              </label>
              <input
                type="text"
                value={form.subType}
                onChange={(e) => setForm({ ...form, subType: e.target.value })}
                placeholder="e.g. Type B Polyclinic, Multi-Specialty"
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                State / UT *
              </label>
              <select
                value={form.stateSlug}
                onChange={(e) =>
                  setForm({ ...form, stateSlug: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              >
                {states.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                District *
              </label>
              <input
                type="text"
                required
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                City
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Official Address *
              </label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Landline Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Official Email
              </label>
              <input
                type="text"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Officer In-Charge (OIC)
              </label>
              <input
                type="text"
                value={form.officerInCharge}
                onChange={(e) =>
                  setForm({ ...form, officerInCharge: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Officially Published Specialties (comma-separated)
              </label>
              <input
                type="text"
                value={form.specialtiesText}
                onChange={(e) =>
                  setForm({ ...form, specialtiesText: e.target.value })
                }
                placeholder="e.g. Cardiology, Orthopedics, General Medicine"
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Specialty / Empanelment Note
              </label>
              <input
                type="text"
                value={form.specialtiesNote}
                onChange={(e) =>
                  setForm({ ...form, specialtiesNote: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Last Verified Date *
              </label>
              <input
                type="date"
                required
                value={form.lastVerifiedDate}
                onChange={(e) =>
                  setForm({ ...form, lastVerifiedDate: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Official Source Title
              </label>
              <input
                type="text"
                value={form.sourceTitle}
                onChange={(e) =>
                  setForm({ ...form, sourceTitle: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Official Source URL
              </label>
              <input
                type="url"
                value={form.sourceUrl}
                onChange={(e) =>
                  setForm({ ...form, sourceUrl: e.target.value })
                }
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938]"
              />
            </div>

            <div className="flex items-center gap-2 pt-4">
              <input
                id="admin-echs-referral"
                type="checkbox"
                checked={form.referralRequired}
                onChange={(e) =>
                  setForm({ ...form, referralRequired: e.target.checked })
                }
                className="h-4 w-4 accent-brass-500"
              />
              <label
                htmlFor="admin-echs-referral"
                className="text-xs font-semibold text-[#202938]"
              >
                Prior Polyclinic Referral Required
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#64748B] hover:bg-[#F7F8FA]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brass-600 hover:bg-brass-500 px-5 py-2 text-xs font-bold text-[#202938] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : isEditing ? "Update Facility" : "Save New Facility"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter Row */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by facility name, district, or city..."
            className="w-full rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] py-1.5 pl-9 pr-3 text-xs text-[#202938] placeholder-[#64748B]"
          />
        </div>

        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-xs text-[#202938]"
        >
          <option value="all">All States</option>
          {states.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-xs text-[#202938]"
        >
          <option value="all">All Types</option>
          <option value="polyclinic">ECHS Polyclinic</option>
          <option value="empanelled-hospital">Empanelled Hospital</option>
          <option value="regional-station-hq">Regional / Station HQ</option>
        </select>
      </div>

      {/* Facilities Table */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-[#64748B]">
            Loading ECHS facilities...
          </div>
        ) : (
          <div className="divide-y divide-[#E5E7EB] max-h-[540px] overflow-y-auto">
            {filteredFacilities.map((f) => {
              const Icon =
                f.facilityCategory === "polyclinic"
                  ? Stethoscope
                  : f.facilityCategory === "empanelled-hospital"
                  ? Hospital
                  : Building2;

              return (
                <div
                  key={f.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F7F8FA]"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Icon className="h-4 w-4 text-[#946A20]" />
                      <span className="font-sans text-sm font-bold text-[#202938]">
                        {f.name}
                      </span>
                      <span className="rounded-full bg-[#F7F8FA] border border-[#E5E7EB] px-2 py-0.5 text-[10px] font-bold text-[#64748B]">
                        {f.facilityCategory === "polyclinic"
                          ? "Polyclinic"
                          : f.facilityCategory === "empanelled-hospital"
                          ? "Empanelled Hospital"
                          : "Regional / Station HQ"}
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {f.district}, {f.stateName} &bull; {f.address}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      Phone: {f.phone || "N/A"} | Verified: {f.lastVerifiedDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(f)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#202938] hover:bg-[#E5E7EB]"
                    >
                      <Edit3 className="h-3.5 w-3.5 text-[#946A20]" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(f)}
                      className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                      title="Delete facility"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
            {filteredFacilities.length === 0 && (
              <div className="p-8 text-center text-xs text-[#64748B]">
                No facilities matched your filter.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
