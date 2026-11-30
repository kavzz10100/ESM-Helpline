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
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: create a free Cloudflare Turnstile widget. **Set these before launch**; without them only the honeypot and rate limit protect the form.
- `NEXT_PUBLIC_CONTACT_*`, social links: leave blank to hide until confirmed.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: token from Google Search Console.

## Deploy to Vercel
Push to GitHub → Import in Vercel → add the env vars → Deploy. Then in Search Console add the property, verify, and submit `https://<domain>/sitemap.xml`.

## How requests work
Form → `POST /api/requests` → validated with zod → Turnstile + honeypot + 5/hour/IP limit → saved to Supabase → the unique ID (`HLP-XXXXXXXX`) is shown **only after** the insert succeeds. Failures show "NOT submitted".
Track page (`/track`) needs request ID **and** mobile number and returns only status + a public note.
**There is no admin UI yet.** Staff update `status` (`received, in_review, awaiting_documents, in_progress, completed, closed`) and `public_note` in the Supabase table editor. Keep `internal_notes` private.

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
- Track endpoint has no rate limit yet; add one (e.g. Upstash) if abused.
- Add an admin dashboard with login for staff.
- Add Search Console / Core Web Vitals monitoring after launch.
