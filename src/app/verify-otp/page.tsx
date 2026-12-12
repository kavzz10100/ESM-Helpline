"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthSplitShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_PRIMARY_BTN_CLASS,
} from "@/components/auth/AuthSplitShell";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialId = searchParams.get("identifier") || "";
  const purpose = searchParams.get("purpose") || "login";
  const initialDebugOtp = searchParams.get("debugOtp") || "";

  const [identifier, setIdentifier] = useState(initialId);
  const [digits, setDigits] = useState<string[]>(() => {
    const clean = initialDebugOtp.replace(/\D/g, "").slice(0, 6);
    return Array.from({ length: 6 }, (_, i) => clean[i] || "");
  });
  const [resendCooldown, setResendCooldown] = useState(initialId ? 45 : 0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [debugOtp, setDebugOtp] = useState<string | null>(initialDebugOtp || null);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    if (clean.length > 1) {
      const sliced = clean.slice(0, 6).split("");
      setDigits(Array.from({ length: 6 }, (_, i) => sliced[i] || ""));
      const focusIdx = Math.min(sliced.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const chars = pasted.split("");
    setDigits(Array.from({ length: 6 }, (_, i) => chars[i] || ""));
    inputRefs.current[Math.min(chars.length, 5)]?.focus();
  };

  const otpCode = digits.join("");

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your email or mobile number.");
      return;
    }
    if (otpCode.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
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
          otp: otpCode,
          purpose,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Verification failed. Please check the code.");
        return;
      }

      if (purpose === "login") {
        window.dispatchEvent(new Event("esm-auth-changed"));
        router.push("/profile");
        router.refresh();
      } else if (purpose === "reset_password") {
        router.push(
          `/reset-password?identifier=${encodeURIComponent(identifier.trim())}&otp=${encodeURIComponent(otpCode)}&verified=1`
        );
      } else {
        setMessage("Verification completed successfully.");
        setTimeout(() => router.push("/login"), 900);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!identifier.trim()) {
      setError("Please enter your email or mobile number first.");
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
        setError(data.error || "Failed to resend verification code.");
        return;
      }
      setMessage(data.message || "A new verification code has been sent.");
      setResendCooldown(60);
      if (data.debugOtp) {
        setDebugOtp(data.debugOtp);
        const chars = String(data.debugOtp).slice(0, 6).split("");
        setDigits(Array.from({ length: 6 }, (_, i) => chars[i] || ""));
      }
    } catch {
      setError("Network error while resending code.");
    } finally {
      setResending(false);
    }
  };

  const backHref = purpose === "reset_password" ? "/forgot-password" : "/login";

  return (
    <AuthSplitShell
      title="Verify Security Code"
      subtitle="Enter the 6-digit verification code sent to your email or mobile."
      topLink={{ label: "Back", href: backHref }}
      footer={
        <p>
          Need a different sign-in method?{" "}
          <Link href="/login" className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]">
            Return to Sign In
          </Link>
        </p>
      }
    >
      {debugOtp && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
          Testing code:{" "}
          <span className="rounded bg-emerald-200/80 px-1.5 py-0.5 font-mono font-bold">
            {debugOtp}
          </span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          {message}
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-5">
        <div>
          <label htmlFor="otp-identifier" className={AUTH_LABEL_CLASS}>
            Email or Mobile Number
          </label>
          <input
            id="otp-identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@example.com or 9840123456"
            required
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className={AUTH_LABEL_CLASS.replace("mb-1.5 block", "block")}>
              6-Digit OTP Code
            </span>
            <button
              type="button"
              onClick={handleResend}
              disabled={resending || resendCooldown > 0}
              className="text-xs font-bold text-[#183D2B] underline hover:text-[#7A5D1E] disabled:cursor-not-allowed disabled:text-[#4B574E] disabled:no-underline"
            >
              {resending
                ? "Sending..."
                : resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend OTP"}
            </button>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-2.5" role="group" aria-label="6-digit OTP">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                aria-label={`OTP digit ${index + 1}`}
                value={digit}
                onChange={(e) => handleDigitChange(index, e.target.value)}
                onKeyDown={(e) => handleDigitKeyDown(index, e)}
                onPaste={handleDigitPaste}
                className="h-12 w-full rounded-xl border border-[#D8DFD2] bg-white text-center font-mono text-lg font-bold text-[#183D2B] transition-colors focus:border-[#183D2B] focus:outline-none focus:ring-2 focus:ring-[#D5B66A]/50 sm:h-13"
              />
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading} className={AUTH_PRIMARY_BTN_CLASS}>
          {loading ? "Verifying..." : "Verify & Continue"}
        </button>
      </form>
    </AuthSplitShell>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-[#FAF9F6] text-sm text-[#4B574E]">
          Loading verification...
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  );
}
