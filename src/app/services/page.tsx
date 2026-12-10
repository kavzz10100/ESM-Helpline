import type { Metadata } from "next";
import ServiceFinder from "@/components/ServiceFinder";
import PageBanner from "@/components/PageBanner";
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
    title: "Welfare Services & Application Guides | ESM Helpline",
    description: "Explore step-by-step welfare guides for SPARSH life certificates, death reporting, family pension initiation, NOK corrections, and ECHS 64KB smart cards with checklists and official links.",
    images: [{ url: "/banners/login-veteran.jpg", width: 1600, height: 900, alt: "Ex-Servicemen Welfare Services & Application Guides" }],
  },
};

export default function ServicesPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Services" }];
  return (
    <>
      <PageBanner
        banner="services"
        overlap
        fullScreen
        eyebrow="Pension, Records & ECHS"
        title="Services for Ex‑Servicemen and Families"
        lead="Comprehensive, step-by-step guides for defence pensions, life certificates, family pension claims, and health cards. Each guide includes document checklists and official portal links."
        crumbs={crumbs}
      />
      <div className="container-x pb-12 sm:pb-16 lg:pb-20">
        <h2 className="mb-5 font-heading text-2xl font-bold text-[#202A24] sm:text-3xl">Ex-Servicemen Welfare Services and Application Guides</h2>
        <ServiceFinder />
        <PageFAQs
          title="FAQs about Ex-Servicemen Welfare Services"
          items={[
            { q: "Which ex-servicemen welfare services are covered?", a: "Our guides cover life certificates, death reporting, family pension, Next of Kin record corrections and ECHS card applications." },
            { q: "Are these services provided by ESM Helpline?", a: "ESM Helpline provides guidance. Applications are submitted to and decided by the relevant official authority." },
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
