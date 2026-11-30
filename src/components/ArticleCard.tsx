import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3, Calendar } from "lucide-react";
import type { Article } from "@/lib/articles";

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function readingTime(article: Article) {
  const introWords = (article.introduction ?? []).join(" ");
  const bodyWords = (article.body ?? [])
    .flatMap((block) => [
      block.h ?? "",
      ...(block.p ?? []),
      ...(block.list ?? []),
      ...(block.subsections?.flatMap((sub) => [
        sub.h3,
        ...(sub.p ?? []),
        ...(sub.list ?? []),
      ]) ?? []),
    ])
    .join(" ");
  const totalWords = `${article.title} ${article.description} ${introWords} ${bodyWords}`
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(totalWords / 200));
}

export default function ArticleCard({ a }: { a: Article }) {
  return (
    <li className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card transition-all duration-300 focus-within:-translate-y-1 focus-within:shadow-lift hover:-translate-y-1 hover:shadow-lift">
      {/* Article thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-100">
        {a.image ? (
          <Image
            src={a.image}
            alt={a.altText || `${a.title} guide cover`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-end bg-gradient-to-br from-brand-900 via-brand-800 to-brass-700 p-5"
          >
            <span className="font-serif text-xl font-bold text-white">
              {a.category}
            </span>
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-900 shadow-sm backdrop-blur-sm">
            {a.category}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            <time dateTime={a.published}>{fmtDate(a.published)}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            {readingTime(a)} min read
          </span>
        </div>

        <h3 className="mt-3.5 font-serif text-xl font-bold leading-snug text-brand-950 sm:text-2xl">
          <Link
            href={`/blog/${a.slug}`}
            className="no-underline after:absolute after:inset-0 hover:text-brand-800 transition-colors"
          >
            {a.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-base leading-relaxed text-muted line-clamp-3">
          {a.description}
        </p>

        <div className="mt-5 border-t border-brand-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 group-hover:text-brass-700 group-hover:underline">
            Read More
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </li>
  );
}
