"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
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
    return services.filter((s) => (cat === "All" || s.category === cat) && (!t || [s.title, s.summary, ...s.keywords].join(" ").toLowerCase().includes(t)));
  }, [q, cat]);

  return (
    <div>
      {/* Toolbar sits on top of the banner edge (see services page) */}
      <div className="relative z-10 -mt-12 rounded-2xl border border-brand-100 bg-white p-5 shadow-lift sm:-mt-14 sm:p-6 lg:-mt-16">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
          <div>
            <label htmlFor="finder" className="label">What do you need help with?</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input id="finder" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. life certificate" className="input pl-12" />
            </div>
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`min-h-[44px] rounded-full border-2 px-4 text-[0.9375rem] font-semibold transition-colors ${cat === c ? "border-brand-800 bg-brand-800 text-white" : "border-brand-200 bg-white text-brand-800 hover:border-brand-600"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-base text-muted" aria-live="polite">
        {results.length === 0
          ? <>No service matches your search. <Link href="/contact" className="font-semibold text-ink underline">Contact us</Link> and we will point you in the right direction.</>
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
