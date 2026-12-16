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

export default function ArticleCard({
  a,
  as = "li",
}: {
  a: Article;
  as?: "li" | "div";
}) {
  const Wrapper = as;
  return (
    <Wrapper className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white shadow-card transition-all duration-200 focus-within:-translate-y-0.5 focus-within:shadow-lift hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF2EA]">
        {a.image ? (
          <Image
            src={a.image}
            alt={a.altText || `${a.title} guide cover`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-end bg-[#183D2B] p-5"
          >
            <span className="font-heading text-xl font-bold text-white">
              {a.category}
            </span>
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span className="inline-block rounded-full border border-[#D8BC72]/50 bg-[#10291D]/90 px-3 py-1 text-xs font-semibold text-white">
            {a.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4B574E]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
            <time dateTime={a.published}>{fmtDate(a.published)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
            {readingTime(a)} min read
          </span>
        </div>

        <h3 className="mt-3.5 font-heading text-xl font-bold leading-snug text-[#183D2B]">
          <Link
            href={`/blog/${a.slug}`}
            className="no-underline transition-colors after:absolute after:inset-0 group-hover:text-[#294C38]"
          >
            {a.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm sm:text-base leading-relaxed text-[#303A34] line-clamp-3">
          {a.description}
        </p>

        <div className="mt-5 border-t border-[#DDE3DB] pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#183D2B] group-hover:text-[#7A5D1E]">
            Read Guide
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Wrapper>
  );
}
