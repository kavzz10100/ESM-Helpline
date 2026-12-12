import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { getManagedFaqs } from "@/lib/contentStore";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ex-Servicemen Welfare FAQs | SPARSH Pension & ECHS Questions",
  description: "Clear answers to frequently asked questions on SPARSH pensions, Jeevan Pramaan life certificates, family pension claims, and ECHS healthcare for Indian veterans.",
  alternates: { canonical: "/faqs" },
  openGraph: {
    type: "website",
    url: "/faqs",
    title: "Ex-Servicemen Welfare FAQs | SPARSH Pension & ECHS Questions",
    description: "Clear answers to frequently asked questions on SPARSH pensions, Jeevan Pramaan life certificates, family pension claims, and ECHS healthcare for Indian veterans.",
    images: [{ url: "/FAQ.jpg", width: 1600, height: 900, alt: "Ex-Servicemen Welfare FAQs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ex-Servicemen Welfare FAQs | SPARSH Pension & ECHS Questions",
    description: "Clear answers to frequently asked questions on SPARSH pensions, Jeevan Pramaan life certificates, family pension claims, and ECHS healthcare for Indian veterans.",
    images: ["/FAQ.jpg"],
  },
};

export default function FAQsPage() {
  const faqs = getManagedFaqs();
  return (
    <>
      <PageHero
        eyebrow="Knowledge Base"
        title="Ex-Servicemen Welfare FAQs"
        description="Direct and practical guidance on SPARSH pensions, ECHS cards, next-of-kin documentation, and welfare claims."
        image="/banners/contact-desk.jpg"
        imageAlt="Indian veteran welfare helpdesk advisor assisting a senior veteran with questions and documentation"
        imagePosition="70% 25%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <div className="container-x pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <section className="min-w-0 rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-8" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-xl font-bold text-[#202A24] sm:text-2xl">
              Browse Common Questions &amp; Official Guidance
            </h2>

            <div className="mt-6">
              <FaqAccordion items={faqs} numbered />
            </div>
          </section>

          <aside className="min-w-0 space-y-6">
            <section className="rounded-3xl bg-brand-800 p-6 text-white shadow-card sm:p-7" aria-labelledby="support-heading">
              <span className="chip bg-brass-500 text-ink">Priority support</span>
              <h2 id="support-heading" className="mt-4 text-2xl text-white">
                Need fast guidance?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/85">
                If your pension is delayed, a life certificate is rejected, or an ECHS smart card needs a documentation check, submit an online request.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  href="/request"
                  className="btn-glossy min-h-11 w-full px-4 py-3 text-center text-base font-bold"
                >
                  Request assistance
                </Link>
                <Link
                  href="/contact"
                  className="flex min-h-11 w-full items-center justify-center rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-center text-base font-semibold text-white no-underline transition-colors hover:bg-white/20"
                >
                  View contact options
                </Link>
              </div>
            </section>

            <section className="card" aria-labelledby="disclaimer-heading">
              <h3 id="disclaimer-heading">Official disclaimer</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                ESM Helpline Polur provides guidance only. Specific orders and applications are decided by the relevant Record Office, Pay Accounts Office, or other official authority.
              </p>
            </section>
          </aside>
        </div>
      </div>

      <JsonLd
        data={[
          faqLd(faqs),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faqs" },
          ]),
          webPageLd({
            name: "Ex-Servicemen Welfare FAQs",
            description: "Direct and practical guidance on SPARSH pensions, ECHS cards, next-of-kin documentation, and welfare claims.",
            path: "/faqs",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "FAQs", path: "/faqs" },
            ],
          }),
        ]}
      />
    </>
  );
}
