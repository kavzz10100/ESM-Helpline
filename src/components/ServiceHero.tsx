import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Service } from "@/lib/services";

export type ServiceBreadcrumb = {
  label: string;
  href?: string;
};

export type ServiceCta = {
  label: string;
  href: string;
};

export interface ServiceHeroProps {
  title: string;
  shortDescription: string;
  breadcrumb: ServiceBreadcrumb[];
  primaryCta?: ServiceCta;
  secondaryCta?: ServiceCta;
  backgroundImage: string;
  imageAlt: string;
  icon?: Service["icon"];
  badge?: string;
  lastUpdated?: string;
  imagePosition?: string;
  children?: React.ReactNode;
}

function renderAction(cta: ServiceCta, kind: "primary" | "secondary") {
  const isAnchor = cta.href.startsWith("#");
  const className =
    kind === "primary"
      ? "btn btn-brass px-5 py-2.5 text-sm font-bold shadow-md shadow-black/20"
      : "nav-link-glass inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-white/25 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/25 hover:text-[#E6CB84]";

  if (isAnchor) {
    return (
      <a href={cta.href} className={className}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href} className={className}>
      {cta.label}
    </Link>
  );
}

export default function ServiceHero({
  title,
  shortDescription,
  breadcrumb,
  primaryCta = { label: "Request Assistance", href: "/request" },
  secondaryCta = { label: "Check Eligibility", href: "/eligibility-checker" },
  backgroundImage,
  imageAlt,
  icon,
  badge,
  lastUpdated,
  imagePosition = "center",
  children,
}: ServiceHeroProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate flex min-h-[calc(100svh-84px)] w-full items-center overflow-hidden border-b border-[#D8BC72]/40 bg-[#183D2B] text-white sm:min-h-[calc(100svh-96px)]"
    >
      <Image
        src={backgroundImage}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        quality={82}
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: imagePosition }}
      />

      {/* Smooth dark-green gradient scrim (no card box around hero text) */}
      <div
        aria-hidden="true"
        className="hero-glass-gradient hero-glass-gradient--medium pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-x w-full py-10 sm:py-14 lg:py-16">
        <div className="max-w-3xl text-left">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/90 sm:text-sm page-hero-text-shadow">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              {breadcrumb.map((crumb, index) => {
                const isLast = index === breadcrumb.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="nav-link-glass text-white/90 transition-colors hover:text-[#E6CB84]"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="font-bold text-[#E6CB84]"
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-white/75"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {(badge || icon) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[#D5B66A]/50 bg-[#10291D]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
                {badge ?? "Independent Veteran Guidance"}
              </span>
            </div>
          )}

          <h1
            id={headingId}
            className="mt-2.5 page-hero-title page-hero-text-shadow"
          >
            {title}
          </h1>

          {lastUpdated && (
            <p className="mt-2 text-xs font-semibold text-[#E6CB84] sm:text-sm page-hero-text-shadow">
              Last updated: {lastUpdated}
            </p>
          )}

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base page-hero-text-shadow">
            {shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {primaryCta && renderAction(primaryCta, "primary")}
            {secondaryCta && renderAction(secondaryCta, "secondary")}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
