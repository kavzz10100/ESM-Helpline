import type { Metadata } from "next";
import Link from "next/link";
import ServiceFinder from "@/components/ServiceFinder";
import ServiceHero from "@/components/ServiceHero";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "Ex-Servicemen Welfare Services & Pension Guides",
  description:
    "Explore procedural help for SPARSH PPO lookup, Digital Life Certificate submission, death reporting, Veer Nari family pension, NOK corrections, and ECHS cards.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: `Ex-Servicemen Welfare Services & Pension Guides | ${SITE_NAME}`,
    description:
      "Explore procedural help for SPARSH PPO lookup, Digital Life Certificate submission, death reporting, Veer Nari family pension, NOK corrections, and ECHS cards.",
    images: [{ url: "/banners/services.webp", width: 1920, height: 800, alt: "Ex-Servicemen Welfare Services and Application Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Ex-Servicemen Welfare Services & Pension Guides | ${SITE_NAME}`,
    description:
      "Explore procedural help for SPARSH PPO lookup, Digital Life Certificate submission, death reporting, Veer Nari family pension, NOK corrections, and ECHS cards.",
    images: ["/banners/services.webp"],
  },
};

export default function ServicesPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Services" }];
  return (
    <>
      <ServiceHero
        badge="Pension, Records & ECHS"
        icon="file"
        title="Services for Ex-Servicemen and Families"
        shortDescription="Step-by-step assistance guides for SPARSH defence pensions, Digital Life Certificates, Veer Nari family pension claims, NOK corrections, and ECHS cards."
        backgroundImage="/banners/services.webp"
        imageAlt="Senior Indian veteran and welfare advisor reviewing pension documentation at a helpdesk"
        imagePosition="72% 35%"
        lastUpdated="December 2026"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
        primaryCta={{ label: "Request Assistance", href: "/request" }}
        secondaryCta={{ label: "Check Eligibility", href: "/eligibility-checker" }}
      />
      <div className="container-x pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20">
        <ServiceFinder />
        <PageFAQs
          title="FAQs about Ex-Servicemen Welfare Services"
          items={[
            {
              q: "Which ex-servicemen welfare services are covered?",
              a: "Our guides cover SPARSH PPO assistance, Digital Life Certificates, death reporting, Veer Nari family pension, Next of Kin record corrections, and ECHS smart card applications.",
            },
            {
              q: `Are these services provided directly by ${SITE_NAME}?`,
              a: `${SITE_NAME} is an independent initiative offering educational and documentation guidance. Applications are submitted to and decided by official defence authorities.`,
            },
            {
              q: "How do I request help with a welfare service?",
              a: "Choose a service above, review its checklist, and use the Request Assistance form to tell us what guidance you need.",
            },
          ]}
        />
        <div className="mt-12">{independentNotice}</div>
      </div>
      <CtaBand title="Ready to get started?" text="Pick a service above, locate ECHS clinics & hospitals, generate a printable PDF document checklist, or send us a request for guidance.">
        <Link href="/echs-locator" className="btn btn-brass">ECHS Polyclinic Locator</Link>
        <Link href="/document-checklist" className="btn btn-ghost">Document Checklist</Link>
        <Link href="/request" className="btn btn-ghost">Request assistance</Link>
      </CtaBand>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href ?? "/services" }))),
          webPageLd({
            name: "Ex-Servicemen Welfare Services & Guides",
            description:
              "Step-by-step assistance guides for SPARSH PPO, Jeevan Pramaan life certificates, death reporting, Veer Nari family pension, NOK corrections, and ECHS cards.",
            path: "/services",
            breadcrumbs: crumbs.map((c) => ({ name: c.name, path: c.href ?? "/services" })),
          }),
        ]}
      />
    </>
  );
}
