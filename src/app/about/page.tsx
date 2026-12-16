import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  ExternalLink,
  Eye,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { FounderSection } from "@/components/home/HomeSections";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { SPARSH } from "@/lib/services";
import { breadcrumbLd, orgLd, webPageLd } from "@/lib/jsonld";
import { CONTACT, SITE_NAME } from "@/lib/site";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "About Us – Veteran Pension & Welfare Guidance",
  description: `Learn about ${SITE_NAME}, an independent ex-servicemen pension, SPARSH, ECHS, and family welfare initiative originated in Polur, Tiruvannamalai, Tamil Nadu.`,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: `About ${SITE_NAME} | Veteran Pension & Welfare Guidance`,
    description: `Learn about ${SITE_NAME}, an independent ex-servicemen pension, SPARSH, ECHS, and family welfare initiative originated in Polur, Tiruvannamalai, Tamil Nadu.`,
    images: [
      {
        url: "/banners/about-veterans.webp",
        width: 1600,
        height: 900,
        alt: `About ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${SITE_NAME} | Veteran Pension & Welfare Guidance`,
    description: `Learn about ${SITE_NAME}, an independent ex-servicemen pension, SPARSH, ECHS, and family welfare initiative originated in Polur, Tiruvannamalai, Tamil Nadu.`,
    images: ["/banners/about-veterans.webp"],
  },
};

const CORE_VALUES = [
  {
    icon: Compass,
    title: "Plain-Language Clarity",
    description:
      "We translate complex pension circulars, Part II orders, and ECHS instructions into clear checklists that senior veterans and Veer Naris can act on confidently.",
  },
  {
    icon: HeartHandshake,
    title: "Dignity & Respect",
    description:
      "Every ex-serviceman, Veer Nari, and Next of Kin is guided with patience and respect for the service rendered to the nation.",
  },
  {
    icon: LockKeyhole,
    title: "Credential Safety First",
    description:
      "We never ask for bank passwords, ATM PINs, or Aadhaar/SPARSH OTPs. Authenticated submissions always happen on official government portals.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Independence",
    description:
      "We clearly distinguish our educational guidance from official Ministry of Defence, PCDA, ECHS, and Sainik Board authorities.",
  },
];

const SOURCES = [
  {
    name: "SPARSH Defence Pension Portal",
    note: "PPO lookup, pension slips, PDV, and DLC tracking",
    url: SPARSH,
  },
  {
    name: "PCDA (Pensions) Prayagraj",
    note: "Official OROP tables, circulars, and PPO orders",
    url: "https://pcdapension.nic.in/",
  },
  {
    name: "Jeevan Pramaan Portal",
    note: "Official Digital Life Certificate submission & Face App",
    url: "https://jeevanpramaan.gov.in/",
  },
  {
    name: "Central Organisation ECHS",
    note: "64KB smart card portal, circulars, and polyclinic directory",
    url: "https://echs.gov.in/",
  },
  {
    name: "Dept. of Ex-Servicemen Welfare (DESW / KSB)",
    note: "Kendriya Sainik Board welfare schemes and Rajya Sainik Boards",
    url: "https://desw.gov.in/ksb-welfare-schemes",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Independent Veteran Initiative"
        title="About ESM Network"
        description="Clear information and practical help for Indian Army, Navy, Air Force, and CAPF/CRPF ex-servicemen, Veer Naris, and their families."
        image="/banners/about-veterans.webp"
        imageAlt="Senior Indian Armed Forces veterans conversing warmly with a family member at a veteran welfare centre"
        imagePosition="72% 28%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* 1. About ESM Network & 2. Mission and Vision */}
      <section className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16">
        <div className="container-x">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-[#DDE3DB] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
                1. About ESM Helpline &amp; Network
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[#183D2B] sm:text-4xl">
                Serving Those Who Served the Nation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#303A34] sm:text-lg">
                {SITE_NAME} is an independent, non-government veteran support portal dedicated to helping Indian Armed Forces Ex-Servicemen, Defence Pensioners, Veer Naris, Next of Kin, and eligible CAPF veterans navigate post-service documentation with confidence.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#303A34]">
                Whether understanding SPARSH pension migration, submitting an annual Digital Life Certificate, initiating a family pension claim, correcting Next of Kin records, or locating an ECHS polyclinic, we help families prepare verified paperwork before visiting official offices.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white shadow-card">
                <Image
                  src="/founder-about.webp"
                  alt="ESM Network veteran guidance desk supporting ex-servicemen and families"
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. Mission & Vision */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
            <section
              className="rounded-[14px] border border-[#DDE3DB] bg-white p-7 shadow-card"
              aria-labelledby="mission-heading"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2
                id="mission-heading"
                className="mt-5 font-heading text-2xl font-bold text-[#183D2B]"
              >
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#303A34]">
                To support and empower ex-servicemen, Veer Naris, and military families with clear procedural guidance, structured document checklists, and verified links to official defence portals so no eligible beneficiary is delayed by avoidable paperwork errors.
              </p>
            </section>

            <section
              className="rounded-[14px] border border-[#DDE3DB] bg-white p-7 shadow-card"
              aria-labelledby="vision-heading"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2
                id="vision-heading"
                className="mt-5 font-heading text-2xl font-bold text-[#183D2B]"
              >
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#303A34]">
                A trusted, accessible nationwide knowledge desk where every retired soldier, family pensioner, and Next of Kin across India&apos;s 28 States and 8 Union Territories can find plain-language answers and state Sainik Board resources in one place.
              </p>
            </section>
          </div>
        </div>
      </section>

      {/* 3. Our Journey */}
      <section className="border-b border-[#DDE3DB] bg-white py-12 sm:py-16" aria-labelledby="journey-heading">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
              Our Journey
            </span>
            <h2
              id="journey-heading"
              className="mt-3 font-heading text-3xl font-bold text-[#183D2B]"
            >
              From Polur Local Guidance to a Nationwide Resource
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#303A34]">
              Originating in Polur, Tiruvannamalai District, Tamil Nadu, ESM Network grew out of firsthand assistance provided to fellow retired soldiers, elderly pensioners, and Veer Naris struggling with legacy PPOs, SPARSH portal transitions, and Next of Kin record mismatches.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#303A34]">
              Recognising that pensioners across India face the same procedural hurdles, the initiative expanded into a structured digital portal featuring step-by-step service handbooks, interactive document checklist builders, an ECHS polyclinic locator, and a 36-State &amp; Union Territory Sainik Welfare directory.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Founder / Leadership */}
      <FounderSection variant="about" />

      {/* 5. Our Core Values */}
      <section className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16" aria-labelledby="values-heading">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#DDE3DB] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B]">
              Principles We Uphold
            </span>
            <h2 id="values-heading" className="mt-3 font-heading text-3xl font-bold text-[#183D2B]">
              Our Core Values
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#183D2B]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#303A34]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Official Sources & Independence + 7. Contact Information */}
      <div className="bg-white py-12 sm:py-16">
        <div className="container-x space-y-12">
          <section aria-labelledby="are">
            <h2 id="are" className="sr-only">
              Official Independence Notice
            </h2>
            {independentNotice}
          </section>

          <section aria-labelledby="sources">
            <div className="max-w-3xl">
              <h2 id="sources" className="font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl">
                Official Sources &amp; Authoritative Portals
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#303A34]">
                We base our guidance strictly on official government portals and clarify when notes stem from operational helpline experience.
              </p>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-[14px] border border-[#DDE3DB] bg-[#F5F4EC] p-5 no-underline shadow-sm transition-colors hover:border-[#D8BC72] hover:bg-white"
                  >
                    <span className="flex items-start justify-between gap-2 font-heading text-base font-bold text-[#183D2B]">
                      {s.name}
                      <ExternalLink
                        className="mt-1 h-4 w-4 shrink-0 text-[#294C38] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1.5 text-sm text-[#303A34]">{s.note}</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Verified Contact Information */}
          <section
            aria-labelledby="about-contact-heading"
            className="rounded-[14px] border border-[#DDE3DB] bg-[#F5F4EC] p-6 sm:p-8"
          >
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
                  Contact Information
                </span>
                <h2
                  id="about-contact-heading"
                  className="mt-2 font-heading text-2xl font-bold text-[#183D2B]"
                >
                  Connect With {SITE_NAME}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#303A34]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                    <span>{CONTACT.address}</span>
                  </li>
                  {CONTACT.phone && (
                    <li className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                      <a href={`tel:${CONTACT.phone}`} className="font-semibold text-[#183D2B] underline">
                        {CONTACT.phoneDisplay ?? CONTACT.phone}
                      </a>
                    </li>
                  )}
                  {CONTACT.email && (
                    <li className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                      <a href={`mailto:${CONTACT.email}`} className="font-semibold text-[#183D2B] underline">
                        {CONTACT.email}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Link href="/request" className="btn btn-brass px-5 py-2.5 text-sm font-bold">
                  Request Assistance
                </Link>
                <Link href="/contact" className="btn btn-outline px-5 py-2.5 text-sm font-semibold">
                  Open Contact Page
                </Link>
              </div>
            </div>
          </section>

          <PageFAQs
            title="FAQs about ESM Network"
            items={[
              {
                q: "What does ESM Network do?",
                a: "We provide practical information and guidance for ex-servicemen and families navigating pension and welfare formalities.",
              },
              {
                q: "Is ESM Network a government office?",
                a: "No. ESM Network is independent. Official departments and authorities process and decide applications.",
              },
              {
                q: "Which veteran welfare topics can I ask about?",
                a: "You can explore our guides on SPARSH pensions, Digital Life Certificates, death reporting, family pension, NOK record corrections, ECHS cards, and state Sainik Board directories.",
              },
            ]}
          />
        </div>
      </div>

      <CtaBand
        title="Need a hand with a formality?"
        text="Tell us what you need and we will guide you to the right office or portal."
      >
        <Link href="/request" className="btn btn-brass">
          Request Assistance
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact Us
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          orgLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          webPageLd({
            name: "About ESM Network",
            description:
              "Learn about ESM Network's mission and independent welfare information for Indian Armed Forces veterans, Veer Naris, and families.",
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
