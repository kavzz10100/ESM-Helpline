import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock3,
  ExternalLink,
  FileText,
  Info,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  ListOrdered,
} from "lucide-react";
import { getManagedArticleBySlug, getManagedArticles } from "@/lib/contentStore";
import { getService } from "@/lib/services";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { articleLd, breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";
import ArticleCard, { fmtDate, readingTime } from "@/components/ArticleCard";
import TableOfContents from "@/components/TableOfContents";
import SocialShare from "@/components/SocialShare";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = getManagedArticleBySlug(slug);
  if (!a) return {};

  const title = a.seoTitle ?? a.title;
  return {
    title,
    description: a.description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      publishedTime: a.published,
      modifiedTime: a.updated ?? a.published,
      title: `${title} | ESM Helpline`,
      description: a.description,
      url: `/blog/${a.slug}`,
      images: [
        {
          url: a.image || "/logo.png",
          width: 1200,
          height: 630,
          alt: a.altText || a.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ESM Helpline`,
      description: a.description,
      images: [a.image || "/logo.png"],
    },
  };
}

export default async function ArticlePage({ params }: P) {
  const { slug } = await params;
  const a = getManagedArticleBySlug(slug);
  if (!a) notFound();

  const allManaged = getManagedArticles();
  const svc = a.relatedService ? getService(a.relatedService) : undefined;

  // Build table of contents items
  const tocItems = [
    ...a.body.map((b) => ({ id: b.id, title: b.h })),
    ...(a.steps && a.steps.length > 0
      ? [{ id: "step-by-step-procedure", title: "Step-by-Step Procedure" }]
      : []),
    ...(a.documents && a.documents.length > 0
      ? [{ id: "required-documents", title: "Official Document Checklist" }]
      : []),
    ...(a.faqs && a.faqs.length > 0
      ? [{ id: "frequently-asked-questions", title: "Frequently Asked Questions" }]
      : []),
    { id: "official-sources", title: "Official Government Sources" },
  ];

  // Resolve related articles
  const relatedList = (a.relatedArticles ?? [])
    .map((s) => getManagedArticleBySlug(s))
    .filter((art): art is typeof a => art !== undefined);

  // If no specific related articles, find up to 3 from the same or other categories
  const fallbackRelated =
    relatedList.length > 0
      ? relatedList
      : allManaged.filter((art) => art.slug !== a.slug).slice(0, 3);

  const articleFullUrl = `${site.url}/blog/${a.slug}`;

  return (
    <>
      {/* Header & Hero */}
      <header className="border-b border-brand-100 bg-white">
        <div className="container-x pb-8 pt-6 sm:pb-12 sm:pt-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
              { name: a.category, href: "/blog" },
            ]}
          />

          <div className="mt-6 max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 no-underline transition-colors hover:text-brass-700 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all welfare guides
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold text-brand-900">
                {a.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Calendar className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                Published {fmtDate(a.published)}
              </span>
              {a.updated && a.updated !== a.published && (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Reviewed {fmtDate(a.updated)}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Clock3 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                {readingTime(a)} min read
              </span>
            </div>

            <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-brand-950 sm:text-4xl lg:text-5xl">
              {a.title}
            </h1>

            <p className="mt-4 text-lg font-medium leading-relaxed text-muted sm:text-xl">
              {a.description}
            </p>

            {/* Introduction paragraphs */}
            {a.introduction && a.introduction.length > 0 && (
              <div className="mt-6 space-y-4 border-l-4 border-brass-600 bg-brand-50/60 p-4 sm:p-5">
                {a.introduction.map((intro, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-ink/90 sm:text-lg">
                    {intro}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Featured Header Image */}
          {a.image && (
            <div className="mt-8 max-w-5xl overflow-hidden rounded-3xl border border-brand-100 bg-brand-100 shadow-card">
              <div className="relative aspect-[16/8] w-full sm:aspect-[21/9]">
                <Image
                  src={a.image}
                  alt={a.altText || a.title}
                  fill
                  priority
                  sizes="(min-width: 1200px) 1100px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container-x py-10 sm:py-16">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,2.2fr)_minmax(18rem,1fr)] lg:gap-14">
          {/* Main Body Column */}
          <div className="min-w-0 space-y-12">
            {/* Mobile / Inline Table of Contents */}
            <TableOfContents items={tocItems} className="lg:hidden" />

            {/* Main Sections */}
            <div className="space-y-12">
              {a.body.map((b) => (
                <section key={b.id} id={b.id} className="scroll-mt-24 border-b border-brand-100 pb-10 last:border-0">
                  <h2 className="font-serif text-2xl font-bold leading-snug text-brand-950 sm:text-3xl">
                    {b.h}
                  </h2>

                  {b.p?.map((paragraph, pIdx) => (
                    <p key={pIdx} className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">
                      {paragraph}
                    </p>
                  ))}

                  {b.list && b.list.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {b.list.map((item, lIdx) => (
                        <li
                          key={lIdx}
                          className="relative pl-7 text-base leading-relaxed text-ink/90 before:absolute before:left-1 before:top-[0.65rem] before:h-2 before:w-2 before:rounded-full before:bg-brass-600 sm:text-lg"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Subsections if any */}
                  {b.subsections && b.subsections.length > 0 && (
                    <div className="mt-8 space-y-8 pl-0 sm:pl-3">
                      {b.subsections.map((sub, sIdx) => (
                        <div key={sIdx} id={sub.id} className="scroll-mt-24">
                          <h3 className="font-serif text-xl font-bold text-brand-950 sm:text-2xl">
                            {sub.h3}
                          </h3>
                          {sub.p?.map((subP, spIdx) => (
                            <p key={spIdx} className="mt-3 text-base leading-relaxed text-ink/90 sm:text-lg">
                              {subP}
                            </p>
                          ))}
                          {sub.list && sub.list.length > 0 && (
                            <ul className="mt-4 space-y-2.5">
                              {sub.list.map((subItem, siIdx) => (
                                <li
                                  key={siIdx}
                                  className="relative pl-6 text-base leading-relaxed text-ink/90 before:absolute before:left-1 before:top-[0.6rem] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-700 sm:text-lg"
                                >
                                  {subItem}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Callout box if present */}
                  {b.callout && (
                    <aside
                      className={`mt-6 rounded-2xl border p-5 sm:p-6 ${
                        b.callout.type === "warning"
                          ? "border-amber-200 bg-amber-50 text-amber-950"
                          : b.callout.type === "tip"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                          : "border-brand-200 bg-brand-50 text-brand-950"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        {b.callout.type === "warning" ? (
                          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                        ) : b.callout.type === "tip" ? (
                          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-800" aria-hidden="true" />
                        )}
                        <div>
                          <h4 className="text-base font-bold sm:text-lg">
                            {b.callout.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
                            {b.callout.text}
                          </p>
                        </div>
                      </div>
                    </aside>
                  )}
                </section>
              ))}
            </div>

            {/* Step-by-Step Procedure */}
            {a.steps && a.steps.length > 0 && (
              <section id="step-by-step-procedure" className="scroll-mt-24 rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3 text-brand-800">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                    <ListOrdered className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brass-700">
                      Step-by-Step Guide
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                      Standard Procedure Walkthrough
                    </h2>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {a.steps.map((st, sIndex) => (
                    <div
                      key={sIndex}
                      className="flex flex-col gap-4 rounded-2xl border border-brand-100 bg-brand-50/40 p-5 transition-colors sm:flex-row sm:items-start"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-sm font-bold text-white shadow-sm">
                        {st.step}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-lg font-bold text-brand-950 sm:text-xl">
                          {st.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/90 sm:text-base">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Official Document Checklist */}
            {a.documents && a.documents.length > 0 && (
              <section id="required-documents" className="scroll-mt-24 rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3 text-brand-800">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brass-700">
                      Checklist
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                      Required Documents
                    </h2>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {a.documents.map((doc, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/40 p-4"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                      <div>
                        <h3 className="text-base font-bold text-brand-950">
                          {doc.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {doc.note}
                        </p>
                        <span className="mt-2 inline-block rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-800">
                          {doc.source === "official" ? "Official Statutory Document" : "Recommended by Helpline"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Prominent Independent Welfare Disclaimer */}
            <aside className="rounded-3xl border border-brass-300 bg-brass-50/80 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <BookOpen className="mt-1 h-6 w-6 shrink-0 text-brass-800" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-brand-950 sm:text-xl">
                    Important Statutory Notice &amp; Disclaimer
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-900 sm:text-base">
                    This article provides general informational and procedural guidance for Indian Armed Forces veterans, Veer Naris, and their families. It is not an official government notification. Rules, portal features, and document lists are governed by the Ministry of Defence, PCDA (P) Prayagraj, SPARSH, and ECHS Central Organisation.
                  </p>
                  <p className="text-sm leading-relaxed text-brand-900 sm:text-base">
                    ESM Helpline is an independent welfare initiative. We do not approve applications, disburse pensions, or represent ourselves as a government body. All official determinations are made solely by competent defence authorities.
                  </p>
                </div>
              </div>
            </aside>

            {/* Visible FAQs */}
            {a.faqs && a.faqs.length > 0 && (
              <section id="frequently-asked-questions" className="scroll-mt-24 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                    Frequently Asked Questions
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Common questions asked by veterans regarding this procedure.
                  </p>
                </div>

                <div className="space-y-4">
                  {a.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card transition-shadow hover:shadow-md sm:p-6"
                    >
                      <h3 className="font-serif text-lg font-bold text-brand-950">
                        {faq.q}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-ink/90">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Official Sources */}
            <section id="official-sources" className="scroll-mt-24 border-t border-brand-100 pt-8" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="font-serif text-2xl font-bold text-brand-950">
                Official Sources &amp; Portals
              </h2>
              <p className="mt-1 text-sm text-muted">
                Always verify your status and access official services directly through authorised government platforms.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {a.sources.map((src, sIdx) => (
                  <li key={sIdx}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col justify-between rounded-2xl border border-brand-100 bg-white p-4 no-underline shadow-sm transition-all hover:border-brass-500 hover:bg-brand-50/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-semibold text-brand-900 group-hover:text-brass-800">
                          {src.label}
                        </span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-muted group-hover:text-brass-800" aria-hidden="true" />
                      </div>
                      {src.note && (
                        <span className="mt-2 text-xs text-muted">
                          {src.note}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Related Articles Section */}
            {fallbackRelated.length > 0 && (
              <section aria-labelledby="related-articles-heading" className="border-t border-brand-100 pt-10">
                <div className="flex items-center justify-between">
                  <h2 id="related-articles-heading" className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                    Related Welfare Guides
                  </h2>
                  <Link href="/blog" className="text-sm font-semibold text-brand-800 hover:underline">
                    View all guides &rarr;
                  </Link>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {fallbackRelated.slice(0, 3).map((rel) => (
                    <ArticleCard key={rel.slug} a={rel} />
                  ))}
                </ul>
              </section>
            )}

            {/* Bottom Assistance CTAs */}
            <div className="rounded-3xl bg-brand-900 p-8 text-white shadow-lift sm:p-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brass-400">
                  Veteran Assistance
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Need Hands-on Help with this Process?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
                  Navigating SPARSH, death reporting, or family pension paperwork can be challenging. Our dedicated team is here to assist veterans, pensioners, and Veer Naris step by step.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link href="/request" className="btn btn-brass">
                    Request Assistance
                  </Link>
                  {svc && (
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10"
                    >
                      Read {svc.shortTitle} Service Guide
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column / Sticky Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {/* Desktop Table of Contents */}
            <TableOfContents items={tocItems} className="hidden lg:block" />

            {/* Article Quick Facts Card */}
            <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
              <h3 className="font-serif text-lg font-bold text-brand-950">
                Article Overview
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-3 border-b border-brand-100 pb-2.5">
                  <dt className="text-muted">Category</dt>
                  <dd className="font-semibold text-brand-900">{a.category}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-brand-100 pb-2.5">
                  <dt className="text-muted">Published</dt>
                  <dd className="font-semibold text-brand-900">{fmtDate(a.published)}</dd>
                </div>
                {a.updated && (
                  <div className="flex justify-between gap-3 border-b border-brand-100 pb-2.5">
                    <dt className="text-muted">Last Reviewed</dt>
                    <dd className="font-semibold text-brand-900">{fmtDate(a.updated)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3 border-b border-brand-100 pb-2.5">
                  <dt className="text-muted">Est. Read Time</dt>
                  <dd className="font-semibold text-brand-900">{readingTime(a)} min</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Status</dt>
                  <dd className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Verified
                  </dd>
                </div>
              </dl>
            </div>

            {/* Social Sharing */}
            <SocialShare title={a.title} url={articleFullUrl} />

            {/* Action Card */}
            <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
              <h3 className="font-serif text-lg font-bold text-brand-950">
                Need Help with this?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our helpline assists military veterans and families with paperwork and portal navigation.
              </p>
              <div className="mt-5 space-y-2.5">
                <Link href="/request" className="btn btn-primary w-full text-center">
                  Request Assistance
                </Link>
                {svc && (
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50/50 py-2.5 text-xs font-bold text-brand-800 transition-colors hover:bg-brand-100"
                  >
                    <span>View {svc.shortTitle} Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Structured Data */}
      <JsonLd
        data={[
          articleLd(a, a.image),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: a.title, path: `/blog/${a.slug}` },
          ]),
          webPageLd({
            name: a.title,
            description: a.description,
            path: `/blog/${a.slug}`,
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: a.title, path: `/blog/${a.slug}` },
            ],
          }),
          ...(a.faqs && a.faqs.length > 0 ? [faqLd(a.faqs)] : []),
        ]}
      />
    </>
  );
}
