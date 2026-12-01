import type { Metadata } from "next";
import { Breadcrumbs, JsonLd, Notice } from "@/components/ui";
import { site } from "@/lib/site";
import { CONSENT_VERSION } from "@/lib/validation";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how ESM Helpline collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "/privacy",
    title: "Privacy Policy | ESM Helpline",
    description:
      "Learn how ESM Helpline collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ESM Helpline Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | ESM Helpline",
    description:
      "Learn how ESM Helpline collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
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
          This policy is written to match how the site works. We collect only what is strictly necessary to contact you and guide you. We never ask for or store passwords, PINs, or Aadhaar OTPs.
        </Notice>
        <h2>Information We Collect</h2>
        <p>
          When you request assistance we collect: your name, who the request is for, mobile number, optional email, optional town and language, preferred contact method, and your message. We ask you not to enter Aadhaar, PAN, PPO, or bank numbers into any online form.
        </p>
        <h2>Why We Collect It</h2>
        <p>
          Only to contact you and guide you with the welfare service you selected. We do not sell your data, use it for advertising, or share it with third parties.
        </p>
        <h2>Storage &amp; Security</h2>
        <p>
          Requests are stored in an access-restricted database that is not reachable from the public website. Request status can be checked only with the unique request ID plus your registered mobile number. IP addresses are stored only as a one-way cryptographic hash for spam control.
        </p>
        <h2>Your Rights &amp; Choices</h2>
        <p>
          You may ask to review, correct, or delete your assistance request details
          {site.contact.email ? (
            <> by writing to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></>
          ) : (
            " by contacting the helpline"
          )}
          .
        </p>
        <h2>Hosting &amp; Infrastructure</h2>
        <p>
          The website is hosted on Vercel, data is stored with Supabase, and Cloudflare Turnstile may be used for bot and spam protection.
        </p>
        <PageFAQs
          title="Privacy policy FAQs"
          items={[
            { q: "What personal information does ESM Helpline collect?", a: "An assistance request may include your name, contact details, service selected and the message you provide. The form warns you not to submit Aadhaar, PAN, PPO or bank account numbers." },
            { q: "How can I request a change to my information?", a: `Contact us at ${site.contact.email} to ask about accessing, correcting or deleting your request details.` },
          ]}
        />
      </div>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href ?? "/privacy" }))),
          webPageLd({
            name: "Privacy Policy",
            description: "Learn how ESM Helpline collects, protects, and stores personal data submitted for ex-servicemen welfare assistance requests.",
            path: "/privacy",
            breadcrumbs: crumbs.map((c) => ({ name: c.name, path: c.href ?? "/privacy" })),
          }),
        ]}
      />
    </>
  );
}
