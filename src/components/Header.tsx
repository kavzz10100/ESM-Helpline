"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, User } from "lucide-react";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/welfare", label: "Welfare" },
  { href: "/eligibility-checker", label: "Eligibility" },
  { href: "/updates", label: "Updates" },
  { href: "/veteran-jobs", label: "Veteran Jobs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/track", label: "Track" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userSession, setUserSession] = useState<{ name: string; role: string } | null>(null);
  const path = usePathname();
  const isActive = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => setOpen(false), [path]);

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
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E3DCCF] transition-all duration-200 shadow-[0_4px_16px_rgba(20,30,15,0.05)]">
      <div className="container-x flex items-center justify-between py-3 sm:py-4 xl:grid xl:grid-cols-[auto_1fr_auto] xl:gap-6">

        {/* Brand & Emblem */}
        <Link
          href="/"
          className="group flex items-center gap-3 shrink-0 no-underline transition-opacity hover:opacity-95"
        >
          <Image
            src="/logo.png"
            alt="ESM Helpline Emblem"
            width={96}
            height={96}
            priority
            className="h-14 w-auto sm:h-16 max-w-[80px] object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
          />
          <div className="flex flex-col justify-center">
            <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#162816] whitespace-nowrap leading-none">
              {site.name}
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#735316] whitespace-nowrap mt-1.5">
              We Support Our Veterans
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden items-center justify-center gap-1 xl:gap-2 xl:flex">
          {nav.map((n) => {
            const active = isActive(n.href)
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-2 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-150 no-underline xl:px-2.5 ${active
                  ? "bg-[#162816]/8 text-[#142614] shadow-inner font-bold"
                  : "text-[#2B3B2B] hover:text-[#122112] hover:bg-[#162816]/5"
                  }`}
              >
                {n.label}
                {active && (
                  <span className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-[#C28E26]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary Action */}
        <div className="hidden justify-self-end xl:flex items-center gap-2">
          {mounted && userSession ? (
            <Link
              href="/dashboard"
              suppressHydrationWarning
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-brand-300 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-900 shadow-sm transition hover:bg-brand-100 no-underline"
            >
              <User className="h-4 w-4 text-brass-700" />
              <span>My Requests</span>
            </Link>
          ) : (
            <Link
              href="/login"
              suppressHydrationWarning
              className="btn-glossy hidden min-h-12 px-4 py-3 text-sm font-bold 2xl:inline-flex"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/request"
            className="btn-glossy min-h-11 px-4 py-2.5 text-sm font-bold xl:px-5"
          >
            Request Assistance
          </Link>
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D5CDC0] bg-white text-[#162816] shadow-sm hover:bg-[#F2ECE1] transition-colors xl:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden xl:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
            }`}
        />
        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-[#FAF8F5] shadow-2xl border-l border-[#E5DEC7] transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#E3DCCF] px-5 py-5 bg-[#F2EDE2]">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="ESM Helpline Emblem"
                width={52}
                height={52}
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-serif font-bold text-[#162816]">
                  {site.name}
                </span>
                <span className="text-sm font-semibold text-[#8C6215]">
                  We Support Our Veterans
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              tabIndex={open ? 0 : -1}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5CDC0] bg-white text-[#162816] hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
            {nav.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center rounded-xl px-4 py-3.5 text-base font-semibold transition-colors no-underline ${active
                    ? "bg-[#162816] text-white shadow-sm"
                    : "text-[#2B3B2B] hover:bg-[#162816]/6 hover:text-[#162816]"
                    }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          {/* Drawer Action */}
          <div className="border-t border-[#E3DCCF] p-5 bg-[#F2EDE2]">
            {mounted && userSession ? (
              <Link
                href="/dashboard"
                suppressHydrationWarning
                tabIndex={open ? 0 : -1}
                className="btn-glossy mb-3 w-full px-4 py-3.5 text-base font-bold text-center block"
              >
                My Requests &amp; Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  suppressHydrationWarning
                  tabIndex={open ? 0 : -1}
                  className="btn-glossy mb-2.5 w-full px-4 py-3.5 text-base font-bold text-center block"
                >
                  Veteran Portal Sign In
                </Link>
                <Link
                  href="/admin/login"
                  suppressHydrationWarning
                  tabIndex={open ? 0 : -1}
                  className="mb-3 block text-center text-xs font-semibold text-[#596350] hover:text-[#162816]"
                >
                  Staff / Admin Operations Login
                </Link>
              </>
            )}
            <Link
              href="/request"
              tabIndex={open ? 0 : -1}
              className="btn-glossy w-full px-4 py-3.5 text-base font-bold text-center block"
            >
              Request Assistance
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}