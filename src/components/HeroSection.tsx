"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ShieldCheck, LockKeyhole, Compass } from "lucide-react";
import { EASE_PREMIUM } from "@/lib/motionTokens";

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    text: "Independent Veteran Guidance",
  },
  {
    icon: LockKeyhole,
    text: "Zero Bank / OTP Details Requested",
  },
  {
    icon: Compass,
    text: "36 States & UTs Directory",
  },
];

export default function HeroSection() {
  return (
    <section
      aria-label="Ex-Servicemen Welfare & Assistance Hero"
      className="relative isolate flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden bg-[#10291D] text-[#FFFFFF]"
    >
      {/* Full-width background photography with gentle cinematic zoom */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src="/herobanner.png"
          alt="Uniformed service personnel and veterans supported by ESM Helpline guidance and welfare services"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[65%_12%]"
        />
      </motion.div>

      {/* Dark forest-green editorial overlay for strong text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10291D] via-[#10291D]/88 via-48% to-[#10291D]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#10291D] to-transparent"
      />

      <div className="container-x relative w-full py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          {/* Frosted glass eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D5B66A]/45 bg-[#10291D]/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D5B66A] shadow-lg shadow-black/15 backdrop-blur-md">
              Indian Ex-Servicemen Welfare &amp; Documentation Portal
            </span>
          </motion.div>

          {/* Staggered editorial headline */}
          <h1 className="mt-6 font-heading text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-[#FFFFFF] drop-shadow-xs sm:text-5xl lg:text-[3.5rem]">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_PREMIUM }}
              className="block"
            >
              Your Service Deserves
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_PREMIUM }}
              className="mt-1 block text-[#D5B66A]"
            >
              a Lifetime of Support.
            </motion.span>
          </h1>

          {/* Fade-up supporting description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_PREMIUM }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F8F2]/90 sm:text-lg"
          >
            Clear pension guidance, central and state welfare scheme navigation, record-office
            documentation checklists, and dedicated support for Army, Navy, Air Force, and CAPF
            veterans, Veer Naris, and families.
          </motion.p>

          {/* Sequential CTA button entrance with frosted glass secondary button */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE_PREMIUM }}
            >
              <Link
                href="/request"
                className="btn btn-brass px-6 py-3.5 text-sm shadow-lg shadow-[#D5B66A]/20 sm:text-base"
              >
                Request Assistance
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_PREMIUM }}
            >
              <Link
                href="/services"
                className="btn border border-white/25 bg-white/10 px-6 py-3.5 text-sm text-[#FFFFFF] shadow-lg shadow-black/15 backdrop-blur-md transition-all duration-200 hover:border-[#D5B66A]/70 hover:bg-white/20 sm:text-base"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>

          {/* Frosted glass trust highlights container */}
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease: EASE_PREMIUM }}
            className="mt-9 inline-flex max-w-full flex-wrap items-center gap-x-5 gap-y-2.5 rounded-2xl border border-white/15 bg-[#10291D]/55 px-5 py-3.5 text-xs font-medium text-[#F7F8F2]/90 shadow-lg shadow-black/15 backdrop-blur-md"
          >
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Icon className="h-4 w-4 shrink-0 text-[#D5B66A]" aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>

      {/* Subtle glass scroll indicator */}
      <motion.a
        href="#services-overview"
        aria-label="Scroll to welfare services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-white/15 bg-[#10291D]/50 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F7F8F2]/80 backdrop-blur-md transition-colors hover:border-[#D5B66A]/50 hover:text-[#D5B66A] sm:inline-flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-3.5 w-3.5 text-[#D5B66A]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
