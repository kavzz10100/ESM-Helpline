import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type HeroBreadcrumb = {
  label: string;
  href?: string;
};

export type HeroCta = {
  label: string;
  href: string;
};

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  breadcrumbs: HeroBreadcrumb[];
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  height?: "default" | "compact";
  imagePosition?: string;
  overlayStrength?: "light" | "medium" | "strong";
  meta?: React.ReactNode;
  children?: React.ReactNode;
}

function renderCta(cta: HeroCta, variant: "primary" | "secondary") {
  const isAnchor = cta.href.startsWith("#");
  const className =
    variant === "primary"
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

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  height = "default",
  imagePosition = "center",
  overlayStrength = "light",
  meta,
  children,
}: PageHeroProps) {
  const headingId = useId();
  const isCompact = height === "compact";

  const heightClasses = isCompact
    ? "min-h-[36svh] sm:min-h-[36vh] lg:min-h-[360px]"
    : "min-h-[46svh] sm:min-h-[44vh] lg:min-h-[460px]";

  const overlayClass =
    overlayStrength === "strong"
      ? "hero-glass-gradient hero-glass-gradient--strong"
      : overlayStrength === "medium"
        ? "hero-glass-gradient hero-glass-gradient--medium"
        : "hero-glass-gradient";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate flex w-full items-center overflow-hidden border-b border-[#D5B66A]/35 bg-[#183D2B] text-white ${heightClasses}`}
    >
      {/* Full-bleed edge-to-edge hero image — sharp and vivid */}
      <Image
        src={image}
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
        className={`pointer-events-none absolute inset-0 -z-10 ${overlayClass}`}
      />

      {/* Left-aligned editorial content directly on gradient background */}
      <div className="container-x w-full py-8 sm:py-10 lg:py-12">
        <div className="max-w-xl text-left">
          {/* Breadcrumbs directly above eyebrow */}
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/90 sm:text-sm page-hero-text-shadow">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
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

          {eyebrow && (
            <div className="mt-2.5">
              <span className="inline-flex items-center rounded-full border border-[#D5B66A]/50 bg-[#10291D]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
                {eyebrow}
              </span>
            </div>
          )}

          <h1
            id={headingId}
            className={`${eyebrow ? "mt-2.5" : "mt-3"} page-hero-title ${
              isCompact ? "page-hero-title--compact" : ""
            } page-hero-text-shadow`}
          >
            {title}
          </h1>

          {meta && <div className="mt-2.5">{meta}</div>}

          {description && (
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base page-hero-text-shadow">
              {description}
            </p>
          )}

          {(primaryCta || secondaryCta || children) && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {primaryCta && renderCta(primaryCta, "primary")}
              {secondaryCta && renderCta(secondaryCta, "secondary")}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
