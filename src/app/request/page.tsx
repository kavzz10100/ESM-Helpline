import Link from "next/link";
import type { Metadata } from "next";
import { getServiceRequestPath, services } from "@/lib/services";
import PageBanner from "@/components/PageBanner";
import ServiceImage from "@/components/ServiceImage";

export const metadata: Metadata = {
  title: "Request Assistance | ESM Helpline",
  description: "Select an ex-servicemen welfare service and submit an assistance request.",
  robots: { index: false, follow: false },
};

export default function RequestIndex() {
  return (
    <>
      <PageBanner
        banner="contact"
        eyebrow="Guided Assistance"
        title="Request Assistance"
        lead="Select an ex-servicemen welfare service below to submit an assistance request."
        crumbs={[{ name: "Home", href: "/" }, { name: "Request Assistance" }]}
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
    </>
  );
}
