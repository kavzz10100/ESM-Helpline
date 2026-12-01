import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileSearch,
  FileText,
  HeartHandshake,
  ListChecks,
  Lock,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import ServiceCard from "@/components/ServiceCard";
import ArticleCard from "@/components/ArticleCard";
import { CtaBand, independentNotice, JsonLd, SectionHeading } from "@/components/ui";
import { services } from "@/lib/services";
import { articles } from "@/lib/articles";
import { faqs as allFaqs } from "@/lib/faqs";
import { faqLd, webPageLd } from "@/lib/jsonld";
import { verifiedStats, testimonials, gallery, founder } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Ex-Servicemen Welfare & Pension Assistance in India | ESM Helpline" },
  description:
    "Free, independent guidance for Indian ex-servicemen, veterans, widows, and families on SPARSH pensions, digital life certificates, family pension, death reports, NOK corrections, and ECHS cards.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Ex-Servicemen Welfare & Pension Assistance in India | ESM Helpline",
    description:
      "Free, independent guidance for Indian ex-servicemen, veterans, widows, and families on SPARSH pensions, digital life certificates, family pension, death reports, NOK corrections, and ECHS cards.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ESM Helpline Welfare Guidance" }],
  },
};

// 2. Quick Access Navigation Cards
const quickAccessItems = [
  {
    href: "/welfare",
    Icon: Award,
    title: "Welfare Schemes",
    desc: "State grants, scholarship aids, daughter's marriage grants & RSB benefits across all 36 states.",
    badge: "State & RSB",
  },
  {
    href: "/services/life-certificate",
    Icon: Shield,
    title: "Pension Assistance",
    desc: "SPARSH migration status, monthly pension slips, PCDA Prayagraj circulars & grievance tracking.",
    badge: "SPARSH / PCDA",
  },
  {
    href: "/services/echs-card",
    Icon: HeartHandshake,
    title: "ECHS Services",
    desc: "64KB Smart Card applications, empanelled hospital network, polyclinic directory & claims.",
    badge: "Healthcare",
  },
  {
    href: "/services/life-certificate",
    Icon: BadgeCheck,
    title: "Life Certificate",
    desc: "Annual Jeevan Pramaan identification, Aadhaar Face RD app steps & DLC submission guides.",
    badge: "DLC / Annual",
  },
  {
    href: "/services/initiate-family-pension",
    Icon: Users,
    title: "Family Pension",
    desc: "Step-by-step documentation for Veer Naris, dependent parents, and ordinary/special pension claims.",
    badge: "Veer Nari Support",
  },
  {
    href: "/contact",
    Icon: Phone,
    title: "Important Contacts",
    desc: "Direct helpline phone, WhatsApp support network, and official Record Office contacts.",
    badge: "Helpline Desk",
  },
];

// 4. How It Works (Four-Step Process)
const how = [
  {
    Icon: ListChecks,
    step: "01",
    title: "Select Service",
    desc: "Choose from our verified guides on SPARSH pensions, Digital Life Certificates, ECHS smart cards, or family pensions to review the required documents.",
  },
  {
    Icon: ClipboardList,
    step: "02",
    title: "Submit Request",
    desc: "Fill out a straightforward assistance request with your basic service or pensioner details. We strictly never ask for banking PINs, passwords, or Aadhaar OTPs.",
  },
  {
    Icon: HeartHandshake,
    step: "03",
    title: "Get Guidance",
    desc: "An experienced defence veteran volunteer reviews your case and contacts you via phone or WhatsApp with clear, one-on-one official portal guidance.",
  },
  {
    Icon: FileSearch,
    step: "04",
    title: "Track Request",
    desc: "Use your unique Request ID to follow progress updates, review liaison officer notes, and check next steps anytime on our tracking portal.",
  },
];

// 5. Popular States for Welfare Information Section
const featuredStates = [
  { name: "Tamil Nadu", slug: "tamil-nadu", schemes: "28+ Welfare Schemes" },
  { name: "Punjab", slug: "punjab", schemes: "War Jagir & RSB Grants" },
  { name: "Rajasthan", slug: "rajasthan", schemes: "Gallantry & Housing" },
  { name: "Maharashtra", slug: "maharashtra", schemes: "Education & Ex-Gratia" },
  { name: "Uttar Pradesh", slug: "uttar-pradesh", schemes: "Pensions & Land Allotment" },
  { name: "Kerala", slug: "kerala", schemes: "Medical Aid & ZSWO Help" },
  { name: "Haryana", slug: "haryana", schemes: "Financial Assistance" },
  { name: "Karnataka", slug: "karnataka", schemes: "Marriage & Welfare Funds" },
];

// 5. Official Government Portals & Resources
const officialPortals = [
  {
    name: "SPARSH Defence Pension",
    url: "https://sparsh.defencepension.gov.in/",
    desc: "Centralized System for Pension Administration (Raksha) by PCDA(P) Prayagraj.",
  },
  {
    name: "Jeevan Pramaan Portal",
    url: "https://jeevanpramaan.gov.in/",
    desc: "Biometric and Aadhaar Face RD Digital Life Certificate authentication.",
  },
  {
    name: "ECHS Central Portal",
    url: "https://echs.gov.in/",
    desc: "Ex-Servicemen Contributory Health Scheme smart card & empanelled hospitals.",
  },
  {
    name: "Kendriya Sainik Board (KSB)",
    url: "https://ksb.gov.in/",
    desc: "Armed Forces Flag Day Fund (AFFDF) grants, education scholarships & medical relief.",
  },
  {
    name: "Dept of Ex-Servicemen Welfare",
    url: "https://desw.gov.in/",
    desc: "Ministry of Defence nodal department for veteran policies, resettlement & circulars.",
  },
];

// 6. Trust Commitments
const commitments = [
  {
    Icon: Users,
    title: "Veteran-Led & Community-Focused",
    desc: "Founded by ex-Army veterans who personally understand defence records, service conditions, and the digital barriers faced by elderly pensioners and Veer Naris.",
  },
  {
    Icon: Sparkles,
    title: "100% Free Welfare Guidance",
    desc: "We never charge fees, commissions, or service charges. Our mission is pure welfare assistance and community empowerment for armed forces families.",
  },
  {
    Icon: Lock,
    title: "Respect for Veteran Privacy",
    desc: "We never ask for or store confidential credentials such as banking PINs, ATM cards, or Aadhaar OTPs. Your information is strictly used to guide you.",
  },
  {
    Icon: Shield,
    title: "Authentic Official Portals",
    desc: "We do not replace or impersonate government bodies. We provide document checklists and guide you directly to official portals: SPARSH, Jeevan Pramaan, and ECHS.",
  },
];

export default function Home() {
  const faqs = allFaqs.slice(0, 4);
  const socials = Object.entries(site.social).filter(([, v]) => v) as [string, string][];

  return (
    <>
      {/* 1. HERO SECTION */}
      <HeroCarousel />

      {/* 2. QUICK ACCESS SECTION */}
      <section aria-label="Quick Access Services" className="container-x relative z-20 -mt-10 sm:-mt-12 lg:-mt-14">
        <div className="rounded-3xl border border-brand-200 bg-white p-4 sm:p-6 lg:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-brand-100 pb-4 mb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brass-700">Quick Access Hub</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink mt-0.5">
                Key Veteran Welfare Portals &amp; Assistance
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted max-w-md">
              Fast navigation designed for easy access by defence veterans, senior citizens, and family pensioners.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickAccessItems.map(({ href, Icon, title, desc, badge }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-brand-100 bg-[#FAF9F5] p-5 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-brass-500 hover:bg-white hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full bg-brand-100/80 px-2.5 py-0.5 text-[11px] font-bold text-brand-900 border border-brand-200/60">
                      {badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-ink group-hover:text-brass-700 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                    {desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-brand-800 group-hover:text-brass-700 pt-2 border-t border-brand-100/60">
                  <span>Access Service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="container-x section" id="services" aria-labelledby="services-h">
        <SectionHeading
          id="services-h"
          title="Featured Welfare Services for Ex-Servicemen &amp; Families"
          lead="Explore comprehensive guides for Life Certificates, SPARSH family pensions, death intimation, NOK corrections, and ECHS smart cards, complete with document checklists and official portal links."
          action={
            <div className="flex flex-wrap gap-2">
              <Link href="/updates" className="btn btn-outline btn-sm">
                Welfare Updates
              </Link>
              <Link href="/veteran-jobs" className="btn btn-outline btn-sm">
                Veteran Jobs
              </Link>
              <Link href="/echs-locator" className="btn btn-outline btn-sm">
                ECHS Locator
              </Link>
              <Link href="/document-checklist" className="btn btn-outline btn-sm">
                Document Checklist
              </Link>
              <Link href="/services" className="btn btn-outline btn-sm">
                View all services
              </Link>
            </div>
          }
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              s={service}
              priority={index < 2}
            />
          ))}
        </ul>
        <div className="mt-10">{independentNotice}</div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="how-h">
        <div className="container-x section">
          <SectionHeading
            id="how-h"
            title="How It Works"
            lead="Four straightforward, accessible steps from initial question to clear official guidance."
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {how.map(({ Icon, step, title, desc }) => (
              <li
                key={title}
                className="relative flex flex-col rounded-2xl bg-paper p-6 sm:p-7 border border-brand-100/70 shadow-sm transition-all hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
                    <Icon className="h-7 w-7 text-brand-800" aria-hidden="true" />
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-500 text-sm font-bold text-ink shadow-sm"
                    aria-hidden="true"
                  >
                    {step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">
                  <span className="sr-only">Step {step}: </span>
                  {title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted">
                  {desc}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-xl border border-brand-200 bg-brand-50/70 p-4 text-center sm:p-5">
            <p className="text-sm leading-relaxed text-brand-900 font-medium">
              <strong>Transparent Notice:</strong> ESM Helpline provides guidance and document review support. We do not approve, process, or guarantee outcomes. Final applications are decided solely by the respective official authorities (PCDA, Record Offices, ECHS).
            </p>
          </div>
        </div>
      </section>

      {/* 5. WELFARE INFORMATION & OFFICIAL RESOURCES */}
      <section className="container-x section" aria-labelledby="welfare-info-h">
        <SectionHeading
          id="welfare-info-h"
          title="State-Wise Welfare Information &amp; Official Portals"
          lead="Access state-specific veteran welfare schemes, Rajya Sainik Board (RSB) benefits, Zilla Sainik Welfare Offices (ZSWO), and official Ministry of Defence portals."
          action={
            <Link href="/welfare" className="btn btn-outline btn-sm">
              Explore all 36 States &amp; UTs
            </Link>
          }
        />

        {/* State Directory Spotlight Card */}
        <div className="mt-10 rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-brand-50/50 p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="chip">Directory Coverage</span>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-ink">
                Find Welfare Schemes in Your State
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                Each state and union territory in India provides distinct pension top-ups, daughter marriage grants, gallantry allowances, medical assistance, and housing concessions for ex-servicemen and Veer Naris.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featuredStates.map((st) => (
                  <Link
                    key={st.slug}
                    href={`/welfare/${st.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-sm transition hover:border-brass-600 hover:bg-brand-50 no-underline"
                  >
                    <MapPin className="h-3 w-3 text-brass-700" />
                    <span>{st.name}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/welfare"
                  className="btn btn-brass inline-flex items-center gap-2 text-sm font-bold"
                >
                  <span>Open State Welfare Directory</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/eligibility-checker"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-brand-800 bg-white px-5 py-2.5 text-sm font-bold text-brand-900 no-underline transition-colors hover:bg-brand-50"
                >
                  <span>Check Welfare Eligibility</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 border-b border-brand-100 pb-3 mb-3">
                <Building2 className="h-4 w-4 text-brass-700" />
                <h4 className="font-serif text-base font-bold text-ink">Official Government Portals</h4>
              </div>
              <ul className="divide-y divide-brand-100 space-y-2.5 pt-1 text-xs">
                {officialPortals.map((p) => (
                  <li key={p.name} className="pt-2">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2 no-underline hover:no-underline"
                    >
                      <div>
                        <span className="font-bold text-ink group-hover:text-brass-700 transition-colors">
                          {p.name}
                        </span>
                        <p className="text-[11px] text-muted mt-0.5 leading-snug">{p.desc}</p>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted shrink-0 group-hover:text-brass-700 mt-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUST SECTION: PURPOSE, CORE COMMITMENTS & FOUNDER */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="trust-h">
        <div className="container-x section">
          <SectionHeading
            id="trust-h"
            title="Why Veterans &amp; Families Rely on ESM Helpline"
            lead="Built by veterans for veterans — driven by integrity, transparent information, and dedicated welfare assistance."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="card flex flex-col items-start transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brass-50 text-brass-700 mb-4">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Dynamic Real Stats (only if verified) */}
          {verifiedStats.length > 0 && (
            <div className="mt-12">
              <h3 className="sr-only">Verified Impact</h3>
              <dl className="grid gap-6 sm:grid-cols-3">
                {verifiedStats.map((s) => (
                  <div key={s.label} className="card text-center">
                    <dd className="font-serif text-5xl font-bold text-brand-800">
                      {s.value}
                    </dd>
                    <dt className="mt-2 text-base text-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Founder Profile */}
          <div className="mt-12 rounded-3xl border border-brand-100 bg-paper p-6 sm:p-8 lg:p-10 shadow-card">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="chip">Veteran Leadership</span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
                  Committed to the Welfare of Indian Armed Forces Veterans
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  {founder
                    ? founder.bio
                    : `ESM Helpline was founded in ${site.founded} as an independent welfare initiative to assist Indian Armed Forces veterans, Veer Naris, and their families with pension documentation, SPARSH migration, life certificates, and healthcare entitlements.`}
                </p>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
                  Whether you are an elderly pensioner who requires step-by-step assistance with biometric Jeevan Pramaan identification, a Veer Nari claiming family pension, or an ex-serviceman applying for a 64KB ECHS smart card, our volunteer desk is here to guide you with patience, dignity, and respect.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link href="/about" className="btn btn-glossy text-sm">
                    Read Our Full Story
                  </Link>
                  <Link href="/contact" className="btn btn-outline text-sm">
                    Contact Volunteer Desk
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 border-b border-brand-100 pb-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white font-serif text-xl font-bold">
                    KM
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-ink">
                      {founder?.name ?? "K Mathialagan"}
                    </h4>
                    <p className="text-xs font-semibold text-brass-700">
                      {founder?.role ?? "Army Veteran & Welfare Specialist"}
                    </p>
                    <p className="text-xs text-muted">Polur, Tiruvannamalai, Tamil Nadu</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-ink font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                    <span>Army Veteran with deep service record background</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                    <span>Specialist in SPARSH &amp; PCDA Pension procedures</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                    <span>Direct assistance for Veer Naris and elderly pensioners</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                    <span>Free community guidance — zero commercial motive</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 7. TESTIMONIALS (Consented & Genuine Only) */}
          {testimonials.length > 0 && (
            <div className="mt-12">
              <h3 className="font-serif text-2xl font-bold text-ink mb-6">What Families Say</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {testimonials.map((t) => (
                  <figure key={t.name} className="card">
                    <blockquote className="text-base sm:text-lg leading-relaxed">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm sm:text-base font-semibold">
                      {t.name},{" "}
                      <span className="font-normal text-muted">{t.context}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. BLOG & GUIDES PREVIEW */}
      <section className="container-x section" aria-labelledby="blog-h">
        <SectionHeading
          id="blog-h"
          title="Veteran Welfare Guides &amp; Articles"
          lead="Practical, step-by-step guides on ECHS smart cards, Next-of-Kin corrections, family pension claims, and SPARSH life certificates."
          action={
            <Link href="/blog" className="btn btn-outline btn-sm">
              Visit the blog
            </Link>
          }
        />
        <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </ul>
      </section>

      {/* 9. COMMUNITY GALLERY */}
      <section className="container-x section border-t border-brand-100" aria-labelledby="gal-h">
        <SectionHeading
          id="gal-h"
          title="Armed Forces Community Gallery"
          lead="Honouring the courage, service, and dignity of our Army, Navy, and Air Force personnel and families."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {gallery.map((g) => (
            <li key={g.src}>
              <figure className="group overflow-hidden rounded-2xl border border-brand-100 shadow-sm transition-all hover:shadow-card">
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={1200}
                  height={900}
                  sizes="(min-width:640px) 33vw, 100vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {g.caption && (
                  <figcaption className="p-3 text-sm text-muted bg-white">
                    {g.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. FAQS SECTION */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="faq-h">
        <div className="container-x section grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 id="faq-h">FAQs About Ex-Servicemen Welfare &amp; Support</h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Find quick answers to common questions about life certificates, SPARSH pensions, ECHS cards, and our independent helpline support.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn btn-outline">
                Contact our desk
              </Link>
              <Link
                href="/faqs"
                className="inline-flex min-h-[44px] items-center font-semibold text-brand-800 underline hover:text-brand-900"
              >
                View all FAQs
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-brand-100 bg-paper p-5 open:bg-white open:shadow-card sm:px-6 transition-all"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base sm:text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-brass-700 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqLd(faqs)} />
      </section>

      {/* Stay Connected (if socials exist) */}
      {socials.length > 0 && (
        <section className="container-x section" aria-labelledby="socials-h">
          <SectionHeading
            id="socials-h"
            title="Join the Veteran Community Network"
            lead="Stay updated on the latest defence pension notices, SPARSH advisories, and welfare circulars."
          />
          <ul className="mt-6 flex flex-wrap gap-3">
            {socials.map(([n, u]) => (
              <li key={n}>
                <a
                  className="btn btn-outline inline-flex items-center gap-2"
                  href={u}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{n}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 11. FINAL CTA BAND */}
      <CtaBand
        title="Need guidance with a defence pension or health card formality?"
        text="Submit a short assistance request and an experienced veteran volunteer will contact you via your preferred communication method."
      >
        <Link href="/request" className="btn btn-brass">
          Request Assistance
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact Us
        </Link>
      </CtaBand>
      <JsonLd
        data={webPageLd({
          name: "Ex-Servicemen Welfare & Pension Assistance in India",
          description:
            "Free, independent guidance for Indian ex-servicemen, veterans, widows, and families on SPARSH pensions, digital life certificates, family pension, death reports, NOK corrections, and ECHS cards.",
          path: "/",
        })}
      />
    </>
  );
}
