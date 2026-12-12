import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, JsonLd, Notice } from "@/components/ui";
import { site } from "@/lib/site";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms of service, scope of assistance, and non-governmental advisory notice for ESM Helpline Polur, an independent welfare guidance initiative for Indian ex-servicemen.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "/terms",
    title: "Terms of Service | ESM Helpline Polur",
    description:
      "Read the terms of service, scope of assistance, and non-governmental advisory notice for ESM Helpline Polur.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ESM Helpline Polur Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | ESM Helpline Polur",
    description:
      "Read the terms of service, scope of assistance, and non-governmental advisory notice for ESM Helpline Polur.",
    images: ["/opengraph-image"],
  },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]}
      />
      <div className="container-x narrow section !pt-6 space-y-6">
        <h1>Terms of Service</h1>
        <Notice title="Independent Welfare Assistance Initiative">
          ESM Helpline Polur is an independent, non-governmental volunteer initiative
          dedicated to providing educational guidance, procedural clarity, and
          documentation assistance to Indian Armed Forces veterans and their
          families. We are not an official government entity or affiliated with
          the Ministry of Defence, PCDA, SPARSH, or ECHS.
        </Notice>

        <section className="space-y-3">
          <h2>1. Scope of Assistance</h2>
          <p className="text-base leading-relaxed text-ink">
            ESM Helpline Polur provides informational resources, document checklists, and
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
            ESM Helpline Polur does not have the authority to approve, sanction, grant, or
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
            The fee arrangements for assistance from ESM Helpline Polur have not been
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
              "Read the terms of service, scope of assistance, and non-governmental advisory notice for ESM Helpline Polur.",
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
