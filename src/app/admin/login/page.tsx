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

  const fillQuick = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background motif */}
      <div className="absolute inset-0 bg-[radial-gradient(#2B3A1C_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-brand-800 border-2 border-brass-500/50 flex items-center justify-center shadow-lg shadow-black/40">
            <Shield className="h-9 w-9 text-brass-400" />
          </div>
        </div>
        <h1 className="mt-4 text-center font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Ex-Army Helpline
        </h1>
        <p className="mt-1 text-center text-sm font-semibold tracking-wider uppercase text-brass-400">
          Admin & Welfare Operations Portal
        </p>
        <p className="mt-2 text-center text-xs text-stone-400">
          Restricted access for authorized defence liaison officers & helpline personnel
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-stone-800/90 backdrop-blur border border-stone-700/80 rounded-2xl py-8 px-6 sm:px-10 shadow-2xl">
          {error && (
            <div className="mb-6 rounded-lg bg-red-950/80 border border-red-700/70 p-3.5 flex items-start gap-3 text-red-200 text-sm animate-in fade-in">
              <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-lg bg-emerald-950/80 border border-emerald-700/70 p-3.5 flex items-start gap-3 text-emerald-200 text-sm">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>Authentication verified. Redirecting to operations console...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                Staff ID / Username
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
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
                  placeholder="e.g. admin or officer"
                  className="block w-full rounded-lg border border-stone-600 bg-stone-900/90 pl-10 pr-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-brass-500 focus:outline-none focus:ring-1 focus:ring-brass-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                Security Password
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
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
                  className="block w-full rounded-lg border border-stone-600 bg-stone-900/90 pl-10 pr-10 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:border-brass-500 focus:outline-none focus:ring-1 focus:ring-brass-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-brass-600 hover:bg-brass-500 active:bg-brass-700 py-2.5 px-4 text-sm font-semibold text-stone-950 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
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

          {/* Authorized Credentials Prompt */}
          <div className="mt-6 pt-5 border-t border-stone-700/80">
            <p className="text-xs font-semibold text-stone-400 mb-2 uppercase tracking-wider">
              Quick Staff Access Credentials:
            </p>
            <div className="space-y-1.5 text-xs text-stone-300 font-mono">
              <button
                type="button"
                onClick={() => fillQuick("admin", "Admin@ESM2026!")}
                className="w-full text-left p-2 rounded bg-stone-900/80 hover:bg-stone-900 border border-stone-700/60 hover:border-brass-500/50 flex items-center justify-between transition-colors"
              >
                <span>
                  <strong className="text-brass-300">admin</strong> / Admin@ESM2026!
                </span>
                <span className="text-[10px] uppercase font-sans font-bold bg-brand-800 text-brand-100 px-1.5 py-0.5 rounded">
                  Super Admin
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillQuick("officer", "Officer@ESM2026!")}
                className="w-full text-left p-2 rounded bg-stone-900/80 hover:bg-stone-900 border border-stone-700/60 hover:border-brass-500/50 flex items-center justify-between transition-colors"
              >
                <span>
                  <strong className="text-brass-300">officer</strong> / Officer@ESM2026!
                </span>
                <span className="text-[10px] uppercase font-sans font-bold bg-stone-700 text-stone-200 px-1.5 py-0.5 rounded">
                  Support Officer
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2 text-center">
          <Link
            href="/login"
            className="text-xs font-semibold text-brass-400 hover:text-brass-300 transition-colors inline-flex items-center gap-1"
          >
            Looking for Veteran / Pensioner Portal? Sign in here →
          </Link>
          <Link
            href="/"
            className="text-xs text-stone-400 hover:text-brass-400 transition-colors inline-flex items-center gap-1"
          >
            ← Return to Ex-Army Helpline Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
