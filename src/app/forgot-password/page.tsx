"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, Mail, Phone, KeyRound, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your registered mobile number or email.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to initiate password reset.");
        return;
      }

      const q = new URLSearchParams({
        identifier: identifier.trim(),
        ...(data.debugOtp ? { debugOtp: data.debugOtp } : {}),
      });

      router.push(`/reset-password?${q.toString()}`);
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Sign in", href: "/login" }, { name: "Forgot Password" }]} />
      <section className="container-x section !pt-6 !pb-16">
        <div className="mx-auto max-w-lg">
          <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#EBE5D6] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-ink">Forgot Password</h1>
                <p className="text-xs text-muted">Reset your veteran portal account access</p>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-muted leading-relaxed">
              Enter your registered mobile number or email address. We will generate and send a 6-digit verification code to reset your password.
            </p>

            {error && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Mobile Number or Email
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. 9840123456 or veteran@esmhelpline.in"
                    required
                    className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                  />
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
                    {identifier.includes("@") ? <Mail className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-glossy w-full py-3 text-sm font-bold shadow-lg disabled:opacity-60"
              >
                {loading ? "Sending Code..." : "Send Verification Code"}
              </button>
            </form>

            <div className="mt-6 border-t border-[#EBE5D6] pt-4 text-center text-xs text-muted">
              Remembered your credentials?{" "}
              <Link href="/login" className="font-bold text-brand-900 underline hover:text-brass-700">
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
