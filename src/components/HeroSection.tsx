"use client";

import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import ServicesMarquee from "@/components/ServicesMarquee";
import { SITE_NAME } from "@/lib/site";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const headingId = useId();
  const { t } = useLanguage();

  const supportedForces = [
    t.hero.forces.army,
    t.hero.forces.navy,
    t.hero.forces.airForce,
    t.hero.forces.capf,
  ];

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[calc(100svh-84px)] w-full flex-col justify-between overflow-hidden border-b border-[#D8BC72]/40 bg-[#183D2B] text-white sm:min-h-[calc(100svh-96px)]"
    >
      {/* Full-bleed edge-to-edge photography — crisp and unblurred */}
      <Image
        src="/herobanner.webp"
        alt={`Indian Armed Forces personnel and veterans supported by ${SITE_NAME} pension and welfare guidance`}
        fill
        priority
        fetchPriority="high"
        quality={82}
        sizes="100vw"
        className="-z-20 object-cover object-[74%_15%] sm:object-[78%_16%]"
      />

      {/* Smooth dark-green gradient scrim (no card box around hero text) */}
      <div
        aria-hidden="true"
        className="hero-glass-gradient page-hero-overlay--home pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-x flex flex-1 items-center py-5 sm:py-6">
        <div className="max-w-xl text-left lg:max-w-2xl">
          {/* Eyebrow Badge */}
          <span
            data-no-translate
            className="inline-flex items-center rounded-full border border-[#D8BC72]/50 bg-[#10291D]/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]"
          >
            {t.hero.eyebrow}
          </span>

          {/* Main Display Heading */}
          <h1
            id={headingId}
            data-no-translate
            className="mt-3 hero-title font-heading font-extrabold leading-[1.16] tracking-tight text-white page-hero-text-shadow"
          >
            {t.hero.title}
          </h1>

          {/* Gold Sub-tagline */}
          <p
            data-no-translate
            className="mt-2.5 font-heading text-base font-bold text-[#D8BC72] sm:text-lg page-hero-text-shadow"
          >
            {t.hero.subTagline}
          </p>

          {/* Concise Description */}
          <p
            data-no-translate
            className="mt-2 max-w-xl text-sm leading-relaxed text-[#F5F4EC]/95 sm:text-[15px] page-hero-text-shadow"
          >
            {t.hero.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/request"
              className="btn btn-brass w-full px-6 py-2.5 text-sm font-bold shadow-md shadow-black/25 sm:w-auto"
            >
              <span data-no-translate>{t.hero.primaryCta}</span>
            </Link>
            <Link
              href="/services"
              className="nav-link-glass inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-white/35 bg-[#183D2B]/80 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#294C38] hover:text-[#D8BC72] sm:w-auto"
            >
              <span data-no-translate>{t.hero.secondaryCta}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          {/* Service Branch Pills */}
          <div className="mt-5 border-t border-white/20 pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#who-we-support"
                data-no-translate
                className="mr-0.5 text-xs font-bold text-[#D8BC72] no-underline hover:underline page-hero-text-shadow"
              >
                {t.hero.supporting}
              </a>
              {supportedForces.map((force) => (
                <span
                  key={force}
                  data-no-translate
                  className="inline-flex items-center rounded-md border border-white/20 bg-[#10291D]/75 px-2.5 py-1 text-[11px] font-semibold text-white/95"
                >
                  {force}
                </span>
              ))}
            </div>

            {/* Clean Checkmark Trust Row */}
            <ul className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#F5F4EC]/90 page-hero-text-shadow">
              {t.hero.trustHighlights.map((item) => (
                <li key={item} data-no-translate className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" className="font-bold text-[#D8BC72]">
                    &#10003;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Edge Services Marquee — always visible on the first screen */}
      <ServicesMarquee />
    </section>
  );
}
