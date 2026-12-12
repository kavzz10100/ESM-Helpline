import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, ExternalLink, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { SPARSH } from "@/lib/services";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "About Us | Ex-Servicemen Welfare & Support",
  description:
    "Learn about ESM Helpline Polur's mission and independent welfare information for Indian Army, Navy, Air Force, and CAPF/CRPF veterans, Veer Naris, and families.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About Us | Ex-Servicemen Welfare & Support | ESM Helpline Polur",
    description:
      "Learn about ESM Helpline Polur's mission and independent welfare information for Indian Army, Navy, Air Force, and CAPF/CRPF veterans, Veer Naris, and families.",
    images: [{ url: "/banners/about-veterans.jpg", width: 1600, height: 900, alt: "About ESM Helpline Polur Welfare Mission" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Ex-Servicemen Welfare & Support | ESM Helpline Polur",
    description:
      "Learn about ESM Helpline Polur's mission and independent welfare information for Indian Army, Navy, Air Force, and CAPF/CRPF veterans, Veer Naris, and families.",
    images: ["/banners/about-veterans.jpg"],
  },
};

const sources = [
  { name: "SPARSH", note: "Defence pension portal", url: SPARSH },
  { name: "Jeevan Pramaan", note: "Digital life certificate", url: "https://jeevanpramaan.gov.in/" },
  { name: "ECHS website", note: "Health scheme forms and cards", url: "https://echs.gov.in/" },
  { name: "Dept. of Ex-Servicemen Welfare", note: "KSB welfare schemes directory", url: "https://desw.gov.in/ksb-welfare-schemes" },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Independent Veteran Initiative"
        title="About ESM Helpline Polur"
        description="Clear information and practical help for Army, Navy, Air Force, and CAPF/CRPF ex-servicemen and their families."
        image="/banners/about-veterans.jpg"
        imageAlt="Senior Indian Armed Forces veterans conversing warmly with a family member at a veteran welfare centre"
        imagePosition="72% 28%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <div className="container-x section">
        {/* Intro Tagline */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-800 border border-brand-200">
            Dedicated Service
          </span>
          <p className="mt-4 text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed text-ink">
            We are a passionate team dedicated to helping ex-servicemen and their families navigate welfare formalities with clear information and dedicated step-by-step guidance.
          </p>
        </div>

        {/* Mission & approach */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          <section className="rounded-2xl border border-brand-100 bg-white p-7 shadow-sm transition hover:shadow-md" aria-labelledby="mission">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="mission" className="mt-5 font-serif text-2xl font-bold text-ink">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              To support and empower ex-soldiers and their families with clear information and practical help, ensuring every veteran feels valued, supported, and connected.
            </p>
          </section>

          <section className="rounded-2xl border border-brand-100 bg-white p-7 shadow-sm transition hover:shadow-md" aria-labelledby="history">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="history" className="mt-5 font-serif text-2xl font-bold text-ink">
              Our Approach
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              We explain procedures in plain language, provide checklists, and link to official sources. The relevant government authority remains responsible for processing and deciding applications.
            </p>
          </section>
        </div>

        {/* Founder & Initiative Profile */}
        <section
          aria-labelledby="about-founder-heading"
          className="mt-14 grid items-center gap-8 rounded-2xl border border-[#E5E9E1] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <div className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-2xl border border-[#D5B66A]/45 bg-[#10291D]">
              <Image
                src="/CEO.jpeg"
                alt="Founder of ESM Helpline Polur — independent Indian Ex-Servicemen Welfare & Assistance Portal"
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <span className="chip">Founder &amp; Veteran Initiative</span>
            <h2 id="about-founder-heading" className="mt-3 font-heading text-2xl font-bold text-[#202A24] sm:text-3xl">
              Standing Beside Those Who Served, Long After Uniform
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#202A24]/90">
              ESM Helpline Polur was founded to give Army, Navy, Air Force, and CAPF/CRPF veterans, Veer Naris, and families a clear, dignified starting point when navigating pension documentation, SPARSH formalities, and ECHS procedures.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#4B574E]">
              By translating official circulars into structured checklists and connecting readers directly to competent government portals, this initiative helps families prepare accurate records without unnecessary travel or confusion.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <div className="mt-14">
          <PageFAQs
            title="FAQs about ESM Helpline Polur"
            items={[
              {
                q: "What does ESM Helpline Polur do?",
                a: "We provide practical information and guidance for ex-servicemen and families navigating pension and welfare formalities.",
              },
              {
                q: "Is ESM Helpline Polur a government office?",
                a: "No. ESM Helpline Polur is independent. Official departments and authorities process and decide applications.",
              },
              {
                q: "Which veteran welfare topics can I ask about?",
                a: "You can explore our guides on life certificates, death reporting, family pension, NOK record corrections and ECHS cards.",
              },
            ]}
          />
        </div>

        {/* Independent Notice */}
        <section className="mt-14" aria-labelledby="are">
          <h2 id="are" className="sr-only">
            What we are, and are not
          </h2>
          {independentNotice}
        </section>

        {/* Sources Section */}
        <section className="mt-14" aria-labelledby="sources">
          <div className="max-w-3xl">
            <h2 id="sources" className="font-serif text-2xl font-bold text-ink">
              Our Official Sources
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted sm:text-lg">
              We base our guidance strictly on official portals and clarify when notes stem from helpline operational experience.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {sources.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 no-underline shadow-sm transition hover:border-brass-400 hover:shadow-md"
                >
                  <span className="flex items-start justify-between gap-2 font-serif text-lg font-bold text-ink">
                    {s.name}
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-brand-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-sm text-muted">{s.note}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <CtaBand
        title="Need a hand with a formality?"
        text="Tell us what you need and we will guide you to the right office or portal."
      >
        <Link href="/request" className="btn btn-brass">
          Request assistance
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact us
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          webPageLd({
            name: "About ESM Helpline Polur",
            description:
              "Learn about ESM Helpline Polur's mission and independent welfare information for Indian Armed Forces veterans, Veer Naris, and families.",
            path: "/about",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ],
          }),
        ]}
      />
    </>
  );
}