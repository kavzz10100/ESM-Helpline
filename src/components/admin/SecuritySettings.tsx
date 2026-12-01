"use client";

import {
  ShieldCheck,
  Database,
  Lock,
  FileCode,
  Activity,
} from "lucide-react";

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
        <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-brass-400" aria-hidden="true" />
          <span>Backend Architecture, Security &amp; Database Status</span>
        </h2>
        <p className="text-xs text-stone-300">
          Inspection of role-based access control, rate limiting, audit logging, cryptographic
          session protection, and environment configuration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Database & Storage Status */}
        <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Database className="h-4 w-4 text-brass-400" aria-hidden="true" />
            <span>Database Connection &amp; Persistence</span>
          </h3>

          <div className="p-3 rounded-lg bg-stone-800/80 border border-stone-700/80 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Primary Database</span>
              <span className="font-semibold text-white">PostgreSQL / Supabase</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Failover &amp; CMS Store</span>
              <span className="font-semibold text-emerald-400">JSON Overrides + Memory Store</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Row Level Security (RLS)</span>
              <span className="font-semibold text-emerald-400">Enabled on all tables</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Audit Trail</span>
              <span className="font-semibold text-emerald-400">Active (data/audit-logs.json)</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-300">
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider text-[11px]">
              Server-Side RBAC &amp; Access Controls:
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-stone-400">
              <li>
                <strong className="text-stone-200">super_admin / admin:</strong> Full operational
                triage, reports, audit logs, CMS publishing, and record deletion.
              </li>
              <li>
                <strong className="text-stone-200">officer:</strong> Service request triage,
                priority &amp; follow-up updates, enquiry resolution, reports &amp; audit log reads.
              </li>
              <li>
                <strong className="text-stone-200">user (Veteran Portal):</strong> Strict session
                isolation via <code className="text-stone-200">/api/user/requests</code> (no cross-user
                fallback leakage, internal notes stripped).
              </li>
            </ul>
          </div>
        </div>

        {/* Security & Authentication */}
        <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Lock className="h-4 w-4 text-brass-400" aria-hidden="true" />
            <span>Authentication &amp; Abuse Protection</span>
          </h3>

          <div className="p-3 rounded-lg bg-stone-800/80 border border-stone-700/80 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Password Hashing</span>
              <span className="font-mono text-stone-200">PBKDF2 / SHA-512 (100k rounds)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Token Verification</span>
              <span className="font-mono text-emerald-400">HMAC-SHA256 + timingSafeEqual</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Session Cookie</span>
              <span className="font-mono text-stone-200">HttpOnly, SameSite=Lax, Secure in Prod</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Sliding-Window Rate Limiting</span>
              <span className="font-mono text-emerald-400">Active on Login, OTP, Submit &amp; Track</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-300">
            <h4 className="font-semibold text-stone-200 uppercase tracking-wider text-[11px]">
              Sensitive Data Minimization:
            </h4>
            <p className="text-stone-400 leading-relaxed">
              Status lookups via <strong className="text-stone-200">/track</strong> require both
              Request ID and matching 10-digit mobile number and return only applicant-safe fields.
              Internal notes, IP hashes, and staff credentials are excluded from public and veteran
              portal responses. Production OTP endpoints never expose debug codes.
            </p>
          </div>
        </div>
      </div>

      {/* Production Environment Variables */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <FileCode className="h-4 w-4 text-brass-400" aria-hidden="true" />
          <span>Production Environment Variables</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">SUPABASE_URL / SERVICE_ROLE_KEY</div>
            <p className="text-stone-400 mt-1">Server-side database persistence &amp; RLS bypass</p>
          </div>

          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">ADMIN_SESSION_SECRET / USER_SESSION_SECRET</div>
            <p className="text-stone-400 mt-1">Dedicated HMAC signing secrets for session cookies</p>
          </div>

          <div className="p-3 rounded-lg bg-stone-800 border border-stone-700">
            <div className="font-mono font-semibold text-brass-300">NEXT_PUBLIC_GA_MEASUREMENT_ID</div>
            <p className="text-stone-400 mt-1">Optional Google Analytics 4 ID (inactive unless set)</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-stone-400 pt-1">
          <Activity className="h-3.5 w-3.5 text-brass-400" aria-hidden="true" />
          <span>
            Security headers (<code className="text-stone-200">X-Frame-Options: DENY</code>,{" "}
            <code className="text-stone-200">X-Content-Type-Options: nosniff</code>,{" "}
            <code className="text-stone-200">Referrer-Policy</code>) are enforced in{" "}
            <code className="text-stone-200">next.config.ts</code>.
          </span>
        </div>
      </div>
    </div>
  );
}
