"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield, Lock, Phone, Mail, Eye, EyeOff, KeyRound, AlertCircle, CheckCircle2 } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/dashboard";

  const [mode, setMode] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [debugOtp, setDebugOtp] = useState<string | null>(null);

  const handleSendOtp = async () => {
    if (!identifier.trim()) {
      setError("Please enter your registered mobile number or email address.");
      return;
    }

    setLoading(true);
    setError(null);
    setInfoMessage(null);

    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), purpose: "login" }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to send verification code. Please retry.");
        return;
      }

      setOtpSent(true);
      setInfoMessage(data.message || `Code sent to ${identifier}.`);
      if (data.debugOtp) {
        setDebugOtp(data.debugOtp);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your mobile number or email.");
      return;
    }

    if (mode === "password" && !password) {
      setError("Please enter your password.");
      return;
    }

    if (mode === "otp" && !otp.trim()) {
      setError("Please enter the 6-digit OTP code.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password: mode === "password" ? password : undefined,
          otp: mode === "otp" ? otp.trim() : undefined,
          mode,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Login failed. Please verify your details.");
        return;
      }

      router.push(redirectUrl);
      router.refresh();
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (authError) throw authError;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Google sign-in could not be started.");
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="Veteran Portal Sign In"
      className="grid min-h-[calc(100dvh-5.25rem)] w-full bg-white lg:grid-cols-2"
    >
      {/* Left Half: Full-Height Image with Top-Centered Editorial Title (matching ref 3rd image) */}
      <div className="relative flex min-h-[300px] flex-col justify-start overflow-hidden bg-[#1F351E] sm:min-h-[380px] lg:min-h-full">
        <Image
          src="/banners/login-veteran.jpg"
          alt="Indian Armed Forces veteran and family reviewing welfare guidance documents with a volunteer"
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1F351E]/90 via-[#1F351E]/30 via-45% to-[#1F351E]/35"
        />
        <div className="relative z-10 mx-auto max-w-lg px-6 pt-10 text-center sm:px-10 sm:pt-14 lg:pt-16 text-[#FAF8F5]">
          <p className="font-serif text-3xl font-bold tracking-tight text-[#FAF8F5] drop-shadow-sm sm:text-4xl">
            ESM Helpline
          </p>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#FAF8F5]/95 drop-shadow-sm">
            Supporting every Indian Armed Forces veteran and family with clear pension, ECHS, and welfare guidance.
          </p>
        </div>
      </div>

      {/* Right Half: Clean Centered White Form Panel (matching ref 3rd image) */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-white px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          {/* Centered Welcome Header */}
          <div className="text-center">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-[#1F351E] sm:text-5xl">
              Welcome
            </h1>
            <p className="mt-2 text-sm text-[#596350]">
              {mode === "password" ? "Login with Mobile or Email" : "Login with 6-Digit OTP"}
            </p>
          </div>

          {/* Alerts */}
          {error && (
            <div role="alert" className="mt-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {infoMessage && (
            <div role="status" className="mt-6 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
              <div>
                <p>{infoMessage}</p>
                {debugOtp && (
                  <p className="mt-1 font-semibold text-emerald-900">
                    Testing OTP: <span className="rounded bg-emerald-200/70 px-1.5 py-0.5 font-mono text-sm">{debugOtp}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Outlined Notched-Label Form */}
          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div className="relative">
              <label
                htmlFor="login-identifier"
                className="absolute -top-2.5 left-3.5 z-10 bg-white px-1.5 text-xs font-semibold text-[#1F351E]"
              >
                Mobile or Email id
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1F351E]/75">
                  {identifier.includes("@") ? (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="9840123456 or name@gmail.com"
                  required
                  autoComplete="username"
                  className="w-full rounded-lg border border-[#1F351E]/35 bg-white py-3 pl-10 pr-4 text-sm text-[#1F351E] placeholder:text-[#596350]/60 focus:border-[#C59B27] focus:outline-none focus:ring-1 focus:ring-[#C59B27]"
                />
              </div>
            </div>

            {mode === "password" ? (
              <div>
                <div className="relative">
                  <label
                    htmlFor="login-password"
                    className="absolute -top-2.5 left-3.5 z-10 bg-white px-1.5 text-xs font-semibold text-[#1F351E]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1F351E]/75">
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      autoComplete="current-password"
                      className="w-full rounded-lg border border-[#1F351E]/35 bg-white py-3 pl-10 pr-10 text-sm text-[#1F351E] placeholder:text-[#596350]/60 focus:border-[#C59B27] focus:outline-none focus:ring-1 focus:ring-[#C59B27]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#596350] hover:text-[#1F351E]"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  </div>
                </div>
                <div className="mt-2 text-right">
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-[#596350] no-underline hover:text-[#9A7414] hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <div className="relative">
                  <label
                    htmlFor="login-otp"
                    className="absolute -top-2.5 left-3.5 z-10 bg-white px-1.5 text-xs font-semibold text-[#1F351E]"
                  >
                    6-Digit OTP Code
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1F351E]/75">
                      <KeyRound className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <input
                      id="login-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                      placeholder={otpSent ? "Enter 6-digit code" : "Click Send OTP below"}
                      className="w-full rounded-lg border border-[#1F351E]/35 bg-white py-3 pl-10 pr-4 font-mono text-sm tracking-widest text-[#1F351E] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#596350]/60 focus:border-[#C59B27] focus:outline-none focus:ring-1 focus:ring-[#C59B27]"
                    />
                  </div>
                </div>
                <div className="mt-2 text-right">
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={loading}
                    className="text-xs font-semibold text-[#9A7414] hover:text-[#1F351E] underline disabled:opacity-50"
                  >
                    {otpSent ? "Resend OTP Code" : "Send OTP Code"}
                  </button>
                </div>
              </div>
            )}

            {/* Centered LOGIN Button */}
            <div className="pt-1 text-center">
              <button
                type="submit"
                disabled={loading}
                className="btn-glossy min-w-[164px] rounded-lg px-10 py-3 text-sm font-bold uppercase tracking-wider shadow-md disabled:opacity-60"
              >
                {loading ? "Signing In..." : "LOGIN"}
              </button>
            </div>
          </form>

          {/* OR Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#1F351E]/15" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#596350]">OR</span>
            <div className="h-px flex-1 bg-[#1F351E]/15" />
          </div>

          {/* 3-Option Quick Actions Row (Google / OTP Toggle / Admin Portal) */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              title="Continue with Google"
              className="flex h-12 items-center justify-center gap-1.5 rounded-lg border border-[#1F351E]/15 bg-[#FAF8F5] px-3 text-xs font-bold text-[#1F351E] transition-all duration-200 hover:border-[#C59B27] hover:bg-[#C59B27]/15 disabled:opacity-60"
            >
              <span aria-hidden="true" className="text-base font-bold text-[#4285F4]">G</span>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode(mode === "password" ? "otp" : "password");
                setError(null);
              }}
              className="flex h-12 items-center justify-center gap-1.5 rounded-lg border border-[#1F351E]/15 bg-[#FAF8F5] px-3 text-xs font-bold text-[#1F351E] transition-all duration-200 hover:border-[#C59B27] hover:bg-[#C59B27]/15"
            >
              {mode === "password" ? (
                <>
                  <KeyRound className="h-3.5 w-3.5 text-[#C59B27]" aria-hidden="true" />
                  <span>OTP</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#C59B27]" aria-hidden="true" />
                  <span>Password</span>
                </>
              )}
            </button>

            <Link
              href="/admin/login"
              className="flex h-12 items-center justify-center gap-1.5 rounded-lg border border-[#1F351E]/15 bg-[#FAF8F5] px-3 text-xs font-bold text-[#1F351E] no-underline transition-all duration-200 hover:border-[#C59B27] hover:bg-[#C59B27]/15"
            >
              <Shield className="h-3.5 w-3.5 text-[#C59B27]" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>

          {/* Register Footer Link */}
          <p className="mt-7 text-center text-xs text-[#46513E]">
            Don&apos;t have account?{" "}
            <Link href="/register" className="font-bold text-[#1F351E] no-underline hover:text-[#9A7414] hover:underline">
              Register Now
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-x section text-center py-20 text-muted">Loading sign in...</div>}>
      <LoginContent />
    </Suspense>
  );
}
