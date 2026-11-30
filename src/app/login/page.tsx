"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield, Lock, Phone, Mail, ArrowRight, Eye, EyeOff, KeyRound, AlertCircle, CheckCircle2, UserCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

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

  const fillDemo = () => {
    setIdentifier("veteran@esmhelpline.in");
    setPassword("Veteran@2026");
    setMode("password");
    setError(null);
  };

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

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Veteran Sign In" }]} />
      <section className="container-x section !pt-6 !pb-16">
        <div className="mx-auto max-w-lg">
          
          {/* Top Banner & Header */}
          <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center justify-between border-b border-[#EBE5D6] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-bold text-ink">Veteran Portal Login</h1>
                  <p className="text-xs text-muted">Ex-Servicemen &amp; Family Welfare Access</p>
                </div>
              </div>
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50/70 px-2.5 py-1 text-xs font-semibold text-brand-800 transition hover:bg-brand-100"
              >
                <span>Admin Login</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Login Mode Toggle */}
            <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-brand-50/80 p-1 border border-brand-100">
              <button
                type="button"
                onClick={() => {
                  setMode("password");
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  mode === "password"
                    ? "bg-white text-brand-900 shadow-sm border border-brand-200/60"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Password Login</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("otp");
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  mode === "otp"
                    ? "bg-white text-brand-900 shadow-sm border border-brand-200/60"
                    : "text-muted hover:text-ink"
                }`}
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Instant OTP Login</span>
              </button>
            </div>

            {/* Alerts */}
            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {infoMessage && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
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

            {/* Login Form */}
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink uppercase tracking-wider mb-1.5">
                  Mobile Number or Email
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. 9840123456 or name@gmail.com"
                    required
                    className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                  />
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
                    {identifier.includes("@") ? <Mail className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                  </div>
                </div>
              </div>

              {mode === "password" ? (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-ink uppercase tracking-wider">
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-brass-700 hover:text-brass-800 hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your account password"
                      required
                      className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 pr-10 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-ink uppercase tracking-wider">
                      6-Digit OTP Code
                    </label>
                    {!otpSent ? (
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loading}
                        className="text-xs font-bold text-brass-700 hover:text-brass-800 underline disabled:opacity-50"
                      >
                        Send OTP Code
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loading}
                        className="text-xs font-semibold text-muted hover:text-ink underline disabled:opacity-50"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                      placeholder={otpSent ? "Enter 6-digit code" : "Click 'Send OTP Code' first"}
                      className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-center font-mono text-base tracking-widest text-ink focus:border-brass-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-glossy w-full py-3 text-sm font-bold shadow-lg disabled:opacity-60"
              >
                {loading ? "Authenticating..." : mode === "password" ? "Sign In with Password" : "Verify & Sign In"}
              </button>
            </form>

            {/* Demo One-Click Fill */}
            <div className="mt-5 rounded-2xl border border-dashed border-[#DCD3BE] bg-[#FBF9F4] p-3 text-center">
              <p className="text-xs font-medium text-muted">Reviewing or testing the platform?</p>
              <button
                type="button"
                onClick={fillDemo}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-brand-900 shadow-sm border border-brand-200 hover:bg-brand-50"
              >
                <UserCheck className="h-3.5 w-3.5 text-brass-600" />
                <span>Fill Veteran Demo Account</span>
              </button>
            </div>

            {/* Footer Navigation */}
            <div className="mt-6 text-center text-xs text-muted border-t border-[#EBE5D6] pt-4">
              Don&apos;t have an account yet?{" "}
              <Link href="/register" className="font-bold text-brand-900 underline hover:text-brass-700">
                Register as Veteran / Family
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-x section text-center py-20 text-muted">Loading sign in...</div>}>
      <LoginContent />
    </Suspense>
  );
}
