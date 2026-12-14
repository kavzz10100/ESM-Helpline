"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const HIDDEN_PREFIXES = [
  "/request",
  "/profile",
  "/login",
  "/register",
  "/forgot-password",
  "/verify-otp",
  "/reset-password",
  "/admin",
  "/dashboard",
];

export default function MobileStickyCta() {
  const path = usePathname() || "/";
  const isHome = path === "/";
  const [visibleOnHome, setVisibleOnHome] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setVisibleOnHome(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  if (HIDDEN_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return null;
  }

  if (isHome && !visibleOnHome) {
    return null;
  }

  return (
    <div
      className="no-print glass-green-strong fixed inset-x-0 bottom-0 z-30 border-x-0 border-b-0 px-4 py-2.5 md:hidden"
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
    >
      <Link
        href="/request"
        className="btn-brass flex min-h-[44px] w-full items-center justify-center gap-2 text-sm font-bold"
      >
        <span>Request Assistance</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
