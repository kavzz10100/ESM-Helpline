import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui";
import PageBanner from "@/components/PageBanner";
import { testimonials } from "@/lib/content";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";

export const metadata: Metadata = {
  title: "Ex-Servicemen Welfare Success Stories",
  description:
    "Read verified ex-servicemen and family welfare stories shared with permission by veterans and Veer Naris supported by ESM Helpline.",
  alternates: { canonical: "/success-stories" },
  openGraph: {
    type: "website",
    url: "/success-stories",
    title: "Ex-Servicemen Welfare Success Stories | ESM Helpline",
    description:
      "Read verified ex-servicemen and family welfare stories shared with permission by veterans and Veer Naris supported by ESM Helpline.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Ex-Servicemen Welfare Success Stories" }],
  },
  ...(testimonials.length === 0
    ? { robots: { index: false, follow: true } }
    : {}),
};

export default function Stories() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Success Stories" }];
  return (
    <>
      <PageBanner
        banner="about"
        eyebrow="Community Voices"
        title="Ex-Servicemen Welfare Success Stories"
        lead="Verified experiences shared with explicit permission by veterans, Veer Naris, and families supported by ESM Helpline."
        crumbs={crumbs}
      />
      <div className="container-x narrow section">
        {testimonials.length === 0 ? (
          <p className="mt-4">
            We only publish stories that families have agreed to share. Verified stories will appear here soon. In the meantime,{" "}
            <Link href="/services" className="font-semibold underline">
              explore our services
            </Link>
            .
          </p>
        ) : (
          <div className="mt-6 space-y-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="card">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption className="mt-3 font-semibold">
                  {t.name}, <span className="font-normal">{t.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <PageFAQs
          title="FAQs about ex-servicemen welfare stories"
          items={[
            { q: "How are stories selected for this page?", a: "Stories are published only after they are verified and the people featured have agreed to share them." },
            { q: "Can I share my experience with ESM Helpline?", a: "Contact us through the Contact page to ask about sharing a story. We will seek permission before publishing personal details." },
          ]}
        />
      </div>
      <JsonLd
        data={[
          breadcrumbLd(crumbs.map((c) => ({ name: c.name, path: c.href ?? "/success-stories" }))),
          webPageLd({
            name: "Ex-Servicemen Welfare Success Stories",
            description:
              "Read verified ex-servicemen and family welfare stories shared with permission by veterans and Veer Naris supported by ESM Helpline.",
            path: "/success-stories",
            breadcrumbs: crumbs.map((c) => ({ name: c.name, path: c.href ?? "/success-stories" })),
          }),
        ]}
      />
    </>
  );
}
