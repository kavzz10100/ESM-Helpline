"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Calendar,
  Search,
  X,
  Sparkles,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Stethoscope,
} from "lucide-react";
import type { Article, BlogCategory } from "@/lib/articles";
import { blogCategories } from "@/lib/articles";
import ArticleCard, { fmtDate, readingTime } from "@/components/ArticleCard";

interface BlogListingProps {
  initialArticles: Article[];
}

export default function BlogListing({ initialArticles }: BlogListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialArticles.length };
    for (const cat of blogCategories) {
      if (cat !== "All") {
        counts[cat] = initialArticles.filter((a) => a.category === cat).length;
      }
    }
    return counts;
  }, [initialArticles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialArticles.filter((a) => {
      const matchesCategory =
        selectedCategory === "All" || a.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const titleMatch = a.title.toLowerCase().includes(q);
      const descMatch = a.description.toLowerCase().includes(q);
      const catMatch = a.category.toLowerCase().includes(q);
      const bodyMatch = a.body.some(
        (b) =>
          b.h?.toLowerCase().includes(q) ||
          b.p?.some((p) => p.toLowerCase().includes(q))
      );
      const faqMatch = a.faqs?.some(
        (f) =>
          f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
      );

      return titleMatch || descMatch || catMatch || bodyMatch || faqMatch;
    });
  }, [initialArticles, selectedCategory, searchQuery]);

  const isDefaultView =
    selectedCategory === "All" && searchQuery.trim() === "";
  const featuredArticle = useMemo(
    () => initialArticles.find((a) => a.featured) || initialArticles[0],
    [initialArticles]
  );

  const secondarySpotlight = useMemo(() => {
    if (!featuredArticle) return [];
    return initialArticles
      .filter((a) => a.slug !== featuredArticle.slug)
      .slice(0, 3);
  }, [initialArticles, featuredArticle]);

  const remainingArticles = useMemo(() => {
    if (isDefaultView && featuredArticle) {
      const excluded = new Set([
        featuredArticle.slug,
        ...secondarySpotlight.map((s) => s.slug),
      ]);
      return initialArticles.filter((a) => !excluded.has(a.slug));
    }
    return filteredArticles;
  }, [isDefaultView, featuredArticle, secondarySpotlight, initialArticles, filteredArticles]);

  const handleReset = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-10">
      {/* 1. Compact Editorial Search & Topic Filter Strip */}
      <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
              Veteran Knowledge Hub &bull; {initialArticles.length} Guides
            </span>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#183D2B] sm:text-2xl">
              Find Step-by-Step Pension &amp; Welfare Handbooks
            </h2>
          </div>

          <div className="relative w-full lg:max-w-md">
            <label htmlFor="blog-search-input" className="sr-only">
              Search welfare articles
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B574E]"
              aria-hidden="true"
            />
            <input
              id="blog-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SPARSH, ECHS, Jeevan Pramaan, family pension..."
              className="w-full rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] py-3 pl-10 pr-10 text-sm font-medium text-[#183D2B] placeholder:text-[#4B574E] focus:border-[#183D2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D8BC72]/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#4B574E] hover:text-[#183D2B]"
                aria-label="Clear search query"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#DDE3DB] pt-4">
          {blogCategories.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#183D2B] text-white shadow-sm ring-1 ring-[#D8BC72]/60"
                    : "border border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B] hover:border-[#D8BC72] hover:bg-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    active ? "bg-white/20 text-white" : "bg-white text-[#183D2B]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header when Filtered */}
      {!isDefaultView && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDE3DB] pb-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#183D2B] sm:text-2xl">
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1 ? "Guide Found" : "Guides Found"}
            </h2>
            <p className="mt-1 text-sm text-[#4B574E]">
              {selectedCategory !== "All" && (
                <span>
                  In <strong className="text-[#183D2B]">{selectedCategory}</strong>
                </span>
              )}
              {selectedCategory !== "All" && searchQuery && <span> &bull; </span>}
              {searchQuery && (
                <span>
                  Matching &ldquo;<strong className="text-[#183D2B]">{searchQuery}</strong>&rdquo;
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#DDE3DB] bg-white px-3.5 py-2 text-xs font-bold text-[#183D2B] shadow-sm hover:bg-[#F5F4EC]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>
      )}

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="rounded-[14px] border border-dashed border-[#DDE3DB] bg-white p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[12px] bg-[#F5F4EC] text-[#183D2B]">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-heading text-2xl font-bold text-[#183D2B]">
            No guides match your search
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4B574E]">
            We couldn&apos;t find any articles matching &ldquo;{searchQuery}&rdquo;. Try another keyword or browse all categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-brass mt-6 px-5 py-2.5 text-sm font-bold"
          >
            View All Guides
          </button>
        </div>
      )}

      {/* 2. DEFAULT VIEW: Editorial Split Spotlight + Essential Handbooks Rail */}
      {isDefaultView && featuredArticle && (
        <section aria-labelledby="featured-heading" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Editorial Split Featured Banner (8 cols) */}
            <article className="group relative flex flex-col overflow-hidden rounded-[14px] border border-[#294C38] bg-[#183D2B] text-white shadow-lift lg:col-span-8 lg:grid lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10291D] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.altText || featuredArticle.title}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D8BC72] px-3 py-1 text-xs font-bold text-[#10291D] shadow-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Featured Handbook
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <span className="inline-block rounded-full border border-[#D8BC72]/40 bg-[#10291D] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D8BC72]">
                    {featuredArticle.category}
                  </span>

                  <h2
                    id="featured-heading"
                    className="mt-4 font-heading text-2xl font-bold leading-snug text-white sm:text-3xl"
                  >
                    <Link
                      href={`/blog/${featuredArticle.slug}`}
                      className="text-white no-underline after:absolute after:inset-0 hover:text-[#D8BC72]"
                    >
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#F5F4EC]/90 sm:text-base">
                    {featuredArticle.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-[#294C38] pt-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F5F4EC]/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#D8BC72]" aria-hidden="true" />
                      <time dateTime={featuredArticle.published}>
                        {fmtDate(featuredArticle.published)}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5 text-[#D8BC72]" aria-hidden="true" />
                      {readingTime(featuredArticle)} min read
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#D8BC72]">
                    <span>Read Complete Guide</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </article>

            {/* Right Stack: Essential Guides + Quick Self-Service Tools (4 cols) */}
            <aside
              aria-labelledby="essential-reading-heading"
              className="flex flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DDE3DB] pb-3">
                  <h3
                    id="essential-reading-heading"
                    className="font-heading text-lg font-bold text-[#183D2B]"
                  >
                    Essential Reading
                  </h3>
                  <span className="rounded-full bg-[#F5F4EC] px-2.5 py-0.5 text-[11px] font-bold text-[#7A5D1E]">
                    Quick Jump
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-[#DDE3DB]">
                  {secondarySpotlight.map((article) => (
                    <li key={article.slug} className="py-3.5 first:pt-0 last:pb-0">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="group block no-underline"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                          {article.category} &bull; {readingTime(article)} min
                        </span>
                        <h4 className="mt-1 font-heading text-sm font-bold leading-snug text-[#183D2B] transition-colors group-hover:text-[#294C38] group-hover:underline">
                          {article.title}
                        </h4>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#DDE3DB] pt-4 text-center">
                <Link
                  href="/document-checklist"
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] p-2.5 text-[11px] font-bold text-[#183D2B] no-underline hover:border-[#D8BC72]"
                >
                  <ClipboardCheck className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
                  <span>Checklists</span>
                </Link>
                <Link
                  href="/eligibility-checker"
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] p-2.5 text-[11px] font-bold text-[#183D2B] no-underline hover:border-[#D8BC72]"
                >
                  <Compass className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
                  <span>Eligibility</span>
                </Link>
                <Link
                  href="/echs-locator"
                  className="flex flex-col items-center gap-1 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] p-2.5 text-[11px] font-bold text-[#183D2B] no-underline hover:border-[#D8BC72]"
                >
                  <Stethoscope className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
                  <span>ECHS Map</span>
                </Link>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* 3. Magazine Articles Grid */}
      {remainingArticles.length > 0 && (
        <section aria-labelledby="all-articles-heading" className="space-y-6">
          <div className="flex items-end justify-between border-b border-[#DDE3DB] pb-4">
            <div>
              <h2
                id="all-articles-heading"
                className="font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl"
              >
                {isDefaultView ? "More Welfare & Pension Handbooks" : "Matching Guides"}
              </h2>
              <p className="mt-1 text-sm text-[#4B574E]">
                {isDefaultView
                  ? "Step-by-step documentation, checklists, and official portal walkthroughs."
                  : `Browse ${remainingArticles.length} matching guides.`}
              </p>
            </div>
            <span className="hidden text-xs font-bold uppercase tracking-wider text-[#4B574E] sm:inline">
              {remainingArticles.length} {remainingArticles.length === 1 ? "Guide" : "Guides"}
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remainingArticles.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
