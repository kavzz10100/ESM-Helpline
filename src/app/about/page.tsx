import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, History, Target, Award, Quote } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { founder } from "@/lib/content";
import { site } from "@/lib/site";
import { SPARSH } from "@/lib/services";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "About Us | Ex-Servicemen Welfare & Support",
  description:
    "Learn about ESM Helpline's mission, veteran volunteers, and independent welfare guidance for Indian Armed Forces veterans, Veer Naris, and families.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "About Us | Ex-Servicemen Welfare & Support | ESM Helpline",
    description:
      "Learn about ESM Helpline's mission, veteran volunteers, and independent welfare guidance for Indian Armed Forces veterans, Veer Naris, and families.",
    images: [{ url: "/about.png", width: 1672, height: 941, alt: "About ESM Helpline Welfare Mission" }],
  },
};

const sources = [
  { name: "SPARSH", note: "Defence pension portal", url: SPARSH },
  { name: "Jeevan Pramaan", note: "Digital life certificate", url: "https://jeevanpramaan.gov.in/" },
  { name: "ECHS website", note: "Health scheme forms and cards", url: "https://echs.gov.in/" },
  { name: "Dept. of Ex-Servicemen Welfare", note: "Official scheme information", url: "https://desw.gov.in/faq" },
];

export default function About() {
  return (
    <>
      <PageBanner
        banner="about"
        title="About ESM Helpline"
        lead="Clear information and practical help for ex-servicemen and their families."
        crumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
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

        {/* Mission & History Grid */}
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
              <History className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="history" className="mt-5 font-serif text-2xl font-bold text-ink">
              Our Journey
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
              Founded in {site.founded} as a grassroots initiative, ESM Helpline bridges the gap between complex digital procedures and military families who need timely guidance.
            </p>
          </section>
        </div>

        {/* Seamless Founder Spotlight Card */}
     {/* Seamless Founder Spotlight Card (Brand Green) */}
        {founder && (
          <section
            aria-labelledby="founder-title"
            className="relative mt-14 overflow-hidden rounded-3xl border border-brand-700/50 bg-brand-800 text-white shadow-xl"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Founder Image Showcase */}
              <div className="relative min-h-[340px] overflow-hidden lg:col-span-5 lg:min-h-[420px]">
                <Image
                  src={founder.photo || "/about.png"}
                  alt={founder.name}
                  width={900}
                  height={600}
                  priority
                  className="h-full w-full object-cover object-[18%_center]"
                />
                {/* Horizontal blend feathering directly into brand green for desktop */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand-800 via-brand-800/80 to-transparent pointer-events-none" />
                {/* Vertical bottom blend feathering for mobile */}
                <div className="lg:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-800 via-brand-800/85 to-transparent pointer-events-none" />
              </div>

              {/* Founder Information & Bio in Brand Green */}
              <div className="relative z-10 flex flex-col justify-center bg-brand-800 p-8 sm:p-10 lg:col-span-7 lg:py-12 lg:pr-12">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass-300">
                  <Award className="h-4 w-4" />
                  <span>Leadership & Vision</span>
                </div>

                <h2 id="founder-title" className="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {founder.name}
                </h2>
                <p className="text-base font-semibold text-brass-200 sm:text-lg">
                  {founder.role}
                </p>

                <div className="relative mt-5">
                  <Quote className="absolute -left-2 -top-2.5 h-8 w-8 text-white/10" aria-hidden="true" />
                  <p className="relative pl-6 text-base leading-relaxed text-paper/90 sm:text-lg">
                    {founder.bio}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/15 pt-6 text-sm text-paper/80">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brass-400" />
                    Ex-Servicemen Welfare Support
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brass-400" />
                    Grassroots Veteran Advocacy
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <div className="mt-14">
          <PageFAQs
            title="FAQs about ESM Helpline"
            items={[
              {
                q: "What does ESM Helpline do?",
                a: "We provide practical information and guidance for ex-servicemen and families navigating pension and welfare formalities.",
              },
              {
                q: "Is ESM Helpline a government office?",
                a: "No. ESM Helpline is independent. Official departments and authorities process and decide applications.",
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
            name: "About ESM Helpline",
            description:
              "Learn about ESM Helpline's mission, veteran volunteers, and independent welfare guidance for Indian Armed Forces veterans, Veer Naris, and families.",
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