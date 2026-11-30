import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  HeartHandshake,
  ListChecks,
  Lock,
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

const quick = [
  {
    href: "/request",
    Icon: ClipboardList,
    t: "Request Assistance",
    d: "Submit a simple form and an experienced veteran volunteer will contact you.",
  },
  {
    href: "/track",
    Icon: FileSearch,
    t: "Track a Request",
    d: "Check the status of your guidance request using your request ID and mobile number.",
  },
  {
    href: "/contact",
    Icon: Phone,
    t: "Contact the Helpline",
    d: "Reach our volunteer desk directly by email, WhatsApp network, or phone.",
  },
];

const how = [
  {
    Icon: ListChecks,
    t: "Choose the required service",
    d: "Browse our guides on SPARSH pensions, Digital Life Certificates, ECHS smart cards, or NOK documentation to understand what documents you need.",
  },
  {
    Icon: ClipboardList,
    t: "Submit an assistance request",
    d: "Fill out a short assistance request form with your basic details. We never ask for sensitive passwords, banking credentials, or Aadhaar OTPs.",
  },
  {
    Icon: FileSearch,
    t: "Our team reviews the request",
    d: "An experienced veteran volunteer reviews your case and identifies the official procedure, forms, and relevant Record Office channels.",
  },
  {
    Icon: HeartHandshake,
    t: "Receive guidance on the next steps",
    d: "Receive clear, one-on-one guidance via phone or WhatsApp on how to apply through official government portals. Approvals rest with official authorities.",
  },
];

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
      {/* 1. Hero Section */}
      <HeroCarousel />

      {/* Quick Action Overlap Bar */}
      <section aria-label="Quick actions" className="container-x relative z-10 -mt-14 sm:-mt-16">
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {quick.map(({ href, Icon, t, d }) => (
            <li key={href} className="relative">
              <Link
                href={href}
                className="group flex h-full items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 no-underline shadow-lift transition-all hover:-translate-y-0.5 hover:border-brass-500 sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brass-50 text-brass-700 transition-colors group-hover:bg-brass-100">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2 font-serif text-lg sm:text-xl font-bold text-ink">
                    {t}
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm sm:text-base leading-relaxed text-muted">
                    {d}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Featured Services Section */}
      <section className="container-x section" id="services" aria-labelledby="services-h">
        <SectionHeading
          id="services-h"
          title="Featured Welfare Services for Ex-Servicemen &amp; Families"
          lead="Explore comprehensive guides for Life Certificates, SPARSH family pensions, death intimation, NOK corrections, and ECHS smart cards, complete with document checklists and official portal links."
          action={
            <Link href="/services" className="btn btn-outline btn-sm">
              View all services
            </Link>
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

      {/* 3. How It Works Section */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="how-h">
        <div className="container-x section">
          <SectionHeading
            id="how-h"
            title="How It Works"
            lead="Four straightforward steps from initial question to clear, official guidance."
          />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {how.map(({ Icon, t, d }, i) => (
              <li
                key={t}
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
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {t}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted">
                  {d}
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

      {/* 4. Trust & Credibility: Purpose, Core Commitments & Impact */}
      <section className="container-x section" aria-labelledby="trust-h">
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

        {/* Dynamic Real Testimonials (only if verified) */}
        {testimonials.length > 0 && (
          <div className="mt-12">
            <h3 className="font-serif text-2xl font-bold text-ink mb-6">What Families Say</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="card">
                  <blockquote className="text-lg leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-base font-semibold">
                    {t.name},{" "}
                    <span className="font-normal text-muted">{t.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5. About the Helpline & Founder Profile */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="about-h">
        <div className="container-x section grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="chip">About Our Mission</span>
            <h2 id="about-h" className="mt-3">
              Committed to the Welfare of Indian Armed Forces Veterans
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
              {founder
                ? founder.bio
                : `ESM Helpline was founded in ${site.founded} as an independent welfare initiative to assist Indian Armed Forces veterans, Veer Naris, and their families with pension documentation, SPARSH migration, life certificates, and healthcare entitlements.`}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Whether you are an elderly pensioner who requires step-by-step assistance with biometric Jeevan Pramaan identification, a Veer Nari claiming family pension, or an ex-serviceman applying for a 64KB ECHS smart card, our volunteer desk is here to guide you with patience, dignity, and respect.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/about" className="btn btn-glossy">
                Read our full story
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact our desk
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-brand-100 bg-paper p-6 sm:p-8 shadow-card">
              <div className="flex items-center gap-4 border-b border-brand-100 pb-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white font-serif text-xl font-bold">
                  KM
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink">
                    {founder?.name ?? "K Mathialagan"}
                  </h3>
                  <p className="text-sm font-semibold text-brass-700">
                    {founder?.role ?? "Army Veteran & Welfare Specialist"}
                  </p>
                  <p className="text-xs text-muted">Polur, Tiruvannamalai, Tamil Nadu</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-ink font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                  <span>Army Veteran with deep operational background</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                  <span>Specialist in SPARSH &amp; PCDA Pension procedures</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                  <span>Direct assistance for Veer Naris and elderly pensioners</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-700 shrink-0" aria-hidden="true" />
                  <span>Free community guidance — zero commercial motive</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Blog Preview Section */}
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

      {/* 7. Gallery Section */}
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

      {/* 8. FAQs Section */}
      <section className="border-y border-brand-100 bg-white" aria-labelledby="faq-h">
        <div className="container-x section grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 id="faq-h">FAQs About Ex-Servicemen Welfare &amp; Support</h2>
            <p className="mt-3 text-lg text-muted">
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

      {/* 9. Final CTA Band */}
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
