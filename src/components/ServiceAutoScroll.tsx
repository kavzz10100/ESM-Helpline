"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { services } from "@/lib/services";
import ServiceCard from "@/components/ServiceCard";

export default function ServiceAutoScroll() {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-50"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          {paused ? "Play services" : "Pause services"}
        </button>
      </div>
      <div
        className="services-marquee overflow-hidden"
        role="region"
        aria-label="Automatically scrolling welfare services"
      >
        <div className="services-marquee-track" data-paused={paused}>
          {[false, true].map((isDuplicate) => (
            <ul
              key={String(isDuplicate)}
              aria-hidden={isDuplicate || undefined}
              inert={isDuplicate || undefined}
              className="flex shrink-0 gap-5 pr-5"
            >
              {services.map((service, index) => (
                <ServiceCard
                  key={service.slug}
                  s={service}
                  priority={!isDuplicate && index < 2}
                  className="w-[min(84vw,24rem)] shrink-0"
                />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
