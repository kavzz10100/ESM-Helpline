
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Briefcase,
  Newspaper,
} from "lucide-react";

import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motionTokens";

/* =========================================================
   TYPES
========================================================= */

type ServiceCategory = "all" | "pension" | "family" | "echs";

interface CoreServiceItem {
  code: string;
  title: string;
  categoryLabel: string;
  category: Exclude<ServiceCategory, "all">;
  authority: string;
  description: string;
  keyDocs: string[];
  href: string;
  cta: string;
  featured?: boolean;
}

/* =========================================================
   CORE SERVICES
========================================================= */

const CORE_SERVICES: CoreServiceItem[] = [
  {
    code: "01",
    title: "Pension Assistance",
    categoryLabel: "SPARSH & PPO Guidance",
    category: "pension",
    authority: "PCDA (P) / SPARSH Portal",
    description:
      "Structured walkthroughs for SPARSH portal login, PPO verification, pension discrepancy documentation, and CPGRAMS grievance filing.",
    keyDocs: ["e-PPO / Corrigendum PPO", "Discharge Book", "Bank Passbook"],
    href: "/services",
    cta: "Explore pension guides",
    featured: true,
  },
  {
    code: "02",
    title: "Life Certificate",
    categoryLabel: "Jeevan Pramaan / DLC",
    category: "pension",
    authority: "Jeevan Pramaan / PDA Bank",
    description:
      "Step-by-step instructions for annual Digital Life Certificate submission via Aadhaar Face RD, biometric centres, or pension disbursing banks.",
    keyDocs: ["PPO Number", "Aadhaar-linked Mobile", "Bank Account Details"],
    href: "/services/life-certificate",
    cta: "View DLC guide",
  },
  {
    code: "03",
    title: "Death Report",
    categoryLabel: "Intimation & Records",
    category: "family",
    authority: "Record Office / ZSB / SPARSH",
    description:
      "Clear checklist for timely death intimation to Record Offices, SPARSH / PDAs, Zila Sainik Boards, and pension suspension compliance.",
    keyDocs: ["Death Certificate", "Discharge Book", "Last PPO Copy"],
    href: "/services/death-report",
    cta: "View death report steps",
  },
  {
    code: "04",
    title: "Family Pension",
    categoryLabel: "Veer Nari & NOK Support",
    category: "family",
    authority: "Record Office / PCDA (P)",
    description:
      "Compassionate documentation support for ordinary, special, and liberalised family pension claims for spouses, dependent parents, and children.",
    keyDocs: ["Part II Order", "Joint Bank Account", "NOK Identity Proof"],
    href: "/services/initiate-family-pension",
    cta: "Start family pension guide",
  },
  {
    code: "05",
    title: "NOK Name / DOB Correction",
    categoryLabel: "Part II Order & Records",
    category: "family",
    authority: "Concerned Record Office",
    description:
      "Prepare accurate affidavits, service discharge extracts, and Aadhaar alignment records before applying for Next of Kin corrections.",
    keyDocs: ["Service Sheet Extract", "Birth / Matric Certificate", "Gazette / Affidavit"],
    href: "/services/name-dob-correction-nok",
    cta: "View correction guide",
  },
  {
    code: "06",
    title: "ECHS Card Assistance",
    categoryLabel: "64KB Smart Card",
    category: "echs",
    authority: "Central Organisation ECHS",
    description:
      "Complete guidance on new 64KB ECHS smart card applications, dependant additions, temporary slips, and polyclinic card collection.",
    keyDocs: ["Discharge Certificate", "PPO Copy", "Dependent Proof"],
    href: "/services/echs-card",
    cta: "View ECHS card steps",
  },
];

const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Pathways (06)" },
  { id: "pension", label: "Pension & DLC" },
  { id: "family", label: "Family & Records" },
  { id: "echs", label: "ECHS Smart Card" },
];

/* =========================================================
   WELFARE TOOLS
========================================================= */

const WELFARE_TOOLS = [
  {
    tag: "36 States & UTs",
    title: "State-Wise Welfare Directory",
    image: "/images/welfare/state-directory.jpg",
    description:
      "Find Rajya Sainik Board portals, Zila Sainik Welfare Offices, and official state welfare resource links arranged state by state.",
    href: "/welfare",
    cta: "Browse state directory",
    icon: MapPin,
  },
  {
    tag: "Self-Check Tool",
    title: "Welfare Eligibility Checker",
    image: "/images/welfare/eligibility.jpg",
    description:
      "Answer a few structured questions on service category and status to discover relevant Central and State guidance avenues.",
    href: "/eligibility-checker",
    cta: "Check eligibility",
    icon: Compass,
  },
  {
    tag: "Editorial Reference",
    title: "Central & State Welfare Guides",
    image: "/images/welfare/welfare-guides.jpg",
    description:
      "Read structured walkthroughs covering Kendriya Sainik Board and Rajya Sainik Board documentation requirements before applying.",
    href: "/blog/central-state-ex-servicemen-welfare-schemes",
    cta: "Read welfare guide",
    icon: Building2,
  },
  {
    tag: "Paperwork Prep",
    title: "Document Checklist Builder",
    image: "/images/welfare/document-checklist.jpg",
    description:
      "Generate a tailored document checklist for pension, family pension, ECHS, or record correction prior to your office visit.",
    href: "/document-checklist",
    cta: "Build checklist",
    icon: ClipboardCheck,
  },
  {
    tag: "Medical Network",
    title: "ECHS Polyclinic Locator",
    image: "/images/welfare/echs.jpg",
    description:
      "Search regional Ex-Servicemen Contributory Health Scheme polyclinics and healthcare facilities across states and districts.",
    href: "/echs-locator",
    cta: "Locate polyclinics",
    icon: Stethoscope,
  },
  {
    tag: "Circulars & Careers",
    title: "Updates & Veteran Jobs",
    image: "/images/welfare/veteran-jobs.jpg",
    description:
      "Follow verified defence welfare updates alongside public-sector, banking, security, and corporate roles for ex-servicemen.",
    href: "/veteran-jobs",
    cta: "Explore veteran jobs",
    icon: Briefcase,
  },
] as const;

/* =========================================================
   PROCESS STEPS
========================================================= */

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Identify Your Need",
    description:
      "Select the relevant service guide or welfare tool for pension, DLC, family pension, NOK records, or ECHS assistance.",
  },
  {
    step: "02",
    title: "Organise Documents",
    description:
      "Verify required copies such as Discharge Book, PPO, Aadhaar, and bank details using our structured checklist.",
  },
  {
    step: "03",
    title: "Submit or Use Official Portal",
    description:
      "Follow official SPARSH, KSB, or ECHS portal links directly, or file an assistance request for step-by-step guidance.",
  },
  {
    step: "04",
    title: "Track & Follow Through",
    description:
      "Check status updates on your submitted request reference and complete record-office or ZSB follow-ups with clarity.",
  },
] as const;

/* =========================================================
   WHY CHOOSE US
========================================================= */

const WHY_US_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Independent & Transparent",
    description:
      "ESM Helpline is an independent information and documentation support initiative, clearly unaffiliated with MoD, DESW, PCDA, or SPARSH.",
  },
  {
    icon: LockKeyhole,
    title: "Strict Credential Safety",
    description:
      "We never request bank passwords, PINs, ATM cards, or one-time passwords (OTPs) under any circumstance.",
  },
  {
    icon: CheckCircle2,
    title: "Verified Official Links",
    description:
      "Every guide connects directly to official government domains such as sparsh.defencepension.gov.in, ksb.gov.in, and echs.gov.in.",
  },
  {
    icon: Newspaper,
    title: "Plain-Language Documentation",
    description:
      "Designed for senior veterans, Veer Naris, and Next of Kin so paperwork requirements are clear before any visit or submission.",
  },
] as const;

/* =========================================================
   1. SERVICES GRID SECTION
========================================================= */

export function ServicesGridSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("all");

  const filteredServices = useMemo(() => {
    if (selectedCategory === "all") return CORE_SERVICES;

    return CORE_SERVICES.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const flagshipService =
    selectedCategory === "all"
      ? filteredServices.find((item) => item.featured)
      : undefined;

  const pathwayServices = flagshipService
    ? filteredServices.filter((item) => !item.featured)
    : filteredServices;

  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="relative overflow-hidden border-b border-[#183D2B]/12 bg-[#F7F8F2] py-10 sm:py-12 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#D5B66A]/12 blur-3xl"
      />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-5 border-b border-[#183D2B]/12 pb-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-block rounded-full border border-[#D5B66A]/65 bg-white/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#183D2B] backdrop-blur-md">
              Core Assistance Services
            </span>

            <h2
              id="services-overview-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
            >
              Structured Guidance for{" "}
              <span className="text-[#7A5D1E]">
                Every Post-Service Milestone
              </span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#526056]">
              Essential documentation pathways for defence pensioners,
              spouses, and families — organised clearly with prerequisites,
              steps, and official links.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
            <Link
              href="/document-checklist"
              className="inline-flex items-center rounded-xl border border-[#183D2B]/20 bg-white/80 px-4 py-2.5 text-sm font-bold text-[#183D2B] no-underline backdrop-blur-md transition-all duration-200 hover:border-[#183D2B] hover:bg-white"
            >
              Document Checklist
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center rounded-xl bg-[#183D2B] px-4 py-2.5 text-sm font-bold text-white no-underline shadow-sm transition-all duration-200 hover:bg-[#10291D]"
            >
              View All Service Guides ↗
            </Link>
          </Reveal>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter core service milestones"
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {SERVICE_FILTERS.map((tab) => {
            const active = selectedCategory === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-sm ${active
                  ? "bg-[#183D2B] text-white shadow-sm ring-1 ring-[#D5B66A]/50"
                  : "border border-[#183D2B]/15 bg-white/75 text-[#202A24] backdrop-blur-xs hover:border-[#183D2B]/40 hover:bg-white"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Pension Service */}
        {flagshipService && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="mt-6"
          >
            <Link
              href={flagshipService.href}
              className="group relative block overflow-hidden rounded-2xl border border-[#D5B66A]/45 bg-gradient-to-br from-[#183D2B] via-[#133122] to-[#0D2218] p-6 text-white no-underline shadow-[0_18px_40px_-16px_rgba(16,41,29,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D5B66A] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D5B66A]/15 blur-2xl"
              />

              <div className="relative grid gap-5 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#D5B66A]">
                      PATHWAY {flagshipService.code}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-[#D5B66A]/60" />

                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F8F2]/80">
                      {flagshipService.categoryLabel}
                    </span>

                    <span className="rounded-full border border-[#D5B66A]/35 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-[#E8CF8E] backdrop-blur-xs">
                      {flagshipService.authority}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {flagshipService.title}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F7F8F2]/85 sm:text-base">
                    {flagshipService.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5B66A]">
                      Key Records:
                    </span>

                    {flagshipService.keyDocs.map((doc) => (
                      <span
                        key={doc}
                        className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-[#F7F8F2]/90 backdrop-blur-xs"
                      >
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  <span className="btn btn-brass inline-flex items-center px-5 py-3 text-sm font-bold">
                    {flagshipService.cta} ↗
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Service Cards */}
        <StaggerGrid
          className={`grid gap-5 md:grid-cols-2 lg:grid-cols-3 ${flagshipService ? "mt-5" : "mt-6"
            }`}
        >
          {pathwayServices.map((service) => (
            <StaggerItem key={service.code}>
              <Link
                href={service.href}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#183D2B]/14 bg-white/85 p-6 no-underline shadow-[0_8px_24px_-12px_rgba(16,41,29,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#7A5D1E]/55 hover:bg-white hover:shadow-card"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#183D2B] to-[#D5B66A] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#183D2B]/10 pb-3.5">
                    <span className="font-mono text-2xl font-extrabold tracking-tight text-[#183D2B]/30 transition-colors duration-200 group-hover:text-[#7A5D1E]">
                      {service.code}
                    </span>

                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5D1E]">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#183D2B] transition-colors group-hover:text-[#10291D]">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-[#68736A]">
                    Authority: {service.authority}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#48554C]">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.keyDocs.map((doc) => (
                      <span
                        key={doc}
                        className="rounded-md border border-[#183D2B]/10 bg-[#F7F8F2] px-2.5 py-1 text-[11px] font-semibold text-[#202A24]"
                      >
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#183D2B]/10 pt-4 text-sm font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                  <span>{service.cta}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

/* =========================================================
   2. WELFARE SCHEMES SECTION
========================================================= */

export function WelfareSchemesSection() {
  return (
    <section
      aria-labelledby="welfare-schemes-heading"
      className="border-b border-[#183D2B]/12 bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#D5B66A]/65 bg-[#F7F8F2] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
              Welfare Schemes &amp; Self-Service Tools
            </span>

            <h2
              id="welfare-schemes-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl lg:text-[2.6rem]"
            >
              Navigate Central &amp; State Welfare Avenues With Clarity
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#526056] sm:text-lg">
              Explore welfare directories, eligibility guidance, document
              preparation tools, ECHS facilities, and veteran updates —
              organised in one accessible place. Always verify final
              eligibility and entitlements through the relevant official
              authority.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mt-7 grid gap-5 md:grid-cols-2">
          {WELFARE_TOOLS.map((tool, index) => (
            <StaggerItem key={tool.title}>
              <Link
                href={tool.href}
                className="group flex h-full min-h-[176px] overflow-hidden rounded-2xl border border-[#183D2B]/14 bg-[#F7F8F2] text-[#202A24] no-underline shadow-[0_8px_24px_-14px_rgba(16,41,29,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B66A] hover:bg-white hover:shadow-[0_18px_36px_-18px_rgba(16,41,29,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5D1E] focus-visible:ring-offset-2"
              >
                <div className="relative w-[112px] shrink-0 overflow-hidden bg-[#183D2B] sm:w-[150px] lg:w-[36%]">
                  <Image
                    src={tool.image}
                    alt={tool.title}
                    fill
                    sizes="(min-width: 768px) 240px, 112px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-[#10291D]/10 via-transparent to-[#10291D]/25" />

                  <span className="absolute left-2.5 top-2.5 rounded-md border border-white/35 bg-[#10291D]/75 px-2 py-1 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm sm:left-3 sm:top-3 sm:text-[11px]">
                    0{index + 1}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5 lg:p-6">
                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#7A5D1E] sm:text-[10px] sm:tracking-[0.16em]">
                    {tool.tag}
                  </span>

                  <h3 className="mt-1.5 font-heading text-base font-extrabold leading-snug tracking-tight text-[#183D2B] transition-colors group-hover:text-[#7A5D1E] sm:text-lg lg:text-xl">
                    {tool.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#526056] sm:text-sm">
                    {tool.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E] sm:text-sm">
                    {tool.cta}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal className="mt-7 flex justify-center">
          <Link
            href="/welfare"
            className="inline-flex items-center gap-2 rounded-xl bg-[#183D2B] px-5 py-3 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#10291D]"
          >
            Explore Welfare Resources
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   3. HOW IT WORKS SECTION
========================================================= */

export function HowItWorksTimeline() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#E5E9E1] bg-[#F7F8F2] py-10 sm:py-12 lg:py-14"
    >
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-[#D5B66A]/60 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
            How It Works
          </span>

          <h2
            id="how-it-works-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202A24] sm:text-4xl"
          >
            Four Calm, Transparent Steps From Question to Clarity
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#68736A]">
            Whether you prepare paperwork independently using our guides or
            request guided follow-up, every stage stays documented and
            predictable.
          </p>
        </Reveal>

        <div className="relative mt-8">
          {/* Desktop connecting track */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-7 hidden h-0.5 bg-[#E5E9E1] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_PREMIUM }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-[#D5B66A]"
            />
          </div>

          {/* Mobile connecting track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-0.5 bg-[#E5E9E1] lg:hidden"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_PREMIUM }}
              style={{ transformOrigin: "top" }}
              className="h-full w-full bg-[#D5B66A]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.12,
                  ease: EASE_PREMIUM,
                }}
                className="relative flex items-start gap-5 pl-1 lg:flex-col lg:gap-4 lg:pl-0"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D5B66A] bg-[#183D2B] font-heading text-sm font-bold text-white shadow-sm lg:h-14 lg:w-14 lg:text-base">
                  {item.step}
                </div>

                <div className="rounded-xl border border-[#E5E9E1] bg-white p-5 shadow-sm lg:w-full lg:flex-1">
                  <h3 className="font-heading text-base font-bold text-[#202A24] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#68736A]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   4. WHY CHOOSE US SECTION
========================================================= */

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-[#10291D] py-10 text-white sm:py-12 lg:py-14"
    >
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#D5B66A]/45 bg-[#183D2B] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B66A]">
              Trust &amp; Responsibility
            </span>

            <h2
              id="why-choose-us-heading"
              className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Built for Accuracy, Dignity, and Veteran Safety
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#F7F8F2]/85">
              Every checklist, portal link, and request form on ESM Helpline
              follows strict security and verification discipline so
              veterans and Veer Naris never lose time or compromise
              sensitive information.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/request"
                className="btn btn-brass px-5 py-3 text-sm"
              >
                Submit a Guidance Request
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/track"
                className="btn border border-white/25 bg-[#183D2B] px-5 py-3 text-sm text-white hover:border-[#D5B66A]"
              >
                Track Existing Request
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_ITEMS.map((item) => {
              const Icon = item.icon;

              return (
                <StaggerItem key={item.title}>
                  <div className="flex h-full flex-col rounded-xl border border-white/10 bg-[#183D2B]/90 p-5 transition-colors duration-300 hover:border-[#D5B66A]/50">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#10291D] text-[#D5B66A]">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3 font-heading text-lg font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#F7F8F2]/80">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   5. FOUNDER SECTION
========================================================= */

export function FounderSection() {
  const trustItems = [
    {
      title: "Veteran-Led",
      description: "Founded by a retired Army serviceman.",
    },
    {
      title: "Clear Guidance",
      description: "Practical welfare and documentation support.",
    },
    {
      title: "Family-Focused",
      description: "Supporting veterans and their families.",
    },
  ];

  return (
    <section
      aria-labelledby="founder-profile-heading"
      className="relative isolate overflow-hidden border-b border-[#D5B66A]/20 bg-[#10291D] py-8 text-white sm:py-10 lg:py-12"
    >
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#D5B66A]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-[#183D2B] blur-3xl"
      />

      <div className="container-x">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">

          {/* Founder Image */}
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[360px] lg:mx-0">

              {/* Decorative Border */}
              <div className="absolute -inset-2 rounded-2xl border border-[#D5B66A]/40" />

              {/* Founder Image - No Text Overlay */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#D5B66A]/50 bg-[#183D2B] shadow-2xl">
                <Image
                  src="/CEO.jpeg"
                  alt="Hony. Naib Subedar Mathialagan K (Retd.), Founder of ESM ARMY HELPLINE"
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 90vw"
                  className="object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Founder Details - Below Image */}
              <div className="mt-5 text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D5B66A]/40 bg-[#183D2B] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E8CF8E]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Indian Army Veteran
                </span>

                <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-white">
                  Hony. Naib Subedar Mathialagan K
                </h3>

                <p className="mt-1 text-sm font-semibold text-[#E8CF8E]">
                  (Retd.) · Founder, ESM ARMY HELPLINE
                </p>

                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#D5B66A]/30 bg-white/[0.06] px-4 py-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#D5B66A]" />
                  <span className="text-xs font-bold text-white">
                    24 Years of Service · Artillery Regiment
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Founder Story */}
          <Reveal delay={0.12} className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5B66A]/40 bg-[#183D2B] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8CF8E]">
              <ShieldCheck className="h-4 w-4" />
              Founded by an Army Veteran
            </span>

            <h2
              id="founder-profile-heading"
              className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl xl:text-[42px]"
            >
              A Veteran’s Commitment.
              <span className="mt-1 block text-[#D5B66A]">
                A Continued Mission to Serve.
              </span>
            </h2>

            {/* Founder Name */}
            <div className="mt-4 border-l-2 border-[#D5B66A] pl-4">
              <p className="font-heading text-base font-bold text-white sm:text-lg">
                Hony. Naib Subedar Mathialagan K (Retd.)
              </p>

              <p className="mt-1 text-sm font-medium text-[#E8CF8E]">
                Founder – ESM ARMY HELPLINE
              </p>
            </div>

            <p className="mt-4 text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Military service does not end when the uniform comes off.
              The spirit of dedication, responsibility, and service
              continues beyond retirement.
            </p>

            <p className="mt-3 text-sm leading-6 text-white/70 sm:text-[15px] sm:leading-7">
              Founded by Hony. Naib Subedar Mathialagan K (Retd.),
              ESM ARMY HELPLINE aims to support Ex-Servicemen, veterans,
              Veer Naris, and their families through guidance on pension
              procedures, life certificates, family pension, ECHS
              assistance, and essential welfare documentation.
            </p>

            <p className="mt-3 text-sm leading-6 text-white/70 sm:text-[15px] sm:leading-7">
              His commitment is to make welfare-related processes easier
              to understand and navigate, while extending a helping hand
              to veterans and their families with clear information and
              organised guidance.
            </p>

            {/* Trust Highlights */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {trustItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5 transition-all duration-300 hover:border-[#D5B66A]/50 hover:bg-white/[0.08]"
                >
                  <h3 className="font-heading text-sm font-bold text-[#E8CF8E]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-white/65">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-wrap gap-3 border-t border-white/15 pt-5">
              <Link
                href="/about"
                className="btn btn-brass inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
              >
                Discover Our Mission
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl border border-white/25 px-5 py-2.5 text-sm font-bold text-white no-underline transition-all hover:border-[#D5B66A] hover:bg-white/5"
              >
                Contact Our Team
              </Link>
            </div>

            {/* Independence Disclaimer */}
            <p className="mt-4 text-[11px] leading-relaxed text-white/45">
              ESM ARMY HELPLINE is an independent veteran-support initiative
              and is not an official Government of India or Defence
              establishment portal.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
