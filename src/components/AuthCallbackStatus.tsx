"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

export default function AuthCallbackStatus() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/profile";
  const [status, setStatus] = useState("Confirming your Google sign-in…");
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let active = true;
    async function completeOAuth() {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        const accessToken = data.session?.access_token;
        if (!accessToken) {
          if (!active) return;
          setSignedIn(false);
          setStatus("We could not confirm a Google sign-in session. Please try again.");
          return;
        }

        const exchange = await fetch("/api/auth/oauth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken }),
        });
        const payload = await exchange.json();
        if (!exchange.ok || !payload.success) {
          throw new Error(payload.error || "Could not create your ESM Helpline Polur session.");
        }

        if (!active) return;
        setSignedIn(true);
        setStatus("You are signed in. Redirecting to your profile…");
        window.dispatchEvent(new Event("esm-auth-changed"));
        const safeRedirect = redirectTarget.startsWith("/") ? redirectTarget : "/profile";
        setTimeout(() => {
          router.push(safeRedirect);
          router.refresh();
        }, 500);
      } catch (cause) {
        if (!active) return;
        setStatus(cause instanceof Error ? cause.message : "Google sign-in could not be completed.");
      }
    }
    void completeOAuth();
    return () => {
      active = false;
    };
  }, [redirectTarget, router]);

  return (
    <div className="text-center">
      <p role={signedIn ? "status" : "alert"} className="text-base font-semibold text-[#202A24]">
        {status}
      </p>
      <Link
        href={signedIn ? redirectTarget : "/login"}
        className="btn btn-brass mt-6 inline-flex"
      >
        {signedIn ? "Continue to Profile" : "Back to Sign In"}
      </Link>
    </div>
  );
}
