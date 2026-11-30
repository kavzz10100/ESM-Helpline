"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield, KeyRound, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialId = searchParams.get("identifier") || "";
  const purpose = searchParams.get("purpose") || "login";
  const initialDebugOtp = searchParams.get("debugOtp") || "";

  const [identifier, setIdentifier] = useState(initialId);
  const [otp, setOtp] = useState(initialDebugOtp);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [debugOtp, setDebugOtp] = useState<string | null>(initialDebugOtp);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please provide your mobile number or email.");
      return;
    }
    if (!otp.trim()) {
      setError("Please enter the 6-digit OTP code.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          otp: otp.trim(),
          purpose,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Verification failed. Please check the code.");
        return;
      }

      if (purpose === "login") {
        router.push("/dashboard");
        router.refresh();
      } else if (purpose === "reset_password") {
        router.push(`/reset-password?identifier=${encodeURIComponent(identifier.trim())}&otp=${otp.trim()}`);
      } else {
        setMessage("Verification completed successfully!");
        setTimeout(() => router.push("/login"), 1000);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!identifier.trim()) {
      setError("Please enter your mobile number or email first.");
      return;
    }
    setResending(true);
    setError(null);
    setMessage(null);

    try {
      const res = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), purpose }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Failed to resend code.");
        return;
      }
      setMessage(data.message || "New code sent.");
      if (data.debugOtp) {
        setDebugOtp(data.debugOtp);
        setOtp(data.debugOtp);
      }
    } catch {
      setError("Network error resending code.");
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Verify OTP" }]} />
      <section className="container-x section !pt-6 !pb-16">
        <div className="mx-auto max-w-lg">
          <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#EBE5D6] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-ink">Verify Security Code</h1>
                <p className="text-xs text-muted">Confirm identity for account security</p>
              </div>
            </div>

            {debugOtp && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                <span className="font-semibold">Test Code:</span>{" "}
                <span className="font-mono font-bold bg-emerald-200/80 px-1.5 py-0.5 rounded">{debugOtp}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <span>{message}</span>
              </div>
            )}

            <form onSubmit={handleVerify} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Mobile Number or Email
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
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                    6-Digit Verification Code
                  </label>
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resending}
                    className="flex items-center gap-1 text-xs font-bold text-brass-700 hover:text-brass-800 hover:underline disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3 w-3 ${resending ? "animate-spin" : ""}`} />
                    <span>Resend Code</span>
                  </button>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  required
                  className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-center font-mono text-lg tracking-widest text-ink focus:border-brass-600 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-glossy w-full py-3 text-sm font-bold shadow-lg disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify & Continue"}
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

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="container-x section text-center py-20 text-muted">Loading verification...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
