import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui";
import PageBanner from "@/components/PageBanner";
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
    images: [{ url: "/navy.png", width: 1661, height: 947, alt: "Ex-Servicemen Welfare FAQs" }],
  },
};

export default function FAQsPage() {
  const faqs = getManagedFaqs();
  return (
    <>
      <PageBanner
        banner="faqs"
        overlap
        title="Ex-Servicemen Welfare FAQs"
        lead="Direct and practical guidance on SPARSH pensions, ECHS cards, next-of-kin documentation, and welfare claims."
        crumbs={[{ name: "Home", href: "/" }, { name: "FAQs" }]}
      />

      <div className="container-x relative z-10 -mt-10 pb-16 sm:-mt-14 sm:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <section className="min-w-0 rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-8" aria-labelledby="faq-heading">
            <span className="chip">Knowledge base</span>
            <h2 id="faq-heading" className="mt-4">
              Frequently Asked Questions About Ex-Servicemen Welfare
            </h2>

            <div className="mt-6 space-y-3">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-brand-100 bg-paper p-5 transition-colors open:bg-white open:shadow-card sm:p-6"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start gap-3">
                      <span className="shrink-0 font-sans text-sm font-bold text-brand-700">
                        {String(index + 1).padStart(2, "0")}.
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-ink transition-transform group-open:rotate-45 group-open:bg-brass-500"
                    >
                      +
                    </span>
                  </summary>
                  <div className="mt-4 border-t border-brand-100 pt-4 text-base leading-relaxed text-muted">
                    {faq.a}
                  </div>
                </details>
              ))}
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
                ESM Helpline provides guidance only. Specific orders and applications are decided by the relevant Record Office, Pay Accounts Office, or other official authority.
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
