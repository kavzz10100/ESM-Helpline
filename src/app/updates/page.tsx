import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import UpdatesPortal from "@/components/updates/UpdatesPortal";
import { CtaBand, JsonLd } from "@/components/ui";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welfare Updates & Official Sources | ESM Helpline",
  description:
    "Browse source-linked SPARSH, ECHS, KSB, grants, financial assistance, DGR, and state welfare updates with dates and official source links.",
  alternates: { canonical: "/updates" },
  openGraph: {
    type: "website",
    url: "/updates",
    title: "Welfare Updates & Official Sources | ESM Helpline",
    description:
      "Search SPARSH, ECHS, KSB, grant, financial assistance, DGR, and state welfare entries with official source links and plain-language summaries.",
    images: [{ url: "/banners/welfare-updates.jpg", width: 1280, height: 720, alt: "Welfare Updates and Official Sources" }],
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
      <PageBanner
        banner="welfareUpdates"
        layout="split"
        eyebrow="Official Welfare Circulars"
        title="Welfare Updates & Official Sources"
        lead="Browse source-linked updates across SPARSH, ECHS, KSB, grants, financial assistance, DGR, and state welfare. Each entry is an independent ESM Helpline summary; use the official link for current notices and rules."
        crumbs={crumbs}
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
            name: "Welfare Updates & Official Sources | ESM Helpline",
            description:
              "Source-linked defence pension, ECHS, KSB, grant, DGR, and state welfare updates.",
            path: "/updates",
          }),
        ]}
      />
    </>
  );
}
