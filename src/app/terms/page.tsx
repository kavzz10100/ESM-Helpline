import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { JsonLd, Notice } from "@/components/ui";
import { site } from "@/lib/site";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review the terms of service, scope of assistance, and non-government disclaimer for ESM Network, supporting Indian ex-servicemen and Veer Naris.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms of Service | ESM Network",
    description:
      "Review the terms of service, scope of assistance, and non-government disclaimer for ESM Network, supporting Indian ex-servicemen and Veer Naris.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ESM Network Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | ESM Network",
    description:
      "Review the terms of service, scope of assistance, and non-government disclaimer for ESM Network, supporting Indian ex-servicemen and Veer Naris.",
    images: ["/og-image.png"],
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Independent Service Scope"
        title="Terms of Service"
        description="Scope of independent veteran guidance, non-government disclaimer, and user credential safety."
        image="/banners/about-veterans.webp"
        imageAlt="ESM Network terms of service and veteran support standards"
        imagePosition="70% 28%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
      />
      <div className="container-x narrow section space-y-6">
        <Notice title="Independent Welfare Assistance Initiative">
          ESM Network is an independent, non-governmental volunteer initiative
          dedicated to providing educational guidance, procedural clarity, and
          documentation assistance to Indian Armed Forces veterans and their
          families. We are not an official government entity or affiliated with
          the Ministry of Defence, PCDA, SPARSH, or ECHS.
        </Notice>

        <section className="space-y-3">
          <h2>1. Scope of Assistance</h2>
          <p className="text-base leading-relaxed text-ink">
            ESM Network provides informational resources, document checklists, and
            procedural directions to help ex-servicemen and their next-of-kin navigate
            official defence portals. All advice is provided in good faith based on
            publicly available circulars and regulations where available. Information
            can become outdated; check the linked source and the relevant authority
            before acting.
          </p>
        </section>

        <section className="space-y-3">
          <h2>2. No Government Authority or Outcome Guarantee</h2>
          <p className="text-base leading-relaxed text-ink">
            ESM Network does not have the authority to approve, sanction, grant, or
            disburse pensions, medical claims, or official cards. All administrative
            actions and final decisions are taken exclusively by the competent official
            authorities, including the Principal Controller of Defence Accounts
            (PCDA), respective Record Offices, ECHS Central Organisation, and Kendriya
            Sainik Board (KSB).
          </p>
        </section>

        <section className="space-y-3">
          <h2>3. Fees and Official Charges</h2>
          <p className="text-base leading-relaxed text-ink">
            The fee arrangements for assistance from ESM Network have not been
            independently confirmed. Ask for clarification before proceeding.
            Government or third-party charges, if any, are set by the relevant
            provider; verify them through its official source. Do not pay anyone
            claiming to guarantee or expedite an official decision.
          </p>
        </section>

        <section className="space-y-3">
          <h2>4. User Responsibility &amp; Confidentiality</h2>
          <p className="text-base leading-relaxed text-ink">
            Users must never share sensitive credentials such as bank passwords, ATM
            PINs, UPI PINs, or Aadhaar OTPs with anyone. We only request basic contact
            information required to follow up on your guidance request.
          </p>
        </section>

        <section className="space-y-3">
          <h2>5. Contact &amp; Inquiries</h2>
          <p className="text-base leading-relaxed text-ink">
            If you have any questions regarding these terms, you can contact us at{" "}
            {site.contact.email ? (
              <a
                href={`mailto:${site.contact.email}`}
                className="font-semibold text-brand-800 underline"
              >
                {site.contact.email}
              </a>
            ) : (
              "our official helpline contact channels"
            )}
            .
          </p>
          <div className="pt-4">
            <Link href="/" className="btn btn-outline btn-sm">
              Back to Home
            </Link>
          </div>
        </section>
      </div>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]),
          webPageLd({
            name: "Terms of Service",
            description:
              "Read the terms of service, scope of assistance, and non-governmental advisory notice for ESM Network.",
            path: "/terms",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Terms of Service", path: "/terms" },
            ],
          }),
        ]}
      />
    </>
  );
}
