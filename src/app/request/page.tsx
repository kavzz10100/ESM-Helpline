import Link from "next/link";
import type { Metadata } from "next";
import { getServiceRequestPath, services } from "@/lib/services";
import PageHero from "@/components/PageHero";
import ServiceImage from "@/components/ServiceImage";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Request Ex-Servicemen Assistance",
  description:
    "Request independent guidance for SPARSH PPO issues, Digital Life Certificate submission, death reporting, Veer Nari family pension, or ECHS cards.",
  alternates: { canonical: "/request" },
  openGraph: {
    type: "website",
    url: "/request",
    title: "Request Ex-Servicemen Assistance",
    description:
      "Request independent guidance for SPARSH PPO issues, Digital Life Certificate submission, death reporting, Veer Nari family pension, or ECHS cards.",
    images: [
      {
        url: "/banners/contact-desk.webp",
        width: 1600,
        height: 900,
        alt: "Request Ex-Servicemen Welfare Assistance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Request Ex-Servicemen Assistance",
    description:
      "Request independent guidance for SPARSH PPO issues, Digital Life Certificate submission, death reporting, Veer Nari family pension, or ECHS cards.",
    images: ["/banners/contact-desk.webp"],
  },
};

export default function RequestIndex() {
  return (
    <>
      <PageHero
        eyebrow="Guided Assistance"
        title="Request Assistance"
        description="Select an ex-servicemen welfare service below to submit an assistance request."
        image="/banners/contact-desk.webp"
        imageAlt="Indian veteran welfare helpdesk advisor assisting a senior veteran with documentation requests"
        imagePosition="70% 25%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request Assistance" }]}
      />
      <div className="container-x section">
        <h2 className="font-heading text-2xl font-bold text-[#202A24] sm:text-3xl">
          Choose an ex-servicemen welfare service for assistance
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {services.map((s, index) => (
            <li key={s.slug}>
              <Link href={getServiceRequestPath(s.slug)} className="group block h-full overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card no-underline transition duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:rounded-2xl">
                <ServiceImage s={s} className="aspect-square w-full transition-transform duration-300 group-hover:scale-[1.02]" priority={index < 4} />
                <span className="flex min-h-20 items-center justify-center p-3 text-center text-sm font-semibold leading-snug text-ink sm:p-4 sm:text-base">
                  {s.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Request Assistance", path: "/request" },
          ]),
          webPageLd({
            name: "Request Assistance | ESM Network",
            description:
              "Select an ex-servicemen welfare service and submit an assistance request to ESM Network.",
            path: "/request",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Request Assistance", path: "/request" },
            ],
          }),
        ]}
      />
    </>
  );
}
