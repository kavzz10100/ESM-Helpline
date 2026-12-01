"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";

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
    const applicant = params.get("applicant");
    const branch = params.get("branch");
    const pension = params.get("pension");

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
      if (applicant) details.push(`Applicant Category: ${applicant}`);
      if (branch) details.push(`Service Branch: ${branch}`);
      if (stateLabel) details.push(`State / UT: ${stateLabel}`);
      if (district) details.push(`District: ${district}`);
      if (pension) details.push(`Pension Status: ${pension}`);

      if (details.length > 0 && !message) {
        setMessage(
          `Hello ESM Helpline, I would like guidance regarding:\n${details.join("\n")}\n\nPlease advise on eligibility and required documents.`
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

    if (honeypot) return; // bot

    if (!fullName.trim() || !mobile.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all required fields (Name, Mobile, Subject, and Message).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          email: email.trim() || undefined,
          subject: subject.trim(),
          message: message.trim(),
          website: honeypot || undefined,
        }),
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
      <div className="rounded-2xl border border-emerald-300 bg-emerald-50/80 p-6 text-emerald-950 text-center space-y-3">
        <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-xl font-bold text-emerald-900">Enquiry Received</h3>
        <p className="text-sm leading-relaxed text-emerald-800">
          Thank you. Your message has been routed to our volunteer liaison desk under Reference ID:
        </p>
        <div className="inline-block px-4 py-1.5 rounded-lg bg-emerald-200/80 font-mono font-bold text-base text-emerald-950">
          {submittedId}
        </div>
        <p className="text-xs text-emerald-700">
          Our team will review your query and contact you via WhatsApp or phone call within 24 to 48 hours.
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
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-red-900 text-xs flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-[#162816] uppercase tracking-wider mb-1">
            Your Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="e.g. Havildar K. Ramanathan"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-[#D5CDC0] bg-white px-3.5 py-2.5 text-sm text-[#162816] placeholder-stone-400 focus:border-[#C28E26] focus:outline-none focus:ring-1 focus:ring-[#C28E26]"
          />
        </div>

        <div>
          <label htmlFor="contact-mobile" className="block text-xs font-bold text-[#162816] uppercase tracking-wider mb-1">
            10-Digit Mobile Number *
          </label>
          <input
            id="contact-mobile"
            type="tel"
            required
            placeholder="e.g. 9840123456"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full rounded-xl border border-[#D5CDC0] bg-white px-3.5 py-2.5 text-sm text-[#162816] placeholder-stone-400 focus:border-[#C28E26] focus:outline-none focus:ring-1 focus:ring-[#C28E26]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-[#162816] uppercase tracking-wider mb-1">
            Email Address (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="e.g. raman@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#D5CDC0] bg-white px-3.5 py-2.5 text-sm text-[#162816] placeholder-stone-400 focus:border-[#C28E26] focus:outline-none focus:ring-1 focus:ring-[#C28E26]"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold text-[#162816] uppercase tracking-wider mb-1">
            Subject / Query Category *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            placeholder="e.g. SPARSH migration or OROP inquiry"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-[#D5CDC0] bg-white px-3.5 py-2.5 text-sm text-[#162816] placeholder-stone-400 focus:border-[#C28E26] focus:outline-none focus:ring-1 focus:ring-[#C28E26]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold text-[#162816] uppercase tracking-wider mb-1">
          Message & Query Details *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="Please explain how our volunteer team can assist you with your pension, welfare scheme, or defence record enquiry..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-[#D5CDC0] bg-white p-3.5 text-sm text-[#162816] placeholder-stone-400 focus:border-[#C28E26] focus:outline-none focus:ring-1 focus:ring-[#C28E26]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-800 hover:bg-brand-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
      >
        {loading ? (
          <>
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Enquiry to Helpline Desk</span>
          </>
        )}
      </button>
    </form>
  );
}
