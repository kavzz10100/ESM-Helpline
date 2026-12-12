"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthSplitShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_PRIMARY_BTN_CLASS,
} from "@/components/auth/AuthSplitShell";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: email.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to initiate password reset.");
        return;
      }

      const q = new URLSearchParams({
        identifier: email.trim(),
        purpose: "reset_password",
        ...(data.debugOtp ? { debugOtp: data.debugOtp } : {}),
      });

      router.push(`/verify-otp?${q.toString()}`);
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      title="Forgot Password"
      subtitle="Enter your registered email to receive a 6-digit verification code."
      footer={
        <p>
          Remembered your credentials?{" "}
          <Link href="/login" className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]">
            Back to Sign In
          </Link>
        </p>
      }
    >
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="forgot-email" className={AUTH_LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="forgot-email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
            autoComplete="email"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div className="pt-1">
          <button type="submit" disabled={loading} className={AUTH_PRIMARY_BTN_CLASS}>
            {loading ? "Sending Code..." : "Send Reset Link / OTP"}
          </button>
        </div>
      </form>
    </AuthSplitShell>
  );
}
