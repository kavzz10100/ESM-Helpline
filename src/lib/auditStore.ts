import "server-only";
import fs from "fs";
import path from "path";

export type AuditCategory =
  | "admin_action"
  | "status_change"
  | "content_update"
  | "security";

export interface AuditLogRecord {
  id: string;
  category: AuditCategory;
  action: string;
  actor: string;
  actorRole: string;
  targetType: string;
  targetId: string;
  summary: string;
  details?: Record<string, string | number | boolean | null | undefined>;
  createdAt: string;
}

const AUDIT_LOG_FILE = path.join(process.cwd(), "data", "audit-logs.json");
const MAX_AUDIT_LOGS = 1000;

const defaultSeedLogs: AuditLogRecord[] = [
  {
    id: "aud-seed-1",
    category: "admin_action",
    action: "SYSTEM_BASELINE_INITIALIZED",
    actor: "system",
    actorRole: "system",
    targetType: "console",
    targetId: "esm-admin",
    summary: "Admin operations console and audit logging subsystem initialized.",
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
  },
  {
    id: "aud-seed-2",
    category: "status_change",
    action: "REQUEST_STATUS_UPDATED",
    actor: "Welfare Support Officer",
    actorRole: "officer",
    targetType: "service_request",
    targetId: "HLP-5P8N3B2Q",
    summary: "Assigned case HLP-5P8N3B2Q and transitioned status to awaiting_documents.",
    createdAt: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
  },
  {
    id: "aud-seed-3",
    category: "content_update",
    action: "WELFARE_UPDATES_VERIFIED",
    actor: "ESM Helpline Administrator",
    actorRole: "super_admin",
    targetType: "welfare_update",
    targetId: "upd-sparsh-dlc-submission",
    summary: "Verified SPARSH Annual Digital Life Certificate advisory against official portal.",
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
  },
];

let cache: AuditLogRecord[] | null = null;

function loadLogs(): AuditLogRecord[] {
  if (cache !== null) return cache;
  try {
    if (fs.existsSync(AUDIT_LOG_FILE)) {
      const raw = fs.readFileSync(AUDIT_LOG_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        cache = parsed;
        return cache;
      }
    }
  } catch (err) {
    console.error("Failed to load audit logs:", err);
  }
  cache = [...defaultSeedLogs];
  return cache;
}

function saveLogs(logs: AuditLogRecord[]) {
  cache = logs.slice(0, MAX_AUDIT_LOGS);
  try {
    const dir = path.dirname(AUDIT_LOG_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(AUDIT_LOG_FILE, JSON.stringify(cache, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save audit logs:", err);
  }
}

export function recordAuditLog(
  entry: Omit<AuditLogRecord, "id" | "createdAt">
): AuditLogRecord {
  const logs = loadLogs();
  const record: AuditLogRecord = {
    ...entry,
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  saveLogs([record, ...logs]);
  return record;
}

export function getAuditLogs(options?: {
  category?: AuditCategory | "all";
  query?: string;
  limit?: number;
}): AuditLogRecord[] {
  const logs = loadLogs();
  const q = options?.query?.trim().toLowerCase();
  const filtered = logs.filter((log) => {
    if (options?.category && options.category !== "all" && log.category !== options.category) {
      return false;
    }
    if (!q) return true;
    return (
      log.action.toLowerCase().includes(q) ||
      log.actor.toLowerCase().includes(q) ||
      log.targetId.toLowerCase().includes(q) ||
      log.summary.toLowerCase().includes(q)
    );
  });
  const limit = Math.max(1, Math.min(200, options?.limit || 100));
  return filtered.slice(0, limit);
}
