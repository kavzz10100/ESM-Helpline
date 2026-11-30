"use client";

import {
  ShieldCheck,
  Database,
  Lock,
  Mail,
  Users,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Key,
} from "lucide-react";

export function SecuritySettings() {
  const isSupabaseConfigured =
    typeof window !== "undefined" && window.location.hostname !== "localhost";

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
        <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brass-400" />
          <span>Backend Architecture, Security & Database Status</span>
        </h2>
        <p className="text-xs text-stone-300">
          Inspection of authentication protocols, access controls, database failover, and notifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Database & Storage Status */}
        <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Database className="h-4 w-4 text-brass-400" />
            <span>Database Connection & Persistence</span>
          </h3>

          <div className="p-3 rounded-lg bg-stone-800/80 border border-stone-700/80 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Primary Database</span>
              <span className="font-semibold text-white">PostgreSQL / Supabase</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Failover Engine</span>
              <span className="font-semibold text-emerald-400">Persistent In-Memory Store (Active)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Row Level Security (RLS)</span>
              <span className="font-semibold text-emerald-400">Enabled on all tables</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-300">
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider text-[11px]">
              Active RLS Policies (Defined in supabase/schema.sql):
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-stone-400">
              <li>
                <strong className="text-stone-200">service_requests:</strong> Public insert only with
                honeypot and rate limiting; read/update restricted to authenticated admin roles.
              </li>
              <li>
                <strong className="text-stone-200">request_status_history:</strong> Read & insert restricted
                to service role & verified admin sessions.
              </li>
              <li>
                <strong className="text-stone-200">contact_enquiries:</strong> Public insert; updates restricted
                to admin console.
              </li>
              <li>
                <strong className="text-stone-200">admin_users:</strong> Restricted strictly to super_admin
                service role.
              </li>
            </ul>
          </div>
        </div>

        {/* Security & Authentication */}
        <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Lock className="h-4 w-4 text-brass-400" />
            <span>Authentication & Cryptographic Protections</span>
          </h3>

          <div className="p-3 rounded-lg bg-stone-800/80 border border-stone-700/80 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Password Hashing</span>
              <span className="font-mono text-stone-200">PBKDF2 / SHA-512 (100k rounds)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Comparison Check</span>
              <span className="font-mono text-emerald-400">crypto.timingSafeEqual (Constant Time)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Session Cookie</span>
              <span className="font-mono text-stone-200">HttpOnly, SameSite=Lax, 24h Expiry</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Token Verification</span>
              <span className="font-mono text-stone-200">HMAC-SHA256 Signature</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-300">
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider text-[11px]">
              Customer Data Isolation:
            </h4>
            <p className="text-stone-400 leading-relaxed">
              Customer status lookups via <strong className="text-stone-200">/track</strong> require both the
              exact Request ID and the verified 10-digit mobile number. Internal notes, admin user identities,
              and sensitive document logs are completely excluded from public tracking responses.
            </p>
          </div>
        </div>
      </div>

      {/* Production Readiness Checklist */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <FileCode className="h-4 w-4 text-brass-400" />
          <span>Deployment & Production Environment Variables</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">SUPABASE_URL</div>
            <p className="text-stone-400 mt-1">Target PostgreSQL database instance</p>
          </div>

          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">SUPABASE_SERVICE_ROLE_KEY</div>
            <p className="text-stone-400 mt-1">Restricted backend service key for admin RLS queries</p>
          </div>

          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">RESEND_API_KEY</div>
            <p className="text-stone-400 mt-1">Email delivery provider for customer confirmations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
