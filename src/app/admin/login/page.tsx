"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Lock, User, AlertCircle, ArrowRight, Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Invalid credentials. Please verify and retry.");
        setLoading(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
        router.refresh();
      }, 500);
    } catch {
      setError("Network or server connection failed. Please retry.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#202938] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-[#F6EBD1] border border-[#E5E7EB] flex items-center justify-center shadow-sm">
            <Shield className="h-9 w-9 text-brass-400" />
          </div>
        </div>
        <h1 className="mt-4 text-center font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#202938]">
          ESM Helpline Polur
        </h1>
        <p className="mt-1 text-center text-sm font-semibold tracking-wider uppercase text-[#B8892D]">
          Admin & Welfare Operations Portal
        </p>
        <p className="mt-2 text-center text-xs text-[#64748B]">
          Restricted access for authorized defence liaison officers & helpline personnel
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl py-8 px-6 sm:px-10 shadow-sm">
          {error && (
            <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-3.5 flex items-start gap-3 text-red-800 text-sm">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 flex items-start gap-3 text-emerald-800 text-sm">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <span>Authentication verified. Redirecting to operations console...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Staff ID / Username
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your staff username"
                  className="block w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#202938] placeholder-[#64748B] focus:border-[#B8892D] focus:outline-none focus:ring-1 focus:ring-[#B8892D]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Security Password
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="block w-full rounded-lg border border-[#E5E7EB] bg-white pl-10 pr-10 py-2.5 text-sm text-[#202938] placeholder-[#64748B] focus:border-[#B8892D] focus:outline-none focus:ring-1 focus:ring-[#B8892D]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#202938]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#B8892D] hover:bg-[#A77925] active:bg-[#946A20] py-2.5 px-4 text-sm font-semibold text-[#202938] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span>Authenticating credentials...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

        </div>

        <div className="mt-6 flex flex-col items-center gap-2 text-center">
          <Link
            href="/login"
            className="text-xs font-semibold text-[#B8892D] hover:text-[#946A20] transition-colors inline-flex items-center gap-1"
          >
            Looking for Veteran / Pensioner Portal? Sign in here â†’
          </Link>
          <Link
            href="/"
            className="text-xs text-[#64748B] hover:text-[#B8892D] transition-colors inline-flex items-center gap-1"
          >
            â† Return to ESM Helpline Polur Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
