"use client";
import { useState } from "react";
import { services } from "@/lib/services";

const LABELS: Record<string, string> = { received: "Received", in_review: "Being reviewed", awaiting_documents: "Waiting for your documents", in_progress: "In progress", completed: "Completed", closed: "Closed" };
type Result = { request_id: string; service_slug: string; status: string; public_note: string | null; created_at: string; updated_at: string };

export default function TrackForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [r, setR] = useState<Result | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError(""); setR(null);
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requestId: f.get("requestId"), mobile: f.get("mobile") }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setR(data.request); else setError(data.error ?? "Could not check status.");
    } catch { setError("Could not reach the server. Please try again."); } finally { setBusy(false); }
  }
  const svc = r && services.find((s) => s.slug === r.service_slug)?.shortTitle;
  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-lift sm:p-8">
        <h2 className="text-2xl">Check your status</h2>
        <div><label htmlFor="requestId" className="label">Request ID</label><input id="requestId" name="requestId" required placeholder="HLP-XXXXXXXX" autoComplete="off" className="input uppercase" /></div>
        <div><label htmlFor="mobile" className="label">Mobile number used in the request</label><input id="mobile" name="mobile" type="tel" inputMode="numeric" required className="input" /></div>
        <button className="btn btn-primary w-full disabled:opacity-60" disabled={busy}>{busy ? "Checking…" : "Check status"}</button>
      </form>
      {error && <p role="alert" className="rounded-lg border-2 border-alert-700 bg-alert-50 p-4 text-base font-semibold text-alert-700">{error}</p>}
      {r && (
        <div role="status" className="card border-2 border-brand-600 !p-6 sm:!p-8">
          <p className="font-mono text-lg font-bold">{r.request_id}</p>
          <p className="text-muted">{svc}</p>
          <p className="mt-3 font-serif text-2xl font-bold text-brand-800">{LABELS[r.status] ?? r.status}</p>
          {r.public_note && <p className="mt-1">{r.public_note}</p>}
          <p className="mt-3 text-[0.9375rem] text-muted">Last updated {new Date(r.updated_at).toLocaleString("en-IN")}. This is the helpline's own status, not a government application status.</p>
        </div>
      )}
    </div>
  );
}
