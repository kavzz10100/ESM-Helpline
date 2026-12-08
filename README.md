# ESM Helpline – Next.js website

Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Supabase (Postgres) · Cloudflare Turnstile · Vercel.

## Quick start
1. `npm install`
2. `cp .env.example .env.local` and fill it in (see below)
3. Create a free Supabase project, open **SQL editor**, run `supabase/schema.sql`
4. `npm run dev` → http://localhost:3000

## Environment variables
See `.env.example`. Key points:
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`: server only. The table has RLS enabled with no public policies, so only the server can read or write.
- `ADMIN_SESSION_SECRET`: a private random secret of at least 32 characters used to sign admin sessions. Do not reuse the Supabase key.
- `IP_HASH_SALT`: a private random value of at least 32 characters; production request submissions fail closed if it is missing or too short.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: create a free Cloudflare Turnstile widget. **Set these before launch**; without them only the honeypot and rate limit protect the form.
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ADMIN_NOTIFICATION_EMAIL`: optional Resend email delivery for applicant updates and new-request alerts. Notifications are not sent unless configured; SMS delivery is not configured.
- `NEXT_PUBLIC_CONTACT_*`, social links: leave blank to hide until confirmed.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: token from Google Search Console.

## Deploy to Vercel
Push to GitHub → Import in Vercel → add the env vars → Deploy. Then in Search Console add the property, verify, and submit `https://<domain>/sitemap.xml`.

## How requests work
Form → `POST /api/requests` → validated with zod → Turnstile + honeypot + 8 requests per 15 minutes per IP → saved to Supabase → the unique ID (`HLP-XXXXXXXX`) is shown **only after** the insert succeeds. Production submissions are unavailable until Turnstile is configured. Failures show "NOT submitted".
Track page (`/track`) requires the request ID **and** the matching mobile number and exposes only applicant-safe status information and public notes; internal notes and other applicants' details are not returned.
The staff console is available at `/admin`. It requires an `admin_users` account and a configured Supabase project. For a first administrator, run `npm run admin:create-account` in an interactive terminal, then copy the generated SQL into the Supabase SQL Editor. The password is entered without echo and only its PBKDF2 hash and salt are included in the SQL.

Customer notifications use Resend only when its API key and verified sender are configured. New-request alerts additionally require `ADMIN_NOTIFICATION_EMAIL`. Unconfigured or failed notifications are not represented as delivered; request persistence remains independent from delivery. No SMS provider is currently configured.

Request creation and updates use Supabase RPC functions in `supabase/schema.sql` so the request write and status-history event commit together. Apply the schema after updating it. If Supabase is unavailable, submission and management APIs fail explicitly rather than returning demo or in-memory records.

Applicants can track a request at `/track` using its request ID and matching mobile number. Account-wide request listing is intentionally disabled until applicant authentication is both persistent and contact-verified; the current account store is process-local and must not be used to authorize access to other request records.

The administrative audit log is currently stored in the local `data/audit-logs.json` file and is not durable across ephemeral/serverless deployments. Request status history is stored in the Supabase `request_status_history` table.

## Adding content
- Services: edit `src/lib/services.ts` (a page, form, sitemap entry and schema are generated automatically). The other 4 services from the old site (CSD card, TEXCO, dependent publication, KSB scholarship) are not added because they were not verified against official sources.
- Articles: `src/lib/articles.ts`.
- Testimonials, stats, gallery, founder: `src/lib/content.ts` (empty = section hidden).

## Needs confirmation from the helpline owner
- Contact phone, WhatsApp, email, address, hours, social links; founder details and photo.
- Whether guidance is free (homepage FAQ hides that answer until set in `faqsHome`).
- Privacy policy: legal review, data controller name, retention period, grievance contact (DPDP Act, 2023).
- Every item in each service's `confirm` array in `services.ts` (e.g. NOK correction procedure had no official checklist; documents tagged "helpline" are from your slides, not official sources).
- Founded year 2022 (from the old slides); verified impact numbers and consented testimonials.
- Not found/verified: Record Office contact lists, ZSB numbers, Texco and KSB procedures.

## Known limitations / next steps
- Current rate limits use in-process memory and therefore are not shared across serverless instances. Configure a shared rate-limit backend before relying on global abuse protection at scale.
- Move the supplementary administrative audit log from local-file storage to durable database storage before relying on it in production.
- Add Search Console / Core Web Vitals monitoring after launch.
