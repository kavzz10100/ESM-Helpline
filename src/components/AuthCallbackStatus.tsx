"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabaseBrowser";

export default function AuthCallbackStatus() {
  const [status, setStatus] = useState("Checking your Google sign-in…");
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        if (!active) return;
        setSignedIn(Boolean(data.session));
        setStatus(data.session ? "You are signed in." : "We could not confirm a sign-in. Please try again.");
      } catch (cause) {
        if (!active) return;
        setStatus(cause instanceof Error ? cause.message : "Google sign-in could not be completed.");
      }
    }
    void checkSession();
    return () => { active = false; };
  }, []);

  return (
    <div className="text-center">
      <p role={signedIn ? "status" : "alert"} className="text-lg font-semibold text-[#162816]">{status}</p>
      <Link href={signedIn ? "/" : "/login"} className="btn btn-brass mt-6">{signedIn ? "Continue to home" : "Back to sign in"}</Link>
    </div>
  );
}
