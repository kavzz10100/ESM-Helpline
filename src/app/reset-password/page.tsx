"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield, Lock, KeyRound, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialId = searchParams.get("identifier") || "";
  const paramDebugOtp = searchParams.get("debugOtp") || "";

  const [identifier, setIdentifier] = useState(initialId);
  const [otp, setOtp] = useState(paramDebugOtp || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!identifier.trim()) {
      setError("Please provide your registered mobile number or email.");
      return;
    }

    if (!otp.trim()) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          otp: otp.trim(),
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to reset password. Please check your verification code.");
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Sign in", href: "/login" }, { name: "Reset Password" }]} />
      <section className="container-x section !pt-6 !pb-16">
        <div className="mx-auto max-w-lg">
          <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#EBE5D6] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-ink">Set New Password</h1>
                <p className="text-xs text-muted">Verify code and secure your account</p>
              </div>
            </div>

            {paramDebugOtp && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <span className="font-semibold">Simulated Verification Code:</span>{" "}
                <span className="font-mono font-bold bg-emerald-200/80 px-1.5 py-0.5 rounded">{paramDebugOtp}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>Password updated successfully! Redirecting you to sign in...</span>
              </div>
            )}

            <form onSubmit={handleReset} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Registered Mobile or Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. 9840123456"
                  required
                  className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  6-Digit Verification Code (OTP)
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit OTP"
                  required
                  className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-center font-mono text-base tracking-widest text-ink focus:border-brass-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                  className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  required
                  className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || success}
                className="btn-glossy w-full py-3 text-sm font-bold shadow-lg disabled:opacity-60"
              >
                {loading ? "Updating Password..." : "Reset & Save Password"}
              </button>
            </form>

            <div className="mt-6 border-t border-[#EBE5D6] pt-4 text-center text-xs text-muted">
              Back to{" "}
              <Link href="/login" className="font-bold text-brand-900 underline hover:text-brass-700">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="container-x section text-center py-20 text-muted">Loading reset form...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}

