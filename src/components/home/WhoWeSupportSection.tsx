"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import { SITE_NAME } from "@/lib/site";

interface SupportCategory {
  id: string;
  title: string;
  authorityBadge: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  description: string;
  eligibilityScope: string;
  emblemImage: string;
}

const SUPPORT_CATEGORIES: SupportCategory[] = [
  {
    id: "army",
    title: "Indian Army Veterans",
    authorityBadge: "MoD · Armed Forces ESM",
    image: "/army.webp",
    imageAlt: "Indian Army soldiers marching in formation representing Indian Army Ex-Servicemen",
    imagePosition: "center 30%",
    description:
      "Guidance for retired JCOs, Jawans, Officers, Veer Naris, and families on SPARSH PPOs, Record Office documentation, DLC, and KSB schemes.",
    eligibilityScope: "MoD ESM Status: Eligible for SPARSH, ECHS & Sainik Boards (subject to official rules).",
    emblemImage: "/emblems/army.webp",
  },
  {
    id: "navy",
    title: "Indian Navy Veterans",
    authorityBadge: "MoD · Armed Forces ESM",
    image: "/navy.webp",
    imageAlt: "Indian Navy frontline warship representing Indian Naval Veterans and families",
    imagePosition: "center 40%",
    description:
      "Step-by-step documentation support for Naval pensioners and Next of Kin covering NAVPEN / SPARSH records, life certificates, and ECHS.",
    eligibilityScope: "MoD ESM Status: Eligible for SPARSH, ECHS & Sainik Boards (subject to official rules).",
    emblemImage: "/emblems/navy.webp",
  },
  {
    id: "air-force",
    title: "Indian Air Force Veterans",
    authorityBadge: "MoD · Armed Forces ESM",
    image: "/AirForce.webp",
    imageAlt: "Indian Air Force fighter aircraft formation representing IAF Air Warriors and veterans",
    imagePosition: "center 35%",
    description:
      "Assistance for retired Air Warriors, spouses, and dependents on Air Force Record Office (DAV/AFRO) paperwork, family pension, and NOK updates.",
    eligibilityScope: "MoD ESM Status: Eligible for SPARSH, ECHS & Sainik Boards (subject to official rules).",
    emblemImage: "/emblems/airforce.webp",
  },
  {
    id: "capf",
    title: "CAPF & Other Eligible Uniformed Services (incl. CRPF)",
    authorityBadge: "MHA · Ex-CAPF / Paramilitary",
    image: "/capf.webp",
    imageAlt: "Indian CAPF and CRPF uniformed personnel standing in ceremonial courtyard",
    imagePosition: "center 20%",
    description:
      "Dedicated guidance for CRPF, BSF, CISF, ITBP, SSB & Assam Rifles personnel and families on welfare portals, Ayushman CAPF, and state boards.",
    eligibilityScope: "CAPF-Specific Rules: Governed by MHA / WARB & state Ex-CAPF schemes (separate from MoD ECHS).",
    emblemImage: "/emblems/capf.webp",
  },
];

export default function WhoWeSupportSection() {
  return (
    <section
      id="who-we-support"
      aria-labelledby="who-we-support-heading"
      className="border-b border-[#183D2B]/15 bg-[#FFFFFF] py-14 sm:py-16 lg:py-20"
    >
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-[#183D2B]/20 bg-[#F7F8F2] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
              Service Branches &amp; Community Scope
            </span>
            <h2
              id="who-we-support-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl"
            >
              Who We Support
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B574E]">
              {SITE_NAME} assists retired personnel, serving veterans transitioning out, Veer
              Naris, and Next of Kin across India&apos;s defence forces and central paramilitary
              services with plain-language documentation clarity.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/eligibility-checker"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#183D2B] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#10291D]"
            >
              <span>Check Branch Eligibility</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* 4 Equal-Height Responsive Cards */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORT_CATEGORIES.map((cat) => {
            const isCapf = cat.id === "capf";
            return (
              <StaggerItem key={cat.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#183D2B]/15 bg-[#F7F8F2] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5B66A] hover:bg-white hover:shadow-card">
                  {/* Photo Header with Gentle Hover Zoom */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10291D]">
                    <Image
                      src={cat.image}
                      alt={cat.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      style={{ objectPosition: cat.imagePosition }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10291D]/75 via-transparent to-transparent"
                    />
                    <span
                      className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${
                        isCapf
                          ? "border-[#E6CB84]/60 bg-[#183D2B]/90 text-[#E6CB84]"
                          : "border-white/25 bg-[#10291D]/85 text-white"
                      }`}
                    >
                      {cat.authorityBadge}
                    </span>
                  </div>

                  {/* Overlapping Service Emblem Badge */}
                  <div className="relative flex flex-1 flex-col px-5 pb-5 pt-9">
                    <div className="absolute -top-7 left-5 h-14 w-14 overflow-hidden rounded-full bg-white p-1 shadow-md ring-2 ring-[#D5B66A]/65">
                      <Image
                        src={cat.emblemImage}
                        alt={`${cat.title} emblem`}
                        width={56}
                        height={56}
                        sizes="56px"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <h3 className="font-heading text-lg font-extrabold leading-snug text-[#183D2B]">
                      {cat.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B574E]">
                      {cat.description}
                    </p>

                    <div
                      className={`mt-4 rounded-xl border p-3 text-xs leading-relaxed ${
                        isCapf
                          ? "border-[#D5B66A]/65 bg-[#FAF6EB] text-[#5C4514]"
                          : "border-[#183D2B]/15 bg-white text-[#202A24]"
                      }`}
                    >
                      {cat.eligibilityScope}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Explicit Distinction Notice: MoD ESM vs MHA CAPF */}
        <Reveal delay={0.14}>
          <div className="mt-8 rounded-2xl border border-[#D5B66A]/60 bg-[#F7F8F2] p-5 sm:p-6">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#7A5D1E]">
              Important Eligibility Distinction
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#202A24]">
              <strong>Indian Army, Navy, and Air Force Ex-Servicemen (ESM)</strong> come under the{" "}
              <span className="font-semibold text-[#183D2B]">Ministry of Defence (DESW / KSB)</span>{" "}
              and are governed by SPARSH, PCDA pensions, ECHS healthcare, and Rajya/Zila Sainik
              Board schemes.{" "}
              <strong>CAPF personnel (CRPF, BSF, CISF, ITBP, SSB) and Assam Rifles</strong> come
              under the{" "}
              <span className="font-semibold text-[#183D2B]">
                Ministry of Home Affairs (WARB / Ayushman CAPF)
              </span>{" "}
              with separate pension and welfare rules—state &ldquo;Ex-CAPF&rdquo; benefits differ
              from Defence ESM entitlements unless notified separately by the respective authority.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
