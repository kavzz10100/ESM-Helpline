"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  HeartPulse,
  LockKeyhole,
  MapPin,
  PenLine,
  ShieldCheck,
  Stethoscope,
  Briefcase,
  Award,
  FileCheck2,
  Heart,
  Quote,
  Newspaper,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

import { EASE_PREMIUM, VIEWPORT_ONCE } from "@/lib/motionTokens";
import { useLanguage } from "@/context/LanguageContext";

/* =========================================================
   TYPES
========================================================= */

type ServiceCategory = "all" | "pension" | "family" | "echs" | "support";

interface CoreServiceItem {
  code: string;
  title: string;
  categoryLabel: string;
  category: Exclude<ServiceCategory, "all">;
  icon: LucideIcon;
  description: string;
  href: string;
}

/* =========================================================
   CORE SERVICES (6 CONSISTENT CARDS)
========================================================= */

const CORE_SERVICES: CoreServiceItem[] = [
  {
    code: "01",
    title: "Pension & SPARSH",
    categoryLabel: "PCDA (P) / SPARSH Portal",
    category: "pension",
    icon: FileText,
    description:
      "Structured walkthroughs for SPARSH portal login, 12-digit PPO verification, Form 16 downloads, and pension grievance documentation.",
    href: "/services/sparsh-ppo-guidance",
  },
  {
    code: "02",
    title: "Digital Life Certificate",
    categoryLabel: "Jeevan Pramaan / DLC",
    category: "pension",
    icon: BadgeCheck,
    description:
      "Step-by-step instructions for annual Digital Life Certificate submission via Aadhaar Face RD, biometric centres, or pension banks.",
    href: "/services/life-certificate",
  },
  {
    code: "03",
    title: "Family Pension",
    categoryLabel: "Veer Nari & NOK Support",
    category: "family",
    icon: Users,
    description:
      "Compassionate documentation support for ordinary and special family pension claims, single bank account setup, and death reporting.",
    href: "/services/initiate-family-pension",
  },
  {
    code: "04",
    title: "Records Correction",
    categoryLabel: "Part II Order & PPO",
    category: "family",
    icon: PenLine,
    description:
      "Prepare accurate affidavits, service discharge extracts, and Aadhaar alignment records before applying for Next of Kin corrections.",
    href: "/services/name-dob-correction-nok",
  },
  {
    code: "05",
    title: "ECHS Assistance",
    categoryLabel: "64KB Smart Card",
    category: "echs",
    icon: HeartPulse,
    description:
      "Clear guidance on 64KB ECHS smart card applications, dependent verification, temporary slips, and nearby polyclinic lookup.",
    href: "/services/echs-card",
  },
  {
    code: "06",
    title: "Veteran Support",
    categoryLabel: "Welfare, KSB & Resettlement",
    category: "support",
    icon: ShieldCheck,
    description:
      "Guidance for Kendriya & Rajya Sainik Board grants, ZSWO registration, CAPF welfare distinctions, and second-career resettlement.",
    href: "/services/veteran-support",
  },
];

const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services (6)" },
  { id: "pension", label: "Pension & DLC" },
  { id: "family", label: "Family & Records" },
  { id: "echs", label: "ECHS" },
  { id: "support", label: "Veteran Support" },
];

/* =========================================================
   WELFARE TOOLS
========================================================= */
const WELFARE_TOOLS = [
  {
    tag: "36 States & UTs",
    title: "State-Wise Welfare Directory",
    description:
      "Find Rajya Sainik Board portals, Zila Sainik Welfare Offices, and official state welfare resource links arranged state by state.",
    href: "/welfare",
    cta: "Browse state directory",
    image: "/state_welfare.webp",
    imagePosition: "center",
  },
  {
    tag: "Self-Check Tool",
    title: "Welfare Eligibility Checker",
    description:
      "Answer a few structured questions on service category and status to discover relevant Central and State guidance avenues.",
    href: "/eligibility-checker",
    cta: "Check eligibility",
    image: "/eligibility_checker.webp",
    imagePosition: "center",
  },
  {
    tag: "Editorial Reference",
    title: "Central & State Welfare Guides",
    description:
      "Read structured walkthroughs covering Kendriya Sainik Board and Rajya Sainik Board documentation requirements before applying.",
    href: "/blog/central-state-ex-servicemen-welfare-schemes",
    cta: "Read welfare guide",
    image: "/central_state.webp",
    imagePosition: "left center",
  },
  {
    tag: "Paperwork Prep",
    title: "Document Checklist Builder",
    description:
      "Generate a tailored document checklist for pension, family pension, ECHS, or record correction prior to your office visit.",
    href: "/document-checklist",
    cta: "Build checklist",
    image: "/document_checker.webp",
    imagePosition: "right center",
  },
  {
    tag: "Medical Network",
    title: "ECHS Polyclinic Locator",
    description:
      "Search regional Ex-Servicemen Contributory Health Scheme polyclinics and healthcare facilities across states and districts.",
    href: "/echs-locator",
    cta: "Locate polyclinics",
    image: "/echs_hospital.webp",
    imagePosition: "center",
  },
  {
    tag: "Circulars & Careers",
    title: "Updates & Veteran Jobs",
    description:
      "Follow verified defence welfare updates alongside public-sector, banking, security, and corporate roles for ex-servicemen.",
    href: "/veteran-jobs",
    cta: "Explore veteran jobs",
    image: "/jobs.webp",
    imagePosition: "center",
  },
] as const;
/* =========================================================
   PROCESS STEPS
========================================================= */

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Choose Service",
    description:
      "Select Pension & SPARSH, Digital Life Certificate, Family Pension, Records Correction, ECHS Assistance, or Veteran Support.",
  },
  {
    step: "02",
    title: "Submit Details",
    description:
      "Share your basic enquiry details, preferred contact channel, and non-sensitive issue notes using our guided request form.",
  },
  {
    step: "03",
    title: "Get Guidance",
    description:
      "Receive plain-language document checklists, Record Office steps, and verified links to official SPARSH, ECHS, or KSB portals.",
  },
  {
    step: "04",
    title: "Track Request",
    description:
      "Follow live status updates anytime using your Request ID and registered mobile number on our Track Request page.",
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
      "ESM Network is an independent information and documentation support initiative, clearly unaffiliated with MoD, DESW, PCDA, or SPARSH.",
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
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("all");

  const filteredServices = useMemo(() => {
    if (selectedCategory === "all") return CORE_SERVICES;
    return CORE_SERVICES.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="relative overflow-hidden border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16"
    >
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-5 border-b border-[#DDE3DB] pb-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span data-no-translate className="inline-block rounded-full border border-[#DDE3DB] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#183D2B] shadow-sm">
              {t.home.coreServicesEyebrow}
            </span>

            <h2
              id="services-overview-heading"
              data-no-translate
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl lg:leading-[1.14]"
            >
              {t.home.coreServicesTitle}
            </h2>

            <p data-no-translate className="mt-3 text-base leading-relaxed text-[#303A34]">
              {t.home.coreServicesDesc}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
            <Link
              href="/document-checklist"
              className="inline-flex min-h-[44px] items-center rounded-[10px] border border-[#DDE3DB] bg-white px-4 py-2.5 text-sm font-bold text-[#183D2B] no-underline shadow-sm transition-colors hover:border-[#183D2B]"
            >
              <span data-no-translate>{t.home.docChecklist}</span>
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] bg-[#183D2B] px-4 py-2.5 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#294C38]"
            >
              <span data-no-translate>{t.home.exploreAllServices}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter core service milestones"
          className="mt-6 flex flex-wrap items-center gap-2"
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
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors sm:text-sm ${active
                  ? "bg-[#183D2B] text-white shadow-sm ring-1 ring-[#D8BC72]/60"
                  : "border border-[#DDE3DB] bg-white text-[#303A34] hover:border-[#183D2B]/40"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Six Consistent Equal-Height Service Cards */}
        <StaggerGrid className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.code}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#183D2B] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B] transition-colors group-hover:border-[#D8BC72] group-hover:bg-[#183D2B] group-hover:text-[#D8BC72]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <span className="rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#294C38]">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#183D2B]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#303A34]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#DDE3DB] pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex min-h-[36px] items-center justify-between gap-2 text-sm font-bold text-[#183D2B] no-underline transition-colors group-hover:text-[#7A5D1E]"
                    >
                      <span data-no-translate>{t.home.viewDetails}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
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
      className="border-b border-[#DDE3DB] bg-[#FFFFFF] py-12 sm:py-16"
    >
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
              Welfare Schemes &amp; Self-Service Tools
            </span>

            <h2
              id="welfare-schemes-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#183D2B] sm:text-4xl"
            >
              Navigate Central &amp; State Welfare Avenues With Clarity
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#303A34]">
              Explore welfare directories, eligibility guidance, document preparation tools, ECHS
              facilities, and veteran updates — organised in one accessible place. Always verify
              final eligibility and entitlements through the relevant official authority.
            </p>
          </Reveal>
        </div>

        <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WELFARE_TOOLS.map((tool, index) => (
            <StaggerItem key={tool.title}>
              <Link
                href={tool.href}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white text-[#303A34] no-underline shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BC72] focus-visible:ring-offset-2"
              >
                {/* Dedicated image frame at the top of each card */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#DDE3DB] bg-[#10291D]">
                  <Image
                    src={tool.image}
                    alt={tool.title}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: tool.imagePosition }}
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-md bg-[#183D2B]/90 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-[#D8BC72]">
                      0{index + 1}
                    </span>
                    <span className="rounded-full bg-[#10291D]/85 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                      {tool.tag}
                    </span>
                  </div>
                </div>

                {/* Card content body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold leading-snug tracking-tight text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                      {tool.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#303A34]">
                      {tool.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center justify-between border-t border-[#DDE3DB] pt-4 text-sm font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                    <span>{tool.cta}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal className="mt-8 flex justify-center">
          <Link
            href="/welfare"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#183D2B] px-5 py-3 text-sm font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#294C38]"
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
  const { t } = useLanguage();
  const localizedSteps = [
    { step: "01", title: t.home.step1Title, description: t.home.step1Desc },
    { step: "02", title: t.home.step2Title, description: t.home.step2Desc },
    { step: "03", title: t.home.step3Title, description: t.home.step3Desc },
    { step: "04", title: t.home.step4Title, description: t.home.step4Desc },
  ];

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16"
    >
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span data-no-translate className="inline-flex items-center rounded-full border border-[#D8BC72]/70 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
            {t.home.howItWorksEyebrow}
          </span>

          <h2
            id="how-it-works-heading"
            data-no-translate
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B] sm:text-4xl"
          >
            {t.home.howItWorksTitle}
          </h2>

          <p data-no-translate className="mt-3 text-base leading-relaxed text-[#303A34]">
            {t.home.howItWorksDesc}
          </p>
        </Reveal>

        <div className="relative mt-8">
          {/* Desktop connecting track */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-7 hidden h-0.5 bg-[#DDE3DB] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_PREMIUM }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-[#D8BC72]"
            />
          </div>

          {/* Mobile connecting track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-0.5 bg-[#DDE3DB] lg:hidden"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, ease: EASE_PREMIUM }}
              style={{ transformOrigin: "top" }}
              className="h-full w-full bg-[#D8BC72]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-5">
            {localizedSteps.map((item, idx) => (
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
                className="relative flex items-start gap-4 lg:flex-col lg:gap-4"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D8BC72] bg-[#183D2B] font-heading text-sm font-bold text-white shadow-sm lg:h-14 lg:w-14 lg:text-base">
                  {item.step}
                </div>

                <div data-no-translate className="min-w-0 flex-1 rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card lg:w-full">
                  <h3 className="font-heading text-base font-bold text-[#183D2B] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#303A34]">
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
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-[#183D2B] py-12 text-white sm:py-16"
    >
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <span data-no-translate className="inline-flex items-center rounded-full border border-[#D8BC72]/50 bg-[#10291D] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8BC72]">
              {t.home.trustEyebrow}
            </span>

            <h2
              id="why-choose-us-heading"
              data-no-translate
              className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {t.home.trustTitle}
            </h2>

            <p data-no-translate className="mt-4 text-base leading-relaxed text-[#F5F4EC]/90">
              {t.home.trustDesc}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/request"
                className="btn btn-brass px-5 py-3 text-sm"
              >
                <span data-no-translate>{t.nav.requestAssistance}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/track"
                className="btn border border-white/30 bg-[#294C38] px-5 py-3 text-sm text-white hover:border-[#D8BC72]"
              >
                <span data-no-translate>{t.home.trackExisting}</span>
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="flex h-full flex-col rounded-[14px] border border-[#294C38] border-l-4 border-l-[#D8BC72] bg-[#10291D]/80 p-5 shadow-card transition-colors duration-200 hover:border-[#D8BC72]/60">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 shrink-0 text-[#D8BC72]" aria-hidden="true" />
                      <h3 className="font-heading text-lg font-bold text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#F5F4EC]/90">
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
export function FounderSection({
  variant = "home",
}: {
  variant?: "home" | "about";
}) {
  const isAbout = variant === "about";
  const trustItems = [
    {
      title: "Veteran-Led",
      description: "Founded by a retired Artillery regiment serviceman.",
      icon: Award,
    },
    {
      title: "Clear Guidance",
      description: "Practical welfare & documentation navigation.",
      icon: FileCheck2,
    },
    {
      title: "Family-Focused",
      description: "Dedicated support for veterans and their dependents.",
      icon: Heart,
    },
  ];

  return (
    <section
      aria-labelledby="about-founder-heading"
      className="relative isolate overflow-hidden border-b border-[#294C38] bg-[#10291D] py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Top Header Section */}
        <Reveal>
          <div className="mb-10 text-center lg:mb-12">
            <div className="inline-flex items-center rounded-full border border-[#D8BC72]/40 bg-[#183D2B] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D8BC72] shadow-sm">
              Honoring Service &bull; Continuing Mission
            </div>

            <h2
              id="about-founder-heading"
              className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              About Our Founder
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#D8BC72] sm:text-base">
              Hony. Naib Subedar Mathialagan K (Retd.) — 24 Years of Dedicated Service, Artillery Regiment
            </p>

            <div className="mx-auto mt-4 h-[1px] w-24 bg-[#D8BC72]/60" />
          </div>
        </Reveal>

        {/* Main Content Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">

          {/* Left Column: Quote, Bio & CTA */}
          <Reveal className="flex flex-col space-y-6 lg:col-span-7">
            {/* Quote Box */}
            <div className="relative rounded-[14px] border border-[#294C38] border-l-4 border-l-[#D8BC72] bg-[#183D2B]/90 p-5 shadow-card sm:p-6">
              <p className="font-serif text-base italic leading-relaxed text-white/95 sm:text-lg">
                &ldquo;Military service does not end when the uniform comes off. The spirit of dedication, responsibility, and service continues beyond retirement.&rdquo;
              </p>
            </div>

            {/* Biography Text */}
            <div className="space-y-4 text-sm leading-relaxed text-[#F5F4EC]/90 sm:text-base sm:leading-relaxed">
              <p>
                Founded by <strong className="font-semibold text-white">Hony. Naib Subedar Mathialagan K (Retd.)</strong>, retired after 24 years of dedicated service in the <span className="text-[#D8BC72] font-medium">Indian Army Artillery Regiment</span>, ESM Network is built on firsthand experience of military life.
              </p>
              <p>
                Our mission is to guide Army, Navy, Air Force, and CAPF/CRPF veterans, Veer Naris, and their families through pension procedures, documentation, and essential welfare schemes with clarity, transparency, and dignity.
              </p>
              {isAbout && (
                <p>
                  Starting from Polur in Tiruvannamalai district, Tamil Nadu, our veteran-led desk assists local ex-servicemen families alongside service pensioners across all 36 States and Union Territories, connecting readers directly with Zila Sainik Welfare Offices and official government portals.
                </p>
              )}
            </div>

            {/* Signature Block */}
            <div className="pt-2">
              <div className="font-serif text-2xl italic tracking-wide text-[#D8BC72] select-none font-medium">
                Mathialagan K.
              </div>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-white/75">
                HONY. NAIB SUBEDAR (RETD.) &bull; 24 YEARS SERVICE
              </p>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Link
                href={isAbout ? "/request" : "/about"}
                className="btn btn-brass px-6 py-3 text-sm font-bold"
              >
                <span>{isAbout ? "Request Assistance" : "Discover Our Mission"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center rounded-[10px] border border-[#294C38] bg-[#183D2B] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#D8BC72]"
              >
                Contact Our Team
              </Link>
            </div>

            {/* Disclaimer */}
            <p className="text-[11px] leading-normal text-white/80">
              ESM Network is an independent veteran-support initiative and not an official Government of India or Defence establishment portal.
            </p>
          </Reveal>

          {/* Right Column: Layered Founder Portrait with Aligned Badges */}
          <Reveal delay={0.15} className="relative lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0">

              {/* Decorative frame border */}
              <div className="absolute -inset-2 rounded-[14px] border border-[#D8BC72]/35 bg-[#183D2B]/40" />

              {/* Main Image Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] border border-[#D8BC72]/50 bg-[#183D2B] shadow-2xl">
                <Image
                  src="/CEO.webp"
                  alt="Hony. Naib Subedar Mathialagan K (Retd.), Founder of ESM Network"
                  fill
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="object-cover object-[center_20%]"
                />

                {/* Top Badge with high-contrast dark background */}
                <div className="absolute right-3 top-3 rounded-[10px] border border-[#D8BC72]/60 bg-[#10291D]/95 px-3.5 py-2 text-left leading-tight shadow-lg">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-white">RETIRED</div>
                  <div className="text-[9px] font-bold uppercase tracking-wide text-[#D8BC72]">24 Yrs Service</div>
                </div>

                {/* Aligned Bottom Badges Bar */}
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-[10px] border border-white/20 bg-[#0B1E15]/95 px-3 py-1.5 shadow-lg">
                    <svg
                      viewBox="0 0 18 12"
                      className="h-3 w-[18px] shrink-0 rounded-[2px] ring-1 ring-white/30"
                      aria-hidden="true"
                    >
                      <rect x="0" y="0" width="18" height="4" fill="#FF9933" />
                      <rect x="0" y="4" width="18" height="4" fill="#FFFFFF" />
                      <rect x="0" y="8" width="18" height="4" fill="#138808" />
                      <circle cx="9" cy="6" r="1.5" fill="none" stroke="#000080" strokeWidth="0.6" />
                      <circle cx="9" cy="6" r="0.35" fill="#000080" />
                    </svg>
                    <span className="text-[11px] font-bold tracking-wide text-white">
                      ARTILLERY VETERAN (RETD.)
                    </span>
                  </div>

                  <div className="inline-flex items-center rounded-[10px] border border-white/20 bg-[#0B1E15]/95 px-3 py-1.5 shadow-lg">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8BC72]">
                      Veteran-Led
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

        </div>

        {/* Bottom Section: Trust Cards Ribbon */}
        <Reveal delay={0.2}>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-12 lg:gap-6">
            {trustItems.map((item, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#294C38] border-l-2 border-l-[#D8BC72] bg-[#183D2B]/90 p-5 shadow-card"
              >
                <h3 className="font-heading text-sm font-bold tracking-wide text-[#D8BC72]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F4EC]/85">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
