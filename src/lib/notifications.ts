import "server-only";

export type NotificationType =
  | "request_submitted"
  | "request_assigned"
  | "status_updated"
  | "info_required"
  | "follow_up_required"
  | "request_completed"
  | "enquiry_received";

export interface CustomerNotificationPayload {
  type: NotificationType;
  requestId: string;
  customerName: string;
  recipientEmail?: string | null;
  recipientMobile: string;
  preferredContact?: string;
  serviceTitle: string;
  status: string;
  publicNote?: string | null;
}

export interface NotificationResult {
  deliveredTo: Array<"applicant" | "admin">;
  channel: "email" | "not_configured" | "failed";
  timestamp: string;
}

function getEmailContent(payload: CustomerNotificationPayload) {
  const service = payload.serviceTitle;
  const trackingUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://esm-helpline-portal.vercel.app"}/track`;
  const note = payload.publicNote;

  switch (payload.type) {
    case "request_submitted":
      return {
        subject: `Request received: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nWe have received your request for ${service}.\nRequest ID: ${payload.requestId}\nStatus: Received\n\nYou can check its progress at ${trackingUrl} using your Request ID and registered mobile number.\n\nESM Helpline Polur`,
      };
    case "request_assigned":
      return {
        subject: `Coordinator assigned: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nA coordinator has been assigned to your ${service} request (${payload.requestId}).\nStatus: ${payload.status}\n\nTrack progress at ${trackingUrl}.\n\nESM Helpline Polur`,
      };
    case "info_required":
    case "follow_up_required":
      return {
        subject: `Follow-up required: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nYour ${service} request (${payload.requestId}) needs follow-up.\n${note ? `Guidance: ${note}\n` : ""}\nTrack progress at ${trackingUrl}.\n\nESM Helpline Polur`,
      };
    case "request_completed":
      return {
        subject: `Request completed: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nYour ${service} request (${payload.requestId}) has been marked complete.\n${note ? `Update: ${note}\n` : ""}\nTrack progress at ${trackingUrl}.\n\nESM Helpline Polur`,
      };
    case "enquiry_received":
      return {
        subject: `Enquiry received: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nWe have received your enquiry (${payload.requestId}). Our team will review it.\n\nESM Helpline Polur`,
      };
    case "status_updated":
      return {
        subject: `Request update: ${payload.requestId}`,
        text: `Dear ${payload.customerName},\n\nYour ${service} request (${payload.requestId}) has been updated.\nStatus: ${payload.status}\n${note ? `Update: ${note}\n` : ""}\nTrack progress at ${trackingUrl}.\n\nESM Helpline Polur`,
      };
  }
}

async function sendEmail(
  to: string,
  content: { subject: string; text: string },
  payload: CustomerNotificationPayload
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], ...content }),
    });
    if (!response.ok) {
      console.error("Email notification provider rejected a message:", {
        requestId: payload.requestId,
        type: payload.type,
        status: response.status,
      });
    }
    return response.ok;
  } catch {
    console.error("Email notification provider could not be reached:", {
      requestId: payload.requestId,
      type: payload.type,
    });
    return false;
  }
}

export async function sendCustomerNotification(
  payload: CustomerNotificationPayload
): Promise<NotificationResult> {
  const timestamp = new Date().toISOString();
  const content = getEmailContent(payload);
  const deliveredTo: NotificationResult["deliveredTo"] = [];
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  const hasEmailProvider = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);

  if (
    payload.recipientEmail &&
    payload.preferredContact === "email" &&
    hasEmailProvider
  ) {
    if (await sendEmail(payload.recipientEmail, content, payload)) {
      deliveredTo.push("applicant");
    }
  }

  if (
    (payload.type === "request_submitted" || payload.type === "enquiry_received") &&
    adminEmail &&
    hasEmailProvider
  ) {
    const staffContent = {
      subject: `New ${payload.type === "request_submitted" ? "assistance request" : "contact enquiry"}: ${payload.requestId}`,
      text: `A new ${payload.type === "request_submitted" ? "assistance request" : "contact enquiry"} was received.\nReference: ${payload.requestId}\nService: ${payload.serviceTitle}\n\nReview it in the ESM Helpline Polur admin console.`,
    };
    if (await sendEmail(adminEmail, staffContent, payload)) {
      deliveredTo.push("admin");
    }
  }

  return {
    deliveredTo,
    channel: deliveredTo.length > 0 ? "email" : hasEmailProvider ? "failed" : "not_configured",
    timestamp,
  };
}
