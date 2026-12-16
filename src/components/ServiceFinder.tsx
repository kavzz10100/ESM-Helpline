"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { services } from "@/lib/services";
import ServiceCard from "./ServiceCard";
import HelpCard from "./HelpCard";

const categories = ["All", ...Array.from(new Set(services.map((s) => s.category)))];

export default function ServiceFinder() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  useEffect(() => { setQ(new URLSearchParams(window.location.search).get("q") ?? ""); }, []);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return services.filter((s) => (cat === "All" || s.category === cat) && (!t || [s.title, s.shortTitle, s.summary, s.category, ...s.keywords].join(" ").toLowerCase().includes(t)));
  }, [q, cat]);

  return (
    <div>
      {/* Filter and search toolbar */}
      <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
          <div>
            <label htmlFor="finder" className="label">Search Ex-Servicemen Services</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4B574E]" aria-hidden="true" />
              <input id="finder" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. SPARSH, life certificate, ECHS, family pension..." className="input pl-12 pr-10" />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  aria-label="Clear service search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#4B574E] hover:bg-[#F5F4EC] hover:text-[#183D2B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.9375rem] font-semibold leading-normal transition-colors ${cat === c ? "border-[#183D2B] bg-[#183D2B] text-white" : "border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B] hover:border-[#D8BC72] hover:bg-white"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-base text-[#4B574E]" aria-live="polite">
        {results.length === 0
          ? <>No service matches your search. <Link href="/contact" className="font-semibold text-[#183D2B] underline">Contact us</Link> and we will point you in the right direction.</>
          : `Showing ${results.length} of ${services.length} services`}
      </p>
      <h2 className="sr-only">Available Ex-Servicemen Welfare Services</h2>
      <ul className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {results.map((s) => <ServiceCard key={s.slug} s={s} />)}
        <HelpCard />
      </ul>
    </div>
  );
}
