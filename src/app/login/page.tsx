"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthSplitShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_PRIMARY_BTN_CLASS,
  EmailDivider,
  GoogleOAuthButton,
} from "@/components/auth/AuthSplitShell";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/profile";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Please enter your email or mobile number and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: email.trim(),
          password,
          mode: "password",
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Sign-in failed. Please verify your details.");
        return;
      }

      window.dispatchEvent(new Event("esm-auth-changed"));
      router.push(redirectUrl.startsWith("/") ? redirectUrl : "/profile");
      router.refresh();
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      title="Welcome Back"
      subtitle="Sign in to access your ESM Helpline Polur profile and saved checklists."
      footer={
        <div className="space-y-2">
          <p>
            Don&apos;t have an account yet?{" "}
            <Link
              href="/register"
              className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]"
            >
              Create Account
            </Link>
          </p>
          <p>
            <Link
              href="/verify-otp?purpose=login"
              className="font-semibold text-[#4B574E] no-underline hover:text-[#183D2B] hover:underline"
            >
              Or sign in using a 6-digit OTP
            </Link>
          </p>
        </div>
      }
    >
      <GoogleOAuthButton
        disabled={loading}
        redirectTo={redirectUrl}
        onError={(msg) => setError(msg)}
      />

      <EmailDivider />

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label htmlFor="login-email" className={AUTH_LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="login-email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com or 10-digit mobile"
            required
            autoComplete="username"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="text-xs font-bold uppercase tracking-[0.08em] text-[#202A24]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#183D2B] no-underline hover:text-[#7A5D1E] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
              className={`${AUTH_INPUT_CLASS} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded px-1.5 py-1 text-xs font-semibold text-[#4B574E] hover:text-[#183D2B]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="pt-1">
          <button type="submit" disabled={loading} className={AUTH_PRIMARY_BTN_CLASS}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </div>
      </form>
    </AuthSplitShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-[#FAF9F6] text-sm text-[#4B574E]">
          Loading sign-in portal...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
