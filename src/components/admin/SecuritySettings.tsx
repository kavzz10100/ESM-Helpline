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
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
        <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
          <span>Backend Architecture, Security &amp; Database Status</span>
        </h2>
        <p className="text-xs text-[#64748B]">
          Inspection of role-based access control, rate limiting, audit logging, cryptographic
          session protection, and environment configuration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Database & Storage Status */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#202938] flex items-center gap-2">
            <Database className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>Database Connection &amp; Persistence</span>
          </h3>

          <div className="p-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Primary Database</span>
              <span className="font-semibold text-[#202938]">PostgreSQL / Supabase</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Request fallback</span>
              <span className="font-semibold text-[#202938]">Disabled; Supabase required</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Row Level Security (RLS)</span>
              <span className="font-semibold text-[#202938]">Enabled on request, history, contact and admin tables</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Audit Trail</span>
              <span className="font-semibold text-[#202938]">Local file; not durable on serverless hosts</span>
            </div>
          </div>
          <p className="text-xs leading-5 text-[#64748B]">
            Request status history is stored in Supabase. The supplementary admin audit log currently
            uses local file storage and should not be treated as a durable production audit system.
          </p>

          <div className="space-y-2 text-xs text-[#64748B]">
            <h4 className="font-semibold text-[#202938] uppercase tracking-wider text-[11px]">
              Server-Side RBAC &amp; Access Controls:
            </h4>
            <ul className="space-y-1.5 list-disc pl-4 text-[#64748B]">
              <li>
                <strong className="text-[#202938]">super_admin / admin:</strong> Full operational
                triage, reports, audit logs, CMS publishing, and record deletion.
              </li>
              <li>
                <strong className="text-[#202938]">officer:</strong> Service request triage,
                priority &amp; follow-up updates, enquiry resolution, reports &amp; audit log reads.
              </li>
              <li>
                <strong className="text-[#202938]">Applicant tracking:</strong> The public{" "}
                <code className="text-[#202938]">/track</code> endpoint requires both the request ID
                and matching mobile number. Account-wide request listing is disabled until
                applicant accounts use persistent, contact-verified authentication.
              </li>
            </ul>
          </div>
        </div>

        {/* Security & Authentication */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#202938] flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>Authentication &amp; Abuse Protection</span>
          </h3>

          <div className="p-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Password Hashing</span>
              <span className="font-mono text-[#202938]">PBKDF2 / SHA-512 (100k rounds)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Token Verification</span>
              <span className="font-mono text-emerald-700">HMAC-SHA256 + timingSafeEqual</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Session Cookie</span>
              <span className="font-mono text-[#202938]">HttpOnly, SameSite=Lax, Secure in Prod</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">Sliding-Window Rate Limiting</span>
              <span className="font-mono text-[#202938]">Applied to login, OTP-send, submit and track endpoints</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-[#64748B]">
            <h4 className="font-semibold text-[#202938] uppercase tracking-wider text-[11px]">
              Sensitive Data Minimization:
            </h4>
            <p className="text-[#64748B] leading-relaxed">
              Status lookups via <strong className="text-[#202938]">/track</strong> require both
              Request ID and matching 10-digit mobile number and return only applicant-safe fields.
              Internal notes, IP hashes, and staff credentials are excluded from public and veteran
              portal responses. Production OTP endpoints never expose debug codes.
            </p>
          </div>
        </div>
      </div>

      {/* Production Environment Variables */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-semibold text-[#202938] flex items-center gap-2">
          <FileCode className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
          <span>Production Environment Variables</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB]">
            <div className="font-mono font-semibold text-[#946A20]">SUPABASE_URL / SERVICE_ROLE_KEY</div>
            <p className="text-[#64748B] mt-1">Server-side database persistence &amp; RLS bypass</p>
          </div>

          <div className="p-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB]">
            <div className="font-mono font-semibold text-[#946A20]">ADMIN_SESSION_SECRET / USER_SESSION_SECRET</div>
            <p className="text-[#64748B] mt-1">Dedicated HMAC signing secrets for session cookies</p>
          </div>

          <div className="p-3 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB]">
            <div className="font-mono font-semibold text-[#946A20]">NEXT_PUBLIC_GA_MEASUREMENT_ID</div>
            <p className="text-[#64748B] mt-1">Optional Google Analytics 4 ID (inactive unless set)</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-[#64748B] pt-1">
          <Activity className="h-3.5 w-3.5 text-[#946A20]" aria-hidden="true" />
          <span>
            Security headers (<code className="text-[#202938]">X-Frame-Options: DENY</code>,{" "}
            <code className="text-[#202938]">X-Content-Type-Options: nosniff</code>,{" "}
            <code className="text-[#202938]">Referrer-Policy</code>) are enforced in{" "}
            <code className="text-[#202938]">next.config.ts</code>.
          </span>
        </div>
      </div>
    </div>
  );
}
