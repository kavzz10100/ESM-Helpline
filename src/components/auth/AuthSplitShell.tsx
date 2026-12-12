"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

export const AUTH_INPUT_CLASS =
  "min-h-[46px] w-full rounded-xl border border-[#D8DFD2] bg-white px-4 py-3 text-sm text-[#202A24] placeholder:text-[#4B574E]/65 transition-colors focus:border-[#183D2B] focus:outline-none focus:ring-2 focus:ring-[#D5B66A]/45";

export const AUTH_LABEL_CLASS =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-[#202A24]";

export const AUTH_PRIMARY_BTN_CLASS =
  "btn btn-brass w-full justify-center py-3.5 text-sm font-bold shadow-sm disabled:cursor-not-allowed disabled:opacity-60";

interface AuthSplitShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  topLink?: { label: string; href: string };
}

export function GoogleOAuthButton({
  disabled,
  redirectTo = "/profile",
  onError,
}: {
  disabled?: boolean;
  redirectTo?: string;
  onError: (msg: string) => void;
}) {
  const [oauthLoading, setOauthLoading] = useState(false);

  const handleGoogleAuth = async () => {
    setOauthLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const callbackUrl = new URL("/auth/callback", window.location.origin);
      if (redirectTo && redirectTo.startsWith("/")) {
        callbackUrl.searchParams.set("redirect", redirectTo);
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: callbackUrl.toString() },
      });
      if (error) throw error;
    } catch (cause) {
      onError(
        cause instanceof Error
          ? cause.message
          : "Google sign-in is unavailable. Verify public Supabase environment settings."
      );
      setOauthLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleAuth}
      disabled={disabled || oauthLoading}
      className="flex min-h-[46px] w-full items-center justify-center gap-3 rounded-xl border border-[#D8DFD2] bg-white px-4 py-3 text-sm font-semibold text-[#202A24] shadow-xs transition-colors hover:border-[#183D2B]/40 hover:bg-[#F7F8F2] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
      <span>{oauthLoading ? "Connecting to Google..." : "Continue with Google"}</span>
    </button>
  );
}

export function EmailDivider() {
  return (
    <div className="relative my-5 flex items-center" role="separator">
      <div className="flex-1 border-t border-[#E5E9E1]" />
      <span className="px-3 text-xs font-semibold uppercase tracking-wider text-[#4B574E]">
        or continue with email
      </span>
      <div className="flex-1 border-t border-[#E5E9E1]" />
    </div>
  );
}

export default function AuthSplitShell({
  title,
  subtitle,
  children,
  footer,
  topLink,
}: AuthSplitShellProps) {
  return (
    <section
      aria-label={title}
      className="flex min-h-[calc(100dvh-4.5rem)] w-full flex-col bg-[#FAF9F6] sm:min-h-[calc(100dvh-5rem)] md:flex-row"
    >
      {/* Mobile Compact Brand Header (< md) */}
      <div className="border-b border-[#D5B66A]/25 bg-[#183D2B] px-5 py-4 text-white md:hidden">
        <p className="font-heading text-lg font-extrabold tracking-tight text-white">
          ESM Helpline Polur
        </p>
        <p className="mt-0.5 text-xs text-[#F7F8F2]/85">
          Pension, ECHS &amp; welfare support for Army, Navy, Air Force &amp; CAPF families.
        </p>
      </div>

      {/* Fixed 45–50% Desktop Left Panel: Same image + dark military green overlay */}
      <div className="relative hidden shrink-0 overflow-hidden bg-[#10291D] md:flex md:w-[46%] lg:w-[45%] flex-col justify-between p-10 lg:p-12">
        <Image
          src="/banners/login-veteran.jpg"
          alt="Indian Armed Forces veteran and family receiving welfare documentation support at ESM Helpline Polur"
          fill
          priority
          sizes="(min-width: 768px) 46vw, 0px"
          className="object-cover object-[center_20%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#10291D]/90 via-[#183D2B]/65 to-[#10291D]/95"
        />

        <div className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-[#D5B66A]/55 bg-[#10291D]/65 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D5B66A] backdrop-blur-xs">
            Veteran &amp; Family Access Portal
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white lg:text-4xl page-hero-text-shadow">
            ESM Helpline Polur
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#F7F8F2]/90 lg:text-base page-hero-text-shadow">
            Dedicated independent guidance for Army, Navy, Air Force, and CAPF/CRPF veterans,
            Veer Naris, and families across India.
          </p>
        </div>

        <div className="relative z-10 rounded-xl border border-white/15 bg-[#10291D]/75 p-4 text-xs leading-relaxed text-[#F7F8F2]/90 backdrop-blur-xs">
          <p className="font-bold uppercase tracking-wider text-[#D5B66A]">
            Zero Sensitive Data Policy
          </p>
          <p className="mt-1">
            Track your service requests, save custom document checklists, and manage your veteran
            welfare profile safely without sharing bank PINs or Aadhaar OTPs.
          </p>
        </div>
      </div>

      {/* Right Panel (50–55% width): Warm neutral surface + centered crisp card */}
      <div className="flex flex-1 flex-col justify-center bg-[#FAF9F6] px-4 py-8 sm:px-8 md:py-12 lg:px-14">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-[#E5E9E1] bg-white p-6 shadow-card sm:p-8">
          {topLink && (
            <div className="mb-4">
              <Link
                href={topLink.href}
                className="text-xs font-bold uppercase tracking-wider text-[#183D2B] no-underline hover:text-[#7A5D1E] hover:underline"
              >
                &larr; {topLink.label}
              </Link>
            </div>
          )}

          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-[#183D2B] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-[#4B574E]">{subtitle}</p>
          </div>

          <div className="mt-6">{children}</div>

          {footer && (
            <div className="mt-6 border-t border-[#E5E9E1] pt-5 text-center text-xs text-[#4B574E]">
              {footer}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
