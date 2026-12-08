import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  FileDown,
  FileText,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import {
  getAllWelfareUpdates,
  getWelfareUpdateBySlug,
} from "@/lib/updatesStore";
import { formatCalendarDate } from "@/lib/dateUtils";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import SocialShare from "@/components/SocialShare";
import ShareButton from "@/components/ShareButton";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getWelfareUpdateBySlug(slug);
  if (!item) return {};

  return {
    title: item.title,
    description: item.shortDescription,
    alternates: { canonical: `/updates/${item.slug}` },
    openGraph: {
      type: "article",
      publishedTime: item.publishedDate,
      title: `${item.title} | ESM Helpline`,
      description: item.shortDescription,
      url: `/updates/${item.slug}`,
      images: [
        {
          url: "/navy.png",
          width: 1661,
          height: 947,
          alt: `${item.title} — ${item.issuingAuthority}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} | ESM Helpline`,
      description: item.shortDescription,
      images: ["/navy.png"],
    },
  };
}

export default async function WelfareUpdateDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getWelfareUpdateBySlug(slug);
  if (!item) notFound();

  const allUpdates = getAllWelfareUpdates();
  const related = allUpdates
    .filter((u) => u.slug !== item.slug)
    .sort((a, b) => (a.category === item.category ? -1 : b.category === item.category ? 1 : 0))
    .slice(0, 3);

  const fullUrl = `${site.url}/updates/${item.slug}`;

  return (
    <>
      <div className="border-b border-brand-100 bg-white">
        <div className="container-x pb-8 pt-6 sm:pb-10 sm:pt-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Welfare Updates", href: "/updates" },
              { name: item.category, href: "/updates" },
            ]}
          />

          <div className="mt-6 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip">{item.category}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-3 py-1 text-xs font-semibold text-muted border border-stone-200">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Source last reviewed: {formatCalendarDate(item.lastVerifiedDate)}
              </span>
            </div>

            <h1 className="text-ink">{item.title}</h1>
            <p className="text-lg leading-relaxed text-muted">{item.shortDescription}</p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm text-muted">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  Published: <strong className="text-ink">{formatCalendarDate(item.publishedDate)}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  Issuing Authority: <strong className="text-ink">{item.issuingAuthority}</strong>
                </span>
              </div>
              <ShareButton
                title={item.title}
                text={`${item.title} — ${item.issuingAuthority}`}
                path={`/updates/${item.slug}`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-x section">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Content Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Block 1: Official Source Reference */}
            <section
              aria-labelledby="official-record-heading"
              className="rounded-3xl border-2 border-brand-200 bg-white p-6 shadow-card sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-100 pb-4">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-800">
                  <ShieldCheck className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  <h2 id="official-record-heading" className="font-sans text-sm font-bold text-brand-900">
                    Official Source Reference
                  </h2>
                </div>
                {item.circularReference && (
                  <span className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                    {item.circularReference}
                  </span>
                )}
              </div>

              <dl className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                    Issuing Authority
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">{item.issuingAuthority}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted">
                    Publishing &amp; Source Review Dates
                  </dt>
                  <dd className="mt-1 text-ink">
                    Published {formatCalendarDate(item.publishedDate)} &bull; Source last reviewed{" "}
                    {formatCalendarDate(item.lastVerifiedDate)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl bg-paper p-5 border border-brand-100">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-800">
                  ESM Helpline Source Summary
                </p>
                <p className="mt-1 text-xs text-muted">
                  This is a plain-language summary, not verbatim government circular text. Consult the linked official source for current notices and rules.
                </p>
                <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-ink">
                  {item.officialCircularText}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={item.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glossy text-sm"
                >
                  <span>Open Official Source</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                {item.pdfUrl && (
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-brand-600/70 bg-white px-5 py-3 text-sm font-bold text-brand-900 no-underline transition-colors hover:bg-brand-50"
                  >
                    <FileDown className="h-4 w-4 text-brass-700" aria-hidden="true" />
                    <span>Open Related Document</span>
                  </a>
                )}
              </div>
            </section>

            {/* Block 2: ESM Helpline Independent Summary */}
            <section
              aria-labelledby="esm-summary-heading"
              className="rounded-3xl border border-brass-200 bg-brass-50/50 p-6 shadow-card sm:p-8"
            >
              <div className="flex items-center gap-2 border-b border-brass-200/80 pb-4">
                <FileText className="h-5 w-5 text-brass-700" aria-hidden="true" />
                <h2 id="esm-summary-heading" className="font-sans text-base font-bold text-ink">
                  ESM Helpline Summary &amp; Plain-Language Guidance
                </h2>
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brass-700">
                Independent explanation prepared by ESM Helpline — Always confirm statutory text on
                the official authority link above
              </p>

              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink">
                {item.esmHelplineSummary}
              </p>

              {item.actionSteps && item.actionSteps.length > 0 && (
                <div className="mt-6 rounded-2xl border border-brass-200 bg-white p-5">
                  <h3 className="text-base font-bold text-ink">
                    Recommended Verification Steps for Veterans
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
                    {item.actionSteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </section>

            <div className="pt-2">
              <Link
                href="/updates"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:text-brass-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Welfare Updates</span>
              </Link>
            </div>
          </div>

          {/* Sidebar Column */}
          <aside className="space-y-6 lg:col-span-4">
            <SocialShare title={item.title} url={fullUrl} />

            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-800">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>Need Procedural Support?</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                ESM Helpline is an independent assistance initiative. If you need help finding
                information about this update, submit a request. Response times are not guaranteed.
              </p>
              <Link href="/request" className="btn-glossy mt-4 w-full text-sm">
                Request Veteran Assistance
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
                <h2 className="text-lg font-bold text-ink">More Welfare Updates</h2>
                <ul className="mt-4 space-y-4">
                  {related.map((rel) => (
                    <li
                      key={rel.id}
                      className="border-b border-brand-100 pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="text-xs font-semibold text-brass-700">
                        {rel.category}
                      </span>
                      <Link
                        href={`/updates/${rel.slug}`}
                        className="mt-0.5 block text-sm font-bold text-ink no-underline hover:text-brand-800 hover:underline"
                      >
                        {rel.title}
                      </Link>
                      <span className="mt-1 block text-xs text-muted">
                        {formatCalendarDate(rel.publishedDate)}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/updates"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-800 hover:text-brass-700"
                >
                  <span>Browse all updates</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>

      <CtaBand
        title="Stay Informed With Source-linked Veteran Guidance"
        text="Explore our step-by-step checklists and state-wise Sainik Welfare directories."
      >
        <Link href="/welfare" className="btn-glossy">
          State Welfare Directory
        </Link>
        <Link
          href="/veteran-jobs"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white no-underline hover:bg-white/20"
        >
          Veteran Jobs Portal
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Welfare Updates", path: "/updates" },
            { name: item.title, path: `/updates/${item.slug}` },
          ]),
          webPageLd({
            name: `${item.title} | ESM Helpline`,
            description: item.shortDescription,
            path: `/updates/${item.slug}`,
          }),
        ]}
      />
    </>
  );
}
