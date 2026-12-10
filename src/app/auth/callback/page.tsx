import AuthCallbackStatus from "@/components/AuthCallbackStatus";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Google sign-in", robots: { index: false, follow: false } };

export default function AuthCallbackPage() {
  return (
    <section className="container-x section">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#E5DEC7] bg-white p-8 text-center shadow-card">
        <h1 className="font-heading text-3xl font-bold text-[#202A24]">Google sign-in</h1>
        <div className="mt-5"><AuthCallbackStatus /></div>
      </div>
    </section>
  );
}
