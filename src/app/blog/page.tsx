import type { Metadata } from "next";
import Link from "next/link";
import { getManagedArticles } from "@/lib/contentStore";
import PageHero from "@/components/PageHero";
import BlogListing from "@/components/BlogListing";
import PageFAQs from "@/components/PageFAQs";
import { CtaBand, JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welfare Guides & Articles",
  description:
    "Practical, step-by-step guides for Indian Armed Forces veterans, Veer Naris, and defence pensioners on SPARSH pensions, Jeevan Pramaan, ECHS cards, family pension, and NOK documentation.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Welfare Guides & Articles | ESM Helpline Polur",
    description:
      "Practical, step-by-step guides for Indian Armed Forces veterans, Veer Naris, and defence pensioners on SPARSH pensions, Jeevan Pramaan, ECHS cards, family pension, and NOK documentation.",
    images: [{ url: "/banners/document-checklist.jpg", width: 1600, height: 900, alt: "Ex-Servicemen Welfare Guides & Articles" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welfare Guides & Articles | ESM Helpline Polur",
    description:
      "Practical, step-by-step guides for Indian Armed Forces veterans, Veer Naris, and defence pensioners on SPARSH pensions, Jeevan Pramaan, ECHS cards, family pension, and NOK documentation.",
    images: ["/banners/document-checklist.jpg"],
  },
};

const blogFaqs = [
  {
    q: "What topics are covered in the welfare guides?",
    a: "Our articles cover SPARSH pension migration, digital life certificates (Jeevan Pramaan), family pension initiation, death reporting, ECHS 64-KB smart cards, Next-of-Kin (NOK) record corrections, central/state ex-servicemen welfare schemes, and grievance redressal via CPGRAMS.",
  },
  {
    q: "Are these welfare articles official government instructions?",
    a: "No. These articles are educational, plain-language guides designed to help veterans and military families navigate official portals. They provide direct links to official government sources (SPARSH, Jeevan Pramaan, ECHS, PCDA, KSB). Always confirm current statutory requirements with the competent authority.",
  },
  {
    q: "Can ESM Helpline Polur guarantee approval of my pension or ECHS application?",
    a: "No. ESM Helpline Polur is an independent veteran welfare initiative. We provide document preparation and procedural assistance, but final approvals rest solely with the respective Record Offices, PCDA, SPARSH, or ECHS authorities.",
  },
  {
    q: "Where can I get direct one-on-one help with a pension or welfare issue?",
    a: "You can explore our dedicated Service Guides or submit an inquiry through our Request Assistance page to speak with our veteran support team.",
  },
];

export default function Blog() {
  const articles = getManagedArticles();
  const crumbs = [{ name: "Home", href: "/" }, { name: "Blog" }];

  return (
    <>
      <PageHero
        eyebrow="Editorial Handbooks"
        title="Ex-Servicemen Welfare Guides & Articles"
        description="Practical, plain-language explainers and verified step-by-step procedures to help veterans, pensioners, and military families navigate SPARSH, ECHS, and service records."
        image="/banners/track-status.jpg"
        imageAlt="Open welfare handbook, fountain pen, and glasses on a green desk mat"
        imagePosition="68% 50%"
        overlayStrength="light"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <div className="container-x section">
        <BlogListing initialArticles={articles} />

        <div className="mt-16">
          <PageFAQs title="Frequently Asked Questions about our Welfare Guides" items={blogFaqs} />
        </div>

        <div className="mt-16">
          <CtaBand
            title="Need Personalized Assistance with Your Documentation?"
            text="Our veteran helpline team assists Ex-Servicemen, Veer Naris, and dependents with SPARSH logins, life certificates, and record corrections."
          >
            <Link href="/request" className="btn btn-brass">
              Request Assistance
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10"
            >
              Contact Helpline
            </Link>
          </CtaBand>
        </div>
      </div>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          webPageLd({
            name: "Ex-Servicemen Welfare Guides & Articles",
            description:
              "Practical, step-by-step guides for Indian Armed Forces veterans, Veer Naris, and defence pensioners on SPARSH pensions, Jeevan Pramaan, ECHS cards, family pension, and NOK documentation.",
            path: "/blog",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ],
          }),
          faqLd(blogFaqs),
        ]}
      />
    </>
  );
}
