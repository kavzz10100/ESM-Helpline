import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import UpdatesPortal from "@/components/updates/UpdatesPortal";
import { CtaBand, JsonLd } from "@/components/ui";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welfare Updates & Official Sources | ESM Helpline Polur",
  description:
    "Browse source-linked SPARSH, ECHS, KSB, grants, financial assistance, DGR, and state welfare updates with dates and official source links.",
  alternates: { canonical: "/updates" },
  openGraph: {
    type: "website",
    url: "/updates",
    title: "Welfare Updates & Official Sources | ESM Helpline Polur",
    description:
      "Search SPARSH, ECHS, KSB, grant, financial assistance, DGR, and state welfare entries with official source links and plain-language summaries.",
    images: [{ url: "/banners/welfare-updates.jpg", width: 1280, height: 720, alt: "Welfare Updates and Official Sources" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welfare Updates & Official Sources | ESM Helpline Polur",
    description:
      "Search SPARSH, ECHS, KSB, grant, financial assistance, DGR, and state welfare entries with official source links and plain-language summaries.",
    images: ["/banners/welfare-updates.jpg"],
  },
};

export default function WelfareUpdatesPage() {
  const updates = getAllWelfareUpdates();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Welfare Updates" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Official Welfare Circulars"
        title="Welfare Updates & Official Sources"
        description="Browse source-linked updates across SPARSH, ECHS, KSB, grants, financial assistance, DGR, and state welfare. Each entry is an independent summary with direct links to official circulars."
        image="/banners/updates.jpg"
        imageAlt="Official ex-servicemen welfare notice board and policy circulars"
        imagePosition="62% 45%"
        overlayStrength="medium"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Welfare Updates" }]}
      />

      <div className="container-x section">
        <UpdatesPortal initialUpdates={updates} />
      </div>

      <CtaBand
        title="Need Help Understanding a Welfare Update?"
        text="Our veteran volunteer team can walk you through SPARSH, ECHS, or KSB documentation requirements step-by-step."
      >
        <Link href="/request" className="btn-glossy">
          Request Assistance
        </Link>
        <Link
          href="/document-checklist"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white no-underline hover:bg-white/20"
        >
          Document Checklists
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Welfare Updates", path: "/updates" },
          ]),
          webPageLd({
            name: "Welfare Updates & Official Sources | ESM Helpline Polur",
            description:
              "Source-linked defence pension, ECHS, KSB, grant, DGR, and state welfare updates.",
            path: "/updates",
          }),
        ]}
      />
    </>
  );
}
