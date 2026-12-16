import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import { ArrowRight, ShieldCheck } from "lucide-react";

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
        title="Request Ex-Servicemen Assistance"
        description="Follow five calm, guided steps to submit a welfare, pension, or documentation enquiry to ESM Network."
        image="/banners/contact-desk.webp"
        imageAlt="Indian veteran welfare helpdesk advisor assisting a senior veteran with documentation requests"
        imagePosition="70% 25%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request Assistance" }]}
      />
      <div className="bg-[#F5F4EC] py-10 sm:py-14">
        <div className="container-x">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-10">
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white shadow-card">
                <Image
                  src="/banners/login-veteran.webp"
                  alt="Indian Armed Forces veteran and family reviewing welfare and pension documentation with a counselor"
                  width={1600}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  priority
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="font-heading text-xl font-bold text-[#183D2B]">
                    Support for Veterans &amp; Veer Naris
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#303A34]">
                    ESM Network is an independent guidance desk. Submitting this form generates an ESM Network reference number (<span className="font-mono font-semibold">HLP-XXXXXXXX</span>); it does not file a government application.
                  </p>
                  <div className="mt-4 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] p-3.5 text-xs leading-relaxed text-[#303A34]">
                    <p className="flex items-center gap-1.5 font-bold text-[#183D2B]">
                      <ShieldCheck className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
                      <span>Strict Credential Safety</span>
                    </p>
                    <p className="mt-1">
                      Never share bank passwords, ATM PINs, or Aadhaar OTPs. Official decisions rest solely with PCDA, SPARSH, ECHS, and Record Offices.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card">
                <h3 className="font-heading text-base font-bold text-[#183D2B]">
                  Already Have a Request Reference Number?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B574E]">
                  Check live status using your <span className="font-mono font-semibold">HLP-XXXXXXXX</span> reference and registered mobile number.
                </p>
                <Link
                  href="/track"
                  className="btn btn-outline btn-sm mt-4 w-full font-semibold"
                >
                  <span>Track Existing Request</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <div className="min-w-0">
              <RequestForm />
            </div>
          </div>
        </div>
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
