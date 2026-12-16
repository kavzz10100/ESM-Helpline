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
      className={`group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8BC72] hover:shadow-lift ${className}`}
    >
      <Link
        href={`/services/${s.slug}`}
        className="relative block overflow-hidden bg-[#EEF2EA]"
        aria-label={`View details for ${s.title}`}
      >
        <ServiceImage
          s={s}
          className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div
          aria-hidden="true"
          className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-[#D8BC72]/50 bg-[#10291D]/90 px-3 py-1 text-xs font-semibold text-white shadow-sm"
        >
          <ServiceIcon name={s.icon} className="h-3.5 w-3.5 text-[#D8BC72]" />
          <span>{s.category}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B]">
            <ServiceIcon name={s.icon} className="h-5 w-5" />
          </span>
          <h3 className="font-heading text-xl font-bold leading-snug text-[#183D2B]">
            <Link
              href={`/services/${s.slug}`}
              className="text-inherit no-underline transition-colors group-hover:text-[#294C38]"
            >
              {s.title}
            </Link>
          </h3>
        </div>
        <p className="mt-3 flex-1 text-sm sm:text-base leading-relaxed text-[#303A34]">
          {s.summary}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DB] pt-4">
          <Link
            href={`/services/${s.slug}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-bold text-[#183D2B] no-underline transition-colors hover:text-[#7A5D1E]"
          >
            View Details <span className="sr-only">for {s.shortTitle}</span>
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
