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
      ? "btn btn-brass px-6 py-3 text-sm font-bold shadow-md shadow-black/20 sm:text-base"
      : "btn border border-white/40 bg-[#10291D]/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs hover:border-[#D5B66A] hover:bg-[#10291D]/70 sm:text-base";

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
    ? "min-h-[45svh] sm:min-h-[45vh]"
    : "min-h-[60svh] sm:min-h-[55vh] lg:min-h-[min(70vh,720px)]";

  const overlayClass =
    overlayStrength === "strong"
      ? "page-hero-overlay--strong"
      : overlayStrength === "medium"
        ? "page-hero-overlay--medium"
        : "page-hero-overlay";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate flex w-full items-center overflow-hidden border-b border-[#D5B66A]/25 bg-[#183D2B] text-white ${heightClasses}`}
    >
      {/* Full-bleed edge-to-edge hero image */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        quality={75}
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: imagePosition }}
      />

      {/* Single directional gradient overlay (vertical on mobile, light left-to-right on md+) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${overlayClass}`}
      />

      {/* Aligned left-column content container matching page layout width */}
      <div className="container-x w-full py-9 sm:py-11 lg:py-12">
        <div className="max-w-2xl text-left">
          {/* Breadcrumbs directly above eyebrow */}
          <nav aria-label="Breadcrumb" className="text-sm text-white/90 page-hero-text-shadow">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="text-white/90 no-underline transition-colors hover:text-[#D5B66A] hover:underline"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="font-semibold text-[#D5B66A]"
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-white/75"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {eyebrow && (
            <div className="mt-3.5">
              <span className="inline-flex items-center rounded-full border border-[#D5B66A]/70 bg-[#10291D]/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B66A] backdrop-blur-xs">
                {eyebrow}
              </span>
            </div>
          )}

          <h1
            id={headingId}
            className={`${eyebrow ? "mt-3.5" : "mt-4"} page-hero-title ${
              isCompact ? "page-hero-title--compact" : ""
            } page-hero-text-shadow`}
          >
            {title}
          </h1>

          {meta && <div className="mt-3.5">{meta}</div>}

          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg page-hero-text-shadow">
              {description}
            </p>
          )}

          {(primaryCta || secondaryCta || children) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
