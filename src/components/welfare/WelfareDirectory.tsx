"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  Building2,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Filter,
  X,
  Phone,
  Mail,
  GraduationCap,
  Users,
  BadgeIndianRupee,
  Briefcase,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { IndiaMap } from "./IndiaMap";
import type { StateWelfareRecord } from "@/lib/welfareData";

interface WelfareDirectoryProps {
  states: StateWelfareRecord[];
}

const highDensityVeteranSlugs = [
  "tamil-nadu",
  "punjab",
  "rajasthan",
  "haryana",
  "uttar-pradesh",
  "himachal-pradesh",
  "karnataka",
  "kerala",
  "maharashtra",
  "uttarakhand",
];

export function WelfareDirectory({ states }: WelfareDirectoryProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<"all" | "State" | "Union Territory">("all");
  const [selectedStateSlug, setSelectedStateSlug] = useState<string>("tamil-nadu");

  // Filtered states list
  const filteredStates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return states.filter((st) => {
      // Category tab filter
      if (selectedCategoryTab !== "all" && st.category !== selectedCategoryTab) {
        return false;
      }

      // Keyword / query filter
      if (!q) return true;

      const nameMatch = st.name.toLowerCase().includes(q);
      const nativeMatch = st.nativeName?.toLowerCase().includes(q);
      const rsbMatch = st.rsb.boardName.toLowerCase().includes(q);
      const districtMatch = st.districts.some((d) => d.district.toLowerCase().includes(q));
      const schemeMatch = st.schemes.some((s) => s.name.toLowerCase().includes(q));

      return nameMatch || nativeMatch || rsbMatch || districtMatch || schemeMatch;
    });
  }, [states, searchQuery, selectedCategoryTab]);

  // Matching district results for direct search
  const matchingDistricts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    const matches: { stateName: string; stateSlug: string; districtName: string }[] = [];
    for (const st of states) {
      for (const d of st.districts) {
        if (d.district.toLowerCase().includes(q)) {
          matches.push({
            stateName: st.name,
            stateSlug: st.slug,
            districtName: d.district,
          });
        }
      }
    }
    return matches.slice(0, 8); // Top 8 district matches
  }, [states, searchQuery]);

  const handleStateSelectFromMap = (slug: string) => {
    setSelectedStateSlug(slug);
    router.push(`/welfare/${slug}`);
  };

  return (
    <div className="space-y-10">
      {/* Preliminary Eligibility Checker Promo Banner */}
      <div className="flex flex-col gap-4 rounded-3xl border border-brass-300/80 bg-gradient-to-r from-brand-900 to-brand-800 p-6 text-white shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brass-500/20 border border-brass-400/40 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brass-300">
            5-Step Preliminary Tool
          </span>
          <h2 className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">
            Not sure which Central or State schemes match your profile?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/85">
            Use our Veteran Welfare Eligibility Checker to filter KSB, SPARSH, ECHS, and State RSB benefits based on applicant category, service branch, state, and pension status.
          </p>
        </div>
        <Link
          href="/eligibility-checker"
          className="btn btn-brass text-center text-sm font-bold sm:shrink-0 sm:whitespace-nowrap"
        >
          Launch Eligibility Checker &rarr;
        </Link>
      </div>

      {/* 1. Directory Search and Quick Filter Bar */}
      <div className="rounded-3xl border border-brand-200/80 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brass-300 bg-brass-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brass-800">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Sainik Welfare Directorate &bull; 36 States &amp; UTs
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
              Search by State, District, or Welfare Grant
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Find verified Rajya Sainik Board (RSB) addresses, jurisdictional Zila Sainik Welfare Offices (ZSWOs), state-specific marriage &amp; education grants, and horizontal public job quotas.
            </p>
          </div>

          {/* Search Input Box + Quick State Selector */}
          <div className="w-full space-y-2.5 lg:max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search state, district, or welfare scheme"
                placeholder="Search state or district (e.g. Coimbatore, Punjab, Hamirpur)..."
                className="w-full rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] py-3 pl-12 pr-11 text-sm font-semibold text-[#183D2B] placeholder:text-muted focus:border-[#183D2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D8BC72]/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-brand-100 hover:text-brand-950"
                  aria-label="Clear search query"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="quick-state-jump" className="shrink-0 text-xs font-bold uppercase tracking-wider text-muted">
                Jump to State:
              </label>
              <select
                id="quick-state-jump"
                value=""
                onChange={(e) => {
                  if (e.target.value) router.push(`/welfare/${e.target.value}`);
                }}
                className="min-h-[40px] w-full rounded-[10px] border border-[#DDE3DB] bg-white px-3 py-1.5 text-xs font-semibold text-[#183D2B] focus:border-[#183D2B] focus:outline-none focus:ring-2 focus:ring-[#D8BC72]/40"
              >
                <option value="">Select any of {states.length} States / UTs...</option>
                {states.map((st) => (
                  <option key={st.slug} value={st.slug}>
                    {st.name} ({st.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Direct District Quick Results Dropdown */}
            {matchingDistricts.length > 0 && (
              <div className="mt-2 rounded-2xl border border-brand-200 bg-white p-3 shadow-lg">
                <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                  Direct District Matches:
                </p>
                <div className="divide-y divide-brand-100">
                  {matchingDistricts.map((m) => (
                    <Link
                      key={`${m.stateSlug}-${m.districtName}`}
                      href={`/welfare/${m.stateSlug}?district=${encodeURIComponent(m.districtName)}`}
                      className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold text-brand-950 hover:bg-brand-50 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-brass-700" />
                        <strong>{m.districtName}</strong> District
                      </span>
                      <span className="text-[11px] text-muted">
                        {m.stateName} &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Tabs: All (36) | States (28) | Union Territories (8) */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-brand-100 pt-5">
          <span className="text-xs font-bold uppercase tracking-wider text-muted mr-2">
            Territory Scope:
          </span>
          {[
            { id: "all", label: "All Regions (36)", count: states.length },
            { id: "State", label: "28 States", count: 28 },
            { id: "Union Territory", label: "8 Union Territories", count: 8 },
          ].map((tab) => {
            const active = selectedCategoryTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategoryTab(tab.id as any)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-brand-900 text-white shadow-sm ring-2 ring-brand-900 ring-offset-1"
                    : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:border-brand-400 hover:bg-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* High-Veteran Population States Shortcuts */}
        <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted mr-1">
            Major Veteran States:
          </span>
          {highDensityVeteranSlugs.map((slug) => {
            const state = states.find((s) => s.slug === slug);
            if (!state) return null;
            return (
              <Link
                key={slug}
                href={`/welfare/${slug}`}
                className="rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-800 hover:border-brass-600 hover:text-brass-800 hover:shadow-xs transition-colors"
              >
                {state.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. Quick State -> District Drill-Down Explorer */}
      {(() => {
        const activeDrillState = states.find((s) => s.slug === selectedStateSlug) ?? states[0];
        if (!activeDrillState) return null;
        return (
          <div className="rounded-3xl border border-brand-200/80 bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-col gap-3 border-b border-brand-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
                  Interactive District Drill-Down
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-brand-950 sm:text-2xl">
                  All {activeDrillState.districts.length} Districts in {activeDrillState.name}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="welfare-drill-state" className="sr-only">
                  Select State or UT
                </label>
                <select
                  id="welfare-drill-state"
                  value={activeDrillState.slug}
                  onChange={(e) => setSelectedStateSlug(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-brand-200 bg-brand-50/60 px-3 py-1.5 text-xs font-bold text-brand-950 focus:border-brand-600 focus:outline-none sm:text-sm"
                >
                  {states.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name} ({s.districts.length} districts)
                    </option>
                  ))}
                </select>
                <Link
                  href={`/welfare/${activeDrillState.slug}`}
                  className="btn btn-primary btn-sm text-xs"
                >
                  Open {activeDrillState.name} Page &rarr;
                </Link>
              </div>
            </div>
            <div className="mt-4 grid max-h-56 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {activeDrillState.districts.map((d) => (
                <Link
                  key={d.id}
                  href={`/welfare/${activeDrillState.slug}?district=${encodeURIComponent(d.district)}`}
                  className="truncate rounded-xl border border-brand-100 bg-brand-50/50 px-3 py-2 text-xs font-semibold text-brand-950 transition-colors hover:border-brass-500 hover:bg-white hover:text-brass-800"
                  title={`${d.district} — ${d.officeDesignation}`}
                >
                  {d.district}
                </Link>
              ))}
            </div>
          </div>
        );
      })()}

      {/* 3. Interactive Vector Map Component */}
      <div>
        <IndiaMap
          states={states}
          selectedSlug={selectedStateSlug}
          onSelectState={handleStateSelectFromMap}
        />
      </div>

      {/* 3. States & UTs Directory Grid */}
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-brand-200 pb-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-brand-950 sm:text-2xl">
              State &amp; UT Welfare Directory
            </h3>
            <p className="text-xs text-muted">
              Showing {filteredStates.length} of {states.length} Indian States and Union Territories
            </p>
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-800 hover:text-brass-700"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear Search Filter</span>
            </button>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStates.map((st) => {
            const verifiedDistricts = st.districts.filter((d) => d.status === "Verified").length;
            const rsbVerified = st.rsb.status === "Verified";

            return (
              <div
                key={st.slug}
                className="group flex flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-xl font-bold text-brand-950 transition-colors group-hover:text-brass-800">
                          {st.name}
                        </h4>
                      </div>
                      {st.nativeName && (
                        <p className="text-xs font-semibold text-brass-700">
                          {st.nativeName}
                        </p>
                      )}
                    </div>
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-900">
                      {st.category}
                    </span>
                  </div>

                  {/* RSB Department Name */}
                  <div className="mt-3.5 rounded-2xl bg-brand-50/70 p-3 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-brand-950 line-clamp-1">
                        {st.rsb.boardName}
                      </p>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        rsbVerified
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-stone-100 text-stone-700"
                      }`}>
                        {rsbVerified ? "Verified" : "Needs verification"}
                      </span>
                    </div>
                    <p className="mt-1 text-muted line-clamp-2 leading-relaxed">
                      {rsbVerified && st.rsb.address && st.rsb.address !== "Information not yet verified"
                        ? st.rsb.address
                        : "Office address not yet verified"}
                    </p>
                    {rsbVerified && st.rsb.phone && st.rsb.phone !== "Information not yet verified" ? (
                      <div className="mt-2 flex items-center gap-1 font-semibold text-brand-800">
                        <Phone className="h-3 w-3 text-brass-700" />
                        <span>{st.rsb.phone}</span>
                      </div>
                    ) : (
                      <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-600">
                        <HelpCircle className="h-2.5 w-2.5" />
                        <span>Phone: Information not yet verified</span>
                      </div>
                    )}
                  </div>

                  {/* Summary Metric Pills */}
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl border border-brand-100 bg-white p-2.5 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        District Records
                      </span>
                      <p className="mt-0.5 font-serif text-base font-bold text-brand-950">
                        {st.districts.length} listed
                      </p>
                      <p className="text-[10px] text-muted">
                        {verifiedDistricts} with verified office details
                      </p>
                    </div>
                    <div className="rounded-xl border border-brand-100 bg-white p-2.5 shadow-2xs">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        Scheme Records
                      </span>
                      <p className="mt-0.5 font-serif text-base font-bold text-brass-800">
                        {st.schemes.length} listed
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Link & CTA */}
                <div className="mt-6 border-t border-brand-100 pt-4">
                  <Link
                    href={`/welfare/${st.slug}`}
                    className="flex w-full items-center justify-between rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-800"
                  >
                    <span>Explore {st.name} Directory</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      {rsbVerified ? (
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <HelpCircle className="h-3 w-3 text-stone-500" />
                      )}
                      {rsbVerified ? `Source checked ${st.rsb.verifiedDate}` : "Contact details not verified"}
                    </span>
                    <a
                      href={st.rsb.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-brass-700 hover:underline"
                    >
                      <span>State Portal</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredStates.length === 0 && (
          <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/40 p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
              <Filter className="h-6 w-6" aria-hidden="true" />
            </div>
            <h4 className="mt-4 font-serif text-xl font-bold text-brand-950">
              No state or district matched &ldquo;{searchQuery}&rdquo;
            </h4>
            <p className="mx-auto mt-2 max-w-sm text-xs text-muted">
              Check the spelling or search by the primary name of the state or district headquarters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategoryTab("all");
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-brand-800"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* 4. National Coverage & Trust Assurance Bar */}
      <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#183D2B]">
                Source &amp; Verification Labels
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Check each record’s verification status and source before relying on contact details, scheme rules, or benefit information.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-blue-50 text-blue-700 border border-blue-200">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#183D2B]">
                RSB &amp; ZSWO Directory
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Search all 28 states and 8 Union Territories; district office details are shown only when their records are verified.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-amber-50 text-amber-700 border border-amber-200">
              <BadgeIndianRupee className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#183D2B]">
                Categorized State Grants
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Browse state and central scheme records by welfare category, and confirm current terms through the linked official source.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-purple-50 text-purple-700 border border-purple-200">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#183D2B]">
                Independent Assistance
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Our helpline guides veterans and Veer Naris through official application dossiers and ZSB documentation without administrative red tape.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
