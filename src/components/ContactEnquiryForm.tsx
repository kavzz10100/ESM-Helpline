"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { contactSchema } from "@/lib/validation";

const QUICK_TOPICS = [
  "SPARSH Pension & PPO",
  "Digital Life Certificate",
  "Veer Nari Family Pension",
  "ECHS 64KB Smart Card",
  "NOK Name / DOB Correction",
  "State Sainik Board / ZSWO",
];

export function ContactEnquiryForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const scheme = params.get("scheme");
    const state = params.get("state");
    const district = params.get("district");

    if (scheme || state || district) {
      const stateLabel = state
        ? state.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
        : "";
      if (scheme && !subject) {
        setSubject(`Assistance for ${scheme}${stateLabel ? ` (${stateLabel})` : ""}`);
      } else if (stateLabel && !subject) {
        setSubject(`Welfare Assistance in ${stateLabel}${district ? ` - ${district}` : ""}`);
      }

      const details: string[] = [];
      if (scheme) details.push(`Scheme / Topic: ${scheme}`);
      if (stateLabel) details.push(`State / UT: ${stateLabel}`);
      if (district) details.push(`District: ${district}`);

      if (details.length > 0 && !message) {
        setMessage(
          `Hello ESM Network, I would like guidance regarding:\n${details.join("\n")}\n\nPlease advise on eligibility and required documents.`
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (honeypot) return;

    const parsed = contactSchema.safeParse({
      fullName,
      mobile,
      email,
      subject,
      message,
      website: honeypot,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check your enquiry details.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to submit enquiry. Please check your inputs.");
        setLoading(false);
        return;
      }

      setSubmittedId(data.enquiryId || "ENQ-SUBMITTED");
      setLoading(false);
    } catch {
      setError("Network or server connection failed. Please retry.");
      setLoading(false);
    }
  };

  if (submittedId) {
    return (
      <div className="space-y-3 rounded-[14px] border border-emerald-300 bg-emerald-50/80 p-6 text-center text-emerald-950">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-xl font-bold text-emerald-900">Enquiry Received</h3>
        <p className="text-sm leading-relaxed text-emerald-800">
          Thank you. Your message has been received and assigned Reference ID:
        </p>
        <div className="inline-block rounded-[10px] bg-emerald-200/80 px-4 py-1.5 font-mono text-base font-bold text-emerald-950">
          {submittedId}
        </div>
        <p className="text-xs text-emerald-800">
          Response times are not guaranteed. Keep this reference ID if you follow up on your enquiry.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedId(null);
            setFullName("");
            setMobile("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
          className="mt-2 text-xs font-semibold text-emerald-900 underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Quick Topic Chips to help veterans pick a subject in one click */}
      <div>
        <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
          Quick Topic Shortcuts (Optional)
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_TOPICS.map((topic) => {
            const active = subject === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSubject(topic)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#183D2B] text-white"
                    : "border border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B] hover:border-[#D8BC72]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[10px] border border-red-300 bg-red-50 p-3.5 text-xs text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            Your Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="e.g. Havildar K. Ramanathan"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="input"
          />
        </div>

        <div>
          <label htmlFor="contact-mobile" className="label">
            10-Digit Mobile Number *
          </label>
          <input
            id="contact-mobile"
            type="tel"
            inputMode="numeric"
            required
            placeholder="e.g. 9840123456"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="label">
            Email Address (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="e.g. name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="label">
            Subject / Query Category *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            placeholder="e.g. SPARSH migration or OROP inquiry"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="label">
          Message &amp; Query Details *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="Briefly explain your query. Do not include full Aadhaar, PAN, PPO, bank numbers, or OTPs."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-brass w-full px-6 py-3 text-sm font-bold sm:w-auto disabled:opacity-50"
      >
        {loading ? (
          <>
            <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry to Helpline Desk</span>
          </>
        )}
      </button>
    </form>
  );
}
