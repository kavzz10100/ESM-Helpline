/**
 * Standardized Request Stages & Definitions for ESM Helpline
 */

export type RequestStageKey =
  | "received"
  | "in_review"
  | "volunteer_assigned"
  | "awaiting_documents"
  | "in_progress"
  | "completed"
  | "closed";

export interface StageDefinition {
  step: number;
  key: RequestStageKey;
  label: string;
  shortLabel: string;
  description: string;
  nextAction: string;
  badgeStyle: string;
}

export const REQUEST_STAGES: Record<RequestStageKey, StageDefinition> = {
  received: {
    step: 1,
    key: "received",
    label: "Request Received",
    shortLabel: "Received",
    description: "Your assistance request has been securely recorded in our system and queued for welfare desk intake.",
    nextAction: "Initial intake assessment by our veteran welfare desk within 24 hours.",
    badgeStyle: "bg-blue-100 text-blue-900 border-blue-300",
  },
  in_review: {
    step: 2,
    key: "in_review",
    label: "Under Review",
    shortLabel: "In Review",
    description: "A welfare officer is reviewing your military service details, category entitlement, and reported issue.",
    nextAction: "Verification of SPARSH / PPO / service branch requirements.",
    badgeStyle: "bg-amber-100 text-amber-900 border-amber-300",
  },
  volunteer_assigned: {
    step: 3,
    key: "volunteer_assigned",
    label: "Volunteer Assigned",
    shortLabel: "Volunteer Assigned",
    description: "An experienced veteran coordinator has been assigned to personally guide you through your case.",
    nextAction: "Assigned volunteer will connect with you via your preferred communication method.",
    badgeStyle: "bg-indigo-100 text-indigo-900 border-indigo-300",
  },
  awaiting_documents: {
    step: 4,
    key: "awaiting_documents",
    label: "Additional Information Required",
    shortLabel: "Info Required",
    description: "Specific supporting documents or clarifying details are needed before your case can proceed.",
    nextAction: "Please review the guidance note below and share requested documents or corrections.",
    badgeStyle: "bg-purple-100 text-purple-900 border-purple-300",
  },
  in_progress: {
    step: 5,
    key: "in_progress",
    label: "Guidance In Progress",
    shortLabel: "In Progress",
    description: "We are actively preparing your dossier, drafting affidavits, or guiding online portal submission.",
    nextAction: "Step-by-step portal filing, biometric capture, or Record Office postal submission.",
    badgeStyle: "bg-cyan-100 text-cyan-900 border-cyan-300",
  },
  completed: {
    step: 6,
    key: "completed",
    label: "Guidance Provided",
    shortLabel: "Guidance Provided",
    description: "All procedural guidance, document preparation, and official portal steps have been completed.",
    nextAction: "Track confirmation directly on official portals (SPARSH, Jeevan Pramaan, or ECHS).",
    badgeStyle: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  closed: {
    step: 7,
    key: "closed",
    label: "Request Closed",
    shortLabel: "Closed",
    description: "This request has concluded. If you need further help in the future, you are welcome to submit a new request.",
    nextAction: "No pending action required. Reach our helpline if you need help with a new matter.",
    badgeStyle: "bg-stone-200 text-stone-800 border-stone-300",
  },
};

export const ORDERED_STAGES: RequestStageKey[] = [
  "received",
  "in_review",
  "volunteer_assigned",
  "awaiting_documents",
  "in_progress",
  "completed",
  "closed",
];

export function getStageDetails(status: string): StageDefinition {
  if (status in REQUEST_STAGES) {
    return REQUEST_STAGES[status as RequestStageKey];
  }
  return {
    step: 1,
    key: "received",
    label: status.replace(/_/g, " ").toUpperCase(),
    shortLabel: status,
    description: "Request status updated.",
    nextAction: "Helpline volunteer will update on next action.",
    badgeStyle: "bg-stone-100 text-stone-800 border-stone-300",
  };
}
