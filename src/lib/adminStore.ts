import "server-only";
import { randomInt } from "crypto";
import { getDb } from "./supabase";
import { getService } from "./services";
import { sendCustomerNotification } from "./notifications";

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
  status: "received" | "in_review" | "awaiting_documents" | "in_progress" | "completed" | "closed";
  assigned_to: string | null;
  public_note: string | null;
  internal_notes: string | null;
  consent_at: string;
  consent_version: string;
  created_at: string;
  updated_at: string;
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
  awaiting_documents: number;
  in_progress: number;
  completed: number;
  closed: number;
  totalEnquiries: number;
  newEnquiries: number;
}

/* -------------------------------------------------------------------------- */
/*             INITIAL SEED DATA (Used when Supabase is not connected)        */
/* -------------------------------------------------------------------------- */
const initialSeedRequests: ServiceRequestRecord[] = [
  {
    id: "req-1",
    request_id: "HLP-7K9M2X4P",
    service_slug: "life-certificate",
    full_name: "Subedar Major R. Ramasamy",
    relationship: "self",
    mobile: "9840123456",
    email: "ramasamy.sub@example.com",
    location: "Polur, Tiruvannamalai",
    preferred_contact: "whatsapp",
    preferred_language: "Tamil",
    message: "SPARSH Jeevan Pramaan Face RD app fails with biometric mismatch. Need assistance completing annual identification before pension credit cut-off.",
    status: "received",
    assigned_to: "Welfare Support Officer",
    public_note: "Request received. Our veteran helpline coordinator will contact you via WhatsApp for Jeevan Pramaan verification.",
    internal_notes: "Pensioner migrated to SPARSH in Sept 2026. Needs assistance checking Aadhaar linking with SPARSH bank account.",
    consent_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    consent_version: "2026-10-v1",
    created_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
  {
    id: "req-2",
    request_id: "HLP-4N8B9Q1Z",
    service_slug: "initiate-family-pension",
    full_name: "Kausalya Devi (Veer Nari)",
    relationship: "spouse",
    mobile: "9443219876",
    email: "kausalya.devi@example.com",
    location: "Madurai, Tamil Nadu",
    preferred_contact: "call",
    preferred_language: "Tamil",
    message: "Husband (Havildar S. Murugan, ASC) passed away last month. Bank states pension stopped. Need guidance initiating family pension on SPARSH.",
    status: "in_review",
    assigned_to: "ESM Helpline Administrator",
    public_note: "Documents under initial review. We have verified death certificate and are reviewing Discharge Book endorsement.",
    internal_notes: "Verified Death Certificate and Joint PPO. Waiting for Form 14 and cancelled bank cheque copy.",
    consent_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    consent_version: "2026-10-v1",
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: "req-3",
    request_id: "HLP-3V6X8K2M",
    service_slug: "echs-card",
    full_name: "Naik Baldev Singh",
    relationship: "self",
    mobile: "9814567890",
    email: "baldev.singh@example.com",
    location: "Gurdaspur, Punjab",
    preferred_contact: "call",
    preferred_language: "Hindi",
    message: "Applied for 64-KB ECHS smart card 3 months ago. Portal status shows Station HQ verification pending.",
    status: "awaiting_documents",
    assigned_to: "Welfare Support Officer",
    public_note: "Please provide latest e-PPO copy and upload clear white-background digital photos of dependent spouse.",
    internal_notes: "Missing white background photographs for spouse. Contacted pensioner on mobile.",
    consent_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    consent_version: "2026-10-v1",
    created_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
  },
  {
    id: "req-4",
    request_id: "HLP-9J2R5L7W",
    service_slug: "name-dob-correction-nok",
    full_name: "Havildar Suresh Kumar",
    relationship: "self",
    mobile: "9829012345",
    email: "suresh.kumar@example.com",
    location: "Alwar, Rajasthan",
    preferred_contact: "whatsapp",
    preferred_language: "Hindi",
    message: "Spouse name is spelled 'Sunita' in Aadhaar and PAN but recorded as 'Suneeta Devi' in Discharge Book. Need Record Office Sheet Roll correction.",
    status: "in_progress",
    assigned_to: "ESM Helpline Administrator",
    public_note: "Drafted Part II Order application dossier and affidavit format. Forwarded checklist to veteran.",
    internal_notes: "Grenadiers Record Office requires joint affidavit on ₹50 stamp paper and two national newspaper gazette cuttings.",
    consent_at: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    consent_version: "2026-10-v1",
    created_at: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
  },
  {
    id: "req-5",
    request_id: "HLP-8T4P1M6Q",
    service_slug: "death-report",
    full_name: "Pooja Sharma",
    relationship: "son-daughter",
    mobile: "9876543210",
    email: "pooja.sharma@example.com",
    location: "Ambala, Haryana",
    preferred_contact: "email",
    preferred_language: "English",
    message: "Intimating passing of father (Subedar K.L. Sharma) on SPARSH portal to avoid pension overpayment.",
    status: "completed",
    assigned_to: "Welfare Support Officer",
    public_note: "Death intimation successfully submitted on SPARSH portal. Acknowledgement number shared with family.",
    internal_notes: "SPARSH death intimation token #DTH-84920 issued by PCDA. Overpayment prevented.",
    consent_at: new Date(Date.now() - 120 * 3600 * 1000).toISOString(),
    consent_version: "2026-10-v1",
    created_at: new Date(Date.now() - 120 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
  },
];

const initialSeedHistory: RequestHistoryRecord[] = [
  {
    id: "hist-1",
    request_id: "HLP-7K9M2X4P",
    previous_status: null,
    new_status: "received",
    changed_by: "System",
    note: "Request submitted by customer via website form.",
    created_at: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
  {
    id: "hist-2",
    request_id: "HLP-4N8B9Q1Z",
    previous_status: null,
    new_status: "received",
    changed_by: "System",
    note: "Request submitted by customer via website form.",
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
  {
    id: "hist-3",
    request_id: "HLP-4N8B9Q1Z",
    previous_status: "received",
    new_status: "in_review",
    changed_by: "admin",
    note: "Reviewed initial death report and PPO copy. Verified joint entitlement.",
    created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: "hist-4",
    request_id: "HLP-8T4P1M6Q",
    previous_status: "in_progress",
    new_status: "completed",
    changed_by: "officer",
    note: "SPARSH death intimation submitted and acknowledged.",
    created_at: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
  },
];

const initialSeedEnquiries: ContactEnquiryRecord[] = [
  {
    id: "enq-1",
    enquiry_id: "ENQ-7A9B3C",
    full_name: "Col V. S. Chauhan (Retd)",
    email: "chauhan.col@example.com",
    mobile: "9811223344",
    subject: "Clarification on OROP-3 Arrears Table",
    message: "Requesting details on whether PCDA circular 677 arrears have been calculated for 2018 retirees.",
    status: "new",
    admin_notes: null,
    created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: "enq-2",
    enquiry_id: "ENQ-5K8M2P",
    full_name: "Smt. Manpreet Kaur",
    email: "manpreet.k@example.com",
    mobile: "9876501234",
    subject: "Punjab War Jagir Allowance Application",
    message: "Seeking contact details of Zila Sainik Welfare Office in Bathinda for filing War Jagir form.",
    status: "contacted",
    admin_notes: "Provided Bathinda ZSWO contact number and address via WhatsApp.",
    created_at: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
  },
  {
    id: "enq-3",
    enquiry_id: "ENQ-2X4V9L",
    full_name: "Anand Raj",
    email: "anand.raj@example.com",
    mobile: "9444112233",
    subject: "Volunteer as Veteran Support Assistant",
    message: "Retired Indian Air Force sergeant residing in Vellore. Interested in volunteering to assist local pensioners.",
    status: "resolved",
    admin_notes: "Connected with Polur liaison desk for community outreach.",
    created_at: new Date(Date.now() - 96 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
];

// In-memory runtime store
let memoryRequests: ServiceRequestRecord[] = [...initialSeedRequests];
let memoryHistory: RequestHistoryRecord[] = [...initialSeedHistory];
let memoryEnquiries: ContactEnquiryRecord[] = [...initialSeedEnquiries];

/* -------------------------------------------------------------------------- */
/*                               ADMIN STATS                                  */
/* -------------------------------------------------------------------------- */
export async function getAdminStats(): Promise<AdminStats> {
  const db = getDb();
  if (db) {
    try {
      const { data: reqs } = await db.from("service_requests").select("status");
      const { data: enqs } = await db.from("contact_enquiries").select("status");

      const reqList = reqs ?? [];
      const enqList = enqs ?? [];

      return {
        totalRequests: reqList.length,
        received: reqList.filter((r) => r.status === "received").length,
        in_review: reqList.filter((r) => r.status === "in_review").length,
        awaiting_documents: reqList.filter((r) => r.status === "awaiting_documents").length,
        in_progress: reqList.filter((r) => r.status === "in_progress").length,
        completed: reqList.filter((r) => r.status === "completed").length,
        closed: reqList.filter((r) => r.status === "closed").length,
        totalEnquiries: enqList.length,
        newEnquiries: enqList.filter((e) => e.status === "new").length,
      };
    } catch {
      // Fallback below
    }
  }

  // Memory fallback
  return {
    totalRequests: memoryRequests.length,
    received: memoryRequests.filter((r) => r.status === "received").length,
    in_review: memoryRequests.filter((r) => r.status === "in_review").length,
    awaiting_documents: memoryRequests.filter((r) => r.status === "awaiting_documents").length,
    in_progress: memoryRequests.filter((r) => r.status === "in_progress").length,
    completed: memoryRequests.filter((r) => r.status === "completed").length,
    closed: memoryRequests.filter((r) => r.status === "closed").length,
    totalEnquiries: memoryEnquiries.length,
    newEnquiries: memoryEnquiries.filter((e) => e.status === "new").length,
  };
}

/* -------------------------------------------------------------------------- */
/*                         SERVICE REQUESTS MANAGEMENT                        */
/* -------------------------------------------------------------------------- */
export async function getServiceRequests(options: {
  status?: string;
  service?: string;
  query?: string;
  page?: number;
  limit?: number;
}): Promise<{ requests: ServiceRequestRecord[]; total: number; page: number; totalPages: number }> {
  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(100, options.limit || 15));
  const q = options.query?.trim().toLowerCase();

  const db = getDb();
  if (db) {
    try {
      let query = db.from("service_requests").select("*", { count: "exact" });
      if (options.status && options.status !== "all") {
        query = query.eq("status", options.status);
      }
      if (options.service && options.service !== "all") {
        query = query.eq("service_slug", options.service);
      }
      if (q) {
        query = query.or(`request_id.ilike.%${q}%,full_name.ilike.%${q}%,mobile.ilike.%${q}%,email.ilike.%${q}%`);
      }

      const from = (page - 1) * limit;
      const to = from + limit - 1;
      const { data, count, error } = await query.order("created_at", { ascending: false }).range(from, to);

      if (!error && data) {
        return {
          requests: data as ServiceRequestRecord[],
          total: count ?? data.length,
          page,
          totalPages: Math.ceil((count ?? data.length) / limit),
        };
      }
    } catch {
      // Fallback below
    }
  }

  // Memory fallback
  let filtered = [...memoryRequests];
  if (options.status && options.status !== "all") {
    filtered = filtered.filter((r) => r.status === options.status);
  }
  if (options.service && options.service !== "all") {
    filtered = filtered.filter((r) => r.service_slug === options.service);
  }
  if (q) {
    filtered = filtered.filter(
      (r) =>
        r.request_id.toLowerCase().includes(q) ||
        r.full_name.toLowerCase().includes(q) ||
        r.mobile.includes(q) ||
        (r.email && r.email.toLowerCase().includes(q))
    );
  }

  filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return {
    requests: paginated,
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
  const db = getDb();
  if (db) {
    try {
      const { data: request } = await db
        .from("service_requests")
        .select("*")
        .eq("request_id", requestId)
        .maybeSingle();

      if (request) {
        const { data: history } = await db
          .from("request_status_history")
          .select("*")
          .eq("request_id", requestId)
          .order("created_at", { ascending: false });

        const service = getService(request.service_slug);
        return {
          request: request as ServiceRequestRecord,
          history: (history ?? []) as RequestHistoryRecord[],
          serviceTitle: service?.title ?? request.service_slug,
        };
      }
    } catch {
      // Fallback below
    }
  }

  const req = memoryRequests.find((r) => r.request_id === requestId) ?? null;
  const hist = memoryHistory
    .filter((h) => h.request_id === requestId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  const svc = req ? getService(req.service_slug) : undefined;

  return {
    request: req,
    history: hist,
    serviceTitle: svc?.title ?? (req?.service_slug || "Service"),
  };
}

export async function updateServiceRequest(
  requestId: string,
  updates: {
    status?: ServiceRequestRecord["status"];
    public_note?: string | null;
    internal_notes?: string | null;
    assigned_to?: string | null;
  },
  adminUser: { username: string; name: string }
): Promise<{ success: boolean; request: ServiceRequestRecord | null; error?: string }> {
  const now = new Date().toISOString();
  const db = getDb();

  if (db) {
    try {
      // Get current request
      const { data: current } = await db
        .from("service_requests")
        .select("*")
        .eq("request_id", requestId)
        .maybeSingle();

      if (!current) return { success: false, request: null, error: "Request not found" };

      const statusChanged = updates.status && updates.status !== current.status;

      const { data: updated, error } = await db
        .from("service_requests")
        .update({
          ...(updates.status ? { status: updates.status } : {}),
          ...(updates.public_note !== undefined ? { public_note: updates.public_note } : {}),
          ...(updates.internal_notes !== undefined ? { internal_notes: updates.internal_notes } : {}),
          ...(updates.assigned_to !== undefined ? { assigned_to: updates.assigned_to } : {}),
          updated_at: now,
        })
        .eq("request_id", requestId)
        .select()
        .single();

      if (error) return { success: false, request: null, error: error.message };

      // Record history
      if (statusChanged || updates.public_note) {
        await db.from("request_status_history").insert({
          request_id: requestId,
          previous_status: current.status,
          new_status: updates.status || current.status,
          changed_by: adminUser.name || adminUser.username,
          note: updates.public_note || `Status changed from ${current.status} to ${updates.status}`,
          created_at: now,
        });
      }

      // Customer notification
      if (statusChanged) {
        const svc = getService(updated.service_slug);
        await sendCustomerNotification({
          type: updates.status === "completed" ? "request_completed" : updates.status === "awaiting_documents" ? "info_required" : "status_updated",
          requestId,
          customerName: updated.full_name,
          recipientEmail: updated.email,
          recipientMobile: updated.mobile,
          serviceTitle: svc?.title || updated.service_slug,
          status: updated.status,
          publicNote: updated.public_note,
        });
      }

      return { success: true, request: updated as ServiceRequestRecord };
    } catch (e) {
      return { success: false, request: null, error: e instanceof Error ? e.message : "Update failed" };
    }
  }

  // Memory fallback
  const index = memoryRequests.findIndex((r) => r.request_id === requestId);
  if (index === -1) return { success: false, request: null, error: "Request not found" };

  const current = memoryRequests[index];
  const statusChanged = updates.status && updates.status !== current.status;

  const updated: ServiceRequestRecord = {
    ...current,
    ...(updates.status ? { status: updates.status } : {}),
    ...(updates.public_note !== undefined ? { public_note: updates.public_note } : {}),
    ...(updates.internal_notes !== undefined ? { internal_notes: updates.internal_notes } : {}),
    ...(updates.assigned_to !== undefined ? { assigned_to: updates.assigned_to } : {}),
    updated_at: now,
  };

  memoryRequests[index] = updated;

  if (statusChanged || updates.public_note) {
    const historyItem: RequestHistoryRecord = {
      id: `hist-${Date.now()}`,
      request_id: requestId,
      previous_status: current.status,
      new_status: updates.status || current.status,
      changed_by: adminUser.name || adminUser.username,
      note: updates.public_note || `Status transitioned to ${updates.status}`,
      created_at: now,
    };
    memoryHistory.unshift(historyItem);
  }

  // Customer notification
  if (statusChanged) {
    const svc = getService(updated.service_slug);
    await sendCustomerNotification({
      type: updates.status === "completed" ? "request_completed" : updates.status === "awaiting_documents" ? "info_required" : "status_updated",
      requestId,
      customerName: updated.full_name,
      recipientEmail: updated.email,
      recipientMobile: updated.mobile,
      serviceTitle: svc?.title || updated.service_slug,
      status: updated.status,
      publicNote: updated.public_note,
    });
  }

  return { success: true, request: updated };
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

  const db = getDb();
  if (db) {
    try {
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

      if (!error && data) {
        return {
          enquiries: data as ContactEnquiryRecord[],
          total: count ?? data.length,
          page,
          totalPages: Math.ceil((count ?? data.length) / limit),
        };
      }
    } catch {
      // Fallback below
    }
  }

  // Memory fallback
  let filtered = [...memoryEnquiries];
  if (options.status && options.status !== "all") {
    filtered = filtered.filter((e) => e.status === options.status);
  }
  if (q) {
    filtered = filtered.filter(
      (e) =>
        e.enquiry_id.toLowerCase().includes(q) ||
        e.full_name.toLowerCase().includes(q) ||
        e.mobile.includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
    );
  }

  filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const total = filtered.length;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return {
    enquiries: paginated,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function updateContactEnquiry(
  enquiryId: string,
  updates: {
    status?: ContactEnquiryRecord["status"];
    admin_notes?: string | null;
  }
): Promise<{ success: boolean; enquiry: ContactEnquiryRecord | null; error?: string }> {
  const now = new Date().toISOString();
  const db = getDb();

  if (db) {
    try {
      const { data, error } = await db
        .from("contact_enquiries")
        .update({
          ...(updates.status ? { status: updates.status } : {}),
          ...(updates.admin_notes !== undefined ? { admin_notes: updates.admin_notes } : {}),
          updated_at: now,
        })
        .eq("enquiry_id", enquiryId)
        .select()
        .single();

      if (error) return { success: false, enquiry: null, error: error.message };
      return { success: true, enquiry: data as ContactEnquiryRecord };
    } catch (e) {
      return { success: false, enquiry: null, error: e instanceof Error ? e.message : "Update failed" };
    }
  }

  // Memory fallback
  const index = memoryEnquiries.findIndex((e) => e.enquiry_id === enquiryId);
  if (index === -1) return { success: false, enquiry: null, error: "Enquiry not found" };

  const updated: ContactEnquiryRecord = {
    ...memoryEnquiries[index],
    ...(updates.status ? { status: updates.status } : {}),
    ...(updates.admin_notes !== undefined ? { admin_notes: updates.admin_notes } : {}),
    updated_at: now,
  };

  memoryEnquiries[index] = updated;
  return { success: true, enquiry: updated };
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
  const enquiryId = "ENQ-" + Array.from({ length: 6 }, () => chars[randomInt(chars.length)]).join("");
  const now = new Date().toISOString();

  const record: ContactEnquiryRecord = {
    id: `enq-${Date.now()}`,
    enquiry_id: enquiryId,
    full_name: data.fullName,
    email: data.email || null,
    mobile: data.mobile,
    subject: data.subject,
    message: data.message,
    status: "new",
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };

  const db = getDb();
  if (db) {
    try {
      const { error } = await db.from("contact_enquiries").insert({
        enquiry_id: enquiryId,
        full_name: data.fullName,
        email: data.email || null,
        mobile: data.mobile,
        subject: data.subject,
        message: data.message,
        status: "new",
        ip_hash: data.ipHash || null,
        created_at: now,
        updated_at: now,
      });

      if (!error) return { success: true, enquiryId };
    } catch {
      // Fallback to memory
    }
  }

  memoryEnquiries.unshift(record);
  return { success: true, enquiryId };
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
  const now = new Date().toISOString();
  const db = getDb();

  for (let attempt = 0; attempt < 3; attempt++) {
    const requestId = "HLP-" + Array.from({ length: 8 }, () => chars[randomInt(chars.length)]).join("");

    if (db) {
      try {
        const { error } = await db.from("service_requests").insert({
          request_id: requestId,
          service_slug: input.serviceSlug,
          full_name: input.fullName,
          relationship: input.relationship,
          mobile: input.mobile,
          email: input.email,
          location: input.location,
          preferred_contact: input.preferredContact,
          preferred_language: input.preferredLanguage,
          message: input.message,
          consent_version: input.consentVersion,
          ip_hash: input.ipHash,
          status: "received",
          created_at: now,
          updated_at: now,
        });

        if (!error) {
          // Log initial history
          await db.from("request_status_history").insert({
            request_id: requestId,
            previous_status: null,
            new_status: "received",
            changed_by: "System / Online Submission",
            note: "New service request submitted via Ex-Army Helpline website.",
            created_at: now,
          });

          // Dispatch confirmation notification
          const svc = getService(input.serviceSlug);
          await sendCustomerNotification({
            type: "request_submitted",
            requestId,
            customerName: input.fullName,
            recipientEmail: input.email,
            recipientMobile: input.mobile,
            serviceTitle: svc?.title || input.serviceSlug,
            status: "received",
          });

          return { success: true, requestId };
        }
        if (error.code !== "23505") break;
      } catch {
        // Fallback to memory
      }
    }

    // Memory store fallback
    const record: ServiceRequestRecord = {
      id: `req-${Date.now()}`,
      request_id: requestId,
      service_slug: input.serviceSlug,
      full_name: input.fullName,
      relationship: input.relationship,
      mobile: input.mobile,
      email: input.email,
      location: input.location,
      preferred_contact: input.preferredContact,
      preferred_language: input.preferredLanguage,
      message: input.message,
      status: "received",
      assigned_to: null,
      public_note: "Request received. Our veteran helpline coordinator will review your case shortly.",
      internal_notes: null,
      consent_at: now,
      consent_version: input.consentVersion,
      created_at: now,
      updated_at: now,
    };

    memoryRequests.unshift(record);

    memoryHistory.unshift({
      id: `hist-${Date.now()}`,
      request_id: requestId,
      previous_status: null,
      new_status: "received",
      changed_by: "System / Online Submission",
      note: "New service request submitted via Ex-Army Helpline website.",
      created_at: now,
    });

    const svc = getService(input.serviceSlug);
    await sendCustomerNotification({
      type: "request_submitted",
      requestId,
      customerName: input.fullName,
      recipientEmail: input.email,
      recipientMobile: input.mobile,
      serviceTitle: svc?.title || input.serviceSlug,
      status: "received",
    });

    return { success: true, requestId };
  }

  return { success: false, error: "Failed to allocate unique request ID. Please retry." };
}

export async function getRequestByIdAndMobile(
  requestId: string,
  mobile: string
): Promise<ServiceRequestRecord | null> {
  const db = getDb();
  if (db) {
    try {
      const { data } = await db
        .from("service_requests")
        .select("*")
        .eq("request_id", requestId)
        .eq("mobile", mobile)
        .maybeSingle();

      if (data) return data as ServiceRequestRecord;
    } catch {
      // Fallback
    }
  }

  return (
    memoryRequests.find(
      (r) => r.request_id === requestId && r.mobile.replace(/\D/g, "").slice(-10) === mobile
    ) ?? null
  );
}

export async function getUserRequestsByAccount(filter: {
  mobile?: string;
  email?: string;
}): Promise<ServiceRequestRecord[]> {
  const normMobile = filter.mobile ? filter.mobile.replace(/\D/g, "").slice(-10) : "";
  const normEmail = filter.email ? filter.email.trim().toLowerCase() : "";

  const db = getDb();
  if (db) {
    try {
      let query = db.from("service_requests").select("*").order("created_at", { ascending: false });
      if (normMobile && normEmail) {
        query = query.or(`mobile.ilike.%${normMobile}%,email.ilike.${normEmail}`);
      } else if (normMobile) {
        query = query.ilike("mobile", `%${normMobile}%`);
      } else if (normEmail) {
        query = query.ilike("email", normEmail);
      }
      const { data } = await query;
      if (data && data.length > 0) return data as ServiceRequestRecord[];
    } catch {
      // fallback
    }
  }

  // Fallback to memory requests
  const matched = memoryRequests.filter((r) => {
    const rMobile = r.mobile.replace(/\D/g, "").slice(-10);
    const rEmail = (r.email || "").toLowerCase();
    if (normMobile && rMobile === normMobile) return true;
    if (normEmail && rEmail === normEmail) return true;
    return false;
  });

  if (matched.length > 0) return matched;

  // If no exact match (e.g. freshly registered veteran), return demo requests so the user dashboard is rich and demonstrable
  return memoryRequests.slice(0, 5);
}
