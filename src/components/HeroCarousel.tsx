"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    branch: "Indian Army",
    src: "/army.webp",
    alt: "Indian Army personnel in uniform",
    title: "Honouring Every Soldier, Supporting Every Family",
    text: "Guidance for pensions, healthcare benefits, and essential services for veterans and their families.",
  },
  {
    branch: "Indian Navy",
    src: "/navy.webp",
    alt: "Indian Navy warship at sea",
    title: "Steady Support for Those Who Guarded Our Seas",
    text: "Step-by-step guidance on family pension endorsements, next-of-kin documentation, and naval records assistance.",
  },
  {
    branch: "Indian Air Force",
    src: "/AirForce.webp",
    alt: "Indian Air Force aircraft in flight",
    title: "We Support Our Veterans",
    text: "Direct assistance for air veterans and widows navigating pension claims, smart health cards, and welfare boards.",
  },
  {
    branch: "Indian Armed Forces",
    src: "/Armed_Forces.webp",
    alt: "Indian Armed Forces and Coast Guard personnel",
    title: "Protecting the Protectors of Our Shores",
    text: "Comprehensive welfare guidance, transition support, and post-service benefits for armed forces personnel and dependents.",
  },
];

const featuredServices = [
  {
    title: "SPARSH Pension Portal",
    desc: "Digital life certificates, migration status & monthly pension slips.",
    icon: "01",
    href: "/services/life-certificate",
    tag: "Pension",
  },
  {
    title: "ECHS Healthcare & Cards",
    desc: "64KB Smart Card applications, empanelled hospitals & claims.",
    icon: "02",
    href: "/services/echs-card",
    tag: "Medical",
  },
  {
    title: "State Welfare & Grants",
    desc: "State grant processing, gallantry awards allowance & RSB benefits.",
    icon: "03",
    href: "/state-wise-welfare",
    tag: "Grants",
  },
  {
    title: "Children Education Grant",
    desc: "KSB education scholarships & financial assistance for wards.",
    icon: "04",
    href: "/state-wise-welfare",
    tag: "Welfare",
  },
  {
    title: "Family Pension Claim",
    desc: "Step-by-step guidance for widows, dependents & first DLC submission.",
    icon: "05",
    href: "/services/initiate-family-pension",
    tag: "Family",
  },
  {
    title: "NOK Record Correction",
    desc: "Spelling, DOB & Part II order correction for service records & PPO.",
    icon: "06",
    href: "/services/name-dob-correction-nok",
    tag: "Records",
  },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const activeSlide = slides[current] || slides[0];

  return (
    <section
      aria-label="Ex-Servicemen Welfare & Pension Assistance in India"
      className="relative w-full overflow-hidden bg-[#12180C] text-white min-h-[540px] sm:min-h-[580px] pb-16 sm:pb-20 flex items-start"
    >
      <style jsx>{`
        @keyframes scrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .animate-scroll-vertical {
          animation: scrollUp 24s linear infinite;
        }
        .animate-scroll-vertical:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. Background Image Carousel */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={slide.branch}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${idx === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-105"
            />
          </div>
        ))}

        {/* Readability Gradients */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/95 via-black/80 to-black/55 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-36 z-20 bg-gradient-to-t from-[#12180C] via-black/80 to-transparent pointer-events-none" />
      </div>

      {/* 2. Main Content Container */}
      <div className="container-x relative z-30 pt-10 sm:pt-12 lg:pt-16 pb-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column (8 cols): Title, Supporting Text, CTAs & Search */}
          <div className="lg:col-span-8 flex flex-col items-start justify-start text-left">
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider shadow-md bg-[#D49B28] text-black">
              <span>ESM Network</span>
              <span className="text-black/50" aria-hidden="true">•</span>
              <span>We Support Our Veterans</span>
            </div>

            <h1 className="hero-title mt-3.5 max-w-2xl text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Ex-Servicemen Welfare &amp; Pension Assistance in India
            </h1>

            <p className="mt-2 text-sm sm:text-base font-semibold text-brass-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              We Support Our Veterans — Standing by Every Veteran, Veer Nari &amp; Defence Family
            </p>

            <p className="mt-2 max-w-xl text-sm sm:text-base text-gray-200 font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
              Independent, dedicated guidance for Army, Navy, Air Force &amp; Coast Guard veterans, pensioners, and Veer Naris. Simplifying SPARSH pensions, Digital Life Certificates, ECHS healthcare entitlements, and government welfare schemes.
            </p>

            {/* Clear Primary, Secondary & Tracking CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/services"
                className="btn-glossy w-full sm:w-auto min-h-[48px] px-6 py-3 text-sm sm:text-base font-bold shadow-xl text-center no-underline inline-flex items-center justify-center gap-2"
              >
                <span>Explore Welfare Services</span>
              </Link>
              <Link
                href="/request"
                className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/50 bg-black/60 px-6 py-3 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-white shadow-md no-underline text-center"
              >
                <span>Request Assistance</span>
              </Link>
              <Link
                href="/track"
                className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-brass-400/60 bg-[#C28E26]/20 px-5 py-3 text-sm sm:text-base font-semibold text-brass-300 backdrop-blur-md transition-all hover:bg-[#C28E26]/35 hover:text-white shadow-md no-underline text-center"
              >
                <span>Track Request</span>
              </Link>
            </div>

            {/* Integrated Service Search Bar */}
            <form action="/services" method="get" role="search" className="mt-6 w-full max-w-lg">
              <label htmlFor="hero-search" className="sr-only">Search welfare services or pension guidance</label>
              <div className="flex flex-col gap-2 rounded-2xl bg-white/95 backdrop-blur-md p-1.5 shadow-2xl sm:flex-row sm:items-center border border-white/40">
                <div className="relative flex-1">
                  <input
                    id="hero-search"
                    name="q"
                    type="search"
                    placeholder="Search: life certificate, ECHS, family pension, SPARSH…"
                    className="w-full rounded-xl bg-transparent py-2.5 px-4 text-sm sm:text-base text-gray-900 placeholder:text-gray-500 font-medium focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-glossy w-full px-6 py-2.5 text-sm font-bold sm:w-auto sm:text-base"
                >
                  Search
                </button>
              </div>
            </form>


          </div>

          {/* Right Column (4 cols): Sleeker Auto-scrolling Services */}
          <div className="lg:col-span-4 w-full flex flex-col max-w-xs sm:max-w-sm lg:ml-auto">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/60 border border-white/20 backdrop-blur-md shadow-md">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)] animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  Featured Services
                </span>
              </div>
              <span className="text-sm font-medium text-white/80 px-2 py-1 rounded bg-black/40">
                Hover to pause
              </span>
            </div>

            <div className="relative h-[250px] sm:h-[280px] overflow-hidden rounded-xl bg-black/35 backdrop-blur-md border border-white/15 p-2 shadow-xl [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-scroll-vertical flex flex-col gap-2">
                {[...featuredServices, ...featuredServices].map((service, index) => (
                  <Link
                    key={`${service.title}-${index}`}
                    href={service.href}
                    className="group block p-2.5 rounded-lg bg-black/55 hover:bg-black/75 border border-white/15 hover:border-[#F5C253] transition-all duration-200 shadow-sm backdrop-blur-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-md bg-[#C28E26]/25 border border-[#C28E26]/50 flex items-center justify-center text-base shrink-0 group-hover:scale-105 transition-transform">
                        {service.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-bold text-white group-hover:text-[#F5C253] transition-colors truncate">
                            {service.title}
                          </span>
                          <span className="text-sm font-semibold px-1.5 py-0.5 rounded bg-black/60 text-[#F5C253] border border-[#F5C253]/30 shrink-0">
                            {service.tag}
                          </span>
                        </div>
                        <p className="text-sm text-gray-200 mt-0.5 line-clamp-2 leading-snug font-normal">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section >
  );
}