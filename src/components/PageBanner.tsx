"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Breadcrumbs } from "@/components/ui";
import { banners, type BannerKey } from "@/lib/banners";
import { EASE_PREMIUM } from "@/lib/motionTokens";

type Props = {
  banner: BannerKey;
  title: string;
  lead?: string;
  crumbs: { name: string; href?: string }[];
  /** Adds extra bottom padding so overlapping cards below sit neatly */
  overlap?: boolean;
  /** Expands hero height to full screen on desktop */
  fullScreen?: boolean;
  /** Layout variant: full-height split-feather overlay or framed 16:10 split card */
  layout?: "overlay" | "split";
  /** Optional eyebrow label shown above the H1 */
  eyebrow?: string;
  /** Action buttons shown under the lead text */
  children?: React.ReactNode;
};

export default function PageBanner({
  banner,
  title,
  lead,
  crumbs,
  overlap,
  fullScreen = false,
  layout = "overlay",
  eyebrow,
  children,
}: Props) {
  const b = banners[banner];

  if (layout === "split") {
    return (
      <section className="relative isolate overflow-hidden border-b border-[#D5B66A]/25 bg-[#183D2B] text-[#F7F8F2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[#10291D]/45"
        />
        <div className="container-x py-9 sm:py-12 lg:py-14">
          <Breadcrumbs items={crumbs} tone="light" />
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="lg:col-span-7"
            >
              {eyebrow && (
                <span className="inline-flex items-center rounded-full border border-[#D5B66A]/45 bg-[#10291D]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B66A]">
                  {eyebrow}
                </span>
              )}
              <h1
                className={`${eyebrow ? "mt-4" : ""} max-w-3xl font-heading text-[#FFFFFF]`}
              >
                {title}
              </h1>
              <div className="mt-4 h-0.5 w-14 bg-[#D5B66A]" aria-hidden="true" />
              {lead && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F8F2]/90 sm:text-lg">
                  {lead}
                </p>
              )}
              {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_PREMIUM }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D5B66A]/35 bg-[#10291D] shadow-card">
                <Image
                  src={b.src}
                  alt={b.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: b.position }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative isolate overflow-hidden border-b border-[#D5B66A]/25 bg-[#10291D] text-[#F7F8F2] ${
        fullScreen ? "lg:flex lg:min-h-[calc(100dvh-5rem)] lg:items-center" : "lg:flex lg:min-h-[380px] lg:items-center"
      }`}
    >
      {/* Mobile/tablet stacked image on top, Desktop right-aligned clear photo with soft left feather */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.3, ease: EASE_PREMIUM }}
        className="relative aspect-[16/9] w-full overflow-hidden bg-[#10291D] sm:aspect-[21/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%]"
      >
        <Image
          src={b.src}
          alt={b.alt}
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
          style={{ objectPosition: b.position }}
        />
        {/* Mobile bottom transition into solid #10291D so left text stays 100% readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#10291D] via-[#10291D]/70 to-transparent lg:hidden"
        />
        {/* Desktop left-edge feather into solid #10291D leaving the right side of the photo crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#10291D] lg:via-[#10291D]/75 lg:via-32% lg:to-transparent"
        />
      </motion.div>

      {/* Left-aligned content strictly inside solid dark military-green contrast zone on desktop */}
      <div
        className={`container-x relative z-10 w-full pt-5 sm:pt-7 lg:py-14 ${
          overlap ? "pb-20 sm:pb-24 lg:pb-32" : "pb-10 sm:pb-12 lg:pb-16"
        }`}
      >
        <div className="max-w-xl lg:max-w-[46%] xl:max-w-[48%]">
          <Breadcrumbs items={crumbs} tone="light" />
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
          >
            {eyebrow && (
              <span className="mt-4 inline-flex items-center rounded-full border border-[#D5B66A]/45 bg-[#183D2B]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5B66A]">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 font-heading text-[#FFFFFF]">{title}</h1>
            <div className="mt-3.5 h-0.5 w-14 bg-[#D5B66A]" aria-hidden="true" />
            {lead && (
              <p className="mt-4 text-base leading-relaxed text-[#F7F8F2]/95 sm:text-lg">
                {lead}
              </p>
            )}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
