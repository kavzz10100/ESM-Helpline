"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  Search,
  Filter,
  GraduationCap,
  Users,
  BadgeIndianRupee,
  Briefcase,
  HeartPulse,
  Home,
  Check,
} from "lucide-react";
import type {
  StateWelfareRecord,
  DistrictOfficeRecord,
  WelfareSchemeRecord,
  SchemeCategory,
} from "@/lib/welfareData";

interface StateOverviewItem {
  slug: string;
  name: string;
  category: string;
  rsbName: string;
  phone: string | null;
  email: string | null;
  website: string;
  status: string;
  districtCount: number;
  schemeCount: number;
  lastUpdatedDate: string;
}

export function WelfareDirectoryManager({
  initialSubTab = "rsb",
}: {
  initialSubTab?: "rsb" | "districts" | "schemes";
}) {
  const [statesList, setStatesList] = useState<StateOverviewItem[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>("tamil-nadu");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingState, setLoadingState] = useState(false);
  const [currentState, setCurrentState] = useState<StateWelfareRecord | null>(null);

  // Active section inside state editor
  const [activeSubTab, setActiveSubTab] = useState<"rsb" | "districts" | "schemes">(initialSubTab);

  // Form states
  const [rsbForm, setRsbForm] = useState<any>(null);
  const [districtsList, setDistrictsList] = useState<DistrictOfficeRecord[]>([]);
  const [schemesList, setSchemesList] = useState<WelfareSchemeRecord[]>([]);
  const [districtSearch, setDistrictSearch] = useState("");

  // Save / status state
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Load states list
  const fetchStatesList = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/admin/welfare");
      if (res.ok) {
        const data = await res.json();
        setStatesList(data.states || []);
      }
    } catch (err) {
      console.error("Failed to load states list:", err);
    } finally {
      setLoadingList(false);
    }
  }, []);

  // Load individual state details
  const fetchStateDetails = useCallback(async (slug: string) => {
    setLoadingState(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/welfare?slug=${slug}`);
      if (res.ok) {
        const data = await res.json();
        if (data.state) {
          setCurrentState(data.state);
          setRsbForm({ ...data.state.rsb });
          setDistrictsList([...data.state.districts]);
          setSchemesList([...data.state.schemes]);
        }
      }
    } catch (err) {
      console.error("Failed to load state details:", err);
    } finally {
      setLoadingState(false);
    }
  }, []);

  useEffect(() => {
    fetchStatesList();
  }, [fetchStatesList]);

  useEffect(() => {
    if (selectedSlug) {
      fetchStateDetails(selectedSlug);
    }
  }, [selectedSlug, fetchStateDetails]);

  // Save changes
  const handleSaveChanges = async () => {
    if (!currentState) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/welfare", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: currentState.slug,
          rsb: rsbForm,
          districts: districtsList,
          schemes: schemesList,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMessage({
          type: "success",
          text: `Successfully saved changes for ${currentState.name}! Live pages are updated.`,
        });
        setCurrentState(data.state);
        fetchStatesList();
      } else {
        setStatusMessage({ type: "error", text: data.error || "Failed to save changes." });
      }
    } catch (err: any) {
      setStatusMessage({ type: "error", text: err.message || "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  // Reset to default
  const handleResetToDefault = async () => {
    if (!currentState) return;
    if (!confirm(`Are you sure you want to reset ${currentState.name} back to official government baseline?`)) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/welfare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reset",
          slug: currentState.slug,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMessage({
          type: "success",
          text: `Reset ${currentState.name} back to official baseline defaults.`,
        });
        fetchStateDetails(currentState.slug);
        fetchStatesList();
      }
    } catch (err: any) {
      setStatusMessage({ type: "error", text: err.message || "Failed to reset." });
    } finally {
      setSaving(false);
    }
  };

  // District handlers
  const handleUpdateDistrictField = (idx: number, field: string, val: string) => {
    setDistrictsList((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const handleAddDistrict = () => {
    const newDistrict: DistrictOfficeRecord = {
      id: `${currentState?.slug}-new-${Date.now()}`,
      district: "New District",
      slug: `new-district-${Date.now()}`,
      officeType: "ZSWO",
      officeDesignation: `Zila Sainik Welfare Office, New District`,
      address: `District Administrative Complex, New District, ${currentState?.name}`,
      phone: "Information not yet verified",
      email: "Information not yet verified",
      websiteUrl: currentState?.rsb.officialWebsite || null,
      sourceUrl: currentState?.rsb.sourceUrl || "https://ksb.gov.in/",
      verifiedDate: "November 2026",
      lastUpdatedDate: "November 2026",
      status: "Information not yet verified",
      verificationNote: "Newly added by administrator",
    };
    setDistrictsList((prev) => [newDistrict, ...prev]);
  };

  const handleDeleteDistrict = (idx: number) => {
    const district = districtsList[idx];
    if (!district || !window.confirm(`Remove ${district.district} from this state directory?`)) return;
    setDistrictsList((prev) => prev.filter((_, i) => i !== idx));
  };

  // Scheme handlers
  const handleUpdateSchemeField = (idx: number, field: string, val: any) => {
    setSchemesList((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const handleAddScheme = () => {
    const newScheme: WelfareSchemeRecord = {
      id: `${currentState?.slug}-new-scheme-${Date.now()}`,
      name: `New State Scheme`,
      slug: `new-scheme-${Date.now()}`,
      category: "financial",
      scope: "State",
      summary: `Description of new welfare benefit administered in ${currentState?.name}.`,
      eligibility: ["Permanent resident of state with valid ESM ID Card"],
      amount: "Information not yet verified",
      whoCanApply: "Ex-Servicemen and widows",
      documents: ["Discharge Book", "ZSB ID Card", "Resident Certificate"],
      procedure: "Apply via jurisdictional District Sainik Welfare Office.",
      officialUrl: currentState?.rsb.officialWebsite || "https://ksb.gov.in/",
      sourcePublisher: currentState?.rsb.boardName || "Rajya Sainik Board",
      sourceUrl: currentState?.rsb.sourceUrl || "https://ksb.gov.in/",
      verifiedDate: "November 2026",
      lastUpdatedDate: "November 2026",
      status: "Information not yet verified",
    };
    setSchemesList((prev) => [newScheme, ...prev]);
  };

  const handleDeleteScheme = (idx: number) => {
    const scheme = schemesList[idx];
    if (!scheme || !window.confirm(`Remove the "${scheme.name}" scheme from this state directory?`)) return;
    setSchemesList((prev) => prev.filter((_, i) => i !== idx));
  };

  const filteredDistrictsForEdit = districtsList.filter((d) =>
    districtSearch ? d.district.toLowerCase().includes(districtSearch.toLowerCase()) : true
  );

  return (
    <div className="space-y-8">
      {/* Top Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-brand-200 bg-white p-6 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brass-700">
            Admin Welfare Directory Control
          </span>
          <h2 className="mt-1 font-sans text-2xl font-bold text-brand-950">
            State &amp; District Welfare Management
          </h2>
          <p className="mt-1 text-xs text-muted">
            Update RSB Directorate contact details, district offices, scheme amounts, and verification statuses without editing frontend code.
          </p>
        </div>

        {/* State Selector Dropdown */}
        <div className="w-full sm:max-w-xs">
          <label htmlFor="admin-state-select" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
            Select State / UT to Manage:
          </label>
          <select
            id="admin-state-select"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="w-full appearance-none rounded-2xl border border-brand-200 bg-brand-50/50 py-3 pl-4 pr-10 text-sm font-bold text-brand-950 focus:border-brand-600 focus:bg-white focus:outline-none"
          >
            {statesList.map((st) => (
              <option key={st.slug} value={st.slug}>
                {st.name} ({st.category}) &bull; {st.districtCount} Districts
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notification Toast */}
      {statusMessage && (
        <div
          className={`flex items-center justify-between rounded-2xl p-4 text-xs font-bold ${
            statusMessage.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
              : "bg-rose-50 border border-rose-200 text-rose-900"
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-600" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {loadingState ? (
        <div className="rounded-3xl border border-brand-200 bg-white p-12 text-center text-sm font-semibold text-muted">
          Loading state details...
        </div>
      ) : currentState && rsbForm ? (
        <div className="rounded-3xl border border-brand-200 bg-white p-6 sm:p-8 shadow-card space-y-8">
          {/* Sub Navigation Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-100 pb-4">
            <div className="flex items-center gap-2">
              {[
                { id: "rsb", label: "RSB Directorate Info", icon: Building2 },
                { id: "districts", label: `District ZSWOs (${districtsList.length})`, icon: MapPin },
                { id: "schemes", label: `State Schemes (${schemesList.length})`, icon: BadgeIndianRupee },
              ].map((tab) => {
                const active = activeSubTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                      active
                        ? "bg-[#F6EBD1] text-[#202938] shadow-2xs"
                        : "border border-brand-200 bg-brand-50/50 text-brand-800 hover:bg-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetToDefault}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 transition-colors disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8892D] px-5 py-2 text-xs font-bold text-[#202938] shadow-xs hover:bg-[#A77925] transition-colors disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "Saving Changes..." : "Save All Changes"}</span>
              </button>
            </div>
          </div>

          {/* TAB 1: RSB DIRECTORATE PROFILE */}
          {activeSubTab === "rsb" && (
            <div className="space-y-6">
              <div className="border-b border-brand-100 pb-3">
                <h3 className="font-sans text-lg font-bold text-brand-950">
                  Rajya Sainik Board Headquarters Profile &mdash; {currentState.name}
                </h3>
                <p className="text-xs text-muted">
                  Official state authority managing ex-servicemen welfare and district coordination.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Board Name:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.boardName || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, boardName: e.target.value })}
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Department Name:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.departmentName || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, departmentName: e.target.value })}
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Headquarters Physical Address:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.address || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, address: e.target.value })}
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Verified Phone Number:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.phone || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, phone: e.target.value })}
                    placeholder="e.g. 044-25303700 or Information not yet verified"
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Verified Email Address:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.email || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, email: e.target.value })}
                    placeholder="e.g. dirdesw.tn@nic.in or Information not yet verified"
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Official Government Portal URL:
                  </label>
                  <input
                    type="text"
                    value={rsbForm.officialWebsite || ""}
                    onChange={(e) => setRsbForm({ ...rsbForm, officialWebsite: e.target.value })}
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                    Verification Status:
                  </label>
                  <select
                    value={rsbForm.status || "Verified"}
                    onChange={(e) => setRsbForm({ ...rsbForm, status: e.target.value })}
                    className="w-full rounded-xl border border-brand-200 bg-white p-3 text-xs font-bold text-brand-950 focus:border-brand-600 focus:outline-none"
                  >
                    <option value="Verified">Verified Official Record</option>
                    <option value="Information not yet verified">Information not yet verified</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DISTRICT ZSWO OFFICES */}
          {activeSubTab === "districts" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-brand-100 pb-3">
                <div>
                  <h3 className="font-sans text-lg font-bold text-brand-950">
                    District Sainik Welfare Offices in {currentState.name}
                  </h3>
                  <p className="text-xs text-muted">
                    Total {districtsList.length} districts mapped. You can edit contacts, addresses, or add newly bifurcated districts.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={districtSearch}
                      onChange={(e) => setDistrictSearch(e.target.value)}
                      placeholder="Filter district name..."
                      className="rounded-xl border border-brand-200 bg-brand-50/50 py-1.5 pl-8 pr-3 text-xs font-medium focus:border-brand-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAddDistrict}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brass-700 px-3.5 py-1.5 text-xs font-bold text-[#202938] shadow-2xs hover:bg-brass-800 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add District</span>
                  </button>
                </div>
              </div>

              {/* District Rows List */}
              <div className="divide-y divide-brand-100 max-h-[550px] overflow-y-auto pr-2">
                {filteredDistrictsForEdit.map((dist, idx) => (
                  <div key={dist.id || idx} className="py-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-100 text-[11px] font-bold text-brand-900">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={dist.district}
                          onChange={(e) => handleUpdateDistrictField(idx, "district", e.target.value)}
                          className="font-sans text-base font-bold text-brand-950 border-b border-transparent hover:border-brand-300 focus:border-brand-600 focus:outline-none bg-transparent"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={dist.status}
                          onChange={(e) => handleUpdateDistrictField(idx, "status", e.target.value)}
                          className="rounded-lg border border-brand-200 bg-white px-2.5 py-1 text-[11px] font-bold"
                        >
                          <option value="Verified">Verified</option>
                          <option value="Information not yet verified">Information not yet verified</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDeleteDistrict(idx)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Delete district"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-muted">Office Address:</label>
                        <input
                          type="text"
                          value={dist.address || ""}
                          onChange={(e) => handleUpdateDistrictField(idx, "address", e.target.value)}
                          className="w-full rounded-lg border border-brand-200 bg-brand-50/30 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-muted">Verified Phone:</label>
                        <input
                          type="text"
                          value={dist.phone || ""}
                          onChange={(e) => handleUpdateDistrictField(idx, "phone", e.target.value)}
                          placeholder="Phone or Information not yet verified"
                          className="w-full rounded-lg border border-brand-200 bg-brand-50/30 p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-muted">Verified Email:</label>
                        <input
                          type="text"
                          value={dist.email || ""}
                          onChange={(e) => handleUpdateDistrictField(idx, "email", e.target.value)}
                          placeholder="Email or Information not yet verified"
                          className="w-full rounded-lg border border-brand-200 bg-brand-50/30 p-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STATE WELFARE SCHEMES */}
          {activeSubTab === "schemes" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-brand-100 pb-3">
                <div>
                  <h3 className="font-sans text-lg font-bold text-brand-950">
                    State Welfare Schemes &mdash; {currentState.name}
                  </h3>
                  <p className="text-xs text-muted">
                    Total {schemesList.length} state-administered schemes configured.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddScheme}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brass-700 px-3.5 py-1.5 text-xs font-bold text-[#202938] shadow-2xs hover:bg-brass-800 transition-colors self-start sm:self-auto"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add State Scheme</span>
                </button>
              </div>

              {/* Schemes List */}
              <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                {schemesList.map((scheme, idx) => (
                  <div
                    key={scheme.id || idx}
                    className="rounded-2xl border border-brand-200 bg-brand-50/30 p-5 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-brand-200/60 pb-3">
                      <div className="flex-1">
                        <label className="block text-[10px] font-bold uppercase text-muted">Scheme Name:</label>
                        <input
                          type="text"
                          value={scheme.name}
                          onChange={(e) => handleUpdateSchemeField(idx, "name", e.target.value)}
                          className="w-full font-sans text-base font-bold text-brand-950 bg-white border border-brand-200 rounded-lg p-2"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={scheme.category}
                          onChange={(e) => handleUpdateSchemeField(idx, "category", e.target.value)}
                          className="rounded-lg border border-brand-200 bg-white px-2.5 py-1.5 text-xs font-bold"
                        >
                          <option value="education">Education</option>
                          <option value="marriage">Marriage</option>
                          <option value="medical">Medical</option>
                          <option value="financial">Financial</option>
                          <option value="resettlement">Resettlement</option>
                          <option value="housing">Housing</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDeleteScheme(idx)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Delete scheme"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-muted mb-1">Grant / Benefit Amount:</label>
                        <input
                          type="text"
                          value={scheme.amount}
                          onChange={(e) => handleUpdateSchemeField(idx, "amount", e.target.value)}
                          placeholder="e.g. ₹25,000 per daughter or Information not yet verified"
                          className="w-full rounded-lg border border-brand-200 bg-white p-2 text-xs font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-muted mb-1">Who Can Apply:</label>
                        <input
                          type="text"
                          value={scheme.whoCanApply}
                          onChange={(e) => handleUpdateSchemeField(idx, "whoCanApply", e.target.value)}
                          className="w-full rounded-lg border border-brand-200 bg-white p-2 text-xs font-semibold"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-muted mb-1">Summary:</label>
                        <textarea
                          rows={2}
                          value={scheme.summary}
                          onChange={(e) => handleUpdateSchemeField(idx, "summary", e.target.value)}
                          className="w-full rounded-lg border border-brand-200 bg-white p-2 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
