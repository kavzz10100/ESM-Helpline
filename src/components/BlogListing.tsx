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
  Filter,
  Sparkles,
  ChevronRight,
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

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialArticles.length };
    for (const cat of blogCategories) {
      if (cat !== "All") {
        counts[cat] = initialArticles.filter((a) => a.category === cat).length;
      }
    }
    return counts;
  }, [initialArticles]);

  // Filtered articles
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

  // Featured and recent articles for default view
  const isDefaultView = selectedCategory === "All" && searchQuery.trim() === "";
  const featuredArticle = useMemo(
    () => initialArticles.find((a) => a.featured) || initialArticles[0],
    [initialArticles]
  );
  const remainingArticles = useMemo(() => {
    if (isDefaultView && featuredArticle) {
      return initialArticles.filter((a) => a.slug !== featuredArticle.slug);
    }
    return filteredArticles;
  }, [isDefaultView, featuredArticle, initialArticles, filteredArticles]);

  // Recent posts for sidebar in default view
  const recentArticles = useMemo(
    () =>
      [...initialArticles]
        .sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime())
        .slice(0, 4),
    [initialArticles]
  );

  const handleReset = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-12">
      {/* Search and Category Filter Toolbar */}
      <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-800">
              <Filter className="h-4 w-4" aria-hidden="true" />
              <span>Explore Knowledge Base</span>
            </div>
            <p className="mt-1 text-sm text-muted">
              Filter by official subject or search across {initialArticles.length} verified veteran guides
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:max-w-md">
            <label htmlFor="blog-search-input" className="sr-only">
              Search welfare articles
            </label>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted">
              <Search className="h-4 w-4" aria-hidden="true" />
            </div>
            <input
              id="blog-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SPARSH, ECHS, Jeevan Pramaan, pensions..."
              className="w-full rounded-2xl border border-brand-200 bg-brand-50/50 py-3 pl-10 pr-10 text-sm font-medium text-brand-950 placeholder:text-muted focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-muted hover:text-brand-900"
                aria-label="Clear search query"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-6 border-t border-brand-100 pt-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">
            Categories:
          </p>
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-brand-900 text-white shadow-sm ring-2 ring-brand-900 ring-offset-2"
                      : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:border-brand-400 hover:bg-white"
                  }`}
                  aria-pressed={active}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-brand-200 text-brand-900"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header when active filter or search */}
      {!isDefaultView && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-brand-950 sm:text-2xl">
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1 ? "Guide Found" : "Guides Found"}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {selectedCategory !== "All" && (
                <span>
                  In <strong className="text-brand-900">{selectedCategory}</strong>
                </span>
              )}
              {selectedCategory !== "All" && searchQuery && <span> &bull; </span>}
              {searchQuery && (
                <span>
                  Matching &ldquo;
                  <strong className="text-brand-900">{searchQuery}</strong>&rdquo;
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-800 shadow-sm transition-colors hover:bg-brand-50"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>
      )}

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/40 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-bold text-brand-950">
            No guides match your search
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            We couldn&apos;t find any articles matching &ldquo;{searchQuery}&rdquo; in{" "}
            {selectedCategory === "All" ? "any category" : selectedCategory}. Try adjusting your search keywords or browsing all categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-900"
          >
            View all welfare articles
          </button>
        </div>
      )}

      {/* DEFAULT VIEW: Featured Article + Recent Sidebar + All Articles Grid */}
      {isDefaultView && featuredArticle && (
        <section aria-labelledby="featured-heading" className="space-y-8">
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            {/* Main Featured Hero Card */}
            <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card transition-shadow focus-within:shadow-lift hover:shadow-lift">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-100 sm:aspect-[16/8]">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.altText || featuredArticle.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brass-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Featured Guide
                  </span>
                  <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-900 backdrop-blur-sm">
                    {featuredArticle.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                    <time dateTime={featuredArticle.published}>
                      {fmtDate(featuredArticle.published)}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                    {readingTime(featuredArticle)} min read
                  </span>
                </div>

                <h2
                  id="featured-heading"
                  className="mt-4 font-serif text-2xl font-bold leading-tight text-brand-950 sm:text-3xl"
                >
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="no-underline after:absolute after:inset-0 hover:text-brand-800 transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="mt-3.5 flex-1 text-base leading-relaxed text-muted sm:text-lg">
                  {featuredArticle.description}
                </p>

                <div className="mt-6 flex items-center gap-2 pt-4 font-semibold text-brand-800 group-hover:text-brass-700">
                  <span>Read Complete Guide</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>

            {/* Recent Posts Sidebar */}
            <aside aria-labelledby="recent-posts-heading" className="flex flex-col rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between border-b border-brand-100 pb-4">
                <h3 id="recent-posts-heading" className="font-serif text-xl font-bold text-brand-950">
                  Recent Guides
                </h3>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-800">
                  Latest
                </span>
              </div>

              <ul className="mt-5 divide-y divide-brand-100">
                {recentArticles.map((article) => (
                  <li key={article.slug} className="group py-4 first:pt-0 last:pb-0">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="block no-underline group-hover:text-brand-800"
                    >
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span className="font-semibold text-brass-700">
                          {article.category}
                        </span>
                        <span>&bull;</span>
                        <time dateTime={article.published}>{fmtDate(article.published)}</time>
                      </div>
                      <h4 className="mt-1.5 font-serif text-base font-bold leading-snug text-brand-950 transition-colors group-hover:text-brand-800">
                        {article.title}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                        {article.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-brand-100 pt-4">
                <Link
                  href="/services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-50 px-4 py-2.5 text-xs font-bold text-brand-900 transition-colors hover:bg-brand-100"
                >
                  <span>Explore Direct Assistance Services</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* Grid of Articles */}
      {remainingArticles.length > 0 && (
        <section aria-labelledby="all-articles-heading" className="space-y-6">
          <div className="flex items-end justify-between border-b border-brand-100 pb-4">
            <div>
              <h2
                id="all-articles-heading"
                className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl"
              >
                {isDefaultView ? "All Welfare & Pension Guides" : "Matching Articles"}
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                {isDefaultView
                  ? "Practical step-by-step documentation, checklists, and portal walkthroughs."
                  : `Browse ${remainingArticles.length} matching guides.`}
              </p>
            </div>
            <span className="hidden text-xs font-bold uppercase tracking-wider text-muted sm:inline">
              {remainingArticles.length} {remainingArticles.length === 1 ? "Guide" : "Guides"}
            </span>
          </div>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {remainingArticles.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
