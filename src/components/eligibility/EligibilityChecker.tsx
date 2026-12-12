"use client";

import { useState, useRef, useEffect, useMemo, useId } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeIndianRupee,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Info,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import type { StateWelfareRecord } from "@/lib/welfareData";
import {
  APPLICANT_OPTIONS,
  BRANCH_OPTIONS,
  PENSION_OPTIONS,
  SUPPORT_OPTIONS,
  buildChecklistText,
  evaluateEligibility,
  type EligibilityAnswers,
  type MatchedScheme,
  type SupportCategory,
} from "@/lib/eligibilityEngine";
import { site } from "@/lib/site";

interface EligibilityCheckerProps {
  states: StateWelfareRecord[];
}

const STEP_TITLES = [
  { number: 1, title: "Applicant Category", short: "Applicant" },
  { number: 2, title: "Service Branch", short: "Branch" },
  { number: 3, title: "State & District", short: "Location" },
  { number: 4, title: "Pension Status", short: "Pension" },
  { number: 5, title: "Support Category", short: "Support" },
] as const;

const supportIcons: Record<SupportCategory, typeof GraduationCap> = {
  education: GraduationCap,
  medical: HeartPulse,
  financial: BadgeIndianRupee,
  pension: ShieldCheck,
  "marriage-grant": Users,
  employment: Briefcase,
  other: Award,
};

export function EligibilityChecker({ states }: EligibilityCheckerProps) {
  const formHeadingId = useId();
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorBoxRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");
  const [activeDialogScheme, setActiveDialogScheme] = useState<MatchedScheme | null>(null);

  const [answers, setAnswers] = useState<EligibilityAnswers>({
    applicantCategory: "",
    serviceBranch: "",
    stateSlug: "",
    district: "",
    pensionStatus: "",
    supportCategory: "",
  });

  // Lookup state & its districts
  const selectedStateObj = useMemo(
    () => states.find((s) => s.slug === answers.stateSlug),
    [states, answers.stateSlug]
  );

  const availableDistricts = useMemo(() => {
    if (!selectedStateObj) return [];
    return selectedStateObj.districts.map((d) => d.district);
  }, [selectedStateObj]);

  // Evaluate matching schemes once answers are complete or in results view
  const evaluation = useMemo(
    () => evaluateEligibility(answers, states),
    [answers, states]
  );

  // Move focus to step heading when switching steps
  const focusStepHeading = (stepNum: number) => {
    setAnnouncement(`Step ${stepNum} of 5: ${STEP_TITLES[stepNum - 1].title}`);
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  };

  // Validate current step before proceeding
  const validateStep = (stepNum: number): string | null => {
    switch (stepNum) {
      case 1:
        if (!answers.applicantCategory) {
          return "Please select an applicant category to continue.";
        }
        return null;
      case 2:
        if (!answers.serviceBranch) {
          return "Please select the defence service branch to continue.";
        }
        return null;
      case 3:
        if (!answers.stateSlug) {
          return "Please select your State or Union Territory.";
        }
        if (!answers.district) {
          return "Please select your District (or choose 'Other / Not Listed').";
        }
        return null;
      case 4:
        if (!answers.pensionStatus) {
          return "Please select your current pension status (or choose 'Not sure').";
        }
        return null;
      case 5:
        if (!answers.supportCategory) {
          return "Please select the primary type of welfare support you are looking for.";
        }
        return null;
      default:
        return null;
    }
  };

  const handleNextOrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateStep(currentStep);
    if (err) {
      setStepError(err);
      setAnnouncement(err);
      requestAnimationFrame(() => {
        errorBoxRef.current?.focus();
      });
      return;
    }

    setStepError(null);
    if (currentStep < 5) {
      const next = currentStep + 1;
      setCurrentStep(next);
      focusStepHeading(next);
    } else {
      setShowResults(true);
      setAnnouncement(
        `Preliminary results ready: ${evaluation.matchedSchemes.length} potentially relevant schemes found.`
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setStepError(null);
    if (currentStep > 1) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      focusStepHeading(prev);
    }
  };

  const handleStepJump = (targetStep: number) => {
    if (targetStep === currentStep) return;
    // Allow going backwards freely; require validating intermediate steps if jumping forward
    if (targetStep < currentStep) {
      setStepError(null);
      setCurrentStep(targetStep);
      focusStepHeading(targetStep);
      return;
    }
    for (let s = currentStep; s < targetStep; s++) {
      const err = validateStep(s);
      if (err) {
        setStepError(err);
        setAnnouncement(err);
        requestAnimationFrame(() => errorBoxRef.current?.focus());
        return;
      }
    }
    setStepError(null);
    setCurrentStep(targetStep);
    focusStepHeading(targetStep);
  };

  const handleRestart = () => {
    setShowResults(false);
    setCurrentStep(1);
    setStepError(null);
    setAnswers({
      applicantCategory: "",
      serviceBranch: "",
      stateSlug: "",
      district: "",
      pensionStatus: "",
      supportCategory: "",
    });
    setAnnouncement("Eligibility checker reset to Step 1.");
    focusStepHeading(1);
  };

  const handleEditAnswers = (stepToEdit = 1) => {
    setShowResults(false);
    setStepError(null);
    setCurrentStep(stepToEdit);
    focusStepHeading(stepToEdit);
  };

  const handleDownloadChecklist = (scheme: MatchedScheme) => {
    const content = buildChecklistText(scheme, evaluation);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = scheme.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    link.href = url;
    link.download = `${safeName}-document-checklist.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setAnnouncement(`Downloaded document checklist for ${scheme.name}.`);
  };

  // Native <dialog> modal open/close & Safari closedby="any" fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDialogScheme) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeDialogScheme]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setActiveDialogScheme(null);
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without <dialog closedby="any">
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const onDialogClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dialog.close();
        }
      };
      dialog.addEventListener("click", onDialogClick);
      cleanupFallback = () => dialog.removeEventListener("click", onDialogClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, []);

  const buildAssistanceHref = (scheme: MatchedScheme) => {
    if (scheme.internalServiceSlug) {
      return `/request/${scheme.internalServiceSlug}`;
    }
    const params = new URLSearchParams({
      state: evaluation.selectedState?.slug || answers.stateSlug || "",
      district: answers.district || "",
      scheme: scheme.name,
      applicant: evaluation.applicantLabel,
      branch: evaluation.branchLabel,
      pension: evaluation.pensionLabel,
    });
    return `/contact?${params.toString()}`;
  };

  const whatsappNum = (site.contact.whatsapp ?? "").replace(/\D/g, "");

  return (
    <div className="space-y-8">
      {/* Polite ARIA Live Region for step and validation announcements */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Mandatory Preliminary Information Disclaimer Banner */}
      <div className="rounded-2xl border border-amber-300/80 bg-amber-50/90 p-4 sm:p-5 text-amber-950 shadow-2xs">
        <div className="flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm leading-relaxed space-y-1">
            <p className="font-bold text-amber-950">
              Preliminary Guidance Tool Only — Not an Official Sanction
            </p>
            <p className="text-amber-900/90">
              This eligibility checker helps Ex-Servicemen, Veer Naris, and families identify potentially relevant Central (KSB / SPARSH / ECHS / DGR) and State (Rajya Sainik Board) schemes. It does <strong>not</strong> issue official approval or guarantee benefits. Final eligibility is verified solely by competent government authorities.
            </p>
          </div>
        </div>
      </div>

      {!showResults ? (
        /* ================================================================== */
        /*                    MULTI-STEP QUESTIONNAIRE VIEW                   */
        /* ================================================================== */
        <div className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8 lg:p-10">
          {/* Progress Stepper Navigation */}
          <nav aria-label="Progress" className="border-b border-brand-100 pb-6 mb-7">
            <div className="flex items-center justify-between text-xs font-bold text-muted mb-3 sm:hidden">
              <span>Step {currentStep} of 5</span>
              <span className="text-brass-800">{STEP_TITLES[currentStep - 1].title}</span>
            </div>

            <ol className="grid grid-cols-5 gap-2 sm:gap-3">
              {STEP_TITLES.map((step) => {
                const isActive = currentStep === step.number;
                const isDone = currentStep > step.number;
                return (
                  <li key={step.number} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => handleStepJump(step.number)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex w-full flex-col items-start rounded-2xl border p-2.5 sm:p-3 text-left transition-all min-h-[52px] ${
                        isActive
                          ? "border-brand-900 bg-brand-900 text-white shadow-sm"
                          : isDone
                          ? "border-emerald-300 bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100/80"
                          : "border-brand-200 bg-brand-50/40 text-muted hover:border-brand-300 hover:bg-brand-50"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                            isActive
                              ? "bg-brass-500 text-brand-950"
                              : isDone
                              ? "bg-emerald-600 text-white"
                              : "bg-brand-200/70 text-brand-900"
                          }`}
                        >
                          {isDone ? "âœ“" : step.number}
                        </span>
                        <span className="hidden sm:inline text-[10px] uppercase tracking-wider font-bold opacity-80">
                          Step {step.number}
                        </span>
                      </div>
                      <span className="mt-1.5 hidden sm:block truncate w-full text-xs font-bold">
                        {step.short}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Error Banner (Focuses on validation failure) */}
          {stepError && (
            <div
              ref={errorBoxRef}
              tabIndex={-1}
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-950 outline-none"
            >
              <span role="img" aria-label="Error" className="shrink-0 text-base leading-none mt-0.5">
                âŒ
              </span>
              <span>{stepError}</span>
            </div>
          )}

          {/* Multi-Step Form */}
          <form onSubmit={handleNextOrSubmit} aria-labelledby={formHeadingId} noValidate>
            {/* STEP 1: APPLICANT CATEGORY */}
            {currentStep === 1 && (
              <fieldset className="space-y-4">
                <legend className="w-full">
                  <h2
                    id={formHeadingId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="font-serif text-2xl font-bold text-brand-950 outline-none sm:text-3xl"
                  >
                    1. Who are you checking welfare eligibility for?
                  </h2>
                </legend>
                <p className="text-sm text-muted">
                  Select the applicant&apos;s relationship to Indian Defence / Armed Forces service.
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  {APPLICANT_OPTIONS.map((opt) => {
                    const checked = answers.applicantCategory === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`relative flex min-h-[68px] cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition-all ${
                          checked
                            ? "border-brand-900 bg-brand-50/80 shadow-xs"
                            : "border-brand-200 bg-white hover:border-brass-500 hover:bg-brand-50/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="applicantCategory"
                          value={opt.value}
                          checked={checked}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, applicantCategory: opt.value }));
                            setStepError(null);
                          }}
                          required
                          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
                        />
                        <div>
                          <span className="block font-serif text-base font-bold text-brand-950">
                            {opt.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                            {opt.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* STEP 2: SERVICE BRANCH */}
            {currentStep === 2 && (
              <fieldset className="space-y-4">
                <legend className="w-full">
                  <h2
                    id={formHeadingId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="font-serif text-2xl font-bold text-brand-950 outline-none sm:text-3xl"
                  >
                    2. Which service branch did the veteran serve in?
                  </h2>
                </legend>
                <p className="text-sm text-muted">
                  Choose the Armed Forces or allied service branch associated with the Discharge Book / PPO.
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  {BRANCH_OPTIONS.map((opt) => {
                    const checked = answers.serviceBranch === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`relative flex min-h-[68px] cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition-all ${
                          checked
                            ? "border-brand-900 bg-brand-50/80 shadow-xs"
                            : "border-brand-200 bg-white hover:border-brass-500 hover:bg-brand-50/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="serviceBranch"
                          value={opt.value}
                          checked={checked}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, serviceBranch: opt.value }));
                            setStepError(null);
                          }}
                          required
                          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
                        />
                        <div>
                          <span className="block font-serif text-base font-bold text-brand-950">
                            {opt.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                            {opt.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* STEP 3: STATE AND DISTRICT */}
            {currentStep === 3 && (
              <fieldset className="space-y-5">
                <legend className="w-full">
                  <h2
                    id={formHeadingId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="font-serif text-2xl font-bold text-brand-950 outline-none sm:text-3xl"
                  >
                    3. Select your State / Union Territory and District
                  </h2>
                </legend>
                <p className="text-sm text-muted">
                  State welfare grants and Rajya/Zila Sainik Welfare Offices (ZSWO) depend on your state of permanent domicile / registration.
                </p>

                <div className="grid gap-5 pt-2 sm:grid-cols-2">
                  {/* State / UT Select */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="checker-state"
                      className="text-sm font-bold text-brand-950"
                    >
                      State or Union Territory <span aria-hidden="true" className="text-red-700">*</span>
                    </label>
                    <span id="state-help" className="text-xs text-muted">
                      Covers all 28 States &amp; 8 Union Territories
                    </span>
                    <select
                      id="checker-state"
                      name="stateSlug"
                      required
                      aria-describedby="state-help"
                      value={answers.stateSlug}
                      onChange={(e) => {
                        const newSlug = e.target.value;
                        setAnswers((prev) => ({
                          ...prev,
                          stateSlug: newSlug,
                          district: "",
                        }));
                        setStepError(null);
                      }}
                      className="min-h-[50px] w-full rounded-xl border-2 border-brand-200 bg-white px-4 py-3 text-base font-semibold text-brand-950 focus:border-brand-900 focus:outline-none"
                    >
                      <option value="">-- Select State / UT --</option>
                      {states.map((st) => (
                        <option key={st.slug} value={st.slug}>
                          {st.name} ({st.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* District Select */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="checker-district"
                      className="text-sm font-bold text-brand-950"
                    >
                      District <span aria-hidden="true" className="text-red-700">*</span>
                    </label>
                    <span id="district-help" className="text-xs text-muted">
                      Used to show your Zila Sainik Welfare Office (ZSWO)
                    </span>
                    <select
                      id="checker-district"
                      name="district"
                      required
                      disabled={!answers.stateSlug}
                      aria-describedby="district-help"
                      value={answers.district}
                      onChange={(e) => {
                        setAnswers((prev) => ({ ...prev, district: e.target.value }));
                        setStepError(null);
                      }}
                      className="min-h-[50px] w-full rounded-xl border-2 border-brand-200 bg-white px-4 py-3 text-base font-semibold text-brand-950 focus:border-brand-900 focus:outline-none disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-muted"
                    >
                      <option value="">
                        {answers.stateSlug ? "-- Select District --" : "-- Select a State first --"}
                      </option>
                      {availableDistricts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                      {answers.stateSlug && (
                        <option value="Other / Not Listed">Other / Not Listed</option>
                      )}
                    </select>
                  </div>
                </div>

                {/* Live State Preview Card once state is selected */}
                {selectedStateObj && (
                  <div className="rounded-2xl border border-brand-200 bg-brand-50/60 p-4 text-xs">
                    <div className="flex items-center gap-2 font-bold text-brand-950">
                      <Building2 className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      <span>{selectedStateObj.rsb.boardName}</span>
                    </div>
                    <p className="mt-1 text-muted">
                      <strong>RSB Address:</strong> {selectedStateObj.rsb.address}
                    </p>
                  </div>
                )}
              </fieldset>
            )}

            {/* STEP 4: PENSION STATUS */}
            {currentStep === 4 && (
              <fieldset className="space-y-4">
                <legend className="w-full">
                  <h2
                    id={formHeadingId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="font-serif text-2xl font-bold text-brand-950 outline-none sm:text-3xl"
                  >
                    4. What is the current pension status?
                  </h2>
                </legend>
                <p className="text-sm text-muted">
                  Several Central KSB/RMESWF grants (such as Penury and Non-Pensioner Marriage/Medical Aid) and ECHS rules depend on whether a defence pension is drawn.
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  {PENSION_OPTIONS.map((opt) => {
                    const checked = answers.pensionStatus === opt.value;
                    return (
                      <label
                        key={opt.value}
                        className={`relative flex min-h-[68px] cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition-all ${
                          checked
                            ? "border-brand-900 bg-brand-50/80 shadow-xs"
                            : "border-brand-200 bg-white hover:border-brass-500 hover:bg-brand-50/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="pensionStatus"
                          value={opt.value}
                          checked={checked}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, pensionStatus: opt.value }));
                            setStepError(null);
                          }}
                          required
                          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
                        />
                        <div>
                          <span className="block font-serif text-base font-bold text-brand-950">
                            {opt.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                            {opt.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* STEP 5: SUPPORT CATEGORY */}
            {currentStep === 5 && (
              <fieldset className="space-y-4">
                <legend className="w-full">
                  <h2
                    id={formHeadingId}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="font-serif text-2xl font-bold text-brand-950 outline-none sm:text-3xl"
                  >
                    5. What type of welfare support are you looking for?
                  </h2>
                </legend>
                <p className="text-sm text-muted">
                  Choose your primary support area. You can easily switch between categories on the results page too.
                </p>

                <div className="grid gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-3">
                  {SUPPORT_OPTIONS.map((opt) => {
                    const checked = answers.supportCategory === opt.value;
                    const Icon = supportIcons[opt.value];
                    return (
                      <label
                        key={opt.value}
                        className={`relative flex min-h-[76px] cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-all ${
                          checked
                            ? "border-brand-900 bg-brand-50/80 shadow-xs"
                            : "border-brand-200 bg-white hover:border-brass-500 hover:bg-brand-50/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="supportCategory"
                          value={opt.value}
                          checked={checked}
                          onChange={() => {
                            setAnswers((prev) => ({ ...prev, supportCategory: opt.value }));
                            setStepError(null);
                          }}
                          required
                          className="mt-1 h-5 w-5 shrink-0 accent-brand-900"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <Icon className="h-4 w-4 text-brass-700 shrink-0" aria-hidden="true" />
                            <span className="font-serif text-base font-bold text-brand-950">
                              {opt.label}
                            </span>
                          </div>
                          <span className="mt-1 block text-xs leading-relaxed text-muted">
                            {opt.description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* Step Navigation Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-100 pt-6">
              <div>
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-brand-200 bg-white px-5 py-2.5 text-sm font-bold text-brand-950 transition-colors hover:border-brand-400 hover:bg-brand-50"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <span className="text-xs font-medium text-muted">
                    No personal login or Aadhaar number required
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn-glossy min-h-[48px] px-7 py-3 text-base font-bold"
              >
                <span>
                  {currentStep < 5 ? "Next Step" : "Check Potentially Relevant Schemes"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* ================================================================== */
        /*                      PRELIMINARY RESULTS VIEW                      */
        /* ================================================================== */
        <div className="space-y-8">
          {/* 1. Profile Summary & Quick Category Switcher */}
          <div className="rounded-3xl border border-brand-200/90 bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-col gap-4 border-b border-brand-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Preliminary Discovery Complete
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                  Potentially Relevant Schemes ({evaluation.matchedSchemes.length})
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Based on your selections for <strong>{evaluation.supportLabel}</strong> in{" "}
                  <strong>{evaluation.selectedState?.name}</strong>.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => handleEditAnswers(1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-2 text-xs font-bold text-brand-900 hover:bg-brand-100 transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Answers</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Start Over</span>
                </button>
              </div>
            </div>

            {/* Selected Criteria Pills */}
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 text-xs">
              <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Applicant</dt>
                <dd className="mt-0.5 font-bold text-brand-950">{evaluation.applicantLabel}</dd>
              </div>
              <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Branch</dt>
                <dd className="mt-0.5 font-bold text-brand-950">{evaluation.branchLabel}</dd>
              </div>
              <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">State / District</dt>
                <dd className="mt-0.5 font-bold text-brand-950">
                  {evaluation.selectedState?.name} &bull; {answers.district}
                </dd>
              </div>
              <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">Pension Status</dt>
                <dd className="mt-0.5 font-bold text-brand-950">{evaluation.pensionLabel}</dd>
              </div>
              <div className="rounded-xl border border-brass-200 bg-brass-50/70 p-3 col-span-2 sm:col-span-1">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-brass-800">Support Area</dt>
                <dd className="mt-0.5 font-bold text-brand-950">{evaluation.supportLabel}</dd>
              </div>
            </dl>

            {/* Quick Support Category Switcher Tabs */}
            <div className="mt-5 border-t border-brand-100 pt-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
                Explore Another Support Category for This Profile:
              </span>
              <div className="flex flex-wrap gap-2">
                {SUPPORT_OPTIONS.map((opt) => {
                  const active = answers.supportCategory === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, supportCategory: opt.value }));
                        setAnnouncement(`Switched support category to ${opt.label}.`);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? "bg-brand-900 text-white shadow-xs"
                          : "border border-brand-200 bg-white text-brand-800 hover:border-brass-500 hover:bg-brand-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Jurisdictional RSB & ZSWO Contact Reference */}
          {evaluation.selectedState && (
            <div className="rounded-3xl border border-brand-200 bg-white p-6 shadow-sm">
              <div className="grid gap-6 md:grid-cols-2">
                {/* State RSB */}
                <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brass-800">
                      <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                      Rajya Sainik Board ({evaluation.selectedState.name})
                    </span>
                    <Link
                      href={`/welfare/${evaluation.selectedState.slug}`}
                      className="text-xs font-bold text-brand-800 hover:text-brass-700 underline"
                    >
                      State Directory &rarr;
                    </Link>
                  </div>
                  <p className="font-serif text-base font-bold text-brand-950">
                    {evaluation.selectedState.rsb.boardName}
                  </p>
                  <p className="text-xs text-muted">
                    <strong>Verification status:</strong> {evaluation.selectedState.rsb.status} &bull;{" "}
                    Last checked: {evaluation.selectedState.rsb.verifiedDate}
                  </p>
                  {evaluation.selectedState.rsb.status === "Verified" &&
                    evaluation.selectedState.rsb.address !== "Information not yet verified" && (
                      <p className="text-xs text-muted">
                        <strong>Address:</strong> {evaluation.selectedState.rsb.address}
                      </p>
                    )}
                  <div className="flex flex-wrap gap-3 text-xs pt-1">
                    {evaluation.selectedState.rsb.status === "Verified" &&
                    evaluation.selectedState.rsb.phone &&
                    evaluation.selectedState.rsb.phone !== "Information not yet verified" ? (
                      <a
                        href={`tel:${evaluation.selectedState.rsb.phone}`}
                        className="font-semibold text-brand-900"
                      >
                        Phone: {evaluation.selectedState.rsb.phone}
                      </a>
                    ) : (
                      <span className="text-muted">Phone not yet verified</span>
                    )}
                    <a
                      href={evaluation.selectedState.rsb.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-brass-800 hover:underline"
                    >
                      Official Portal <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href={evaluation.selectedState.rsb.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-brand-800 hover:underline"
                    >
                      Source record <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* District ZSWO */}
                <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brass-800">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Your District Office ({answers.district})
                    </span>
                    {evaluation.selectedDistrictOffice && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          evaluation.selectedDistrictOffice.status === "Verified"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-stone-700"
                        }`}
                      >
                        {evaluation.selectedDistrictOffice.status}
                      </span>
                    )}
                  </div>
                  {evaluation.selectedDistrictOffice ? (
                    <>
                      {evaluation.selectedDistrictOffice.status === "Verified" ? (
                        <>
                          <p className="font-serif text-base font-bold text-brand-950">
                            {evaluation.selectedDistrictOffice.officeDesignation}
                          </p>
                          {evaluation.selectedDistrictOffice.address &&
                            evaluation.selectedDistrictOffice.address !== "Information not yet verified" && (
                              <p className="text-xs text-muted">
                                <strong>Address:</strong> {evaluation.selectedDistrictOffice.address}
                              </p>
                            )}
                          <div className="flex flex-wrap gap-3 text-xs pt-1">
                            <span>
                              <strong>Phone:</strong>{" "}
                              {evaluation.selectedDistrictOffice.phone || "Information not yet verified"}
                            </span>
                            <span>
                              <strong>Email:</strong>{" "}
                              {evaluation.selectedDistrictOffice.email || "Information not yet verified"}
                            </span>
                          </div>
                        </>
                      ) : (
                        <p className="text-xs leading-relaxed text-muted">
                          Office designation and contact details are not verified for this district. Confirm the current jurisdiction through the official state portal.
                        </p>
                      )}
                      <a
                        href={evaluation.selectedDistrictOffice.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-800 hover:underline"
                      >
                        Official source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <p className="text-[11px] text-muted">
                        Last checked: {evaluation.selectedDistrictOffice.verifiedDate}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-muted leading-relaxed">
                      District-specific ZSWO record not explicitly listed for &ldquo;{answers.district}&rdquo;. Please verify your jurisdictional Zila Sainik Welfare Office through the{" "}
                      <a
                        href={evaluation.selectedState.rsb.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-brass-800 underline"
                      >
                        {evaluation.selectedState.name} State Portal
                      </a>{" "}
                      or{" "}
                      <a
                        href="https://ksb.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-brass-800 underline"
                      >
                        ksb.gov.in
                      </a>.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 3. Matched Schemes Result Cards */}
          <div className="space-y-6">
            {evaluation.matchedSchemes.map((scheme) => {
              const isVerified = scheme.status === "Verified";
              return (
                <article
                  key={scheme.id}
                  className="rounded-3xl border border-brand-200 bg-white p-6 shadow-card transition-shadow hover:shadow-lift sm:p-8"
                >
                  {/* Top Badges & Title */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          scheme.scope === "Central"
                            ? "border border-blue-200 bg-blue-50 text-blue-900"
                            : "border border-brass-300 bg-brass-50 text-brass-900"
                        }`}
                      >
                        {scheme.scope === "State" && !isVerified
                          ? "State Welfare Guidance"
                          : `${scheme.scope} Government Scheme`}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                          isVerified
                            ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border border-stone-200 bg-stone-100 text-stone-700"
                        }`}
                      >
                        {isVerified ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {scheme.status}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                      <Calendar className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                      {isVerified ? "Source checked:" : "Verification status:"} {scheme.verifiedDate}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold text-brand-950 sm:text-2xl">
                    {scheme.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {scheme.description}
                  </p>

                  {/* Preliminary Match Reason & Benefit Box */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        Benefit / Entitlement Scale
                      </span>
                      <p className="mt-1 font-serif text-base font-bold text-brass-900">
                        {scheme.benefitAmount}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                        Preliminary Relevance Note
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-amber-950">
                        {scheme.preliminaryRelevanceNote}
                      </p>
                    </div>
                  </div>

                  {/* Two-Column Breakdown: Eligibility & Documents */}
                  <div className="mt-6 grid gap-6 border-t border-brand-100 pt-5 lg:grid-cols-2">
                    <div>
                      <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-950">
                        {isVerified ? "Official Eligibility Conditions" : "Eligibility Guidance"}
                      </h4>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-ink/90">
                        {scheme.eligibilityConditions.map((cond, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                              aria-hidden="true"
                            />
                            <span>{cond}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-950">
                        {isVerified ? "Required Documents" : "Document Guidance"} ({scheme.requiredDocuments.length})
                      </h4>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-ink/90">
                        {scheme.requiredDocuments.map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-900">
                              {idx + 1}
                            </span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Application Procedure & Source Attribution */}
                  <div className="mt-6 space-y-3 border-t border-brand-100 pt-5">
                    <div>
                      <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-brand-950">
                        {isVerified ? "Official Application Procedure" : "Application Guidance"}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted">
                        {scheme.applicationProcedure}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-stone-50 px-4 py-3 text-xs text-muted">
                      <span>
                        <strong>Official Source:</strong> {scheme.sourcePublisher} (
                        <a
                          href={scheme.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-800 underline hover:text-brass-800"
                        >
                          Verify Source
                        </a>
                        )
                      </span>
                      <span>
                        <strong>Verification date:</strong> {scheme.verifiedDate}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-100 pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveDialogScheme(scheme)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-brand-900 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-brand-950 transition-colors hover:bg-brand-50"
                    >
                      <FileText className="h-4 w-4 text-brand-800" aria-hidden="true" />
                      <span>View Scheme Details</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadChecklist(scheme)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2 text-xs sm:text-sm font-bold text-brand-900 transition-colors hover:border-brass-500 hover:bg-brand-100"
                    >
                      <Download className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      <span>Download Document Checklist</span>
                    </button>

                    <a
                      href={scheme.officialApplicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-brass-300 bg-brass-50 px-4 py-2 text-xs sm:text-sm font-bold text-brass-900 no-underline transition-colors hover:bg-brass-100"
                    >
                      <span>Official Portal</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <Link
                      href={buildAssistanceHref(scheme)}
                      className="btn-glossy min-h-[46px] px-5 py-2 text-xs sm:text-sm font-bold sm:ml-auto"
                    >
                      <span>Request Assistance from ESM Helpline Polur</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4. Helpline Support Bottom CTA */}
          <div className="rounded-3xl bg-brand-900 p-8 text-white shadow-lift sm:p-10">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brass-400">
                Independent Veteran Welfare Guidance
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                Unsure Which Documents Apply to Your Service Record?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                ESM Helpline Polur can provide procedural information and help you locate official sources. Confirm requirements with your Zila Sainik Welfare Office or the relevant KSB / SPARSH authority. Do not share PINs or OTPs.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?state=${evaluation.selectedState?.slug || ""}&district=${encodeURIComponent(
                    answers.district
                  )}&scheme=${encodeURIComponent(
                    `Eligibility Check (${evaluation.supportLabel})`
                  )}&applicant=${encodeURIComponent(
                    evaluation.applicantLabel
                  )}&branch=${encodeURIComponent(
                    evaluation.branchLabel
                  )}&pension=${encodeURIComponent(evaluation.pensionLabel)}`}
                  className="btn btn-brass"
                >
                  Request Assistance
                </Link>

                {whatsappNum && (
                  <a
                    href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(
                      `Hello ESM Helpline Polur, I used the Welfare Eligibility Checker (${evaluation.applicantLabel}, ${evaluation.branchLabel}, ${evaluation.selectedState?.name}, ${evaluation.pensionLabel}, looking for ${evaluation.supportLabel}). Please guide me.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white no-underline transition-colors hover:bg-[#20ba5a]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Volunteer Desk</span>
                  </a>
                )}

                {site.contact.phone && (
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-bold text-white no-underline transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {site.contact.phone}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */
      /*             NATIVE <dialog> MODAL FOR FULL SCHEME DETAILS          */
      /* ================================================================== */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94%] max-w-3xl rounded-3xl border border-brand-200 bg-white p-0 text-ink shadow-2xl"
      >
        {activeDialogScheme && (
          <div className="flex max-h-[88vh] flex-col">
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-brand-100 bg-white px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brass-50 border border-brass-200 px-3 py-0.5 text-xs font-bold text-brass-800">
                    {activeDialogScheme.scope} Scheme
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    Source last reviewed: {activeDialogScheme.verifiedDate}
                  </span>
                </div>
                <h1
                  id={dialogTitleId}
                  className="mt-2 font-serif text-xl font-bold text-brand-950 sm:text-2xl"
                  style={{ fontSize: "clamp(1.25rem, 1.1rem + 0.8vw, 1.625rem)" }}
                >
                  {activeDialogScheme.name}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close scheme details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-950 hover:bg-brand-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
              <p className="text-sm leading-relaxed text-muted">
                {activeDialogScheme.description}
              </p>

              {/* Benefit Highlight */}
              <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Benefit / Grant Scale
                </span>
                <p className="mt-1 font-serif text-lg font-bold text-brass-900">
                  {activeDialogScheme.benefitAmount}
                </p>
              </div>

              {/* Who Can Apply & Eligibility */}
              <div className="space-y-2.5">
                <h2 className="font-serif text-lg font-bold text-brand-950">
                  Who Can Apply &amp; Eligibility Rules
                </h2>
                <p className="text-sm text-ink/90">{activeDialogScheme.whoCanApply}</p>
                <ul className="space-y-2 text-sm text-ink/90">
                  {activeDialogScheme.eligibilityConditions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Documents */}
              <div className="space-y-2.5 border-t border-brand-100 pt-5">
                <h2 className="font-serif text-lg font-bold text-brand-950">
                  Required Documents Checklist
                </h2>
                <ul className="space-y-2 text-sm text-ink/90">
                  {activeDialogScheme.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-900">
                        {i + 1}
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Procedure */}
              <div className="space-y-2 border-t border-brand-100 pt-5">
                <h2 className="font-serif text-lg font-bold text-brand-950">
                  Official Application Procedure
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  {activeDialogScheme.applicationProcedure}
                </p>
                {activeDialogScheme.notes && (
                  <p className="mt-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                    <strong>Important Note:</strong> {activeDialogScheme.notes}
                  </p>
                )}
              </div>

              {/* Source & Verification Box */}
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs text-muted space-y-1">
                <div>
                  <strong>Official Publisher:</strong> {activeDialogScheme.sourcePublisher}
                </div>
                <div>
                  <strong>Source Reference:</strong>{" "}
                  <a
                    href={activeDialogScheme.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-800 underline"
                  >
                    {activeDialogScheme.sourceUrl}
                  </a>
                </div>
                <div>
                  <strong>Source Status:</strong> {activeDialogScheme.status} (Source last reviewed:{" "}
                  {activeDialogScheme.verifiedDate})
                </div>
                <div className="pt-1 text-amber-900 font-semibold">
                  Preliminary guidance only — final verification rests with the sanctioning authority.
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 bg-brand-50/40 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadChecklist(activeDialogScheme)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-4 py-2 text-xs font-bold text-brand-950 hover:bg-brand-50"
                >
                  <Download className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                  <span>Download Checklist</span>
                </button>
                <a
                  href={activeDialogScheme.officialApplicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-brass-300 bg-brass-50 px-4 py-2 text-xs font-bold text-brass-900 no-underline hover:bg-brass-100"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={buildAssistanceHref(activeDialogScheme)}
                  className="btn-glossy min-h-[42px] px-4 py-2 text-xs font-bold"
                >
                  Request Assistance
                </Link>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="min-h-[42px] rounded-xl border border-brand-200 bg-white px-4 py-2 text-xs font-bold text-brand-950 hover:bg-brand-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
