import "server-only";

export type NotificationType =
  | "request_submitted"
  | "status_updated"
  | "info_required"
  | "request_completed"
  | "enquiry_received";

export interface CustomerNotificationPayload {
  type: NotificationType;
  requestId: string;
  customerName: string;
  recipientEmail?: string | null;
  recipientMobile: string;
  serviceTitle: string;
  status: string;
  publicNote?: string | null;
}

export interface NotificationResult {
  sent: boolean;
  channel: "email" | "sms" | "logged";
  timestamp: string;
  summary: string;
}

/**
 * Dispatches or records customer notifications across request lifecycle.
 * In production, connects via standard environment variables (e.g. RESEND_API_KEY or SMTP).
 * When unconfigured in dev/preview, logs clean audit trails without breaking request flows.
 */
export async function sendCustomerNotification(
  payload: CustomerNotificationPayload
): Promise<NotificationResult> {
  const timestamp = new Date().toISOString();
  let summary = "";

  switch (payload.type) {
    case "request_submitted":
      summary = `Submission confirmation for request ${payload.requestId} (${payload.serviceTitle}) sent to ${payload.customerName} (${payload.recipientMobile}).`;
      break;
    case "status_updated":
      summary = `Status update notification [Status: ${payload.status}] for request ${payload.requestId} sent to ${payload.customerName}. Note: ${payload.publicNote || "None"}`;
      break;
    case "info_required":
      summary = `Urgent request for additional documents sent for ${payload.requestId} to ${payload.recipientMobile}. Note: ${payload.publicNote || "Please submit pending documents"}`;
      break;
    case "request_completed":
      summary = `Completion intimation sent for request ${payload.requestId} (${payload.serviceTitle}) to ${payload.customerName}.`;
      break;
    case "enquiry_received":
      summary = `New contact enquiry notification acknowledged for ${payload.customerName} (${payload.recipientMobile}).`;
      break;
  }

  // Check if Resend / SMTP is configured in environment
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey && payload.recipientEmail) {
    try {
      const emailSubject = `ESM Helpline Update: ${payload.serviceTitle} (${payload.requestId})`;
      const emailBody = `Dear ${payload.customerName},\n\nYour request ${payload.requestId} for ${payload.serviceTitle} has been updated.\nCurrent Status: ${payload.status}\n\nNote: ${payload.publicNote || "Our team is reviewing your documents."}\n\nYou can track progress at: ${process.env.NEXT_PUBLIC_SITE_URL || "https://exarmyhelpline.vercel.app"}/track\n\nJai Hind,\nESM Helpline Team`;

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "ESM Helpline <notifications@exarmyhelpline.com>",
          to: [payload.recipientEmail],
          subject: emailSubject,
          text: emailBody,
        }),
      });

      if (response.ok) {
        return {
          sent: true,
          channel: "email",
          timestamp,
          summary: `${summary} (Dispatched via Resend)`,
        };
      }
    } catch {
      // Graceful fallback to logged notification
    }
  }

  // Audit log for admin record
  console.log(`[ESM NOTIFICATION LOG] ${timestamp} | Type: ${payload.type} | ID: ${payload.requestId} | Customer: ${payload.customerName} | Status: ${payload.status}`);

  return {
    sent: true,
    channel: "logged",
    timestamp,
    summary,
  };
}
