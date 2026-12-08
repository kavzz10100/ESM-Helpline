"use client";

import { useState, useMemo, useRef, useEffect, useId } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Filter,
  HeartPulse,
  Hospital,
  Info,
  List,
  Mail,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  UserCheck,
  X,
} from "lucide-react";
import { indiaStatePaths } from "@/lib/indiaStatePaths";
import type {
  EchsFacilityCategory,
  EchsLocatorFacility,
} from "@/lib/echsData";

interface EchsLocatorProps {
  facilities: EchsLocatorFacility[];
  allStates: { slug: string; name: string }[];
}

const categoryMeta: Record<
  EchsFacilityCategory,
  {
    label: string;
    shortLabel: string;
    badgeClasses: string;
    icon: typeof Stethoscope;
  }
> = {
  polyclinic: {
    label: "ECHS Polyclinic",
    shortLabel: "Polyclinic",
    badgeClasses: "border-emerald-300 bg-emerald-50 text-emerald-900",
    icon: Stethoscope,
  },
  "empanelled-hospital": {
    label: "Empanelled Hospital",
    shortLabel: "Empanelled Hospital",
    badgeClasses: "border-amber-300 bg-amber-50 text-amber-950",
    icon: Hospital,
  },
  "regional-station-hq": {
    label: "Regional Centre / Station HQ",
    shortLabel: "Regional / Station HQ",
    badgeClasses: "border-slate-300 bg-slate-100 text-slate-800",
    icon: Building2,
  },
};

export function EchsLocator({ facilities, allStates }: EchsLocatorProps) {
  const listTabId = useId();
  const mapTabId = useId();
  const distListId = useId();
  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeView, setActiveView] = useState<"list" | "map">("list");
  const [selectedStateSlug, setSelectedStateSlug] = useState<string>("all");
  const [districtOrCityQuery, setDistrictOrCityQuery] = useState<string>("");
  const [nameQuery, setNameQuery] = useState<string>("");
  const [facilityTypeFilter, setFacilityTypeFilter] = useState<
    EchsFacilityCategory | "all"
  >("all");
  const [hoveredMapSlug, setHoveredMapSlug] = useState<string | null>(null);
  const [focusedMapFacilityId, setFocusedMapFacilityId] = useState<string | null>(
    null
  );
  const [activeDialogFacility, setActiveDialogFacility] =
    useState<EchsLocatorFacility | null>(null);

  // Count facilities per state for dropdown and map coloring
  const stateCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const f of facilities) {
      map.set(f.stateSlug, (map.get(f.stateSlug) || 0) + 1);
    }
    return map;
  }, [facilities]);

  // Available districts / cities in currently chosen state (or all states)
  const districtSuggestions = useMemo(() => {
    const set = new Set<string>();
    for (const f of facilities) {
      if (selectedStateSlug === "all" || f.stateSlug === selectedStateSlug) {
        if (f.district) set.add(f.district);
        if (f.city) set.add(f.city);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [facilities, selectedStateSlug]);

  // Filtered facilities
  const filteredFacilities = useMemo(() => {
    const distQ = districtOrCityQuery.trim().toLowerCase();
    const nameQ = nameQuery.trim().toLowerCase();

    return facilities.filter((f) => {
      if (selectedStateSlug !== "all" && f.stateSlug !== selectedStateSlug) {
        return false;
      }
      if (
        facilityTypeFilter !== "all" &&
        f.facilityCategory !== facilityTypeFilter
      ) {
        return false;
      }
      if (distQ) {
        const matchDist =
          f.district.toLowerCase().includes(distQ) ||
          f.city.toLowerCase().includes(distQ) ||
          f.address.toLowerCase().includes(distQ);
        if (!matchDist) return false;
      }
      if (nameQ) {
        const matchName =
          f.name.toLowerCase().includes(nameQ) ||
          (f.subType && f.subType.toLowerCase().includes(nameQ)) ||
          (f.officerInCharge && f.officerInCharge.toLowerCase().includes(nameQ)) ||
          f.publishedSpecialties.some((s) => s.toLowerCase().includes(nameQ));
        if (!matchName) return false;
      }
      return true;
    });
  }, [
    facilities,
    selectedStateSlug,
    facilityTypeFilter,
    districtOrCityQuery,
    nameQuery,
  ]);

  // Facility type counts based on location/name filters (before category pill)
  const typeCounts = useMemo(() => {
    const distQ = districtOrCityQuery.trim().toLowerCase();
    const nameQ = nameQuery.trim().toLowerCase();
    const matchingLocation = facilities.filter((f) => {
      if (selectedStateSlug !== "all" && f.stateSlug !== selectedStateSlug)
        return false;
      if (
        distQ &&
        !f.district.toLowerCase().includes(distQ) &&
        !f.city.toLowerCase().includes(distQ) &&
        !f.address.toLowerCase().includes(distQ)
      ) {
        return false;
      }
      if (
        nameQ &&
        !f.name.toLowerCase().includes(nameQ) &&
        !f.publishedSpecialties.some((s) => s.toLowerCase().includes(nameQ))
      ) {
        return false;
      }
      return true;
    });

    return {
      all: matchingLocation.length,
      polyclinic: matchingLocation.filter(
        (f) => f.facilityCategory === "polyclinic"
      ).length,
      "empanelled-hospital": matchingLocation.filter(
        (f) => f.facilityCategory === "empanelled-hospital"
      ).length,
      "regional-station-hq": matchingLocation.filter(
        (f) => f.facilityCategory === "regional-station-hq"
      ).length,
    };
  }, [facilities, selectedStateSlug, districtOrCityQuery, nameQuery]);

  // Active facility selected on Map View
  const activeMapFacility = useMemo(() => {
    if (focusedMapFacilityId) {
      const found = filteredFacilities.find(
        (f) => f.id === focusedMapFacilityId
      );
      if (found) return found;
    }
    return filteredFacilities[0] || null;
  }, [filteredFacilities, focusedMapFacilityId]);

  // Native <dialog> open/close + Safari closedby fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDialogFacility) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeDialogFacility]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setActiveDialogFacility(null);
    };
    dialog.addEventListener("close", handleClose);

    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const onClick = (e: MouseEvent) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= e.clientY &&
          e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX &&
          e.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", onClick);
      cleanupFallback = () => dialog.removeEventListener("click", onClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, []);

  const handleResetFilters = () => {
    setSelectedStateSlug("all");
    setDistrictOrCityQuery("");
    setNameQuery("");
    setFacilityTypeFilter("all");
  };

  const selectedStateName =
    selectedStateSlug === "all"
      ? "All States & UTs"
      : allStates.find((s) => s.slug === selectedStateSlug)?.name ||
        selectedStateSlug;

  return (
    <div className="space-y-8">
      {/* 1. OPERATIONAL DISTINCTION & ACCURACY NOTICE */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 text-emerald-950">
          <div className="flex items-start gap-3">
            <Stethoscope
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <p className="font-bold text-emerald-950">
                ECHS Polyclinics (Primary Healthcare &amp; Referrals)
              </p>
              <p className="mt-1 text-emerald-900/90">
                Your primary healthcare point for OPD consultations, essential medicines, and issuing referrals to empanelled hospitals. Classified by tier (Type A/B/C/D).
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-300/80 bg-amber-50/80 p-4 sm:p-5 text-amber-950">
          <div className="flex items-start gap-3">
            <Hospital
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <p className="font-bold text-amber-950">
                Empanelled Hospitals (Prior Referral Required)
              </p>
              <p className="mt-1 text-amber-900/95">
                Approved hospitals cover <strong>only published empanelled specialties</strong> under valid MoA. Non-emergency visits require a Polyclinic referral slip; confirm active MoA status on{" "}
                <a
                  href="https://www.echs.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  echs.gov.in
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SEARCH & FILTER CONTROLS */}
      <section
        aria-label="Search and filter ECHS medical facilities"
        className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8 space-y-6"
      >
        <div className="flex flex-col gap-2 border-b border-brand-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
              Official Directory Filters
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-brand-950">
              Search ECHS Polyclinics &amp; Hospitals
            </h2>
          </div>

          {(selectedStateSlug !== "all" ||
            districtOrCityQuery ||
            nameQuery ||
            facilityTypeFilter !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-bold text-brand-900 hover:bg-brand-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* 3 Search Inputs: State | District / City | Name */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* State Select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="echs-state-select"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              1. State / Union Territory
            </label>
            <select
              id="echs-state-select"
              value={selectedStateSlug}
              onChange={(e) => {
                setSelectedStateSlug(e.target.value);
                setDistrictOrCityQuery("");
                setFocusedMapFacilityId(null);
              }}
              className="min-h-[48px] w-full rounded-xl border-2 border-brand-200 bg-brand-50/40 px-3.5 py-2.5 text-sm font-semibold text-brand-950 focus:border-brand-900 focus:bg-white focus:outline-none"
            >
              <option value="all">
                All States &amp; UTs ({facilities.length} indexed)
              </option>
              {allStates.map((st) => {
                const count = stateCounts.get(st.slug) || 0;
                return (
                  <option key={st.slug} value={st.slug}>
                    {st.name}
                    {count > 0 ? ` (${count} indexed)` : ""}
                  </option>
                );
              })}
            </select>
          </div>

          {/* District / City Input with datalist */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="echs-district-input"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              2. District or City
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="echs-district-input"
                type="search"
                list={distListId}
                value={districtOrCityQuery}
                onChange={(e) => setDistrictOrCityQuery(e.target.value)}
                placeholder="e.g. Chennai, Coimbatore, Pune..."
                className="min-h-[48px] w-full rounded-xl border-2 border-brand-200 bg-white pl-10 pr-4 py-2.5 text-sm font-semibold text-brand-950 placeholder:text-muted/70 focus:border-brand-900 focus:outline-none"
              />
              <datalist id={distListId}>
                {districtSuggestions.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Hospital / Polyclinic Name Search */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="echs-name-input"
              className="text-xs font-bold uppercase tracking-wider text-muted"
            >
              3. Polyclinic / Hospital Name or Specialty
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="echs-name-input"
                type="search"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                placeholder="e.g. Apollo, Tambaram, Cardiology..."
                className="min-h-[48px] w-full rounded-xl border-2 border-brand-200 bg-white pl-10 pr-4 py-2.5 text-sm font-semibold text-brand-950 placeholder:text-muted/70 focus:border-brand-900 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Facility Type Filter Pills & View Switcher Row */}
        <div className="flex flex-col gap-4 border-t border-brand-100 pt-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Facility Type Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted mr-1">
              <Filter className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
              Facility Type:
            </span>
            {(
              [
                { id: "all", label: `All (${typeCounts.all})` },
                {
                  id: "polyclinic",
                  label: `ECHS Polyclinics (${typeCounts.polyclinic})`,
                },
                {
                  id: "empanelled-hospital",
                  label: `Empanelled Hospitals (${typeCounts["empanelled-hospital"]})`,
                },
                {
                  id: "regional-station-hq",
                  label: `Regional / Station HQ (${typeCounts["regional-station-hq"]})`,
                },
              ] as const
            ).map((pill) => {
              const active = facilityTypeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFacilityTypeFilter(pill.id)}
                  className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "bg-brand-900 text-white shadow-2xs"
                      : "border border-brand-200 bg-brand-50/50 text-brand-800 hover:bg-white"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Accessible Tablist for List View vs Map View */}
          <div
            role="tablist"
            aria-label="Results display mode"
            className="inline-flex self-start rounded-xl border border-brand-200 bg-brand-50/50 p-1 lg:self-auto"
          >
            <button
              id={listTabId}
              type="button"
              role="tab"
              aria-selected={activeView === "list"}
              onClick={() => setActiveView("list")}
              className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                activeView === "list"
                  ? "bg-white text-brand-950 border-b-[3px] border-brand-900"
                  : "text-muted hover:text-brand-950 border-b-[3px] border-transparent"
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
              <span>List View</span>
            </button>

            <button
              id={mapTabId}
              type="button"
              role="tab"
              aria-selected={activeView === "map"}
              onClick={() => setActiveView("map")}
              className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${
                activeView === "map"
                  ? "bg-white text-brand-950 border-b-[3px] border-brand-900"
                  : "text-muted hover:text-brand-950 border-b-[3px] border-transparent"
              }`}
            >
              <MapIcon className="h-4 w-4" aria-hidden="true" />
              <span>Map View</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. RESULTS COUNT & SCOPE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-sm font-semibold text-brand-950">
          Showing <strong>{filteredFacilities.length}</strong>{" "}
          {filteredFacilities.length === 1 ? "facility" : "facilities"} in{" "}
          <strong>{selectedStateName}</strong>
        </p>
        <a
          href="https://www.echs.gov.in/regional_centres.php"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brass-800 hover:underline"
        >
          <span>Official Central ECHS Directory</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* 4A. LIST VIEW TABPANEL */}
      <div
        role="tabpanel"
        aria-labelledby={listTabId}
        hidden={activeView !== "list"}
      >
        {filteredFacilities.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredFacilities.map((facility) => {
              const meta = categoryMeta[facility.facilityCategory];
              const Icon = meta.icon;

              return (
                <article
                  key={facility.id}
                  className="flex flex-col justify-between rounded-3xl border border-brand-200 bg-white p-6 shadow-card transition-shadow hover:shadow-lift"
                >
                  <div>
                    {/* Category Badge & Source Review Date */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${meta.badgeClasses}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{meta.label}</span>
                        {facility.subType && (
                          <span className="font-normal opacity-85">
                            &bull; {facility.subType}
                          </span>
                        )}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                        <Calendar
                          className="h-3.5 w-3.5 text-brass-700"
                          aria-hidden="true"
                        />
                        Source reviewed: {facility.lastVerifiedDate}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-muted">
                      {facility.verificationStatus}
                    </p>

                    {/* Title & Location */}
                    <h3 className="mt-3.5 font-serif text-xl font-bold text-brand-950">
                      {facility.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-brass-800">
                      {facility.district}
                      {facility.city && facility.city !== facility.district
                        ? ` (${facility.city})`
                        : ""}{" "}
                      &bull; {facility.stateName}
                    </p>

                    {/* Address */}
                    <div className="mt-3 rounded-2xl bg-brand-50/60 p-3.5 text-xs leading-relaxed text-ink/90">
                      <p className="flex items-start gap-2">
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-700"
                          aria-hidden="true"
                        />
                        <span>{facility.address}</span>
                      </p>
                      {facility.officerInCharge && (
                        <p className="mt-1.5 flex items-center gap-2 text-muted">
                          <UserCheck
                            className="h-3.5 w-3.5 shrink-0 text-brand-700"
                            aria-hidden="true"
                          />
                          <span>
                            <strong>OIC:</strong> {facility.officerInCharge}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Contact Details */}
                    <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                      {facility.phone && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-brand-900">
                          <Phone
                            className="h-3.5 w-3.5 text-brass-700"
                            aria-hidden="true"
                          />
                          <span>{facility.phone}</span>
                        </span>
                      )}
                      {facility.mobile && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-brand-900">
                          <Smartphone
                            className="h-3.5 w-3.5 text-brass-700"
                            aria-hidden="true"
                          />
                          <span>{facility.mobile}</span>
                        </span>
                      )}
                      {facility.email && (
                        <a
                          href={`mailto:${facility.email}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-brand-800 hover:underline"
                        >
                          <Mail
                            className="h-3.5 w-3.5 text-brass-700"
                            aria-hidden="true"
                          />
                          <span>{facility.email}</span>
                        </a>
                      )}
                    </div>

                    {/* Published Specialty Scope (ONLY where officially published) */}
                    {facility.publishedSpecialties.length > 0 && (
                      <div className="mt-4 border-t border-brand-100 pt-3">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5">
                          Published details:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {facility.publishedSpecialties.map((spec) => (
                            <span
                              key={spec}
                              className="rounded-lg border border-brand-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-900"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                        <p className="mt-1.5 text-[11px] text-muted leading-relaxed">
                          {facility.specialtiesNote}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-brand-100 pt-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveDialogFacility(facility)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border-2 border-brand-900 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-950 hover:bg-brand-50"
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Facility Details</span>
                      </button>

                      <a
                        href={facility.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-brass-300 bg-brass-50 px-3.5 py-1.5 text-xs font-bold text-brass-900 no-underline hover:bg-brass-100"
                      >
                        <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Directions</span>
                      </a>
                    </div>

                    <a
                      href={facility.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-800 hover:underline"
                    >
                      <span>Official Source</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyStateCard
            stateName={selectedStateName}
            onReset={handleResetFilters}
          />
        )}
      </div>

      {/* 4B. MAP VIEW TABPANEL */}
      <div
        role="tabpanel"
        aria-labelledby={mapTabId}
        hidden={activeView !== "map"}
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(320px,1fr)_minmax(0,1.25fr)] items-start">
          {/* Left: Interactive Sovereign India SVG State Map */}
          <div className="rounded-3xl border border-brand-200 bg-[#FAF8F5] p-5 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-brand-200/70 pb-3">
              <div className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 text-brass-700"
                  aria-hidden="true"
                />
                <span className="font-serif text-sm font-bold text-brand-950">
                  Interactive State Facility Map
                </span>
              </div>
              <span className="text-[11px] font-semibold text-muted">
                Click a state to filter
              </span>
            </div>

            <div className="mt-3 flex items-center justify-center">
              <svg
                viewBox="0 20 650 650"
                role="group"
                aria-label="Interactive Map of India showing states with published ECHS records"
                className="h-full max-h-[460px] w-full overflow-visible select-none"
              >
                {indiaStatePaths.map((st) => {
                  const normSlug =
                    st.slug === "andaman-and-nicobar"
                      ? "andaman-and-nicobar-islands"
                      : st.slug;
                  const count = stateCounts.get(normSlug) || 0;
                  const isSelected = selectedStateSlug === normSlug;
                  const isHovered = hoveredMapSlug === normSlug;

                  const onKeyDown = (
                    e: ReactKeyboardEvent<SVGPathElement>
                  ) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStateSlug(
                        isSelected ? "all" : normSlug
                      );
                    }
                  };

                  return (
                    <path
                      key={st.slug}
                      d={st.d}
                      onClick={() => {
                        setSelectedStateSlug(isSelected ? "all" : normSlug);
                        setFocusedMapFacilityId(null);
                      }}
                      onMouseEnter={() => setHoveredMapSlug(normSlug)}
                      onMouseLeave={() => setHoveredMapSlug(null)}
                      onFocus={() => setHoveredMapSlug(normSlug)}
                      onBlur={() => setHoveredMapSlug(null)}
                      onKeyDown={onKeyDown}
                      tabIndex={0}
                      role="button"
                      aria-label={`${st.name}: ${count} ECHS facilities indexed`}
                      aria-pressed={isSelected}
                      className="cursor-pointer outline-none transition-colors duration-150 focus-visible:stroke-brand-950 focus-visible:stroke-[2.5]"
                      fill={
                        isSelected
                          ? "#1B3B2B"
                          : isHovered
                          ? "#C28E26"
                          : count > 0
                          ? "#B7D3BE"
                          : "#EAE4D6"
                      }
                      stroke={
                        isSelected
                          ? "#C28E26"
                          : isHovered
                          ? "#8C6215"
                          : "#FFFFFF"
                      }
                      strokeWidth={isSelected ? "2.4" : "1.1"}
                      strokeLinejoin="round"
                    >
                      <title>
                        {st.name} ({count} facilities indexed)
                      </title>
                    </path>
                  );
                })}
              </svg>
            </div>

            {/* Map Legend & Live Tooltip */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-brand-200/70 pt-3 text-[11px]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-[#B7D3BE] border border-emerald-700/30" />
                  Records Indexed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-[#EAE4D6] border border-stone-400/40" />
                  Check echs.gov.in
                </span>
              </div>
              <span className="font-bold text-brand-950">
                {hoveredMapSlug
                  ? `${
                      allStates.find((s) => s.slug === hoveredMapSlug)?.name ||
                      hoveredMapSlug
                    }: ${stateCounts.get(hoveredMapSlug) || 0}`
                  : `Filter: ${selectedStateName}`}
              </span>
            </div>
          </div>

          {/* Right: Spatial Facility Pins & Selected Pin Preview */}
          <div className="space-y-4">
            {activeMapFacility ? (
              <div className="rounded-3xl border-2 border-brand-900 bg-white p-6 shadow-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold ${
                      categoryMeta[activeMapFacility.facilityCategory]
                        .badgeClasses
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Selected Map Location &bull;{" "}
                    {categoryMeta[activeMapFacility.facilityCategory].label}
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    Source reviewed: {activeMapFacility.lastVerifiedDate}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  {activeMapFacility.verificationStatus}
                </p>

                <h3 className="font-serif text-xl font-bold text-brand-950">
                  {activeMapFacility.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  <strong>Address:</strong> {activeMapFacility.address}
                </p>

                <div className="flex flex-wrap gap-3 text-xs font-semibold text-brand-900">
                  {activeMapFacility.phone && (
                    <span>Tel: {activeMapFacility.phone}</span>
                  )}
                  {activeMapFacility.mobile && (
                    <span>Mob: {activeMapFacility.mobile}</span>
                  )}
                  {activeMapFacility.email && (
                    <span>Email: {activeMapFacility.email}</span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-brand-100">
                  <a
                    href={activeMapFacility.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glossy min-h-[42px] px-4 py-2 text-xs font-bold"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Directions in Google Maps</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveDialogFacility(activeMapFacility)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-brand-300 bg-white px-4 py-2 text-xs font-bold text-brand-950 hover:bg-brand-50"
                  >
                    <span>Full Facility Details</span>
                  </button>
                </div>
              </div>
            ) : (
              <EmptyStateCard
                stateName={selectedStateName}
                onReset={handleResetFilters}
              />
            )}

            {/* Clickable Location Pins List */}
            {filteredFacilities.length > 0 && (
              <div className="rounded-3xl border border-brand-200 bg-white p-4 shadow-sm max-h-[420px] overflow-y-auto divide-y divide-brand-100">
                {filteredFacilities.map((item) => {
                  const active = activeMapFacility?.id === item.id;
                  const meta = categoryMeta[item.facilityCategory];
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl p-3 transition-colors ${
                        active ? "bg-brand-50" : "hover:bg-brand-50/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setFocusedMapFacilityId(item.id)}
                        className="flex-1 text-left"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClasses}`}
                          >
                            {meta.shortLabel}
                          </span>
                          <span className="text-[11px] font-semibold text-muted">
                            {item.district}
                          </span>
                        </div>
                        <p className="mt-1 font-serif text-sm font-bold text-brand-950">
                          {item.name}
                        </p>
                      </button>

                      <a
                        href={item.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Directions to ${item.name}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brass-300 bg-brass-50 text-brass-900 hover:bg-brass-100"
                        aria-label={`Get directions to ${item.name}`}
                      >
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 5. TRANSPARENT DATA COVERAGE DISCLAIMER */}
      <div className="rounded-3xl border border-brand-200 bg-white p-6 text-xs sm:text-sm text-muted leading-relaxed">
        <div className="flex items-start gap-3">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-brass-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold text-brand-950">
              Official Directory Disclaimer &amp; National Search
            </p>
            <p className="mt-1">
              This is a limited directory of published ECHS records, not a complete or live national facility list. Contact details, empanelment, and covered specialties can change. Confirm the current record and applicable referral requirements on{" "}
              <a
                href="https://www.echs.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-800 underline"
              >
                echs.gov.in
              </a>{" "}
              or call the Central ECHS Toll-Free Helpline (<strong>1800-114-115</strong>).
            </p>
          </div>
        </div>
      </div>

      {/* 6. NATIVE <dialog> MODAL FOR FACILITY DETAILS */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94%] max-w-2xl rounded-3xl border border-brand-200 bg-white p-0 text-ink shadow-2xl"
      >
        {activeDialogFacility && (
          <div className="flex max-h-[88vh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-brand-100 px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-bold ${
                      categoryMeta[activeDialogFacility.facilityCategory]
                        .badgeClasses
                    }`}
                  >
                    {
                      categoryMeta[activeDialogFacility.facilityCategory]
                        .label
                    }
                  </span>
                  {activeDialogFacility.subType && (
                    <span className="text-xs font-bold text-brass-800">
                      {activeDialogFacility.subType}
                    </span>
                  )}
                </div>
                <h1
                  id={dialogTitleId}
                  className="mt-2 font-serif text-xl font-bold text-brand-950 sm:text-2xl"
                  style={{ fontSize: "clamp(1.25rem, 1.1rem + 0.7vw, 1.55rem)" }}
                >
                  {activeDialogFacility.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close facility details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-950 hover:bg-brand-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 space-y-5 text-sm">
              {/* Address & Contacts */}
              <div className="rounded-2xl border border-brand-200 bg-brand-50/50 p-4 space-y-2.5 text-xs sm:text-sm">
                <div>
                  <strong className="text-brand-950">State &amp; District:</strong>{" "}
                  {activeDialogFacility.district},{" "}
                  {activeDialogFacility.stateName}
                </div>
                <div>
                  <strong className="text-brand-950">Full Address:</strong>{" "}
                  {activeDialogFacility.address}
                </div>
                {activeDialogFacility.officerInCharge && (
                  <div>
                    <strong className="text-brand-950">
                      Officer In-Charge (OIC):
                    </strong>{" "}
                    {activeDialogFacility.officerInCharge}
                  </div>
                )}
                <div className="flex flex-wrap gap-4 pt-1">
                  <span>
                    <strong className="text-brand-950">Phone:</strong>{" "}
                    {activeDialogFacility.phone || "Not published"}
                  </span>
                  {activeDialogFacility.mobile && (
                    <span>
                      <strong className="text-brand-950">Mobile:</strong>{" "}
                      {activeDialogFacility.mobile}
                    </span>
                  )}
                  {activeDialogFacility.email && (
                    <span>
                      <strong className="text-brand-950">Email:</strong>{" "}
                      <a
                        href={`mailto:${activeDialogFacility.email}`}
                        className="font-bold text-brand-800 underline"
                      >
                        {activeDialogFacility.email}
                      </a>
                    </span>
                  )}
                </div>
              </div>

              {/* Referral & Published Specialties */}
              <div className="space-y-2">
                <h2 className="font-serif text-base font-bold text-brand-950">
                  {activeDialogFacility.facilityCategory ===
                  "empanelled-hospital"
                    ? "Published Empanelled Specialties & Referral Rule"
                    : "Published Facility Scope"}
                </h2>
                {activeDialogFacility.referralRequired && (
                  <p className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
                    Referral or pre-authorisation requirements depend on the treatment and current ECHS rules. Confirm requirements with your Parent Polyclinic before planned care; emergency rules differ.
                  </p>
                )}
                {activeDialogFacility.publishedSpecialties.length > 0 ? (
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {activeDialogFacility.publishedSpecialties.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-muted">
                    Specialty and service details are not fully compiled in this local directory. Verify current information with the official ECHS source.
                  </p>
                )}
                <p className="text-xs text-muted leading-relaxed">
                  {activeDialogFacility.specialtiesNote}
                </p>
              </div>

              {/* Source & Verification Metadata */}
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs text-muted space-y-1">
                <div>
                  <strong>Source Status:</strong>{" "}
                  {activeDialogFacility.verificationStatus}
                </div>
                <div>
                  <strong>Source Review Date:</strong>{" "}
                  {activeDialogFacility.lastVerifiedDate}
                </div>
                <div>
                  <strong>Official Source:</strong>{" "}
                  <a
                    href={activeDialogFacility.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand-800 underline"
                  >
                    {activeDialogFacility.sourceTitle}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 bg-brand-50/40 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap gap-2">
                <a
                  href={activeDialogFacility.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glossy min-h-[42px] px-4 py-2 text-xs font-bold"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Get Directions (Google Maps)</span>
                </a>
                <a
                  href={activeDialogFacility.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-4 py-2 text-xs font-bold text-brand-900 no-underline hover:bg-brand-50"
                >
                  <span>Official Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="min-h-[42px] rounded-xl border border-brand-200 bg-white px-4 py-2 text-xs font-bold text-brand-950 hover:bg-brand-50"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

function EmptyStateCard({
  stateName,
  onReset,
}: {
  stateName: string;
  onReset: () => void;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-brand-200 bg-white p-10 text-center space-y-4">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
        <HeartPulse className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-xl font-bold text-brand-950">
        No matching ECHS facilities found in our compiled dataset for {stateName}
      </h3>
      <p className="mx-auto max-w-lg text-xs sm:text-sm text-muted leading-relaxed">
        We strictly avoid inventing hospital records. Full polyclinic and empanelled hospital rosters for all Regional Centres can be searched directly on the official ECHS portal, or try resetting your filters.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-brand-300 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-900 hover:bg-brand-100"
        >
          Reset Filters
        </button>
        <a
          href="https://www.echs.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glossy min-h-[44px] px-5 py-2 text-xs font-bold"
        >
          <span>Search Official echs.gov.in</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
