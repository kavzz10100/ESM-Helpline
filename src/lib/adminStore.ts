import "server-only";
import { randomInt } from "crypto";
import { getRequiredDb } from "./supabase";
import { getService } from "./services";
import { sendCustomerNotification } from "./notifications";
import { recordAuditLog } from "./auditStore";

export type RequestPriority = "low" | "normal" | "high" | "urgent";

export type RequestStatus =
  | "received"
  | "in_review"
  | "volunteer_assigned"
  | "awaiting_documents"
  | "in_progress"
  | "completed"
  | "closed";

export interface ServiceRequestRecord {
  id: string;
  request_id: string;
  service_slug: string;
  full_name: string;
  relationship: string;
  mobile: string;
  email: string | null;
  location: string | null;
  preferred_contact: string;
  preferred_language: string | null;
  message: string;
  status: RequestStatus;
  priority?: RequestPriority;
  assigned_to: string | null;
  follow_up_date?: string | null;
  follow_up_note?: string | null;
  public_note: string | null;
  internal_notes: string | null;
  consent_at: string;
  consent_version: string;
  created_at: string;
  updated_at: string;
}

function applyRequestMeta(req: ServiceRequestRecord): ServiceRequestRecord {
  return {
    ...req,
    priority: req.priority ?? "normal",
    follow_up_date: req.follow_up_date ?? null,
    follow_up_note: req.follow_up_note ?? null,
  };
}

export interface RequestHistoryRecord {
  id: string;
  request_id: string;
  previous_status: string | null;
  new_status: string;
  changed_by: string;
  note: string | null;
  created_at: string;
}

export interface ContactEnquiryRecord {
  id: string;
  enquiry_id: string;
  full_name: string;
  email: string | null;
  mobile: string;
  subject: string;
  message: string;
  status: "new" | "contacted" | "resolved" | "closed";
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminStats {
  totalRequests: number;
  received: number;
  in_review: number;
  volunteer_assigned: number;
  awaiting_documents: number;
  in_progress: number;
  completed: number;
  closed: number;
  totalEnquiries: number;
  newEnquiries: number;
}


/* -------------------------------------------------------------------------- */
/*                               ADMIN STATS                                  */
/* -------------------------------------------------------------------------- */
export async function getAdminStats(): Promise<AdminStats> {
  const db = getRequiredDb();
  const [{ data: reqs, error: requestsError }, { data: enqs, error: enquiriesError }] =
    await Promise.all([
      db.from("service_requests").select("status"),
      db.from("contact_enquiries").select("status"),
    ]);

  if (requestsError) {
    throw new Error(`Could not load request statistics: ${requestsError.message}`);
  }
  if (enquiriesError) {
    throw new Error(`Could not load enquiry statistics: ${enquiriesError.message}`);
  }

  const reqList = reqs ?? [];
  const enqList = enqs ?? [];
  return {
    totalRequests: reqList.length,
    received: reqList.filter((r) => r.status === "received").length,
    in_review: reqList.filter((r) => r.status === "in_review").length,
    volunteer_assigned: reqList.filter((r) => r.status === "volunteer_assigned").length,
    awaiting_documents: reqList.filter((r) => r.status === "awaiting_documents").length,
    in_progress: reqList.filter((r) => r.status === "in_progress").length,
    completed: reqList.filter((r) => r.status === "completed").length,
    closed: reqList.filter((r) => r.status === "closed").length,
    totalEnquiries: enqList.length,
    newEnquiries: enqList.filter((e) => e.status === "new").length,
  };
}

/* -------------------------------------------------------------------------- */
/*                         SERVICE REQUESTS MANAGEMENT                        */
/* -------------------------------------------------------------------------- */
export async function getServiceRequests(options: {
  status?: string;
  service?: string;
  priority?: string;
  assignedTo?: string;
  query?: string;
  page?: number;
  limit?: number;
}): Promise<{ requests: ServiceRequestRecord[]; total: number; page: number; totalPages: number }> {
  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(100, options.limit || 15));
  const q = options.query?.trim().toLowerCase();

  const applyMetaFilters = (list: ServiceRequestRecord[]) => {
    let items = list.map(applyRequestMeta);
    if (options.priority && options.priority !== "all") {
      items = items.filter((r) => (r.priority || "normal") === options.priority);
    }
    if (options.assignedTo && options.assignedTo !== "all") {
      if (options.assignedTo === "unassigned") {
        items = items.filter((r) => !r.assigned_to);
      } else if (options.assignedTo === "assigned") {
        items = items.filter((r) => Boolean(r.assigned_to));
      } else {
        const a = options.assignedTo.toLowerCase();
        items = items.filter((r) => (r.assigned_to || "").toLowerCase().includes(a));
      }
    }
    return items;
  };

  const db = getRequiredDb();
  let query = db.from("service_requests").select("*", { count: "exact" });
  if (options.status && options.status !== "all") {
    if (options.status === "pending") {
      query = query.in("status", ["in_review", "volunteer_assigned", "awaiting_documents"]);
    } else {
      query = query.eq("status", options.status);
    }
  }
  if (options.service && options.service !== "all") {
    query = query.eq("service_slug", options.service);
  }
  if (q) {
    query = query.or(`request_id.ilike.%${q}%,full_name.ilike.%${q}%,mobile.ilike.%${q}%,email.ilike.%${q}%,location.ilike.%${q}%`);
  }

  const { data, error } = await query.order("created_at", { ascending: false });
  if (error) {
    throw new Error(`Could not load service requests: ${error.message}`);
  }
  if (!data) {
    throw new Error("The database returned no service-request result.");
  }

  const filtered = applyMetaFilters(data as ServiceRequestRecord[]);
  const total = filtered.length;
  const start = (page - 1) * limit;
  return {
    requests: filtered.slice(start, start + limit),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getServiceRequestById(requestId: string): Promise<{
  request: ServiceRequestRecord | null;
  history: RequestHistoryRecord[];
  serviceTitle: string;
}> {
  const db = getRequiredDb();
  const { data: request, error: requestError } = await db
    .from("service_requests")
    .select("*")
    .eq("request_id", requestId)
    .maybeSingle();
  if (requestError) {
    throw new Error(`Could not load service request: ${requestError.message}`);
  }
  if (!request) {
    return { request: null, history: [], serviceTitle: "Service" };
  }

  const { data: history, error: historyError } = await db
    .from("request_status_history")
    .select("*")
    .eq("request_id", requestId)
    .order("created_at", { ascending: false });
  if (historyError) {
    throw new Error(`Could not load request history: ${historyError.message}`);
  }

  const service = getService(request.service_slug);
  return {
    request: applyRequestMeta(request as ServiceRequestRecord),
    history: (history ?? []) as RequestHistoryRecord[],
    serviceTitle: service?.title ?? request.service_slug,
  };
}

export async function updateServiceRequest(
  requestId: string,
  updates: {
    status?: ServiceRequestRecord["status"];
    priority?: RequestPriority;
    follow_up_date?: string | null;
    follow_up_note?: string | null;
    public_note?: string | null;
    internal_notes?: string | null;
    assigned_to?: string | null;
  },
  adminUser: { username: string; name: string; role?: string }
): Promise<{ success: boolean; request: ServiceRequestRecord | null; error?: string }> {
  try {
    const db = getRequiredDb();
    const { data: current, error: currentError } = await db
      .from("service_requests")
      .select("status, assigned_to, follow_up_date, public_note")
      .eq("request_id", requestId)
      .maybeSingle();
    if (currentError) {
      return { success: false, request: null, error: currentError.message };
    }
    if (!current) {
      return { success: false, request: null, error: "Request not found." };
    }

    const statusChanged = updates.status !== undefined && updates.status !== current.status;
    const assignmentChanged =
      updates.assigned_to !== undefined && updates.assigned_to !== current.assigned_to;
    const publicNoteChanged =
      updates.public_note !== undefined && updates.public_note !== current.public_note;
    const { data, error } = await db.rpc("update_service_request_with_history", {
      p_request_id: requestId,
      p_updates: updates,
      p_changed_by: adminUser.name || adminUser.username,
    });
    if (error) {
      return { success: false, request: null, error: error.message };
    }

    const updated = (Array.isArray(data) ? data[0] : data) as ServiceRequestRecord | null;
    if (!updated) {
      return { success: false, request: null, error: "The database returned no updated request." };
    }
    const followUpChanged =
      publicNoteChanged && updated.status === "awaiting_documents";

    recordAuditLog({
      category: "status_change",
      action: statusChanged ? "REQUEST_STATUS_UPDATED" : "REQUEST_CASE_UPDATED",
      actor: adminUser.name || adminUser.username,
      actorRole: adminUser.role || "admin",
      targetType: "service_request",
      targetId: requestId,
      summary: `Updated request ${requestId}: status=${updated.status}${
        updates.priority ? `, priority=${updates.priority}` : ""
      }${updates.assigned_to ? `, assigned=${updates.assigned_to}` : ""}${
        updates.follow_up_date ? `, followUp=${updates.follow_up_date}` : ""
      }`,
    });

    const svc = getService(updated.service_slug);
    const notificationBase = {
        requestId,
        customerName: updated.full_name,
        recipientEmail: updated.email,
        recipientMobile: updated.mobile,
        preferredContact: updated.preferred_contact,
        serviceTitle: svc?.title || updated.service_slug,
        status: updated.status,
        publicNote: updated.public_note,
    };

    if (statusChanged) {
      const type =
        updates.status === "completed"
          ? "request_completed"
          : updates.status === "awaiting_documents"
            ? "info_required"
            : "status_updated";
      await sendCustomerNotification({ ...notificationBase, type });
    }

    if (assignmentChanged && updated.assigned_to) {
      await sendCustomerNotification({ ...notificationBase, type: "request_assigned" });
    }

    if (
      followUpChanged &&
      !statusChanged &&
      updated.status !== "completed" &&
      updated.status !== "closed"
    ) {
      await sendCustomerNotification({ ...notificationBase, type: "follow_up_required" });
    }

    if (
      publicNoteChanged &&
      !followUpChanged &&
      !statusChanged &&
      updated.status !== "completed" &&
      updated.status !== "closed"
    ) {
      await sendCustomerNotification({ ...notificationBase, type: "status_updated" });
    }

    return { success: true, request: applyRequestMeta(updated) };
  } catch (error) {
    return {
      success: false,
      request: null,
      error: error instanceof Error ? error.message : "Could not update request.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/*                       CONTACT ENQUIRIES MANAGEMENT                         */
/* -------------------------------------------------------------------------- */
export async function getContactEnquiries(options: {
  status?: string;
  query?: string;
  page?: number;
  limit?: number;
}): Promise<{ enquiries: ContactEnquiryRecord[]; total: number; page: number; totalPages: number }> {
  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(100, options.limit || 15));
  const q = options.query?.trim().toLowerCase();

  const db = getRequiredDb();
  let query = db.from("contact_enquiries").select("*", { count: "exact" });
  if (options.status && options.status !== "all") {
    query = query.eq("status", options.status);
  }
  if (q) {
    query = query.or(`enquiry_id.ilike.%${q}%,full_name.ilike.%${q}%,mobile.ilike.%${q}%,subject.ilike.%${q}%`);
  }
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  const { data, count, error } = await query.order("created_at", { ascending: false }).range(from, to);
  if (error) {
    throw new Error(`Could not load contact enquiries: ${error.message}`);
  }
  if (!data) {
    throw new Error("The database returned no contact-enquiry result.");
  }

  return {
    enquiries: data as ContactEnquiryRecord[],
    total: count ?? data.length,
    page,
    totalPages: Math.max(1, Math.ceil((count ?? data.length) / limit)),
  };
}

export async function updateContactEnquiry(
  enquiryId: string,
  updates: {
    status?: ContactEnquiryRecord["status"];
    admin_notes?: string | null;
  }
): Promise<{ success: boolean; enquiry: ContactEnquiryRecord | null; error?: string }> {
  try {
    const db = getRequiredDb();
    const { data, error } = await db
      .from("contact_enquiries")
      .update({
        ...(updates.status ? { status: updates.status } : {}),
        ...(updates.admin_notes !== undefined ? { admin_notes: updates.admin_notes } : {}),
        updated_at: new Date().toISOString(),
      })
      .eq("enquiry_id", enquiryId)
      .select()
      .single();

    if (error) return { success: false, enquiry: null, error: error.message };
    return { success: true, enquiry: data as ContactEnquiryRecord };
  } catch (error) {
    return {
      success: false,
      enquiry: null,
      error: error instanceof Error ? error.message : "Could not update enquiry.",
    };
  }
}

export async function createContactEnquiry(data: {
  fullName: string;
  email?: string | null;
  mobile: string;
  subject: string;
  message: string;
  ipHash?: string;
}): Promise<{ success: boolean; enquiryId: string; error?: string }> {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  try {
    const db = getRequiredDb();
    for (let attempt = 0; attempt < 3; attempt++) {
      const enquiryId = "ENQ-" + Array.from({ length: 6 }, () => chars[randomInt(chars.length)]).join("");
      const { error } = await db.from("contact_enquiries").insert({
        enquiry_id: enquiryId,
        full_name: data.fullName,
        email: data.email || null,
        mobile: data.mobile,
        subject: data.subject,
        message: data.message,
        status: "new",
        ip_hash: data.ipHash || null,
      });
      if (!error) return { success: true, enquiryId };
      if (error.code !== "23505") {
        return { success: false, enquiryId: "", error: error.message };
      }
    }
    return { success: false, enquiryId: "", error: "Could not allocate a unique enquiry ID. Please retry." };
  } catch (error) {
    return {
      success: false,
      enquiryId: "",
      error: error instanceof Error ? error.message : "Could not save contact enquiry.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/*                        SERVICE REQUEST CREATION & LOOKUP                   */
/* -------------------------------------------------------------------------- */
export async function createServiceRequest(input: {
  serviceSlug: string;
  fullName: string;
  relationship: string;
  mobile: string;
  email: string | null;
  location: string | null;
  preferredContact: string;
  preferredLanguage: string | null;
  message: string;
  consentVersion: string;
  ipHash: string;
}): Promise<{ success: boolean; requestId?: string; error?: string }> {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  try {
    const db = getRequiredDb();
    for (let attempt = 0; attempt < 3; attempt++) {
      const requestId = "HLP-" + Array.from({ length: 8 }, () => chars[randomInt(chars.length)]).join("");
      const { data, error } = await db.rpc("create_service_request_with_history", {
        p_request_id: requestId,
        p_service_slug: input.serviceSlug,
        p_full_name: input.fullName,
        p_relationship: input.relationship,
        p_mobile: input.mobile,
        p_email: input.email,
        p_location: input.location,
        p_preferred_contact: input.preferredContact,
        p_preferred_language: input.preferredLanguage,
        p_message: input.message,
        p_consent_version: input.consentVersion,
        p_ip_hash: input.ipHash,
      });

      if (error?.code === "23505") continue;
      if (error) {
        return { success: false, error: `Could not persist request and status history: ${error.message}` };
      }
      const created = (Array.isArray(data) ? data[0] : data) as ServiceRequestRecord | null;
      if (!created) {
        return { success: false, error: "The database returned no saved request." };
      }

      const svc = getService(input.serviceSlug);
      try {
        await sendCustomerNotification({
          type: "request_submitted",
          requestId,
          customerName: input.fullName,
          recipientEmail: input.email,
          recipientMobile: input.mobile,
          preferredContact: input.preferredContact,
          serviceTitle: svc?.title || input.serviceSlug,
          status: "received",
        });
      } catch (notificationError) {
        console.error("Request saved but confirmation notification failed:", notificationError);
      }

      return { success: true, requestId };
    }
    return { success: false, error: "Could not allocate a unique request ID. Please retry." };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Could not save request.",
    };
  }
}

export async function getRequestByIdAndMobile(
  requestId: string,
  mobile: string
): Promise<ServiceRequestRecord | null> {
  const db = getRequiredDb();
  const { data, error } = await db
    .from("service_requests")
    .select("*")
    .eq("request_id", requestId)
    .eq("mobile", mobile)
    .maybeSingle();
  if (error) {
    throw new Error(`Could not look up request: ${error.message}`);
  }
  return data as ServiceRequestRecord | null;
}

export async function getUserRequestsByAccount(filter: {
  mobile?: string;
  email?: string;
}): Promise<ServiceRequestRecord[]> {
  const normMobile = filter.mobile ? filter.mobile.replace(/\D/g, "").slice(-10) : "";
  const normEmail = filter.email ? filter.email.trim().toLowerCase() : "";

  if (!normMobile && !normEmail) return [];

  const db = getRequiredDb();
  let query = db.from("service_requests").select("*").order("created_at", { ascending: false });
  if (normMobile && normEmail) {
    query = query.or(`mobile.eq.${normMobile},email.eq.${normEmail}`);
  } else if (normMobile) {
    query = query.eq("mobile", normMobile);
  } else if (normEmail) {
    query = query.eq("email", normEmail);
  }
  const { data, error } = await query;
  if (error) {
    throw new Error(`Could not load applicant requests: ${error.message}`);
  }
  return (data ?? []).map((request) => applyRequestMeta(request as ServiceRequestRecord));
}

/* -------------------------------------------------------------------------- */
/*                       ADMIN REPORTS & ANALYTICS                            */
/* -------------------------------------------------------------------------- */
export interface AdminReportsData {
  monthlyStats: {
    month: string;
    total: number;
    completed: number;
    inProgress: number;
    pending: number;
    completionRate: number;
  }[];
  serviceCounts: {
    serviceSlug: string;
    serviceTitle: string;
    total: number;
    completed: number;
    active: number;
  }[];
  locationBreakdown: {
    location: string;
    requests: number;
    enquiries: number;
    total: number;
  }[];
  completionSummary: {
    totalRequests: number;
    completedRequests: number;
    closedRequests: number;
    activeRequests: number;
    completionRate: number;
    urgentOrHighCount: number;
    overdueFollowUps: number;
  };
}

export async function getAdminReportsData(): Promise<AdminReportsData> {
  const db = getRequiredDb();
  const [{ data: reqData, error: requestsError }, { data: enqData, error: enquiriesError }] =
    await Promise.all([
      db.from("service_requests").select("*"),
      db.from("contact_enquiries").select("*"),
    ]);
  if (requestsError) {
    throw new Error(`Could not load report requests: ${requestsError.message}`);
  }
  if (enquiriesError) {
    throw new Error(`Could not load report enquiries: ${enquiriesError.message}`);
  }
  const allReqs = ((reqData ?? []) as ServiceRequestRecord[]).map(applyRequestMeta);
  const allEnqs = (enqData ?? []) as ContactEnquiryRecord[];

  const monthMap = new Map<
    string,
    { total: number; completed: number; inProgress: number; pending: number }
  >();
  const serviceMap = new Map<string, { total: number; completed: number; active: number }>();
  const locationMap = new Map<string, { requests: number; enquiries: number }>();

  const todayIso = new Date().toISOString().slice(0, 10);
  let urgentOrHighCount = 0;
  let overdueFollowUps = 0;

  for (const r of allReqs) {
    const month = (r.created_at || "").slice(0, 7) || "Unknown";
    const mEntry = monthMap.get(month) || { total: 0, completed: 0, inProgress: 0, pending: 0 };
    mEntry.total++;
    if (r.status === "completed") mEntry.completed++;
    else if (r.status === "in_progress") mEntry.inProgress++;
    else if (["received", "in_review", "volunteer_assigned", "awaiting_documents"].includes(r.status)) {
      mEntry.pending++;
    }
    monthMap.set(month, mEntry);

    const sEntry = serviceMap.get(r.service_slug) || { total: 0, completed: 0, active: 0 };
    sEntry.total++;
    if (r.status === "completed") sEntry.completed++;
    else if (r.status !== "closed") sEntry.active++;
    serviceMap.set(r.service_slug, sEntry);

    const loc = (r.location || "Unspecified").trim();
    const lEntry = locationMap.get(loc) || { requests: 0, enquiries: 0 };
    lEntry.requests++;
    locationMap.set(loc, lEntry);

    if (r.priority === "urgent" || r.priority === "high") urgentOrHighCount++;
    if (r.follow_up_date && r.follow_up_date < todayIso && r.status !== "completed" && r.status !== "closed") {
      overdueFollowUps++;
    }
  }

  for (const e of allEnqs) {
    const loc = "General Contact Enquiry";
    const lEntry = locationMap.get(loc) || { requests: 0, enquiries: 0 };
    lEntry.enquiries++;
    locationMap.set(loc, lEntry);
  }

  const monthlyStats = Array.from(monthMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, v]) => ({
      month,
      ...v,
      completionRate: v.total > 0 ? Math.round((v.completed / v.total) * 100) : 0,
    }));

  const serviceCounts = Array.from(serviceMap.entries())
    .map(([serviceSlug, v]) => {
      const svc = getService(serviceSlug);
      return {
        serviceSlug,
        serviceTitle: svc?.title || serviceSlug,
        ...v,
      };
    })
    .sort((a, b) => b.total - a.total);

  const locationBreakdown = Array.from(locationMap.entries())
    .map(([location, v]) => ({
      location,
      ...v,
      total: v.requests + v.enquiries,
    }))
    .sort((a, b) => b.total - a.total);

  const totalRequests = allReqs.length;
  const completedRequests = allReqs.filter((r) => r.status === "completed").length;
  const closedRequests = allReqs.filter((r) => r.status === "closed").length;
  const activeRequests = totalRequests - completedRequests - closedRequests;

  return {
    monthlyStats,
    serviceCounts,
    locationBreakdown,
    completionSummary: {
      totalRequests,
      completedRequests,
      closedRequests,
      activeRequests,
      completionRate:
        totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0,
      urgentOrHighCount,
      overdueFollowUps,
    },
  };
}
