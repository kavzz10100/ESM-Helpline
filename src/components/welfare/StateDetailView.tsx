"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Search,
  Filter,
  GraduationCap,
  Users,
  BadgeIndianRupee,
  Briefcase,
  HeartPulse,
  Home,
  FileText,
  Download,
  AlertCircle,
  HelpCircle,
  MessageCircle,
  ChevronRight,
  ChevronDown,
  X,
  Share2,
} from "lucide-react";
import type {
  StateWelfareRecord,
  DistrictOfficeRecord,
  WelfareSchemeRecord,
  SchemeCategory,
  OfficeType,
} from "@/lib/welfareData";
import { universalCentralSchemes } from "@/lib/welfareData";
import { site } from "@/lib/site";
import { WhatsAppBrandIcon } from "@/components/SocialBrandIcons";

interface StateDetailViewProps {
  state: StateWelfareRecord;
  allStates: { slug: string; name: string }[];
  initialDistrictQuery?: string;
}

const categoryIcons: Record<SchemeCategory, any> = {
  education: GraduationCap,
  marriage: Users,
  medical: HeartPulse,
  financial: BadgeIndianRupee,
  resettlement: Briefcase,
  housing: Home,
};

const categoryLabels: Record<SchemeCategory, string> = {
  education: "Education & Scholarships",
  marriage: "Daughter Marriage Grants",
  medical: "Medical Assistance",
  financial: "Financial Aid & Ex-Gratia",
  resettlement: "Resettlement & Job Quotas",
  housing: "Housing & Land Allotments",
};

export function StateDetailView({
  state,
  allStates,
  initialDistrictQuery = "",
}: StateDetailViewProps) {
  const router = useRouter();

  // Filters
  const [districtFilter, setDistrictFilter] = useState(initialDistrictQuery);
  const [selectedSchemeCategory, setSelectedSchemeCategory] = useState<SchemeCategory | "all">("all");
  const [selectedSchemeScope, setSelectedSchemeScope] = useState<"all" | "State" | "Central">("all");
  const [selectedOfficeType, setSelectedOfficeType] = useState<OfficeType | "all">("all");
  const [activeModalScheme, setActiveModalScheme] = useState<WelfareSchemeRecord | null>(null);

  // Combine state-specific schemes and central schemes
  const combinedSchemes = useMemo(() => {
    return [...state.schemes, ...universalCentralSchemes];
  }, [state.schemes]);

  // Filter schemes
  const filteredSchemes = useMemo(() => {
    return combinedSchemes.filter((sc) => {
      if (selectedSchemeScope !== "all" && sc.scope !== selectedSchemeScope) return false;
      if (selectedSchemeCategory !== "all" && sc.category !== selectedSchemeCategory) return false;
      return true;
    });
  }, [combinedSchemes, selectedSchemeCategory, selectedSchemeScope]);

  // Filter districts
  const filteredDistricts = useMemo(() => {
    const q = districtFilter.trim().toLowerCase();
    return state.districts.filter((d) => {
      if (selectedOfficeType !== "all" && d.officeType !== selectedOfficeType) return false;
      if (!q) return true;
      return (
        d.district.toLowerCase().includes(q) ||
        d.officeDesignation.toLowerCase().includes(q) ||
        (d.address && d.address.toLowerCase().includes(q))
      );
    });
  }, [state.districts, districtFilter, selectedOfficeType]);

  const stateSchemesList = filteredSchemes.filter((s) => s.scope === "State");
  const centralSchemesList = filteredSchemes.filter((s) => s.scope === "Central");
  const rsbVerified = state.rsb.status === "Verified";
  const verifiedDistrictCount = state.districts.filter(
    (district) => district.status === "Verified"
  ).length;

  const whatsappInquiryUrl = encodeURIComponent(
    `Hello ESM Network, I need assistance regarding Ex-Servicemen Welfare Schemes and District Sainik Welfare Office in ${state.name}. Please guide me.`
  );

  return (
    <div className="space-y-12">
      {/* 1. STATE HERO & RSB DIRECTORATE HEADQUARTERS CARD */}
      <section
        aria-labelledby="state-rsb-heading"
        className="overflow-hidden rounded-3xl border border-brand-200/90 bg-white shadow-card"
      >
        <div className="grid lg:grid-cols-[1.5fr_1fr]">
          {/* Left: RSB Directorate Details */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900">
                  {state.category}
                </span>
                {state.nativeName && (
                  <span className="rounded-full border border-brass-300 bg-brass-50 px-3 py-1 text-xs font-bold text-brass-800">
                    {state.nativeName}
                  </span>
                )}
              </div>

              <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                rsbVerified
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-stone-200 bg-stone-100 text-stone-700"
              }`}>
                {rsbVerified ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                ) : (
                  <HelpCircle className="h-4 w-4 text-stone-500" />
                )}
                <span>{rsbVerified ? "RSB details verified" : "RSB details need verification"}</span>
              </div>
            </div>

            <h2
              id="state-rsb-heading"
              className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#202A24] sm:text-3xl"
            >
              Directorate Overview &amp; Regional Portal
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {state.description}
            </p>

            {/* Directorate Info Box */}
            <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/50 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass-800">
                <Building2 className="h-4 w-4 text-brass-700" />
                <span>Rajya Sainik Board (State Headquarters)</span>
              </div>

              <h3 className="mt-2 font-serif text-lg font-bold text-brand-950">
                {state.rsb.boardName}
              </h3>
              {state.rsb.departmentName && (
                <p className="text-xs font-semibold text-muted">
                  {state.rsb.departmentName}
                </p>
              )}

              <div className="mt-3 space-y-2 text-xs text-brand-900">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-brass-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Address:</strong>{" "}
                    {rsbVerified && state.rsb.address !== "Information not yet verified"
                      ? state.rsb.address
                      : "Not yet verified from the cited official source"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 pt-1">
                  {rsbVerified && state.rsb.phone && state.rsb.phone !== "Information not yet verified" ? (
                    <a
                      href={`tel:${state.rsb.phone}`}
                      className="inline-flex items-center gap-1.5 font-bold text-brand-900 hover:text-brass-700 hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5 text-brass-700" />
                      <span>{state.rsb.phone}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-600">
                      <HelpCircle className="h-3 w-3" />
                      Phone: Information not yet verified
                    </span>
                  )}

                  {rsbVerified && state.rsb.email && state.rsb.email !== "Information not yet verified" ? (
                    <a
                      href={`mailto:${state.rsb.email}`}
                      className="inline-flex items-center gap-1.5 font-bold text-brand-900 hover:text-brass-700 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5 text-brass-700" />
                      <span>{state.rsb.email}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-600">
                      <HelpCircle className="h-3 w-3" />
                      Email: Information not yet verified
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-200/60 pt-3 text-xs">
                <a
                  href={state.rsb.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-brass-800 hover:underline"
                >
                  <span>Visit Official State Government Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <span className="text-[11px] text-muted">
                  Source status: {state.rsb.status} &bull; Last checked: {state.rsb.verifiedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Quick Jump State Switcher & Key Metrics */}
          <div className="border-t border-brand-200 bg-brand-50/30 p-6 sm:p-8 lg:border-l lg:border-t-0 flex flex-col justify-between">
            <div>
              <label htmlFor="state-switcher" className="block text-xs font-bold uppercase tracking-wider text-muted">
                Switch to Another State / UT:
              </label>
              <div className="relative mt-2">
                <select
                  id="state-switcher"
                  value={state.slug}
                  onChange={(e) => router.push(`/welfare/${e.target.value}`)}
                  className="w-full appearance-none rounded-2xl border border-brand-200 bg-white py-3 pl-4 pr-10 text-sm font-bold text-brand-950 focus:border-brand-600 focus:outline-none"
                >
                  {allStates.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              </div>

              {/* State Summary Stats */}
              <div className="mt-6 space-y-3">
                <div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-2xs">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    Jurisdictional Coverage
                  </span>
                  <p className="mt-1 font-serif text-2xl font-bold text-brand-950">
                    {state.districts.length} Districts Listed
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {verifiedDistrictCount} with verified office details
                  </p>
                </div>

                <div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-2xs">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    Welfare Benefits Catalog
                  </span>
                  <p className="mt-1 font-serif text-2xl font-bold text-brass-800">
                    {state.schemes.length} State Records
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    + 5 Universal Central KSB/MoD Programs
                  </p>
                </div>
              </div>
            </div>

            {/* Request Assistance CTA Card */}
            <div className="mt-6 rounded-2xl bg-brand-900 p-5 text-white shadow-sm">
              <h3 className="font-serif text-base font-bold text-white">
                Need Help with {state.name} Welfare?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                Our helpline assists veterans and Veer Naris with checking eligibility, application forms, and liaising with the local ZSB.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${(site.contact.whatsapp ?? "").replace(/\D/g, "")}?text=${whatsappInquiryUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#20ba5a]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Inquiry for {state.name}</span>
                </a>
                <Link
                  href={`/contact?state=${state.slug}`}
                  className="btn btn-brass py-2 text-xs text-center justify-center"
                >
                  Request Welfare Assistance
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCHEMES & ENTITLEMENTS SECTION WITH CATEGORY FILTERS */}
      <section aria-labelledby="state-schemes-heading" className="space-y-6">
        <div className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-brand-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
                Financial, Educational &amp; Resettlement Aid
              </span>
              <h2 id="state-schemes-heading" className="mt-1 font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                Welfare Schemes &amp; Benefits in {state.name}
              </h2>
            </div>

            {/* Scope Toggle: All / State Level / Central Level */}
            <div className="flex items-center gap-1.5 rounded-2xl border border-brand-200 bg-brand-50/60 p-1 text-xs">
              {(["all", "State", "Central"] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setSelectedSchemeScope(sc)}
                  className={`rounded-xl px-3.5 py-1.5 font-bold transition-colors ${
                    selectedSchemeScope === sc
                      ? "bg-brand-900 text-white shadow-2xs"
                      : "text-brand-800 hover:bg-brand-100"
                  }`}
                >
                  {sc === "all" ? "All Levels" : `${sc} Only`}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSchemeCategory("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                selectedSchemeCategory === "all"
                  ? "bg-brand-900 text-white shadow-xs"
                  : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:bg-white"
              }`}
            >
              All Categories ({combinedSchemes.length})
            </button>
            {(Object.keys(categoryLabels) as SchemeCategory[]).map((cat) => {
              const active = selectedSchemeCategory === cat;
              const Icon = categoryIcons[cat];
              const count = combinedSchemes.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedSchemeCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? "bg-brand-900 text-white shadow-xs"
                      : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:bg-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{categoryLabels[cat]}</span>
                  <span className="rounded-full bg-black/10 px-1.5 py-0.2 text-[10px]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scheme Cards: 1. State Schemes */}
        {stateSchemesList.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-brand-200 pb-2">
              <h3 className="font-serif text-xl font-bold text-brand-950">
                {state.name} State Welfare Records ({stateSchemesList.length})
              </h3>
              <span className="text-xs font-semibold text-muted">
                Official portal: {state.rsb.boardName}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {stateSchemesList.map((scheme) => {
                const Icon = categoryIcons[scheme.category] || ShieldCheck;
                return (
                  <div
                    key={scheme.id}
                    onClick={() => setActiveModalScheme(scheme)}
                    className="group flex cursor-pointer flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#FAF6EB] border border-[#D8BC72]/40 text-[#7A5D1E]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-[#D8BC72]/60 bg-[#FAF6EB] px-2.5 py-0.5 text-[11px] font-bold text-[#7A5D1E]">
                          State Scheme
                        </span>
                      </div>

                      <h4 className="mt-4 font-heading text-lg font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                        {scheme.name}
                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-[#303A34] line-clamp-3">
                        {scheme.status === "Verified"
                          ? scheme.summary
                          : "Scheme details have not been verified against a current official notification. Use the source link to confirm current terms."}
                      </p>

                      <div className="mt-4 rounded-[10px] bg-[#F5F4EC] p-3 text-xs">
                        <span className="font-bold text-[#183D2B]">Grant / Benefit: </span>
                        <span className="font-semibold text-[#7A5D1E]">
                          {scheme.status === "Verified" ? scheme.amount : "Information not yet verified"}
                        </span>
                      </div>

                      <p className="mt-3 text-[11px] text-[#4B574E]">
                        Source: <strong className="text-[#183D2B]">{scheme.sourcePublisher}</strong> &bull; Checked {scheme.verifiedDate}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#DDE3DB] pt-3 text-xs font-bold text-[#183D2B]">
                      <span>{categoryLabels[scheme.category]}</span>
                      <span className="inline-flex items-center gap-1 text-[#7A5D1E] transition-transform group-hover:translate-x-1">
                        View Checklist &amp; Apply <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Scheme Cards: 2. Universal Central Schemes */}
        {centralSchemesList.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between border-b border-brand-200 pb-2">
              <h3 className="font-serif text-xl font-bold text-brand-950">
                Central Scheme Records for {state.name} ({centralSchemesList.length})
              </h3>
              <span className="text-xs font-semibold text-muted">
                Administered by Kendriya Sainik Board (KSB), Ministry of Defence
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {centralSchemesList.map((scheme) => {
                const Icon = categoryIcons[scheme.category] || ShieldCheck;
                return (
                  <div
                    key={scheme.id}
                    onClick={() => setActiveModalScheme(scheme)}
                    className="group flex cursor-pointer flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-blue-50 border border-blue-200 text-blue-800">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                          Central Program
                        </span>
                      </div>

                      <h4 className="mt-4 font-heading text-lg font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                        {scheme.name}
                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-[#303A34] line-clamp-3">
                        {scheme.summary}
                      </p>

                      <div className="mt-4 rounded-[10px] bg-[#F5F4EC] p-3 text-xs">
                        <span className="font-bold text-[#183D2B]">Entitlement: </span>
                        <span className="font-semibold text-[#7A5D1E]">{scheme.amount}</span>
                      </div>

                      <p className="mt-3 text-[11px] text-[#4B574E]">
                        Source: <strong className="text-[#183D2B]">{scheme.sourcePublisher}</strong> &bull; Checked {scheme.verifiedDate}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#DDE3DB] pt-3 text-xs font-bold text-[#183D2B]">
                      <span>{categoryLabels[scheme.category]}</span>
                      <span className="inline-flex items-center gap-1 text-[#7A5D1E] transition-transform group-hover:translate-x-1">
                        View Checklist &amp; Process <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 3. DISTRICT-WISE ZILA SAINIK WELFARE OFFICE DIRECTORY */}
      <section aria-labelledby="district-directory-heading" className="space-y-6">
        <div className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-brand-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
                District Office Directory
              </span>
              <h2 id="district-directory-heading" className="mt-1 font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                District Office Records ({state.districts.length} districts listed)
              </h2>
              <p className="mt-1 text-xs text-muted">
                Search or select a district. Office contacts are displayed only when the record is marked verified; check the cited official source before visiting.
              </p>
            </div>

            <div className="w-full space-y-2 md:max-w-sm">
              <label className="sr-only" htmlFor="district-search">
                Search districts
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="district-search"
                  type="search"
                  value={districtFilter}
                  onChange={(e) => setDistrictFilter(e.target.value)}
                  placeholder="Search district name..."
                  className="w-full rounded-2xl border border-brand-200 bg-brand-50/50 py-2.5 pl-10 pr-9 text-xs font-semibold text-brand-950 placeholder:text-muted focus:border-brand-600 focus:bg-white focus:outline-none"
                />
                {districtFilter && (
                  <button
                    type="button"
                    onClick={() => setDistrictFilter("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-950"
                    aria-label="Clear district search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <label className="sr-only" htmlFor="district-select">
                Select a district
              </label>
              <select
                id="district-select"
                value={state.districts.some((district) => district.district === districtFilter) ? districtFilter : ""}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full rounded-2xl border border-brand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-brand-950 focus:border-brand-600 focus:outline-none"
              >
                <option value="">All districts</option>
                {state.districts.map((district) => (
                  <option key={district.id} value={district.district}>
                    {district.district}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* District Table / Cards */}
          <div className="mt-6 divide-y divide-brand-100">
            {filteredDistricts.map((d) => {
              const isVerified = d.status === "Verified";
              return (
                <div
                  key={d.id}
                  className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 hover:bg-brand-50/40 rounded-2xl px-3 transition-colors"
                >
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-base font-bold text-brand-950">
                        {d.district} District
                      </span>
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 border border-stone-200 px-2 py-0.5 text-[10px] font-bold text-stone-600">
                          <HelpCircle className="h-3 w-3" />
                          Information not yet verified
                        </span>
                      )}
                    </div>

                    {isVerified ? (
                      <>
                        <p className="mt-1 text-xs font-semibold text-brass-800">
                          {d.officeDesignation}
                        </p>
                        {d.address && d.address !== "Information not yet verified" && (
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            <MapPin className="inline h-3 w-3 mr-1 text-brass-700" />
                            {d.address}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        District office designation and contact details have not been verified from a current official source.
                      </p>
                    )}

                    {/* Verification Note */}
                    {d.verificationNote && (
                      <p className="mt-1.5 text-[11px] text-muted italic">
                        Note: {d.verificationNote}
                      </p>
                    )}
                    <a
                      href={d.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-800 hover:underline"
                    >
                      Official source <ExternalLink className="h-3 w-3" />
                    </a>
                    <span className="ml-3 text-[11px] text-muted">
                      Last checked: {d.verifiedDate}
                    </span>
                  </div>

                  {/* Contact Channels */}
                  <div className="flex flex-col sm:items-end gap-2 shrink-0">
                    {isVerified && d.phone && d.phone !== "Information not yet verified" ? (
                      <a
                        href={`tel:${d.phone}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-900 hover:border-brass-600 hover:text-brass-800 shadow-2xs"
                      >
                        <Phone className="h-3.5 w-3.5 text-brass-700" />
                        <span>{d.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={state.rsb.officialWebsite || d.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-900 hover:border-brass-600"
                      >
                        <Building2 className="h-3.5 w-3.5 text-brass-700" />
                        <span>Via {state.name} RSB Portal</span>
                      </a>
                    )}

                    {isVerified && d.email && d.email !== "Information not yet verified" ? (
                      <a
                        href={`mailto:${d.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 hover:text-brass-700 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 text-brass-700" />
                        <span>{d.email}</span>
                      </a>
                    ) : (
                      <a
                        href={`https://wa.me/${(site.contact.whatsapp ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(
                          `Hello ESM Network, I need ZSWO / welfare support for ${d.district} district in ${state.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800 hover:text-brass-700 hover:underline"
                      >
                        <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
                        <span>WhatsApp ESM Network ({site.contact.whatsappDisplay})</span>
                      </a>
                    )}

                    <Link
                      href={`/contact?state=${state.slug}&district=${encodeURIComponent(d.district)}`}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-brass-800 hover:underline"
                    >
                      <span>Need help contacting {d.district} ZSB? &rarr;</span>
                    </Link>
                  </div>
                </div>
              );
            })}

            {filteredDistricts.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-sm font-semibold text-brand-950">
                  No district found matching &ldquo;{districtFilter}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setDistrictFilter("")}
                  className="mt-3 text-xs font-bold text-brass-800 underline"
                >
                  Show all {state.districts.length} districts in {state.name}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. APPLICATION FORMS, CIRCULARS & OFFICIAL RESOURCES */}
      <section aria-labelledby="circulars-heading" className="space-y-6">
        <div className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass-800">
            <FileText className="h-4 w-4 text-brass-700" />
            <span>Official Circulars &amp; Downloadable Forms</span>
          </div>

          <h2 id="circulars-heading" className="mt-2 font-serif text-2xl font-bold text-brand-950">
            Official Application Guidelines for {state.name}
          </h2>

          <p className="mt-1 text-xs text-muted">
            Direct reference circulars, citizen charters, and Kendriya Sainik Board portals.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {state.circularsAndForms.map((circ, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/40 p-4 shadow-2xs"
              >
                <div>
                  <h4 className="font-serif text-sm font-bold text-brand-950">
                    {circ.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    {circ.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-brand-200/60 pt-3 text-xs">
                  <span className="text-[11px] font-semibold text-muted">
                    {circ.publisher}
                  </span>
                  <a
                    href={circ.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-brass-800 hover:underline"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}

            {/* Default Central KSB Forms Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-brand-200 bg-brand-50/40 p-4 shadow-2xs">
              <div>
                <h4 className="font-serif text-sm font-bold text-brand-950">
                  Kendriya Sainik Board (KSB) Central Forms
                </h4>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Official download forms for PMSS scholarships, daughter marriage assistance, and penury relief.
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-brand-200/60 pt-3 text-xs">
                <span className="text-[11px] font-semibold text-muted">
                  KSB Ministry of Defence
                </span>
                <a
                  href="https://ksb.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-brass-800 hover:underline"
                >
                  <span>KSB Portal</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PERSISTENT ENQUIRY / REQUEST ASSISTANCE BANNER */}
      <section className="rounded-3xl bg-brand-900 p-8 text-white shadow-lift sm:p-10">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-brass-400">
            Independent Ex-Servicemen Welfare Support
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
            Need Guidance Applying for Welfare in {state.name}?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Navigating state government rules, eligibility certificates, and local Zila Sainik Board paperwork can be overwhelming. ESM Network provides independent procedural information for veterans, Veer Naris, and their families.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${(site.contact.whatsapp ?? "").replace(/\D/g, "")}?text=${whatsappInquiryUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#20ba5a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Inquiry</span>
            </a>

            <Link
              href={`/contact?state=${state.slug}`}
              className="btn btn-brass"
            >
              Submit Assistance Request
            </Link>

            <a
              href={`tel:${site.contact.phone}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              <span>Call Helpline: {site.contact.phoneDisplay ?? site.contact.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. MODAL: DETAILED SCHEME CHECKLIST */}
      {activeModalScheme && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10291D]/65 animate-in fade-in"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveModalScheme(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted hover:bg-brand-100 hover:text-brand-950"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brass-100 px-3 py-1 text-xs font-bold text-brass-800">
                {activeModalScheme.scope} Welfare Scheme
              </span>
              <span className="text-xs text-muted">
                {state.name}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-bold text-brand-950">
              {activeModalScheme.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {activeModalScheme.status === "Verified"
                ? activeModalScheme.summary
                : "This scheme record has not been verified against a current official notification. Use the source link to confirm the scheme details before relying on them."}
            </p>

            {/* Entitlement Highlight */}
            <div className="mt-4 rounded-2xl bg-brand-50 p-4 border border-brand-200">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Grant / Benefit Amount
              </span>
              <p className="mt-1 font-serif text-xl font-bold text-brass-800">
                {activeModalScheme.status === "Verified"
                  ? activeModalScheme.amount
                  : "Information not yet verified"}
              </p>
            </div>

            {/* Who Can Apply */}
            <div className="mt-5 space-y-2">
              <h4 className="font-serif text-sm font-bold text-brand-950">
                Who is Eligible to Apply?
              </h4>
              <p className="text-xs leading-relaxed text-muted">
                {activeModalScheme.status === "Verified"
                  ? activeModalScheme.whoCanApply
                  : "Eligibility criteria have not been verified. Check the current official notification."}
              </p>
              {activeModalScheme.status === "Verified" && (
                <ul className="mt-2 space-y-1.5 text-xs text-ink/90">
                  {activeModalScheme.eligibility.map((el, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Mandatory Documents */}
            <div className="mt-5 space-y-2 border-t border-brand-100 pt-4">
              <h4 className="font-serif text-sm font-bold text-brand-950">
                Required Documents Checklist
              </h4>
              {activeModalScheme.status === "Verified" ? (
                <ul className="space-y-1.5 text-xs text-ink/90">
                  {activeModalScheme.documents.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-800">
                        {idx + 1}
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs leading-relaxed text-muted">
                  Required documents have not been verified for this record. Confirm the current official checklist before applying.
                </p>
              )}
            </div>

            {/* Official Procedure */}
            <div className="mt-5 space-y-2 border-t border-brand-100 pt-4">
              <h4 className="font-serif text-sm font-bold text-brand-950">
                Official Application Procedure
              </h4>
              <p className="text-xs leading-relaxed text-muted">
                {activeModalScheme.status === "Verified"
                  ? activeModalScheme.procedure
                  : "Application steps have not been verified for this record. Follow the current instructions on the official portal."}
              </p>
            </div>

            {/* Verification Metadata */}
            <div className="mt-5 rounded-xl bg-stone-50 p-3 text-[11px] text-muted space-y-1">
              <div><strong>Publisher:</strong> {activeModalScheme.sourcePublisher}</div>
              <div><strong>Verification Status:</strong> {activeModalScheme.status}</div>
              <div><strong>Last checked:</strong> {activeModalScheme.verifiedDate}</div>
              {activeModalScheme.note && <div><strong>Note:</strong> {activeModalScheme.note}</div>}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-4">
              <a
                href={activeModalScheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brass-800 hover:underline"
              >
                <span>Visit Official Scheme Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={activeModalScheme.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-800 hover:underline"
              >
                <span>View Source</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="flex gap-2">
                <Link
                  href={`/contact?state=${state.slug}&scheme=${encodeURIComponent(activeModalScheme.name)}`}
                  className="rounded-xl bg-brand-900 px-4 py-2 text-xs font-bold text-white hover:bg-brand-800"
                >
                  Request Application Guidance
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveModalScheme(null)}
                  className="rounded-xl border border-brand-200 px-4 py-2 text-xs font-bold text-brand-950 hover:bg-brand-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
