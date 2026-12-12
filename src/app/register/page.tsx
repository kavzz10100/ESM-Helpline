"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthSplitShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_PRIMARY_BTN_CLASS,
  EmailDivider,
  GoogleOAuthButton,
} from "@/components/auth/AuthSplitShell";

const SERVICE_CATEGORIES = ["Army", "Navy", "Air Force", "CAPF", "Dependent"] as const;

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [serviceCategory, setServiceCategory] = useState<string>("Army");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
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
          name: fullName.trim(),
          serviceCategory,
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Registration failed. Please check your inputs.");
        return;
      }

      window.dispatchEvent(new Event("esm-auth-changed"));
      router.push("/profile");
      router.refresh();
    } catch {
      setError("Network or server connection failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      title="Create Account"
      subtitle="Register for Army, Navy, Air Force, CAPF & Veer Nari portal access."
      footer={
        <p>
          Already registered?{" "}
          <Link href="/login" className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]">
            Sign In
          </Link>
        </p>
      }
    >
      <GoogleOAuthButton
        disabled={loading}
        redirectTo="/profile"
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

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label htmlFor="reg-name" className={AUTH_LABEL_CLASS}>
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Subedar Major R. Ramasamy"
            required
            autoComplete="name"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="reg-category" className={AUTH_LABEL_CLASS}>
            Service Category
          </label>
          <select
            id="reg-category"
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className={AUTH_INPUT_CLASS}
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="reg-email" className={AUTH_LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="veteran@example.com"
            required
            autoComplete="email"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-password" className={AUTH_LABEL_CLASS}>
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
              autoComplete="new-password"
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="reg-confirm-password" className={AUTH_LABEL_CLASS}>
              Confirm Password
            </label>
            <input
              id="reg-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              required
              autoComplete="new-password"
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="pt-1">
          <button type="submit" disabled={loading} className={AUTH_PRIMARY_BTN_CLASS}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </div>
      </form>
    </AuthSplitShell>
  );
}
