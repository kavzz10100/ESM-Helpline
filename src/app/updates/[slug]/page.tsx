import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  FileDown,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { CtaBand, JsonLd } from "@/components/ui";
import { getAllWelfareUpdates, getWelfareUpdateBySlug } from "@/lib/updatesStore";
import { formatCalendarDate } from "@/lib/dateUtils";
import { articleLd, breadcrumbLd, webPageLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const upd = getWelfareUpdateBySlug(slug);
  if (!upd) return {};

  const shortTitle = upd.title.length > 56 ? `${upd.title.slice(0, 53)}...` : upd.title;
  const desc = upd.shortDescription.slice(0, 159);

  return {
    title: shortTitle,
    description: desc,
    alternates: { canonical: `/updates/${upd.slug}` },
    openGraph: {
      type: "article",
      url: `/updates/${upd.slug}`,
      publishedTime: upd.publishedDate,
      modifiedTime: upd.lastVerifiedDate ?? upd.publishedDate,
      title: `${shortTitle} | ${SITE_NAME}`,
      description: desc,
      images: [
        {
          url: "/banners/updates.webp",
          width: 1920,
          height: 800,
          alt: upd.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${shortTitle} | ${SITE_NAME}`,
      description: desc,
      images: ["/banners/updates.webp"],
    },
  };
}

export default async function WelfareUpdateDetailPage({ params }: Props) {
  const { slug } = await params;
  const upd = getWelfareUpdateBySlug(slug);
  if (!upd) notFound();

  const recent = getAllWelfareUpdates()
    .filter((u) => u.slug !== upd.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        height="compact"
        eyebrow={upd.category}
        title={upd.title}
        description={upd.shortDescription}
        image="/banners/updates.webp"
        imageAlt={`${upd.title} — ${upd.issuingAuthority}`}
        imagePosition="62% 45%"
        overlayStrength="strong"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Updates", href: "/updates" },
          { label: upd.category },
        ]}
        meta={
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 backdrop-blur-md">
              <Calendar className="h-3.5 w-3.5 text-[#E6CB84]" aria-hidden="true" />
              Published {formatCalendarDate(upd.publishedDate)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E6CB84]" aria-hidden="true" />
              Last updated: {formatCalendarDate(upd.lastVerifiedDate)}
            </span>
          </div>
        }
      />

      <div className="container-x section space-y-10">
        <div>
          <Link
            href="/updates"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#183D2B] no-underline hover:text-[#7A5D1E] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all welfare updates</span>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="card space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                Official Authority Notice ({upd.issuingAuthority})
              </p>
              {upd.circularReference && (
                <p className="text-sm font-semibold text-[#183D2B]">
                  Reference: {upd.circularReference}
                </p>
              )}
              <h2 className="font-heading text-2xl font-bold text-[#202A24]">
                Official Circular Summary
              </h2>
              <p className="text-base leading-relaxed text-[#202A24]">
                {upd.officialCircularText}
              </p>
            </section>

            <section className="card border-l-4 border-l-[#183D2B] space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#183D2B]">
                {SITE_NAME} Plain-Language Guidance
              </h2>
              <p className="text-base leading-relaxed text-[#202A24]">
                {upd.esmHelplineSummary}
              </p>

              {upd.actionSteps && upd.actionSteps.length > 0 && (
                <div className="pt-2">
                  <h3 className="font-heading text-lg font-bold text-[#202A24]">
                    Recommended Steps for Pensioners &amp; Families
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-[#202A24]">
                    {upd.actionSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="card space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#202A24]">
                Verify Official Source
              </h2>
              <p className="text-sm text-[#4B574E]">
                Always verify final statutory eligibility and application forms on the official government portal below.
              </p>
              <a
                href={upd.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full justify-center text-sm font-bold"
              >
                <span>Open Official Source</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              {upd.pdfUrl && (
                <a
                  href={upd.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-sm font-bold no-underline"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Related Official Portal / PDF</span>
                </a>
              )}
            </div>

            {recent.length > 0 && (
              <div className="card space-y-4">
                <h2 className="font-heading text-lg font-bold text-[#202A24]">
                  Recent Welfare Updates
                </h2>
                <ul className="divide-y divide-[#E5E9E1]">
                  {recent.map((item) => (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <span className="text-xs font-semibold text-[#7A5D1E]">
                        {item.category}
                      </span>
                      <Link
                        href={`/updates/${item.slug}`}
                        className="mt-1 block text-sm font-bold text-[#202A24] no-underline hover:text-[#183D2B] hover:underline"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      <CtaBand
        title="Need Personal Help Interpreting This Circular?"
        text="Our independent guidance desk helps veterans and Veer Naris prepare supporting records before submitting on official portals."
      >
        <Link href="/request" className="btn-brass">
          Request Assistance
        </Link>
        <Link href="/document-checklist" className="btn-ghost">
          Document Checklist
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          articleLd(
            {
              slug: upd.slug,
              title: upd.title,
              description: upd.shortDescription,
              published: upd.publishedDate,
              updated: upd.lastVerifiedDate,
            },
            "/banners/updates.webp",
            "/updates"
          ),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Welfare Updates", path: "/updates" },
            { name: upd.title, path: `/updates/${upd.slug}` },
          ]),
          webPageLd({
            name: upd.title,
            description: upd.shortDescription,
            path: `/updates/${upd.slug}`,
          }),
        ]}
      />
    </>
  );
}
