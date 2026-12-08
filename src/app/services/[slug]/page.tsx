import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  FileText,
  HeartHandshake,
  HelpCircle,
  Info,
  MessageSquare,
  Phone,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getService, getServiceRequestPath, services } from "@/lib/services";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import ServiceCard from "@/components/ServiceCard";
import ServiceDocumentChecklist from "@/components/ServiceDocumentChecklist";
import { breadcrumbLd, faqLd, serviceLd, webPageLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: s.metaTitle,
      description: s.metaDescription,
      images: [
        {
          url: s.image,
          width: 1200,
          height: 630,
          alt: s.title,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }: P) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const related = s.related
    .map((r) => getService(r))
    .filter(Boolean) as typeof services;

  return (
    <div className="bg-[#FAF8F5]">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: s.shortTitle },
        ]}
      />

      {/* A. Hero Section: Left Content with Slight Olive Gradient + Right Clear Image */}
      <header className="relative w-full overflow-hidden border-b border-[#C59B27]/30 bg-[#1F351E] text-[#FAF8F5]">
        {/* Desktop right-side clear image with soft left-edge gradient blend */}
        <div className="relative aspect-[16/9] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]">
          <Image
            src={s.image}
            alt={`${s.title} banner showing armed forces documentation`}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-center"
          />
          {/* Mobile bottom fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F351E] to-transparent lg:hidden"
          />
          {/* Desktop slight gradient feathering left edge into #1F351E while keeping right image crisp & clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-[#1F351E] via-[#1F351E]/55 via-25% to-transparent"
          />
        </div>

        <div className="container-x relative z-10 py-10 sm:py-14 lg:py-18 xl:py-20">
          <div className="max-w-xl lg:max-w-[52%]">
            {/* Category and Verification pill */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="rounded-full bg-[#C59B27] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1F351E] shadow-sm">
                {s.category} Assistance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/45 bg-[#142313]/75 px-3.5 py-1 text-xs font-semibold text-[#FAF8F5]">
                <Sparkles className="h-3 w-3 text-[#C59B27]" aria-hidden="true" />
                Independent Guidance
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#FAF8F5] sm:text-4xl lg:text-5xl">
              {s.title}
            </h1>
            <div className="mt-3.5 h-0.5 w-16 bg-[#C59B27]" aria-hidden="true" />

            {/* Short Explanation */}
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#FAF8F5]/90 font-medium">
              {s.summary}
            </p>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={getServiceRequestPath(s.slug)}
                className="btn-glossy w-full sm:w-auto px-7 py-3 text-base font-bold shadow-xl text-center"
              >
                Request Assistance
              </Link>
              <a
                href="#process-steps"
                className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#FAF8F5]/35 bg-[#142313]/60 px-6 py-3 text-base font-semibold text-[#FAF8F5] transition-all duration-200 hover:border-[#C59B27] hover:bg-[#142313]/90 no-underline text-center"
              >
                Learn About the Process
              </a>
              {s.slug === "echs-card" && (
                <Link
                  href="/echs-locator"
                  className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#C59B27]/70 bg-[#142313]/75 px-5 py-3 text-base font-semibold text-[#E5C77A] transition-all duration-200 hover:bg-[#142313] no-underline text-center"
                >
                  ECHS Polyclinic &amp; Hospital Locator
                </Link>
              )}
            </div>

            {/* Helpful Notice Pill */}
            <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-[#FAF8F5]/85">
              <Shield className="h-4 w-4 text-[#C59B27] shrink-0" aria-hidden="true" />
              <span>Independent veteran guidance • Official decisions rest with competent defence authorities</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Article */}
      <article className="container-x py-10 sm:py-14 lg:py-16 space-y-12 sm:space-y-16">
        
        {/* B. What This Service Means */}
        <section aria-labelledby="intro-heading" className="border-b border-[#1F351E]/15 pb-12 sm:pb-14">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7414]">
              Service Definition
            </p>
            <h2 id="intro-heading" className="mt-2 font-serif text-2xl font-bold text-[#1F351E] sm:text-3xl">
              What This Service Means for Defence Beneficiaries
            </h2>
            <div className="mt-3 h-0.5 w-16 bg-[#C59B27]" aria-hidden="true" />
            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#46513E]">
              {s.introduction.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {s.overview && s.overview.length > 0 && (
              <div className="mt-8 border-t border-[#1F351E]/12 pt-6">
                <div className="border-l-2 border-[#C59B27] pl-5 space-y-2.5">
                  <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-[#1F351E]">
                    <Info className="h-4 w-4 text-[#C59B27] shrink-0" aria-hidden="true" />
                    <span>Key Policy Context</span>
                  </h3>
                  {s.overview.map((ov, i) => (
                    <p key={i} className="text-sm sm:text-base text-[#46513E] leading-relaxed">
                      {ov}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* C. Who May Need This Service & When It Is Required */}
        <section aria-labelledby="eligibility-heading" className="space-y-6">
          <div>
            <span className="chip">Target Beneficiaries &amp; Timelines</span>
            <h2 id="eligibility-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Who Needs This Service &amp; When It Is Required
            </h2>
            <p className="mt-2 text-base text-muted max-w-2xl">
              Verify who qualifies for this welfare assistance and the specific life events or official deadlines when action is required.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* 1. Who May Need This */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-ink">Who May Need This</h3>
              </div>
              <ul className="space-y-3">
                {s.whoFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-base text-ink">
                    <span className="h-2 w-2 rounded-full bg-brand-700 mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. When This Service is Required */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                  <Calendar className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-ink">When It Is Required</h3>
              </div>
              <ul className="space-y-3">
                {(s.whenRequired || [
                  "Upon formal occurrence of the military or life milestone.",
                  "When updating details on SPARSH, Record Office, or ECHS.",
                  "To resolve delays or discrepancies in monthly pension or healthcare benefits.",
                ]).map((timing, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-base text-ink">
                    <span className="h-2 w-2 rounded-full bg-amber-600 mt-2 shrink-0" />
                    <span>{timing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Official Qualifying Criteria */}
            <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass-50 text-brass-700">
                  <Info className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-ink">Official Eligibility</h3>
              </div>
              <ul className="space-y-3">
                {s.eligibility.map((cond, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-base text-ink">
                    <span className="h-2 w-2 rounded-full bg-brass-600 mt-2 shrink-0" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* D. Documents Required (Separating Mandatory vs Conditional) */}
        <section id="documents" aria-labelledby="documents-heading" className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 lg:p-10 shadow-card">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div className="max-w-2xl">
              <span className="chip">Documentation Guide</span>
              <h2 id="documents-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Documents Required: Mandatory &amp; Conditional Checklist
              </h2>
              <p className="mt-2 text-base text-muted">
                Official authorities strictly separate mandatory core records from conditional documents that apply only in specific situations. Check off records as you assemble your dossier.
              </p>
            </div>
            <Link
              href={`/document-checklist?service=${s.slug}`}
              className="btn-glossy btn-sm shrink-0 whitespace-nowrap"
            >
              Print / Download PDF Checklist
            </Link>
          </div>

          <ServiceDocumentChecklist documents={s.documents} serviceTitle={s.title} />

          <p className="mt-6 text-xs sm:text-sm text-muted">
            * Note: Requirements can vary slightly by military arm (Army, Navy, Air Force) and individual Record Office regulations. Confirm specific forms with the authority handling your case.
          </p>
        </section>

        {/* E. Step-by-Step Process */}
        <section id="process-steps" aria-labelledby="steps-heading" className="space-y-6">
          <div>
            <span className="chip">Official Procedure</span>
            <h2 id="steps-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Official Application Procedure
            </h2>
            <p className="mt-2 text-base text-muted max-w-2xl">
              These steps describe how applicants work with the relevant government portal or office. ESM Helpline can explain the procedure and review documents; applicants submit directly to the authority, which decides eligibility and outcomes.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.steps.map((st, i) => (
              <div
                key={st.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-sm font-bold text-white">
                      0{i + 1}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brass-700 bg-brass-50 px-2.5 py-1 rounded-full">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-ink">{st.title}</h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted">
                    {st.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* F. Common Problems & Practical Solutions */}
        {s.commonProblems && s.commonProblems.length > 0 && (
          <section aria-labelledby="problems-heading" className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 lg:p-10 shadow-card">
            <div className="max-w-3xl mb-8">
              <span className="chip">Troubleshooting &amp; FAQs</span>
              <h2 id="problems-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Common Difficulties &amp; How Our Assistance Helps
              </h2>
              <p className="mt-2 text-base text-muted">
                Veterans and families frequently encounter technical and procedural roadblocks. Here is what typically causes delays and how to resolve them.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {s.commonProblems.map((prob, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-100 bg-paper p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 shrink-0 text-alert-700 mt-1" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-ink">{prob.issue}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    <strong>The Difficulty:</strong> {prob.explanation}
                  </p>
                  <div className="rounded-xl border border-brand-200 bg-brand-50/70 p-3.5 text-sm leading-relaxed text-ink">
                    <strong className="text-brand-900 block font-semibold mb-1">
                      Recommended Next Step / Helpline Assistance:
                    </strong>
                    {prob.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* G. How Our Helpline Helps */}
        <section aria-labelledby="helpline-heading" className="rounded-3xl border border-brand-100 bg-brand-900 text-white p-6 sm:p-8 lg:p-10 shadow-lift">
          <div className="max-w-3xl mb-6">
            <span className="inline-block rounded-full bg-brass-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
              Volunteer Guidance
            </span>
            <h2 id="helpline-heading" className="mt-3 text-white font-serif text-2xl sm:text-3xl font-bold">
              How ESM Helpline Supports You
            </h2>
            <p className="mt-2 text-base text-paper/85">
              We provide procedural information and help readers find relevant documents and official sources. The applicable authority processes and decides applications.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {s.helplineHelp.map((help, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-brass-300 mt-0.5" aria-hidden="true" />
                <p className="text-sm sm:text-base text-paper/95 leading-relaxed font-medium">
                  {help}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/20 bg-black/30 p-4 text-xs sm:text-sm text-paper/80">
            <strong>Important Principle:</strong> ESM Helpline does not charge any fee. We do not approve, sanction, or expedite government cases. Official determinations are made solely by the authorized government portals and Record Offices.
          </div>
        </section>

        {/* H. Official Resources & Portals */}
        <section aria-labelledby="resources-heading" className="space-y-6">
          <div>
            <span className="chip">Verified Government Portals</span>
            <h2 id="resources-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Official Portals, Application Links &amp; References
            </h2>
            <p className="mt-2 text-base text-muted max-w-2xl">
              Only rely on authentic, government-hosted websites. Here are the direct authorized portals for this service.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.officialLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition-all hover:border-brand-700 hover:shadow-card no-underline"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded-md">
                      Official Portal
                    </span>
                    <ExternalLink className="h-4 w-4 text-muted group-hover:text-brand-800 transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-ink group-hover:text-brand-800 transition-colors">
                    {link.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {link.note}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-100 text-xs font-semibold text-brand-800 flex items-center gap-1 group-hover:underline">
                  Visit Official Website <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* I. Frequently Asked Questions (6–10 FAQs) */}
        <section id="faqs" aria-labelledby="faqs-heading" className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 lg:p-10 shadow-card">
          <div className="max-w-3xl mb-8">
            <span className="chip">Search Intent &amp; Answers</span>
            <h2 id="faqs-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Frequently Asked Questions About {s.shortTitle}
            </h2>
            <p className="mt-2 text-base text-muted">
              Clear, factual answers to the most common questions asked by defence pensioners, Veer Naris, and family members.
            </p>
          </div>

          <div className="space-y-3.5">
            {s.faqs.map((faq, idx) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-brand-100 bg-paper p-5 open:bg-white open:shadow-sm sm:px-6 transition-all"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-base sm:text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-2.5">
                    <HelpCircle className="h-5 w-5 shrink-0 text-brand-700 mt-1" aria-hidden="true" />
                    <span>{faq.q}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-brass-700 transition-transform group-open:rotate-45 shrink-0"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 pt-3 border-t border-brand-100/60 pl-7 text-sm sm:text-base leading-relaxed text-muted">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* J. Related Services */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="chip">Connected Welfare Services</span>
                <h2 id="related-heading" className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  Related Welfare Services
                </h2>
                <p className="mt-1 text-base text-muted">
                  Explore other related pension and record guides that frequently apply to your situation.
                </p>
              </div>
              <Link href="/services" className="btn btn-outline btn-sm shrink-0">
                View all services
              </Link>
            </div>

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ServiceCard key={rel.slug} s={rel} />
              ))}
            </ul>
          </section>
        )}

        {/* K. Link to the shared Request Assistance form */}
        <section
          id="request-assistance"
          aria-labelledby="cta-heading"
          className="rounded-3xl border-2 border-brand-700 bg-white p-6 sm:p-8 lg:p-12 shadow-lift"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="chip">Direct Assistance</span>
              <h2 id="cta-heading" className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                Need Guidance with {s.shortTitle}?
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Use the ESM Helpline request form to describe the guidance you need. Our assistance is independent of government application submission and approval.
              </p>

              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4 space-y-2.5 text-sm text-ink">
                <div className="flex items-center gap-2 font-semibold text-brand-900">
                  <ShieldCheck className="h-4 w-4 text-brand-700" />
                  <span>Safety and independence</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  • ESM Helpline is independent and is not a government department.<br />
                  • Do not share passwords, PINs, or Aadhaar OTPs.<br />
                  • Official applications and decisions remain with the competent authority.
                </p>
              </div>

              {site.contact.email && (
                <div className="pt-2 text-sm text-muted">
                  <span>Prefer email? Write directly to </span>
                  <a href={`mailto:${site.contact.email}`} className="font-semibold text-brand-800 underline">
                    {site.contact.email}
                  </a>
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-4 rounded-2xl border border-brand-100 bg-paper p-5 sm:p-7 lg:col-span-5">
              <h3 className="text-lg font-bold text-ink">Continue to the request form</h3>
              <p className="text-sm leading-relaxed text-muted">
                The shared form creates an ESM Helpline request; it does not file an application with a government authority.
              </p>
              <Link href={getServiceRequestPath(s.slug)} className="btn btn-glossy w-full">
                Request {s.shortTitle} Assistance
              </Link>
              <Link href="/track" className="font-semibold text-brand-800 underline hover:text-brand-900">
                Track an existing ESM Helpline request
              </Link>
            </div>
          </div>
        </section>

        {/* Independent Disclaimer */}
        <aside role="note" className="rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm leading-relaxed text-brand-900 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 text-brand-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-base text-brand-900">
                Independent Welfare Assistance Service — Not a Government Office
              </p>
              <p className="mt-1 text-muted text-xs sm:text-sm leading-relaxed">
                ESM Helpline is an independent volunteer welfare initiative for Indian Ex-Servicemen and their families. We provide educational guidance, document review, and procedural clarity. We are not affiliated with the Ministry of Defence, Indian Armed Forces, PCDA, SPARSH, or ECHS. All administrative actions, sanctions, and final approvals are decided exclusively by the competent official authorities.
              </p>
            </div>
          </div>
        </aside>

      </article>

      {/* Floating / Sticky Quick Enquiry Button throughout each service page */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <Link
          href={getServiceRequestPath(s.slug)}
          className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brass-600 via-brass-500 to-brass-600 px-5 py-3 text-sm font-bold text-ink shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-lift focus:outline-none focus:ring-2 focus:ring-brass-400 focus:ring-offset-2 border border-brass-400/60 no-underline"
          aria-label="Quick enquiry: request assistance for this service"
        >
          <MessageSquare className="h-4 w-4 text-ink" aria-hidden="true" />
          <span className="hidden sm:inline">Request Guidance on {s.shortTitle}</span>
          <span className="sm:hidden">Request Help</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Structured Data: Breadcrumb, Service, FAQ & WebPage */}
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.shortTitle, path: `/services/${s.slug}` },
          ]),
          faqLd(s.faqs),
          serviceLd(s),
          webPageLd({
            name: s.title,
            description: s.metaDescription,
            path: `/services/${s.slug}`,
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: s.shortTitle, path: `/services/${s.slug}` },
            ],
          }),
        ]}
      />
    </div>
  );
}
