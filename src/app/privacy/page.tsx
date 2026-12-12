import type { Metadata } from "next";
import { Breadcrumbs, JsonLd, Notice } from "@/components/ui";
import { CONSENT_VERSION } from "@/lib/validation";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how ESM Helpline Polur collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy | ESM Helpline Polur",
    description:
      "Learn how ESM Helpline Polur collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ESM Helpline Polur Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | ESM Helpline Polur",
    description:
      "Learn how ESM Helpline Polur collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
    images: ["/opengraph-image"],
  },
};

export default function Privacy() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Privacy Policy" }];
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <div className="container-x narrow section !pt-6 space-y-4">
        <h1>Privacy Policy</h1>
        <p className="text-base text-muted">Version {CONSENT_VERSION}</p>
        <Notice title="Draft for owner and legal review">
          Do not submit passwords, PINs, Aadhaar OTPs, or unnecessary identity, pension, or bank details through this website. The site has not published a data-retention schedule or a formal data-rights request process.
        </Notice>
        <h2>Information We Collect</h2>
        <p>
          When you submit a request or enquiry, the form may collect your name, contact details, the service selected, and the message you provide. Some forms also ask who the request is for, your town, language, or preferred contact method. Do not enter Aadhaar, PAN, PPO, bank account details, passwords, PINs, or OTPs.
        </p>
        <h2>Why We Collect It</h2>
        <p>
          To respond to your enquiry, administer requests, protect the site from abuse, and operate the services you use. We do not sell submitted request data. Relevant information may be processed by service providers needed to run the site, as described below.
        </p>
        <h2>Storage &amp; Security</h2>
        <p>
          Assistance requests are stored in Supabase and are not exposed through the public website. A request can be looked up through the tracking service using its request ID and the registered mobile number. The site also uses a one-way IP hash for abuse controls; a hash is not a substitute for a published retention policy.
        </p>
        <h2>Service Providers &amp; External Services</h2>
        <p>
          The website is hosted on Vercel and uses Supabase for its database and authentication. Cloudflare Turnstile may be enabled for bot and spam protection. If email notifications are configured, relevant request details may be processed by Resend. Google Analytics or Plausible may be enabled for site analytics; analytics settings and provider practices can change. These providers process information under their own terms and privacy notices.
        </p>
        <h2>Questions About Submitted Information</h2>
        <p>
          To ask about information you submitted, use the <a href="/contact">Contact page</a>. A retention schedule and formal process for access, correction, or deletion requests have not been published; do not assume immediate deletion or a particular response time.
        </p>
        <PageFAQs
          title="Privacy policy FAQs"
          items={[
            { q: "What personal information does ESM Helpline Polur collect?", a: "An assistance request may include your name, contact details, service selected and the message you provide. The form warns you not to submit Aadhaar, PAN, PPO or bank account numbers." },
            { q: "How can I ask about information I submitted?", a: "Use the Contact page. A formal data-rights request process and retention schedule have not been published." },
          ]}
        />
      </div>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href ?? "/privacy" }))),
          webPageLd({
            name: "Privacy Policy",
            description: "Learn how ESM Helpline Polur collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
            path: "/privacy",
            breadcrumbs: crumbs.map((c) => ({ name: c.name, path: c.href ?? "/privacy" })),
          }),
        ]}
      />
    </>
  );
}
