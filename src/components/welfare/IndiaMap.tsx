"use client";

import { useState, useMemo } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { MapPin, ExternalLink, ArrowRight, ShieldCheck, Building2 } from "lucide-react";
import { indiaStatePaths } from "@/lib/indiaStatePaths";
import type { StateWelfareRecord } from "@/lib/welfareData";

interface IndiaMapProps {
  states: StateWelfareRecord[];
  selectedSlug?: string;
  onSelectState?: (slug: string) => void;
  interactive?: boolean; // if true, clicking navigates or calls onSelectState
}

const mapPalette = [
  "#E8EDDF", "#F2EBE4", "#DFE9ED", "#EFEBD9", "#E3ECE2", "#EDE1E1",
  "#DFEAE6", "#ECE5D8", "#E1E5F0", "#EEE6D8", "#E4ECE0", "#EDE1E9",
];

export function IndiaMap({
  states,
  selectedSlug,
  onSelectState,
  interactive = true,
}: IndiaMapProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  // Map slug lookup
  const stateBySlug = useMemo(() => {
    const map = new Map<string, StateWelfareRecord>();
    for (const st of states) {
      map.set(st.slug, st);
      if (st.slug === "andaman-and-nicobar-islands") {
        map.set("andaman-and-nicobar", st);
      }
    }
    return map;
  }, [states]);

  const activeStateRecord = useMemo(() => {
    const slug = hoveredSlug || selectedSlug;
    if (!slug) return null;
    return stateBySlug.get(slug) || null;
  }, [hoveredSlug, selectedSlug, stateBySlug]);

  const handleStateClick = (slug: string) => {
    const normSlug = slug === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : slug;
    if (onSelectState) {
      onSelectState(normSlug);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-brand-200/80 bg-[#FAF8F5] p-5 shadow-sm sm:p-6">
      {/* Map Header Bar */}
      <div className="flex flex-col gap-2 border-b border-brand-200/60 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brass-100 text-brass-800">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-950 sm:text-base">
              Interactive Sovereign India Map
            </h3>
            <p className="text-xs text-muted">
              Click any State or Union Territory to view RSB &amp; District Sainik Offices
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            28 States &bull; 8 UTs
          </span>
        </div>
      </div>

      {/* SVG Map Container */}
      <div className="relative mt-4 flex min-h-[380px] items-center justify-center sm:min-h-[500px]">
        <svg
          viewBox="0 20 650 650"
          role="group"
          aria-label="Interactive Map of India covering all 28 States and 8 Union Territories"
          className="h-full max-h-[540px] w-full overflow-visible select-none"
        >
          {indiaStatePaths.map((st, index) => {
            const rawSlug = st.slug;
            const normSlug = rawSlug === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : rawSlug;
            const isSelected = selectedSlug === normSlug || selectedSlug === rawSlug;
            const isHovered = hoveredSlug === rawSlug || hoveredSlug === normSlug;
            const stateData = stateBySlug.get(rawSlug);

            const handleKeyDown = (e: KeyboardEvent<SVGPathElement>) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleStateClick(normSlug);
              }
            };

            return (
              <path
                key={rawSlug}
                d={st.d}
                onClick={() => handleStateClick(normSlug)}
                onMouseEnter={() => setHoveredSlug(rawSlug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(rawSlug)}
                onBlur={() => setHoveredSlug(null)}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                role="button"
                aria-label={`Explore welfare schemes and Sainik offices in ${st.name}`}
                aria-pressed={isSelected}
                className="cursor-pointer outline-none transition-all duration-150 focus-visible:stroke-brand-950 focus-visible:stroke-[2.5]"
                fill={
                  isSelected
                    ? "#1B3B2B" // Deep Forest Green for selected
                    : isHovered
                    ? "#C28E26" // Brass Gold for hover
                    : mapPalette[index % mapPalette.length]
                }
                stroke={isSelected ? "#C28E26" : isHovered ? "#8C6215" : "#FFFFFF"}
                strokeWidth={isSelected ? "2.5" : isHovered ? "2.2" : "1.2"}
                strokeLinejoin="round"
              >
                <title>{st.name} ({stateData?.districts.length || 0} Districts)</title>
              </path>
            );
          })}
        </svg>

        {/* Live Floating Info Card (Bottom Center / Left) */}
        <div
          aria-live="polite"
          className="absolute bottom-2 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-xs rounded-2xl border border-brand-200/90 bg-white/95 p-3.5 shadow-lg backdrop-blur-md"
        >
          {activeStateRecord ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif text-sm font-bold text-brand-950">
                  {activeStateRecord.name}
                </span>
                <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-900">
                  {activeStateRecord.category}
                </span>
              </div>
              {activeStateRecord.nativeName && (
                <p className="text-[11px] text-brass-700 font-medium">
                  {activeStateRecord.nativeName}
                </p>
              )}
              <div className="mt-2 flex items-center justify-between border-t border-brand-100 pt-2 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Building2 className="h-3 w-3 text-brass-700" />
                  <strong>{activeStateRecord.districts.length}</strong> Districts
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                  <strong>{activeStateRecord.schemes.length}</strong> Schemes
                </span>
              </div>
              <div className="mt-2.5">
                <Link
                  href={`/welfare/${activeStateRecord.slug}`}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  <span>View State Directory</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center text-xs text-muted">
              Hover over or tap any state to inspect ZSWOs &amp; welfare grants
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
