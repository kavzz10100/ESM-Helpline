"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, User, Phone, Mail, Lock, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    const cleanMob = mobile.replace(/\D/g, "");
    if (cleanMob.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile: cleanMob,
          email: email.trim() || undefined,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Registration failed. Please check your inputs.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Create Veteran Account" }]} />
      <section className="container-x section !pt-6 !pb-16">
        <div className="mx-auto max-w-lg">
          <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3 border-b border-[#EBE5D6] pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800 text-brass-400 shadow-sm">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-ink">Register Account</h1>
                <p className="text-xs text-muted">Dedicated for Ex-Servicemen &amp; Veer Naris</p>
              </div>
            </div>

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Full Name (As per Service Record)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Subedar Major R. Ramasamy"
                    required
                    className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                  />
                  <User className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  10-Digit Mobile Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g. 9840123456"
                    required
                    maxLength={10}
                    className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                  />
                  <Phone className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Email Address <span className="text-muted font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. veteran@example.com"
                    className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                  />
                  <Mail className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 chars"
                      required
                      className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      required
                      className="w-full rounded-xl border border-brand-200/80 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-glossy w-full py-3 text-sm font-bold shadow-lg disabled:opacity-60"
                >
                  {loading ? "Creating Account..." : "Create Veteran Account"}
                </button>
              </div>
            </form>

            <div className="mt-6 border-t border-[#EBE5D6] pt-4 text-center text-xs text-muted">
              Already registered?{" "}
              <Link href="/login" className="font-bold text-brand-900 underline hover:text-brass-700">
                Sign In to Your Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
