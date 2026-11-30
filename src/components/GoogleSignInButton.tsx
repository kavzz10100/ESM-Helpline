"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

export default function GoogleSignInButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    setBusy(true);
    setError("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (authError) throw authError;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={signIn} disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#D8D2C6] bg-white px-5 py-3 font-semibold text-[#162816] shadow-sm transition hover:bg-[#F7F4ED] disabled:cursor-wait disabled:opacity-60">
        <span aria-hidden="true" className="font-bold text-lg text-[#4285F4]">G</span>
        {busy ? "Connecting to Google…" : "Continue with Google"}
      </button>
      {error && <p role="alert" className="mt-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm leading-relaxed text-red-800">{error}</p>}
    </div>
  );
}
