"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { site } from "@/lib/site";
import { EASE_PREMIUM } from "@/lib/motionTokens";

const nav = [
  { type: "link", href: "/", label: "Home" },
  { type: "link", href: "/about", label: "About" },
  {
    type: "dropdown",
    id: "services",
    label: "Services",
    items: [
      { href: "/services", label: "All Services" },
      { href: "/services/life-certificate", label: "Life Certificate" },
      { href: "/services/death-report", label: "Death Report" },
      { href: "/services/initiate-family-pension", label: "Family Pension" },
      { href: "/services/name-dob-correction-nok", label: "NOK Name / DOB Correction" },
      { href: "/services/echs-card", label: "New ECHS Card" },
    ],
  },
  { type: "link", href: "/welfare", label: "State-wise Welfare" },
  {
    type: "dropdown",
    id: "more",
    label: "More",
    items: [
      { href: "/eligibility-checker", label: "Eligibility Checker" },
      { href: "/document-checklist", label: "Document Checklist" },
      { href: "/echs-locator", label: "ECHS Locator" },
      { href: "/updates", label: "Welfare Updates" },
      { href: "/veteran-jobs", label: "Veteran Jobs" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/faqs", label: "FAQs" },
    ],
  },
  { type: "link", href: "/track", label: "Track Request" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userSession, setUserSession] = useState<{ name: string; role: string } | null>(null);
  const path = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [path]);

  useEffect(() => {
    if (!openDropdown) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-nav-dropdown]")) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openDropdown]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user) {
          setUserSession(data.user);
        } else {
          setUserSession(null);
        }
      })
      .catch(() => setUserSession(null));
  }, [path]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  const renderDesktopNav = () =>
    nav.map((item) => {
      if (item.type === "dropdown") {
        const active = item.items.some((entry) => isActive(entry.href));
        const expanded = openDropdown === item.id;
        return (
          <div className="relative shrink-0" data-nav-dropdown key={item.id}>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={`desktop-${item.id}-menu`}
              onClick={() => setOpenDropdown(expanded ? null : item.id)}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-all duration-200 ${active
                  ? "bg-[#183D2B] text-white shadow-sm"
                  : expanded
                    ? "bg-white/80 text-[#183D2B] shadow-xs backdrop-blur-sm"
                    : "text-[#202A24] hover:bg-white/65 hover:text-[#183D2B]"
                }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${active ? "text-[#D5B66A]" : "text-[#68736A]"
                  } ${expanded ? "rotate-180" : ""}`}
              />
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-[#D5B66A]"
                />
              )}
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  id={`desktop-${item.id}-menu`}
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: EASE_PREMIUM }}
                  className={`absolute top-full z-50 mt-2.5 rounded-xl border border-[#183D2B]/15 bg-white/95 p-3.5 shadow-[0_20px_44px_-12px_rgba(16,41,29,0.22),0_4px_14px_rgba(24,61,43,0.08)] ring-1 ring-white/80 backdrop-blur-xl ${item.id === "more" ? "-left-24 w-[33rem]" : "left-0 w-[33rem]"
                    }`}
                >
                  <p className="mb-2.5 border-b border-[#E5E9E1] px-2 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A5D1E]">
                    {item.id === "services" ? "Guidance Services" : "Tools & Resources"}
                  </p>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {item.items.map((entry) => {
                      const entryActive = isActive(entry.href);
                      return (
                        <Link
                          key={entry.href}
                          href={entry.href}
                          aria-current={entryActive ? "page" : undefined}
                          onClick={() => setOpenDropdown(null)}
                          className={`flex items-center justify-between gap-2 whitespace-nowrap rounded-md px-3.5 py-2.5 text-sm font-semibold no-underline transition-all duration-200 ${entryActive
                              ? "border-l-2 border-[#D5B66A] bg-[#183D2B] text-white shadow-sm"
                              : "text-[#202A24] hover:bg-[#F7F8F2]/90 hover:text-[#183D2B]"
                            }`}
                        >
                          <span>{entry.label}</span>
                          {entryActive && (
                            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5B66A]" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      }

      const active = isActive(item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={`relative shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold no-underline transition-all duration-200 ${active
              ? "bg-[#183D2B] font-bold text-white shadow-sm"
              : "text-[#202A24] hover:bg-white/65 hover:text-[#183D2B]"
            }`}
        >
          {item.label}
          {active && (
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-[#D5B66A]"
            />
          )}
        </Link>
      );
    });

  const renderMobileNav = () =>
    nav.map((item) => {
      if (item.type === "dropdown") {
        const expanded = openDropdown === item.id;
        const active = item.items.some((entry) => isActive(entry.href));
        return (
          <div key={item.id} data-nav-dropdown>
            <button
              type="button"
              tabIndex={open ? 0 : -1}
              aria-expanded={expanded}
              aria-controls={`mobile-${item.id}-menu`}
              onClick={() => setOpenDropdown(expanded ? null : item.id)}
              className={`flex w-full items-center justify-between rounded-lg px-4 py-3.5 text-left text-base font-semibold transition-all duration-200 ${active
                  ? "bg-[#183D2B] text-white"
                  : expanded
                    ? "bg-[#E5E9E1] text-[#183D2B]"
                    : "text-[#202A24] hover:bg-[#E5E9E1]/60"
                }`}
            >
              {item.label}
              <ChevronDown
                aria-hidden="true"
                className={`h-5 w-5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={`mobile-${item.id}-menu`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                  className="ml-3 mt-1.5 space-y-1 overflow-hidden border-l-2 border-[#D5B66A] pl-3"
                >
                  {item.items.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      tabIndex={open ? 0 : -1}
                      aria-current={isActive(entry.href) ? "page" : undefined}
                      className={`flex items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold no-underline transition-all duration-200 ${isActive(entry.href)
                          ? "bg-[#183D2B] text-white"
                          : "text-[#202A24] hover:bg-[#E5E9E1]/70 hover:text-[#183D2B]"
                        }`}
                    >
                      {entry.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      }

      const active = isActive(item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          tabIndex={open ? 0 : -1}
          aria-current={active ? "page" : undefined}
          className={`flex items-center rounded-lg px-4 py-3.5 text-base font-semibold no-underline transition-all duration-200 ${active
              ? "border-l-2 border-[#D5B66A] bg-[#183D2B] text-white shadow-sm"
              : "text-[#202A24] hover:bg-[#E5E9E1]/70 hover:text-[#183D2B]"
            }`}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md backdrop-saturate-150 transition-all duration-300 ${scrolled
            ? "border-[#183D2B]/15 bg-[#F7F8F2]/85 shadow-[0_10px_28px_-10px_rgba(16,41,29,0.2)]"
            : "border-[#183D2B]/10 bg-[#F7F8F2]/75 shadow-[inset_0_-1px_0_rgba(255,255,255,0.65)]"
          }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-300 xl:grid xl:grid-cols-[auto_1fr_auto] xl:gap-3 ${scrolled ? "py-2.5 sm:py-3" : "py-3 sm:py-3.5"
            }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 no-underline transition-opacity hover:opacity-95"
          >
            <Image
              src="/logo.png"
              alt="ESM Helpline Emblem"
              width={96}
              height={96}
              priority
              className={`w-auto max-w-[68px] object-contain transition-all duration-300 group-hover:scale-105 ${scrolled ? "h-11 sm:h-12" : "h-12 sm:h-14"
                }`}
            />
            <div className="flex flex-col justify-center">
              <span className="whitespace-nowrap font-heading text-lg font-extrabold leading-none tracking-tight text-[#183D2B] sm:text-xl">
                {site.name}
              </span>
              <span className="mt-1 whitespace-nowrap text-xs font-semibold tracking-wide text-[#7A5D1E]">
                We Support Our Veterans
              </span>
            </div>
          </Link>

          <nav aria-label="Main" className="hidden items-center justify-center gap-0.5 xl:flex">
            {renderDesktopNav()}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 justify-self-end xl:flex">
            {mounted && userSession ? (
              <Link
                href="/dashboard"
                suppressHydrationWarning
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-[10px] border border-[#183D2B]/25 bg-white/75 px-3.5 py-2 text-sm font-bold text-[#183D2B] shadow-xs backdrop-blur-sm no-underline transition-all duration-200 hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white"
              >
                <User className="h-4 w-4 text-[#A88332]" />
                <span>My Requests</span>
              </Link>
            ) : (
              <Link
                href="/login"
                aria-current={isActive("/login") ? "page" : undefined}
                className={`inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-[10px] border px-3.5 py-2 text-sm font-bold no-underline shadow-xs backdrop-blur-sm transition-all duration-200 ${isActive("/login")
                    ? "border-[#D5B66A] bg-[#183D2B] text-[#D5B66A]"
                    : "border-[#183D2B]/25 bg-white/75 text-[#183D2B] hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-white"
                  }`}
              >
                <User className="h-4 w-4 text-[#A88332]" aria-hidden="true" />
                <span>Sign In</span>
              </Link>
            )}
            <Link
              href="/request"
              className="btn-brass inline-flex min-h-[42px] items-center whitespace-nowrap px-4 py-2 text-sm font-bold shadow-md shadow-[#D5B66A]/20"
            >
              Request Assistance
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#183D2B]/20 bg-white/80 text-[#183D2B] shadow-xs backdrop-blur-sm transition-colors hover:bg-white xl:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`fixed inset-0 z-50 overflow-hidden xl:hidden ${open ? "" : "pointer-events-none"}`}
          aria-hidden={!open}
        >
          <div
            onClick={() => setOpen(false)}
            className={`absolute inset-0 bg-[#10291D]/65 backdrop-blur-xs transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
              }`}
          />
          <aside
            ref={drawerRef}
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-white/60 bg-[#F7F8F2]/95 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"
              }`}
          >
            <div className="flex items-center justify-between border-b border-[#E5E9E1] bg-white/80 px-5 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="ESM Helpline Emblem"
                  width={48}
                  height={48}
                  className="h-11 w-auto object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-extrabold text-[#183D2B]">{site.name}</span>
                  <span className="text-xs font-semibold text-[#7A5D1E]">We Support Our Veterans</span>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                tabIndex={open ? 0 : -1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#CFD8C9] bg-[#F7F8F2] text-[#183D2B] transition-colors hover:bg-[#E5E9E1]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
              {renderMobileNav()}
            </nav>

            <div className="space-y-2.5 border-t border-[#E5E9E1] bg-white/85 p-5 backdrop-blur-md">
              {mounted && userSession ? (
                <Link
                  href="/dashboard"
                  suppressHydrationWarning
                  tabIndex={open ? 0 : -1}
                  className="btn w-full py-3.5 text-center text-base font-bold"
                >
                  My Requests &amp; Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    suppressHydrationWarning
                    tabIndex={open ? 0 : -1}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#183D2B]/30 bg-[#F7F8F2] px-4 py-3 text-center text-base font-bold text-[#183D2B] no-underline transition-all duration-200 hover:bg-[#183D2B] hover:text-white"
                  >
                    <User className="h-4 w-4 text-[#A88332]" aria-hidden="true" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    href="/admin/login"
                    suppressHydrationWarning
                    tabIndex={open ? 0 : -1}
                    className="block text-center text-xs font-semibold text-[#68736A] transition-colors hover:text-[#183D2B]"
                  >
                    Staff / Admin Operations Login
                  </Link>
                </>
              )}
              <Link
                href="/request"
                tabIndex={open ? 0 : -1}
                className="btn-brass block w-full py-3.5 text-center text-base font-bold"
              >
                Request Assistance
              </Link>
            </div>
          </aside>
        </div>
      </header>
    </MotionConfig>
  );
}
