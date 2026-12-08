"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { site } from "@/lib/site";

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
  const [mounted, setMounted] = useState(false);
  const [userSession, setUserSession] = useState<{ name: string; role: string } | null>(null);
  const path = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    setMounted(true);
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
          <div className="relative" data-nav-dropdown key={item.id}>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={`desktop-${item.id}-menu`}
              onClick={() => setOpenDropdown(expanded ? null : item.id)}
              className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-semibold whitespace-nowrap transition-all duration-200 ${
                active
                  ? "bg-[#1F351E] text-[#FAF8F5] shadow-sm"
                  : expanded
                    ? "bg-[#C59B27]/20 text-[#1F351E]"
                    : "text-[#1F351E]/90 hover:bg-[#C59B27]/15 hover:text-[#1F351E]"
              }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  active ? "text-[#C59B27]" : ""
                } ${expanded ? "rotate-180" : ""}`}
              />
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#C59B27]"
                />
              )}
            </button>
            {expanded && (
              <div
                id={`desktop-${item.id}-menu`}
                className={`absolute top-full z-50 mt-2.5 rounded-lg border border-[#C59B27]/45 bg-[#FAF8F5] p-3.5 shadow-[0_20px_44px_-12px_rgba(31,53,30,0.26),0_4px_14px_rgba(197,155,39,0.16)] ring-1 ring-[#1F351E]/10 ${
                  item.id === "more" ? "-left-24 w-[33rem]" : "left-0 w-[33rem]"
                }`}
              >
                <p className="mb-2.5 border-b border-[#1F351E]/10 px-2 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A7414]">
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
                        className={`flex items-center justify-between gap-2 whitespace-nowrap rounded-md px-3.5 py-2.5 text-sm font-semibold no-underline transition-all duration-200 ${
                          entryActive
                            ? "border-l-2 border-[#C59B27] bg-[#1F351E] text-[#FAF8F5] shadow-sm"
                            : "text-[#1F351E]/90 hover:bg-[#C59B27]/15 hover:text-[#1F351E]"
                        }`}
                      >
                        <span>{entry.label}</span>
                        {entryActive && (
                          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B27]" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      }

      const active = isActive(item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={`relative rounded-xl px-3 py-2 font-semibold whitespace-nowrap no-underline transition-all duration-200 ${
            active
              ? "bg-[#1F351E] text-[#FAF8F5] font-bold shadow-sm"
              : "text-[#1F351E]/90 hover:bg-[#C59B27]/15 hover:text-[#1F351E]"
          }`}
        >
          {item.label}
          {active && (
            <span
              aria-hidden="true"
              className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#C59B27]"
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
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-semibold transition-all duration-200 ${
                active
                  ? "bg-[#1F351E] text-[#FAF8F5]"
                  : expanded
                    ? "bg-[#C59B27]/20 text-[#1F351E]"
                    : "text-[#1F351E]/90 hover:bg-[#C59B27]/15"
              }`}
            >
              {item.label}
              <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
            </button>
            {expanded && (
              <div id={`mobile-${item.id}-menu`} className="ml-3 mt-1.5 space-y-1 border-l-2 border-[#C59B27]/50 pl-3">
                {item.items.map((entry) => (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={isActive(entry.href) ? "page" : undefined}
                    className={`flex items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold no-underline transition-all duration-200 ${
                      isActive(entry.href)
                        ? "border-l-2 border-[#C59B27] bg-[#1F351E] text-[#FAF8F5]"
                        : "text-[#1F351E]/90 hover:bg-[#C59B27]/15 hover:text-[#1F351E]"
                    }`}
                  >
                    {entry.label}
                  </Link>
                ))}
              </div>
            )}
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
          className={`flex items-center rounded-xl px-4 py-3.5 text-base font-semibold no-underline transition-all duration-200 ${
            active
              ? "border-l-2 border-[#C59B27] bg-[#1F351E] text-[#FAF8F5] shadow-sm"
              : "text-[#1F351E]/90 hover:bg-[#C59B27]/15 hover:text-[#1F351E]"
          }`}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-40 border-b border-[#C59B27]/25 bg-[#FAF8F5]/95 shadow-[0_4px_16px_rgba(31,53,30,0.06)] backdrop-blur-md transition-all duration-200">
      <div className="container-x flex items-center justify-between py-3 sm:py-4 xl:grid xl:grid-cols-[auto_1fr_auto] xl:gap-4">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 no-underline transition-opacity hover:opacity-95"
        >
          <Image
            src="/logo.png"
            alt="ESM Helpline Emblem"
            width={96}
            height={96}
            priority
            className="h-14 w-auto max-w-[80px] object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-16"
          />
          <div className="flex flex-col justify-center">
            <span className="whitespace-nowrap font-serif text-xl font-bold leading-none tracking-tight text-[#1F351E] sm:text-2xl">
              {site.name}
            </span>
            <span className="mt-1.5 whitespace-nowrap text-xs font-semibold tracking-wide text-[#9A7414] sm:text-sm">
              We Support Our Veterans
            </span>
          </div>
        </Link>

        <nav aria-label="Main" className="hidden items-center justify-center gap-1 text-[length:var(--type-navigation)] xl:flex">
          {renderDesktopNav()}
        </nav>

        <div className="hidden items-center gap-2.5 justify-self-end xl:flex">
          {mounted && userSession ? (
            <Link
              href="/dashboard"
              suppressHydrationWarning
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#1F351E] bg-[#FAF8F5] px-4 py-2.5 text-sm font-bold text-[#1F351E] shadow-sm no-underline transition-all duration-200 hover:border-[#C59B27] hover:bg-[#1F351E] hover:text-[#FAF8F5]"
            >
              <User className="h-4 w-4 text-[#C59B27]" />
              <span>My Requests</span>
            </Link>
          ) : (
            <Link
              href="/login"
              aria-current={isActive("/login") ? "page" : undefined}
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold no-underline shadow-sm transition-all duration-200 ${
                isActive("/login")
                  ? "border-[#C59B27] bg-[#1F351E] text-[#C59B27]"
                  : "border-[#1F351E] bg-[#FAF8F5] text-[#1F351E] hover:border-[#C59B27] hover:bg-[#1F351E] hover:text-[#FAF8F5]"
              }`}
            >
              <User className="h-4 w-4 text-[#C59B27]" aria-hidden="true" />
              <span>Sign In</span>
            </Link>
          )}
          <Link href="/request" className="btn-glossy min-h-[48px] px-4 py-2.5 text-sm font-bold xl:px-5">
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
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D5CDC0] bg-white text-[#162816] shadow-sm transition-colors hover:bg-[#F2ECE1] xl:hidden"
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
          className={`absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          ref={drawerRef}
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col border-l border-[#E5DEC7] bg-[#FAF8F5] shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E3DCCF] bg-[#F2EDE2] px-5 py-5">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="ESM Helpline Emblem" width={52} height={52} className="h-12 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-[#162816]">{site.name}</span>
                <span className="text-sm font-semibold text-[#8C6215]">We Support Our Veterans</span>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              tabIndex={open ? 0 : -1}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5CDC0] bg-white text-[#162816] transition-colors hover:bg-gray-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
            {renderMobileNav()}
          </nav>

          <div className="border-t border-[#E3DCCF] bg-[#F2EDE2] p-5 space-y-2.5">
            {mounted && userSession ? (
              <Link
                href="/dashboard"
                suppressHydrationWarning
                tabIndex={open ? 0 : -1}
                className="btn-glossy block w-full px-4 py-3.5 text-center text-base font-bold"
              >
                My Requests &amp; Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  suppressHydrationWarning
                  tabIndex={open ? 0 : -1}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F351E] bg-[#FAF8F5] px-4 py-3 text-center text-base font-bold text-[#1F351E] no-underline transition-all duration-200 hover:border-[#C59B27] hover:bg-[#1F351E] hover:text-[#FAF8F5]"
                >
                  <User className="h-4 w-4 text-[#C59B27]" aria-hidden="true" />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/admin/login"
                  suppressHydrationWarning
                  tabIndex={open ? 0 : -1}
                  className="block text-center text-xs font-semibold text-[#596350] hover:text-[#1F351E] transition-colors"
                >
                  Staff / Admin Operations Login
                </Link>
              </>
            )}
            <Link
              href="/request"
              tabIndex={open ? 0 : -1}
              className="btn-glossy block w-full px-4 py-3.5 text-center text-base font-bold"
            >
              Request Assistance
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
