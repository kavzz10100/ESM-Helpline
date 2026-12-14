import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import ServicesMarquee from "@/components/ServicesMarquee";
import { SITE_NAME } from "@/lib/site";

const TRUST_HIGHLIGHTS = [
  "Independent Veteran Guidance",
  "Zero Bank / OTP Details Requested",
  "36 States & UTs Directory",
];

export default function HeroSection() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[calc(100svh-92px)] w-full flex-col justify-between overflow-hidden border-b border-[#D5B66A]/35 bg-[#183D2B] text-white sm:min-h-[calc(100svh-108px)]"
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
        className="-z-20 object-cover object-[74%_15%] sm:object-[76%_16%]"
      />

      {/* Smooth dark-green gradient scrim (no card box around hero text) */}
      <div
        aria-hidden="true"
        className="hero-glass-gradient page-hero-overlay--home pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-x flex flex-1 items-center py-4 sm:py-6">
        <div className="max-w-xl text-left">
          <span className="inline-flex items-center rounded-full border border-[#D5B66A]/50 bg-[#10291D]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
            Indian Veteran Welfare Portal
          </span>

          <h1
            id={headingId}
            className="mt-3 hero-title font-heading font-extrabold leading-[1.12] tracking-tight text-white page-hero-text-shadow"
          >
            Ex-Servicemen Pension &amp; Welfare Guidance, Backed by a Veteran
          </h1>

          <p className="mt-2 font-heading text-base font-bold text-[#E6CB84] sm:text-lg page-hero-text-shadow">
            Your Service Deserves a Lifetime of Support.
          </p>

          <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/95 sm:text-[15px] page-hero-text-shadow">
            SPARSH pension help, Digital Life Certificates, Veer Nari family
            pension, ECHS cards, and State Sainik Board directories.
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/request"
              className="btn btn-brass w-full px-5 py-2.5 text-sm font-bold shadow-md shadow-black/20 sm:w-auto"
            >
              Request Assistance
            </Link>
            <Link
              href="/services"
              className="nav-link-glass inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] border border-white/30 bg-[#10291D]/45 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 hover:text-[#E6CB84] sm:w-auto"
            >
              Explore Services
            </Link>
          </div>

          {/* Compact Service Identity Strip */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/25 pt-3 text-xs font-semibold text-white/95 page-hero-text-shadow">
            <a href="#who-we-support" className="text-[#E6CB84] no-underline hover:underline">
              Supporting:
            </a>
            <span>Indian Army</span>
            <span aria-hidden="true" className="text-[#E6CB84]">&bull;</span>
            <span>Indian Navy</span>
            <span aria-hidden="true" className="text-[#E6CB84]">&bull;</span>
            <span>Indian Air Force</span>
            <span aria-hidden="true" className="text-[#E6CB84]">&bull;</span>
            <span>CAPF / CRPF</span>
          </div>

          <ul className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-white/85 page-hero-text-shadow">
            {TRUST_HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="text-[#E6CB84]">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Edge Services Marquee — always visible on the first screen */}
      <ServicesMarquee />
    </section>
  );
}
