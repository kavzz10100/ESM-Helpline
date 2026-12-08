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
      className={`group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${className}`}
    >
      <Link
        href={`/services/${s.slug}`}
        className="block overflow-hidden relative"
        aria-label={`Read the ${s.title} service guide`}
      >
        <ServiceImage
          s={s}
          className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-brand-900/85 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white shadow-sm">
          <ServiceIcon name={s.icon} className="h-3.5 w-3.5 text-brass-300" />
          <span>{s.category}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3>
          <Link
            href={`/services/${s.slug}`}
            className="text-inherit no-underline hover:text-brand-800 transition-colors"
          >
            {s.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-base leading-relaxed text-muted">
          {s.summary}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-4">
          <Link
            href={`/services/${s.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-800 hover:text-brass-600 no-underline transition-colors"
          >
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href={getServiceRequestPath(s.slug)}
            className="btn btn-brass btn-sm font-semibold"
          >
            Request Assistance
          </Link>
        </div>
      </div>
    </li>
  );
}
