import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServiceRequestPath, type Service } from "@/lib/services";
import ServiceImage from "./ServiceImage";
import { ServiceIcon } from "./ui";

export default function ServiceCard({
  s,
  priority = false,
  className = "",
}: {
  s: Service;
  priority?: boolean;
  className?: string;
}) {
  return (
    <li
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E5E9E1] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B66A]/80 hover:shadow-lift ${className}`}
    >
      <Link
        href={`/services/${s.slug}`}
        className="relative block overflow-hidden bg-[#EEF2EA]"
        aria-label={`Read the ${s.title} service guide`}
      >
        <ServiceImage
          s={s}
          className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div
          aria-hidden="true"
          className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-[#D5B66A]/40 bg-[#10291D]/90 px-3 py-1 text-xs font-semibold text-white shadow-sm"
        >
          <ServiceIcon name={s.icon} className="h-3.5 w-3.5 text-[#D5B66A]" />
          <span>{s.category}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-[#202A24]">
          <Link
            href={`/services/${s.slug}`}
            className="text-inherit no-underline transition-colors group-hover:text-[#183D2B]"
          >
            {s.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm sm:text-base leading-relaxed text-[#4B574E]">
          {s.summary}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E9E1] pt-4">
          <Link
            href={`/services/${s.slug}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-[#183D2B] no-underline transition-colors hover:text-[#7A5D1E]"
          >
            View Guide <span className="sr-only">for {s.shortTitle}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href={getServiceRequestPath(s.slug)}
            className="btn btn-brass btn-sm font-bold"
          >
            Request Assistance
          </Link>
        </div>
      </div>
    </li>
  );
}
