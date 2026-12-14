"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { services } from "@/lib/services";
import { SITE_NAME, TAGLINE } from "@/lib/site";

type NavDropdownItem = {
  href: string;
  label: string;
  group?: "Tools" | "Updates, Jobs & More";
};

const nav: Array<
  | { type: "link"; href: string; label: string }
  | { type: "dropdown"; id: "services" | "more"; label: string; items: NavDropdownItem[] }
> = [
    { type: "link", href: "/", label: "Home" },
    { type: "link", href: "/about", label: "About" },
    {
      type: "dropdown",
      id: "services",
      label: "Services",
      items: [
        { href: "/services", label: "All Services" },
        ...services.map((s) => ({
          href: `/services/${s.slug}`,
          label: s.shortTitle,
        })),
      ],
    },
    { type: "link", href: "/welfare", label: "State-wise Welfare" },
    { type: "link", href: "/blog", label: "Blog" },
    { type: "link", href: "/contact", label: "Contact" },
    {
      type: "dropdown",
      id: "more",
      label: "More",
      items: [
        { href: "/eligibility-checker", label: "Eligibility Checker", group: "Tools" },
        { href: "/document-checklist", label: "Document Checklist", group: "Tools" },
        { href: "/echs-locator", label: "ECHS Locator", group: "Tools" },
        { href: "/updates", label: "Welfare Updates", group: "Updates, Jobs & More" },
        { href: "/veteran-jobs", label: "Veteran Jobs", group: "Updates, Jobs & More" },
        { href: "/faqs", label: "FAQs", group: "Updates, Jobs & More" },
        { href: "/track", label: "Track Request", group: "Updates, Jobs & More" },
        { href: "/success-stories", label: "Success Stories", group: "Updates, Jobs & More" },
      ],
    },
  ];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userSession, setUserSession] = useState<{
    name: string;
    role: string;
    avatarUrl?: string;
  } | null>(null);

  const path = usePathname() || "/";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);

  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
    setUserMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!openDropdown && !userMenuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setUserMenuOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest("[data-nav-dropdown]")) {
        setOpenDropdown(null);
      }
      if (!event.target.closest("[data-user-menu]")) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openDropdown, userMenuOpen]);

  useEffect(() => {
    const loadSession = () => {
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
    };

    loadSession();
    window.addEventListener("esm-auth-changed", loadSession);
    return () => window.removeEventListener("esm-auth-changed", loadSession);
  }, [path]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }

    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const getFirstName = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    return parts[0] || "Member";
  };

  const handleHeaderSignOut = async () => {
    setUserMenuOpen(false);
    setOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    setUserSession(null);
    window.dispatchEvent(new Event("esm-auth-changed"));
    window.location.href = "/";
  };

  const pillActive = "bg-white/[0.12] text-[#E6CB84]";
  const pillIdle = "text-white hover:bg-white/[0.12] hover:text-[#E6CB84]";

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
              className={`nav-link-glass inline-flex min-h-[46px] items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors duration-150 ${active || expanded ? pillActive : pillIdle
                }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180 text-[#E6CB84]" : ""
                  }`}
              />
            </button>

            {expanded && (
              <div
                id={`desktop-${item.id}-menu`}
                className={`glass-green-strong absolute top-full z-50 mt-2 rounded-xl p-3 ${item.id === "more"
                    ? "right-0 w-[29rem]"
                    : "left-0 w-[26rem]"
                  }`}
              >
                {item.id === "more" ? (
                  <div className="grid grid-cols-2 gap-4">
                    {(["Tools", "Updates, Jobs & More"] as const).map((groupName) => (
                      <div key={groupName}>
                        <p className="mb-2 border-b border-white/15 px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
                          {groupName}
                        </p>
                        <div className="space-y-1">
                          {item.items
                            .filter((entry) => entry.group === groupName)
                            .map((entry) => {
                              const entryActive = isActive(entry.href);
                              return (
                                <Link
                                  key={entry.href}
                                  href={entry.href}
                                  aria-current={entryActive ? "page" : undefined}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`nav-link-glass flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${entryActive ? pillActive : pillIdle
                                    }`}
                                >
                                  {entry.label}
                                </Link>
                              );
                            })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <p className="mb-2 border-b border-white/15 px-2.5 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
                      Service Guides
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      {item.items.map((entry) => {
                        const entryActive =
                          entry.href === "/services"
                            ? path === "/services"
                            : isActive(entry.href);
                        return (
                          <Link
                            key={entry.href}
                            href={entry.href}
                            aria-current={entryActive ? "page" : undefined}
                            onClick={() => setOpenDropdown(null)}
                            className={`nav-link-glass flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${entryActive ? pillActive : pillIdle
                              }`}
                          >
                            {entry.label}
                          </Link>
                        );
                      })}
                    </div>
                  </>
                )}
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
          className={`nav-link-glass inline-flex min-h-[46px] shrink-0 items-center whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors duration-150 ${active ? pillActive : pillIdle
            }`}
        >
          {item.label}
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
              aria-expanded={expanded}
              aria-controls={`mobile-${item.id}-menu`}
              onClick={() => setOpenDropdown(expanded ? null : item.id)}
              className={`nav-link-glass flex min-h-[46px] w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-base font-semibold transition-colors ${active || expanded ? pillActive : pillIdle
                }`}
            >
              <span>{item.label}</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-5 w-5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            {expanded && (
              <div
                id={`mobile-${item.id}-menu`}
                className="ml-3 mt-1 space-y-1 border-l border-[#E6CB84]/50 pl-3"
              >
                {item.id === "more"
                  ? (["Tools", "Updates, Jobs & More"] as const).map((groupName) => (
                    <div key={groupName} className="pt-1">
                      <p className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6CB84]">
                        {groupName}
                      </p>
                      {item.items
                        .filter((entry) => entry.group === groupName)
                        .map((entry) => {
                          const entryActive = isActive(entry.href);
                          return (
                            <Link
                              key={entry.href}
                              href={entry.href}
                              aria-current={entryActive ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={`nav-link-glass flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${entryActive ? pillActive : pillIdle
                                }`}
                            >
                              {entry.label}
                            </Link>
                          );
                        })}
                    </div>
                  ))
                  : item.items.map((entry) => {
                    const entryActive =
                      entry.href === "/services"
                        ? path === "/services"
                        : isActive(entry.href);
                    return (
                      <Link
                        key={entry.href}
                        href={entry.href}
                        aria-current={entryActive ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`nav-link-glass flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${entryActive ? pillActive : pillIdle
                          }`}
                      >
                        {entry.label}
                      </Link>
                    );
                  })}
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
          onClick={() => setOpen(false)}
          className={`nav-link-glass flex min-h-[46px] items-center rounded-lg px-4 py-2.5 text-base font-semibold transition-colors ${active ? pillActive : pillIdle
            }`}
        >
          {item.label}
        </Link>
      );
    });

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[92px] w-full transition-colors duration-300 sm:h-[108px] glass-green-strong border-x-0 border-t-0 ${scrolled ? "shadow-lg shadow-black/20" : ""
          }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-3 xl:grid xl:grid-cols-[auto_1fr_auto] xl:gap-4">
          <Link
            href="/"
            className="nav-link-glass group flex shrink-0 items-center gap-3.5 transition-opacity hover:opacity-95"
          >
            <Image
              src="/logo.png"
              alt={`${SITE_NAME} emblem`}
              width={84}
              height={84}
              sizes="76px"
              className="h-14 w-auto max-w-[72px] object-contain sm:h-16 sm:max-w-[84px]"
            />
            <div className="flex flex-col justify-center">
              <span className="whitespace-nowrap font-heading text-xl font-extrabold leading-none tracking-tight text-white sm:text-2xl">
                {SITE_NAME}
              </span>
              <span className="mt-1.5 whitespace-nowrap text-xs font-semibold tracking-wide text-[#E6CB84]">
                {TAGLINE}
              </span>
            </div>
          </Link>

          <nav aria-label="Main" className="hidden items-center justify-center gap-1 xl:flex">
            {renderDesktopNav()}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 justify-self-end xl:flex">
            {mounted && userSession ? (
              <div className="relative" data-user-menu>
                <button
                  type="button"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="glass-green-light inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full py-1 pl-1.5 pr-3 text-sm font-bold text-white transition-colors hover:bg-white/[0.18] hover:text-[#E6CB84]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D5B66A]/65 bg-[#D5B66A] text-xs font-extrabold text-[#10291D]">
                    {userSession.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={userSession.avatarUrl}
                        alt={getFirstName(userSession.name)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getInitials(userSession.name)
                    )}
                  </span>
                  <span className="max-w-[110px] truncate">{getFirstName(userSession.name)}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${userMenuOpen ? "rotate-180 text-[#E6CB84]" : ""
                      }`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="glass-green-strong absolute right-0 top-full z-50 mt-2 w-48 rounded-xl p-1.5"
                  >
                    <Link
                      role="menuitem"
                      href="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="nav-link-glass flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] hover:text-[#E6CB84]"
                    >
                      Profile
                    </Link>
                    <Link
                      role="menuitem"
                      href="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="nav-link-glass flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] hover:text-[#E6CB84]"
                    >
                      My Requests
                    </Link>
                    <div className="my-1 border-t border-white/15" />
                    <button
                      role="menuitem"
                      type="button"
                      onClick={handleHeaderSignOut}
                      className="flex min-h-[44px] w-full items-center rounded-lg px-3.5 py-2 text-left text-sm font-semibold text-[#FECACA] transition-colors hover:bg-red-950/60"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                aria-current={isActive("/login") ? "page" : undefined}
                className={`nav-link-glass glass-green-light inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3.5 py-2 text-sm font-semibold transition-colors ${isActive("/login") ? "text-[#E6CB84]" : "text-white hover:bg-white/[0.18] hover:text-[#E6CB84]"
                  }`}
              >
                <User className="h-4 w-4 text-[#E6CB84]" aria-hidden="true" />
                <span>Login / Sign up</span>
              </Link>
            )}
            <Link
              href="/request"
              className="btn-brass inline-flex min-h-[44px] items-center whitespace-nowrap px-4 py-2 text-sm font-bold shadow-md shadow-black/20"
            >
              Request Assistance
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="glass-green-light flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/[0.2] xl:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-drawer"
        aria-label="Mobile Navigation"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === drawerRef.current) setOpen(false);
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 text-white xl:hidden"
      >
        <div className="flex h-full w-full justify-end">
          <div className="glass-green-strong flex h-full w-[88%] max-w-sm flex-col rounded-none border-y-0 border-r-0">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt={`${SITE_NAME} emblem`}
                  width={44}
                  height={44}
                  sizes="44px"
                  className="h-10 w-auto object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-heading text-lg font-extrabold text-white">
                    {SITE_NAME}
                  </span>
                  <span className="text-xs font-semibold text-[#E6CB84]">
                    {TAGLINE}
                  </span>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="glass-green-light flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/[0.2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
              {renderMobileNav()}
            </nav>

            <div className="space-y-2.5 border-t border-white/15 p-5">
              {mounted && userSession ? (
                <div className="space-y-2">
                  <div className="glass-green-light flex items-center gap-2.5 rounded-full px-3 py-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D5B66A]/65 bg-[#D5B66A] text-xs font-extrabold text-[#10291D]">
                      {userSession.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={userSession.avatarUrl}
                          alt={getFirstName(userSession.name)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        getInitials(userSession.name)
                      )}
                    </span>
                    <span className="truncate text-sm font-bold text-white">
                      {getFirstName(userSession.name)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/profile"
                      onClick={() => setOpen(false)}
                      className="glass-green-light nav-link-glass flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-semibold text-white hover:text-[#E6CB84]"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="glass-green-light nav-link-glass flex min-h-[44px] items-center justify-center rounded-lg px-3 text-sm font-semibold text-white hover:text-[#E6CB84]"
                    >
                      My Requests
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={handleHeaderSignOut}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-red-300/30 bg-red-950/50 px-4 text-sm font-bold text-[#FECACA] hover:bg-red-950/80"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="glass-green-light nav-link-glass flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-base font-bold text-white transition-colors hover:text-[#E6CB84]"
                >
                  <User className="h-4 w-4 text-[#E6CB84]" aria-hidden="true" />
                  <span>Login / Sign up</span>
                </Link>
              )}
              <Link
                href="/request"
                onClick={() => setOpen(false)}
                className="btn-brass flex min-h-[48px] w-full items-center justify-center text-base font-bold"
              >
                Request Assistance
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
