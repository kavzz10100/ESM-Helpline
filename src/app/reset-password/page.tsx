"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthSplitShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_PRIMARY_BTN_CLASS,
} from "@/components/auth/AuthSplitShell";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialId = searchParams.get("identifier") || "";
  const paramOtp = searchParams.get("otp") || searchParams.get("debugOtp") || "";

  const [identifier, setIdentifier] = useState(initialId);
  const [otp, setOtp] = useState(paramOtp);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!identifier.trim() || !otp.trim()) {
      setError("Please provide your email/mobile and verification code.");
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
        setError(data.error || "Failed to reset password.");
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      title="Set New Password"
      subtitle="Create a new password for your ESM Helpline Polur account."
      topLink={{ label: "Back to Sign In", href: "/login" }}
    >
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          Password updated cleanly. Redirecting to Sign In...
        </div>
      )}

      <form onSubmit={handleReset} className="space-y-4">
        <div>
          <label htmlFor="reset-identifier" className={AUTH_LABEL_CLASS}>
            Email or Mobile
          </label>
          <input
            id="reset-identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@example.com"
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="reset-otp" className={AUTH_LABEL_CLASS}>
            6-Digit Verification Code
          </label>
          <input
            id="reset-otp"
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="6-digit code"
            required
            className={`${AUTH_INPUT_CLASS} font-mono tracking-widest`}
          />
        </div>

        <div>
          <label htmlFor="reset-new-password" className={AUTH_LABEL_CLASS}>
            New Password
          </label>
          <input
            id="reset-new-password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Min. 6 characters"
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="reset-confirm-password" className={AUTH_LABEL_CLASS}>
            Confirm Password
          </label>
          <input
            id="reset-confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <button type="submit" disabled={loading || success} className={AUTH_PRIMARY_BTN_CLASS}>
          {loading ? "Updating Password..." : "Update Password"}
        </button>

        <p className="pt-2 text-center text-xs text-[#4B574E]">
          <Link href="/forgot-password" className="font-semibold underline hover:text-[#183D2B]">
            Request a new code
          </Link>
        </p>
      </form>
    </AuthSplitShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-[#FAF9F6] text-sm text-[#4B574E]">
          Loading reset form...
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
