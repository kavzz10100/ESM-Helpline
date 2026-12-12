/**
 * Standardized Request Stages & Definitions for ESM Helpline Polur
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
    description: "Your assistance request has been recorded and is awaiting review.",
    nextAction: "Review the request status for updates. Response times are not guaranteed.",
    badgeStyle: "bg-blue-100 text-blue-900 border-blue-300",
  },
  in_review: {
    step: 2,
    key: "in_review",
    label: "Under Review",
    shortLabel: "In Review",
    description: "Your request is being reviewed based on the assistance requested and information submitted.",
    nextAction: "Check the status for any update or request for further information.",
    badgeStyle: "bg-amber-100 text-amber-900 border-amber-300",
  },
  volunteer_assigned: {
    step: 3,
    key: "volunteer_assigned",
    label: "Volunteer Assigned",
    shortLabel: "Volunteer Assigned",
    description: "An ESM Helpline Polur team member has been assigned to assist with your request. ESM Helpline Polur is independent and is not a government department.",
    nextAction: "Response timing may vary. Official authorities make all application decisions.",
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
    description: "Assistance for your request is in progress. Official authorities determine application outcomes.",
    nextAction: "Check the status for updates or any further information requested.",
    badgeStyle: "bg-cyan-100 text-cyan-900 border-cyan-300",
  },
  completed: {
    step: 6,
    key: "completed",
    label: "Guidance Provided",
    shortLabel: "Guidance Provided",
    description: "The assistance recorded for this request has been marked complete. This does not indicate an official application decision.",
    nextAction: "For application decisions or processing status, check the relevant official portal.",
    badgeStyle: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  closed: {
    step: 7,
    key: "closed",
    label: "Request Closed",
    shortLabel: "Closed",
    description: "This request has concluded. You can submit a new request if you need assistance with another matter.",
    nextAction: "No further action is recorded for this request.",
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
    nextAction: "Check the request status for updates or contact us if you need clarification.",
    badgeStyle: "bg-stone-100 text-stone-800 border-stone-300",
  };
}
