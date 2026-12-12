import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, LockKeyhole, ShieldCheck } from "lucide-react";

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    text: "Independent Veteran Guidance",
  },
  {
    icon: LockKeyhole,
    text: "Zero Bank / OTP Details Requested",
  },
  {
    icon: Compass,
    text: "36 States & UTs Directory",
  },
];

export default function HeroSection() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[calc(100dvh-4.5rem)] w-full items-end overflow-hidden border-b border-[#D5B66A]/25 bg-[#183D2B] text-white sm:min-h-[calc(100dvh-5rem)] sm:items-center"
    >
      {/* Full-bleed edge-to-edge photography */}
      <Image
        src="/herobanner.png"
        alt="Indian Armed Forces personnel and veterans supported by ESM Helpline Polur guidance and welfare services"
        fill
        priority
        fetchPriority="high"
        quality={75}
        sizes="100vw"
        className="-z-20 object-cover object-[68%_15%] sm:object-[72%_18%]"
      />

      {/* Single directional light forest-green gradient overlay matching PageHero */}
      <div
        aria-hidden="true"
        className="page-hero-overlay page-hero-overlay--home pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-x w-full pb-8 pt-10 sm:py-12 lg:py-16">
        <div className="max-w-2xl text-left">
          <span className="inline-flex items-center rounded-full border border-[#D5B66A]/70 bg-[#10291D]/55 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#D5B66A] backdrop-blur-xs sm:text-[11px] sm:tracking-[0.16em]">
            Indian Ex-Servicemen Welfare &amp; Documentation Portal
          </span>

          <h1
            id={headingId}
            className="mt-4 hero-title font-heading font-extrabold leading-[1.08] tracking-tight text-white page-hero-text-shadow"
          >
            Your Service Deserves{" "}
            <span className="text-[#D5B66A]">a Lifetime of Support.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-lg page-hero-text-shadow">
            Clear pension guidance, central and state welfare scheme navigation, record-office
            documentation checklists, and dedicated support for Army, Navy, Air Force, and CAPF
            veterans, Veer Naris, and families.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/request"
              className="btn btn-brass w-full px-6 py-3.5 text-sm font-bold shadow-md shadow-black/20 sm:w-auto sm:text-base"
            >
              Request Assistance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="btn w-full border border-white/40 bg-[#10291D]/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:border-[#D5B66A] hover:bg-[#10291D]/75 sm:w-auto sm:text-base"
            >
              Explore Services
            </Link>
          </div>

          <ul className="mt-6 inline-flex w-full max-w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/15 bg-[#10291D]/60 px-4 py-3 text-xs font-medium text-white/95 backdrop-blur-xs sm:w-auto sm:gap-x-5">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="inline-flex items-center gap-1.5">
                  <Icon className="h-4 w-4 shrink-0 text-[#D5B66A]" aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
