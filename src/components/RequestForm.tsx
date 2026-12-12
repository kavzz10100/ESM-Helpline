"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { requestSchema } from "@/lib/validation";

type Props = { serviceSlug: string; serviceTitle: string };
type Errors = Record<string, string[] | undefined>;
declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: { sitekey: string; callback: (t: string) => void; "expired-callback"?: () => void }) => void } } }

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function RequestForm({ serviceSlug, serviceTitle }: Props) {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [requestId, setRequestId] = useState("");
  const [token, setToken] = useState("");
  const tsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!SITE_KEY || !tsRef.current) return;
    const el = tsRef.current;
    const init = () => window.turnstile?.render(el, { sitekey: SITE_KEY, callback: setToken, "expired-callback": () => setToken("") });
    if (window.turnstile) return init();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true; s.onload = init;
    document.head.appendChild(s);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setErrors({}); setFormError("");
    const f = new FormData(e.currentTarget);
    const body = {
      serviceSlug,
      fullName: f.get("fullName"), relationship: f.get("relationship"), mobile: f.get("mobile"), email: f.get("email"),
      location: f.get("location"), preferredContact: f.get("preferredContact"), preferredLanguage: f.get("preferredLanguage"),
      message: f.get("message"), consent: f.get("consent") === "on", website: f.get("website"), turnstileToken: token,
    };
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setFormError("Please check the highlighted fields.");
      setBusy(false);
      return;
    }
    try {
      const res = await fetch("/api/requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.requestId) { setRequestId(data.requestId); return; }
      setErrors(data.fields ?? {});
      setFormError(data.error ?? "Something went wrong. Your request was NOT submitted. Please try again.");
    } catch {
      setFormError("We could not reach the server. Your request was NOT submitted. Please check your internet connection and try again.");
    } finally { setBusy(false); }
  }

  if (requestId) {
    return (
      <div role="status" className="card border-2 border-brand-600 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-700" aria-hidden="true" />
        <h2 className="mt-2 text-xl font-bold text-[#1C2216]">Your request has been received</h2>
        <p className="mt-2 text-base">Your ESM Helpline Polur request ID is</p>
        <p className="my-2 font-mono text-2xl font-bold tracking-wider text-[#1C2216]">{requestId}</p>
        <p className="text-base leading-relaxed">Please note it down. Response times are not guaranteed. You can check progress on the <Link href="/track" className="font-semibold underline">Track Request</Link> page using this ID and your mobile number.</p>
      </div>
    );
  }

  const err = (k: string) => errors[k]?.[0];
  const field = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-err` : undefined });
  const Err = ({ k }: { k: string }) => (err(k) ? <p id={`${k}-err`} className="mt-1.5 text-sm font-semibold text-alert-700">{err(k)}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5">
      <p className="rounded-lg bg-brand-50 p-4 text-[0.9375rem] font-semibold">Service: {serviceTitle}</p>
      <p className="rounded-lg border border-brass-600 bg-brass-50 p-4 text-[0.9375rem] leading-relaxed"><strong>Please do not type</strong> Aadhaar, PAN, PPO or bank account numbers here. We will tell you how to share documents safely.</p>
      {formError && <p role="alert" className="flex gap-2 rounded-lg border-2 border-alert-700 bg-alert-50 p-4 text-[0.9375rem] font-semibold text-alert-700"><AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />{formError}</p>}

      <div><label htmlFor="fullName" className="label">Your full name *</label><input id="fullName" name="fullName" required autoComplete="name" className="input" {...field("fullName")} /><Err k="fullName" /></div>
      <div>
        <label htmlFor="relationship" className="label">Who needs this service? *</label>
        <select id="relationship" name="relationship" required defaultValue="" className="input" {...field("relationship")}>
          <option value="" disabled>Choose one</option><option value="self">I am the ex-serviceman / pensioner</option><option value="spouse">I am the spouse / widow</option><option value="son-daughter">I am a son or daughter</option><option value="other">Other family member</option>
        </select><Err k="relationship" />
      </div>
      <div><label htmlFor="mobile" className="label">Mobile number *</label><input id="mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel" required className="input" {...field("mobile")} /><Err k="mobile" /></div>
      <div><label htmlFor="email" className="label">Email (optional)</label><input id="email" name="email" type="email" autoComplete="email" className="input" {...field("email")} /><Err k="email" /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="location" className="label">Town / district (optional)</label><input id="location" name="location" className="input" /></div>
        <div><label htmlFor="preferredLanguage" className="label">Preferred language (optional)</label><input id="preferredLanguage" name="preferredLanguage" className="input" /></div>
      </div>
      <div>
        <label htmlFor="preferredContact" className="label">How should we contact you? *</label>
        <select id="preferredContact" name="preferredContact" defaultValue="call" className="input"><option value="call">Phone call</option><option value="whatsapp">WhatsApp</option><option value="sms">SMS</option><option value="email">Email</option></select>
      </div>
      <div><label htmlFor="message" className="label">What help do you need? *</label><textarea id="message" name="message" rows={4} required className="input" {...field("message")} /><Err k="message" /></div>

      <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div>
        <label className="flex items-start gap-3 text-[0.9375rem] leading-relaxed">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0" {...field("consent")} />
          <span>I agree that ESM Helpline Polur may store these details and contact me about this request, as described in the <Link href="/privacy" target="_blank" className="font-semibold underline">Privacy Policy</Link>. *</span>
        </label><Err k="consent" />
      </div>
      {SITE_KEY && <div ref={tsRef} />}
      <button type="submit" disabled={busy || (!!SITE_KEY && !token)} className="btn btn-accent w-full disabled:opacity-60">{busy ? "Sending…" : "Send my request"}</button>
    </form>
  );
}
