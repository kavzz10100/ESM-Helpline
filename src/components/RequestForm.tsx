"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Lock,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { services, getService } from "@/lib/services";
import { requestBaseSchema, requestSchema } from "@/lib/validation";
import { ServiceIcon } from "@/components/ui";

type Props = {
  serviceSlug?: string;
  serviceTitle?: string;
};

type Errors = Record<string, string[] | undefined>;

type SelectedFileItem = {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        o: {
          sitekey: string;
          callback: (t: string) => void;
          "expired-callback"?: () => void;
        }
      ) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const STEPS = [
  { num: 1, title: "Select Service" },
  { num: 2, title: "Personal Details" },
  { num: 3, title: "Describe Issue" },
  { num: 4, title: "Documents" },
  { num: 5, title: "Review & Submit" },
] as const;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);
const ALLOWED_EXT_RE = /\.(pdf|jpe?g|png|webp)$/i;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB per file
const MAX_FILES = 3;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function RequestForm({ serviceSlug: initialSlug }: Props) {
  const validInitialSlug =
    initialSlug && getService(initialSlug) ? initialSlug : "";

  const [step, setStep] = useState<number>(validInitialSlug ? 2 : 1);
  const [selectedSlug, setSelectedSlug] = useState<string>(validInitialSlug);

  // Step 2: Personal Details
  const [fullName, setFullName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [preferredContact, setPreferredContact] = useState("call");
  const [preferredLanguage, setPreferredLanguage] = useState("");

  // Step 3: Issue Description
  const [message, setMessage] = useState("");

  // Step 4: Supporting Documents (optional)
  const [files, setFiles] = useState<SelectedFileItem[]>([]);
  const [fileError, setFileError] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(false);

  // Step 5: Consent, Turnstile & Submit
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [requestId, setRequestId] = useState("");
  const [copied, setCopied] = useState(false);
  const [vaultSavedCount, setVaultSavedCount] = useState(0);

  const tsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeService = getService(selectedSlug);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setIsSignedIn(Boolean(data?.authenticated)))
      .catch(() => setIsSignedIn(false));
  }, []);

  useEffect(() => {
    if (step !== 5 || !SITE_KEY || !tsRef.current) return;
    const el = tsRef.current;
    el.innerHTML = "";
    const init = () =>
      window.turnstile?.render(el, {
        sitekey: SITE_KEY,
        callback: setToken,
        "expired-callback": () => setToken(""),
      });
    if (window.turnstile) return init();
    const s = document.createElement("script");
    s.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = init;
    document.head.appendChild(s);
  }, [step]);

  const err = (k: string) => errors[k]?.[0];
  const fieldProps = (k: string) => ({
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `${k}-err` : undefined,
  });
  const Err = ({ k }: { k: string }) =>
    err(k) ? (
      <p id={`${k}-err`} className="mt-1.5 text-sm font-semibold text-alert-700">
        {err(k)}
      </p>
    ) : null;

  function validateStep(targetStep: number): boolean {
    setErrors({});
    setFormError("");

    if (targetStep === 1) {
      if (!selectedSlug || !getService(selectedSlug)) {
        setFormError("Please select the service you need assistance with.");
        return false;
      }
      return true;
    }

    if (targetStep === 2) {
      const step2Result = requestBaseSchema
        .pick({
          fullName: true,
          relationship: true,
          mobile: true,
          email: true,
          location: true,
          preferredContact: true,
          preferredLanguage: true,
        })
        .superRefine((data, ctx) => {
          if (data.preferredContact === "email" && !data.email) {
            ctx.addIssue({
              code: "custom",
              path: ["email"],
              message:
                "Enter an email address to use email as your preferred contact method.",
            });
          }
        })
        .safeParse({
          fullName,
          relationship,
          mobile,
          email,
          location,
          preferredContact,
          preferredLanguage,
        });

      if (!step2Result.success) {
        setErrors(step2Result.error.flatten().fieldErrors);
        setFormError("Please review the highlighted personal details.");
        return false;
      }
      return true;
    }

    if (targetStep === 3) {
      const step3Result = requestBaseSchema
        .pick({ message: true })
        .safeParse({ message });
      if (!step3Result.success) {
        setErrors(step3Result.error.flatten().fieldErrors);
        setFormError("Please describe your issue (10 to 1000 characters).");
        return false;
      }
      return true;
    }

    return true;
  }

  function goNext() {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
    }
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError("");
    const incoming = Array.from(e.target.files ?? []);
    if (incoming.length === 0) return;

    if (files.length + incoming.length > MAX_FILES) {
      setFileError(
        `You can attach up to ${MAX_FILES} supporting documents. Remove a file first to add another.`
      );
      e.target.value = "";
      return;
    }

    const accepted: SelectedFileItem[] = [];
    for (const file of incoming) {
      const validMime = ALLOWED_TYPES.has(file.type.toLowerCase());
      const validExt = ALLOWED_EXT_RE.test(file.name);
      if (!validMime && !validExt) {
        setFileError(
          `"${file.name}" is not a supported format. Allowed formats: PDF, JPG, JPEG, PNG, WEBP.`
        );
        e.target.value = "";
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setFileError(
          `"${file.name}" (${formatBytes(file.size)}) exceeds the 2 MB per-file limit.`
        );
        e.target.value = "";
        return;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        file,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
      });
    }

    setFiles((prev) => [...prev, ...accepted]);
    e.target.value = "";
  }

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setFileError("");
  }

  async function saveEligibleFilesToVault(): Promise<number> {
    if (!isSignedIn || files.length === 0) return 0;
    let saved = 0;
    for (const item of files) {
      if (item.size > 260 * 1024) continue; // /api/profile/documents limit is ~280 KB dataUrl
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ""));
          reader.onerror = () => reject(new Error("Read failed"));
          reader.readAsDataURL(item.file);
        });
        if (!dataUrl || dataUrl.length > 420_000) continue;
        const res = await fetch("/api/profile/documents", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: item.name,
            docType: activeService?.shortTitle ?? "Supporting Document",
            mimeType: item.type,
            sizeBytes: item.size,
            dataUrl,
          }),
        });
        if (res.ok) saved += 1;
      } catch {
        // Non-blocking vault upload
      }
    }
    return saved;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    setFormError("");

    let finalMessage = message.trim();
    if (files.length > 0) {
      const docNote = `\n\n[Prepared supporting files: ${files
        .map((f) => `${f.name} (${formatBytes(f.size)})`)
        .join(", ")}]`;
      if (finalMessage.length + docNote.length <= 1000) {
        finalMessage += docNote;
      }
    }

    const body = {
      serviceSlug: selectedSlug,
      fullName,
      relationship,
      mobile,
      email,
      location,
      preferredContact,
      preferredLanguage,
      message: finalMessage,
      consent,
      website,
      turnstileToken: token,
    };

    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setFormError("Please check the highlighted fields before submitting.");
      setBusy(false);
      return;
    }

    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.requestId) {
        const saved = await saveEligibleFilesToVault();
        setVaultSavedCount(saved);
        setRequestId(data.requestId);
        return;
      }
      setErrors(data.fields ?? {});
      setFormError(
        data.error ??
          "Something went wrong. Your request was NOT submitted. Please try again."
      );
    } catch {
      setFormError(
        "We could not reach the server. Your request was NOT submitted. Please check your internet connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  const copyRequestId = async () => {
    if (!requestId) return;
    try {
      await navigator.clipboard.writeText(requestId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  if (requestId) {
    return (
      <div
        role="status"
        className="card border-2 border-[#183D2B] bg-white text-center"
      >
        <CheckCircle2
          className="mx-auto h-12 w-12 text-[#183D2B]"
          aria-hidden="true"
        />
        <h2 className="mt-3 font-heading text-2xl font-bold text-[#183D2B]">
          Your Assistance Request Has Been Received
        </h2>
        <p className="mt-2 text-sm text-[#303A34]">
          Service: <strong>{activeService?.title ?? selectedSlug}</strong>
        </p>
        <p className="mt-3 text-sm text-[#4B574E]">
          Your ESM Network request reference number is:
        </p>
        <div className="my-3 inline-flex items-center gap-3 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] px-5 py-3">
          <span className="font-mono text-2xl font-bold tracking-wider text-[#183D2B]">
            {requestId}
          </span>
          <button
            type="button"
            onClick={copyRequestId}
            aria-label="Copy Request Reference Number"
            className="rounded-md border border-[#DDE3DB] bg-white p-2 text-[#183D2B] hover:border-[#D8BC72]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {vaultSavedCount > 0 && (
          <p className="mx-auto mt-2 max-w-md rounded-[10px] border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900">
            {vaultSavedCount} eligible document(s) saved to your private Veteran Profile Document Vault.
          </p>
        )}

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#303A34]">
          Please note down this reference number. Response times are not guaranteed.
          You can check live progress anytime on the{" "}
          <Link
            href={`/track?id=${encodeURIComponent(requestId)}`}
            className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]"
          >
            Track Request
          </Link>{" "}
          page using this reference number and your registered mobile number.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={`/track?id=${encodeURIComponent(requestId)}`}
            className="btn btn-brass px-6 py-2.5 text-sm font-bold"
          >
            Track This Request
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="btn btn-outline px-5 py-2.5 text-sm font-semibold"
          >
            Browse Service Guides
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Guided 5-Step Progress Indicator */}
      <nav aria-label="Request form progress" className="rounded-[14px] border border-[#DDE3DB] bg-white p-4 shadow-card sm:p-5">
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {STEPS.map((item) => {
            const isCurrent = step === item.num;
            const isDone = step > item.num;
            const canJump = item.num < step;
            return (
              <li key={item.num}>
                <button
                  type="button"
                  disabled={!canJump && !isCurrent}
                  onClick={() => {
                    if (canJump) setStep(item.num);
                  }}
                  className={`flex w-full items-center gap-2 rounded-[10px] border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "border-[#183D2B] bg-[#183D2B] text-white shadow-sm"
                      : isDone
                        ? "border-[#D8BC72]/70 bg-[#F5F4EC] text-[#183D2B] hover:border-[#183D2B]"
                        : "border-[#DDE3DB] bg-white text-[#4B574E] opacity-75"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isCurrent
                        ? "bg-[#D8BC72] text-[#10291D]"
                        : isDone
                          ? "bg-[#183D2B] text-white"
                          : "bg-[#EEF2EA] text-[#4B574E]"
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : item.num}
                  </span>
                  <span className="truncate">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Form Card */}
      <form onSubmit={onSubmit} noValidate className="card space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DB] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
              Step {step} of 5
            </span>
            <h2 className="mt-0.5 font-heading text-xl font-bold text-[#183D2B] sm:text-2xl">
              {STEPS[step - 1].title}
            </h2>
          </div>
          {activeService && step > 1 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-3 py-1 text-xs font-bold text-[#183D2B]">
              <ServiceIcon name={activeService.icon} className="h-3.5 w-3.5 text-[#7A5D1E]" />
              <span>{activeService.shortTitle}</span>
            </span>
          )}
        </div>

        {formError && (
          <p
            role="alert"
            className="flex gap-2 rounded-[10px] border-2 border-alert-700 bg-alert-50 p-4 text-[0.9375rem] font-semibold text-alert-700"
          >
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </p>
        )}

        {/* STEP 1: SELECT SERVICE */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-[#303A34]">
              Choose the ex-servicemen pension, healthcare, or documentation service you need guidance with.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((svc) => {
                const selected = selectedSlug === svc.slug;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(svc.slug);
                      setFormError("");
                    }}
                    aria-pressed={selected}
                    className={`flex items-start gap-3.5 rounded-[12px] border p-4 text-left transition-all ${
                      selected
                        ? "border-[#183D2B] bg-[#F5F4EC] ring-2 ring-[#D8BC72]"
                        : "border-[#DDE3DB] bg-white hover:border-[#294C38]/50 hover:bg-[#F5F4EC]/50"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${
                        selected
                          ? "bg-[#183D2B] text-[#D8BC72]"
                          : "border border-[#DDE3DB] bg-[#F5F4EC] text-[#183D2B]"
                      }`}
                    >
                      <ServiceIcon name={svc.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                        {svc.category}
                      </span>
                      <span className="mt-0.5 block font-heading text-base font-bold text-[#183D2B]">
                        {svc.shortTitle}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-[#4B574E]">
                        {svc.summary}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: ENTER PERSONAL DETAILS */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="label">
                  Your full name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Enter full name"
                  className="input"
                  {...fieldProps("fullName")}
                />
                <Err k="fullName" />
              </div>

              <div>
                <label htmlFor="relationship" className="label">
                  Who needs this service? *
                </label>
                <select
                  id="relationship"
                  name="relationship"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  required
                  className="input"
                  {...fieldProps("relationship")}
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option value="self">I am the ex-serviceman / pensioner</option>
                  <option value="spouse">I am the spouse / Veer Nari</option>
                  <option value="son-daughter">I am a son or daughter</option>
                  <option value="other">Other family member / Next of Kin</option>
                </select>
                <Err k="relationship" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mobile" className="label">
                  Mobile number (10 digits) *
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                  placeholder="e.g. 9840123456"
                  className="input"
                  {...fieldProps("mobile")}
                />
                <Err k="mobile" />
              </div>

              <div>
                <label htmlFor="email" className="label">
                  Email {preferredContact === "email" ? "*" : "(optional)"}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="input"
                  {...fieldProps("email")}
                />
                <Err k="email" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="location" className="label">
                  Town / District (optional)
                </label>
                <input
                  id="location"
                  name="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Polur, Tiruvannamalai"
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="preferredContact" className="label">
                  Preferred contact method *
                </label>
                <select
                  id="preferredContact"
                  name="preferredContact"
                  value={preferredContact}
                  onChange={(e) => setPreferredContact(e.target.value)}
                  className="input"
                >
                  <option value="call">Phone call</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="sms">SMS</option>
                  <option value="email">Email</option>
                </select>
              </div>

              <div>
                <label htmlFor="preferredLanguage" className="label">
                  Preferred language (optional)
                </label>
                <input
                  id="preferredLanguage"
                  name="preferredLanguage"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  placeholder="e.g. English, Tamil, Hindi"
                  className="input"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: DESCRIBE YOUR ISSUE */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-[10px] border border-[#D8BC72] bg-[#FAF6EB] p-4 text-sm leading-relaxed text-[#303A34]">
              <strong className="text-[#183D2B]">Security Reminder:</strong>{" "}
              Please <strong>do not type</strong> full Aadhaar, PAN, PPO, or bank account numbers, passwords, or OTPs here. Describe the procedural issue and which documents you already hold.
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="message" className="label">
                  What help do you need? *
                </label>
                <span className="text-xs font-medium text-[#4B574E]">
                  {message.length} / 900
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={900}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Briefly explain your situation (e.g. SPARSH login mobile number mismatch, DLC agency selection, spouse name spelling difference between PPO and Aadhaar)..."
                className="input"
                {...fieldProps("message")}
              />
              <Err k="message" />
            </div>
          </div>
        )}

        {/* STEP 4: UPLOAD SUPPORTING DOCUMENTS (OPTIONAL) */}
        {step === 4 && (
          <div className="space-y-5">
            <div className="rounded-[12px] border border-[#DDE3DB] bg-[#F5F4EC] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#183D2B]" aria-hidden="true" />
                <div className="space-y-1.5 text-sm leading-relaxed text-[#303A34]">
                  <p className="font-bold text-[#183D2B]">
                    Document Privacy &amp; Handling Notice (Optional Step)
                  </p>
                  <p>
                    Attaching supporting documents here is <strong>optional</strong>. Never upload passwords, banking PINs, OTPs, or unredacted full Aadhaar/bank numbers.
                  </p>
                  <p className="text-xs text-[#4B574E]">
                    {isSignedIn
                      ? "You are signed in: eligible files under 260 KB will be saved to your private Veteran Document Vault, and all selected filenames are noted for coordinator readiness."
                      : "For your privacy on public submissions, file contents are validated locally and only the list of prepared filenames/sizes is included in your request summary so our coordinator knows what you have ready."}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="supporting-docs" className="label">
                Supporting Documents (Optional — PDF, JPG, PNG, WEBP up to 2 MB each, max 3 files)
              </label>
              <div className="mt-2 flex flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#CFD8C9] bg-[#F5F4EC]/60 p-6 text-center transition-colors hover:border-[#183D2B]">
                <Upload className="h-8 w-8 text-[#183D2B]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[#183D2B]">
                  Select redacted reference documents or error screenshots
                </p>
                <p className="mt-1 text-xs text-[#4B574E]">
                  Accepted: PDF, JPG, JPEG, PNG, WEBP &bull; Max 2 MB per file
                </p>
                <input
                  ref={fileInputRef}
                  id="supporting-docs"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                  onChange={handleFileSelect}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-outline btn-sm mt-4 font-semibold"
                >
                  Choose Files
                </button>
              </div>
              {fileError && (
                <p role="alert" className="mt-2 text-sm font-semibold text-alert-700">
                  {fileError}
                </p>
              )}
            </div>

            {files.length > 0 && (
              <ul className="space-y-2" aria-label="Selected supporting documents">
                {files.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-[#DDE3DB] bg-white px-4 py-3 text-sm"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FileText className="h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                      <span className="truncate font-semibold text-[#183D2B]">
                        {item.name}
                      </span>
                      <span className="shrink-0 text-xs text-[#4B574E]">
                        ({formatBytes(item.size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-md p-1.5 text-alert-700 hover:bg-alert-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* STEP 5: REVIEW & SUBMIT */}
        {step === 5 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#DDE3DB] bg-[#F5F4EC] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                    Selected Service
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-bold text-[#183D2B] underline"
                  >
                    Edit
                  </button>
                </div>
                <p className="mt-1.5 font-heading text-base font-bold text-[#183D2B]">
                  {activeService?.title ?? selectedSlug}
                </p>
              </div>

              <div className="rounded-[12px] border border-[#DDE3DB] bg-[#F5F4EC] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                    Personal Details
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-bold text-[#183D2B] underline"
                  >
                    Edit
                  </button>
                </div>
                <dl className="mt-1.5 space-y-1 text-xs text-[#303A34]">
                  <div>
                    <dt className="inline font-semibold">Name: </dt>
                    <dd className="inline">{fullName}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">Mobile: </dt>
                    <dd className="inline">{mobile}</dd>
                  </div>
                  {email && (
                    <div>
                      <dt className="inline font-semibold">Email: </dt>
                      <dd className="inline">{email}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="inline font-semibold">Preferred Contact: </dt>
                    <dd className="inline capitalize">{preferredContact}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#DDE3DB] bg-[#F5F4EC] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                  Issue Summary
                </span>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="text-xs font-bold text-[#183D2B] underline"
                >
                  Edit
                </button>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#303A34]">
                {message}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DDE3DB] bg-[#F5F4EC] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                  Supporting Documents
                </span>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="text-xs font-bold text-[#183D2B] underline"
                >
                  Edit
                </button>
              </div>
              {files.length > 0 ? (
                <ul className="mt-1.5 space-y-1 text-xs text-[#303A34]">
                  {files.map((f) => (
                    <li key={f.id}>
                      &bull; {f.name} ({formatBytes(f.size)})
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-xs text-[#4B574E]">
                  No supporting documents attached (optional).
                </p>
              )}
            </div>

            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label>
                Leave this empty
                <input
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <div>
              <label className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-[#303A34]">
                <input
                  type="checkbox"
                  name="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#183D2B]"
                  {...fieldProps("consent")}
                />
                <span>
                  I agree that ESM Network may store these details and contact me
                  about this request, as described in the{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-semibold text-[#183D2B] underline"
                  >
                    Privacy Policy
                  </Link>
                  . *
                </span>
              </label>
              <Err k="consent" />
            </div>

            {SITE_KEY && <div ref={tsRef} />}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DB] pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setFormError("");
                setErrors({});
                setStep((s) => Math.max(1, s - 1));
              }}
              className="btn btn-outline px-5 py-2.5 text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous Step</span>
            </button>
          ) : (
            <span className="text-xs text-[#4B574E]">
              Already have a reference?{" "}
              <Link href="/track" className="font-bold text-[#183D2B] underline">
                Track Existing Request
              </Link>
            </span>
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={goNext}
              className="btn btn-brass ml-auto px-6 py-2.5 text-sm font-bold"
            >
              <span>{step === 4 ? "Review Request" : "Continue"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={busy || (!!SITE_KEY && !token)}
              className="btn btn-brass ml-auto px-7 py-3 text-sm font-bold disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{busy ? "Submitting…" : "Submit Assistance Request"}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
