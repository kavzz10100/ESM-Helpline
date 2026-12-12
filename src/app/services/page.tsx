import type { Metadata } from "next";
import ServiceFinder from "@/components/ServiceFinder";
import PageHero from "@/components/PageHero";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import Link from "next/link";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "Welfare Services & Application Guides",
  description: "Explore step-by-step welfare guides for SPARSH life certificates, death reporting, family pension initiation, NOK corrections, and ECHS 64KB smart cards with checklists and official links.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Welfare Services & Application Guides | ESM Helpline Polur",
    description: "Explore step-by-step welfare guides for SPARSH life certificates, death reporting, family pension initiation, NOK corrections, and ECHS 64KB smart cards with checklists and official links.",
    images: [{ url: "/banners/login-veteran.jpg", width: 1600, height: 900, alt: "Ex-Servicemen Welfare Services & Application Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welfare Services & Application Guides | ESM Helpline Polur",
    description: "Explore step-by-step welfare guides for SPARSH life certificates, death reporting, family pension initiation, NOK corrections, and ECHS 64KB smart cards with checklists and official links.",
    images: ["/banners/login-veteran.jpg"],
  },
};

export default function ServicesPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Services" }];
  return (
    <>
      <PageHero
        eyebrow="Pension, Records & ECHS"
        title="Services for Ex-Servicemen and Families"
        description="Comprehensive, step-by-step guides for defence pensions, life certificates, family pension claims, and health cards. Each guide includes document checklists and official portal links."
        image="/banners/services.jpg"
        imageAlt="Defence pension documentation, folders, and guidance register"
        imagePosition="center"
        overlayStrength="medium"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <div className="container-x pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20">
        <ServiceFinder />
        <PageFAQs
          title="FAQs about Ex-Servicemen Welfare Services"
          items={[
            { q: "Which ex-servicemen welfare services are covered?", a: "Our guides cover life certificates, death reporting, family pension, Next of Kin record corrections and ECHS card applications." },
            { q: "Are these services provided by ESM Helpline Polur?", a: "ESM Helpline Polur provides guidance. Applications are submitted to and decided by the relevant official authority." },
            { q: "How do I request help with a welfare service?", a: "Choose a service above, review its guide, and use the request form to tell us what assistance you need." },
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
            description: "Step-by-step welfare guides for SPARSH life certificates, death reporting, family pension initiation, NOK corrections, and ECHS 64KB smart cards.",
            path: "/services",
            breadcrumbs: crumbs.map((c) => ({ name: c.name, path: c.href ?? "/services" })),
          }),
        ]}
      />
    </>
  );
}
