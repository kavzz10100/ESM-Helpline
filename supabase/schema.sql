-- ============================================================================
-- ESM HELPLINE - DATABASE SCHEMA
-- Run this in the Supabase SQL Editor to configure all tables and security.
-- ============================================================================

-- 1. Service Requests Table (Existing & Enhanced)
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  request_id text not null unique,
  service_slug text not null,
  full_name text not null,
  relationship text not null,
  mobile text not null,
  email text,
  location text,
  preferred_contact text not null,
  preferred_language text,
  message text not null,
  status text not null default 'received'
    check (status in ('received', 'in_review', 'awaiting_documents', 'in_progress', 'completed', 'closed')),
  assigned_to text,               -- Admin / Officer assigned to this request
  public_note text,               -- Short, non-sensitive note visible to customer on /track
  internal_notes text,            -- Private admin notes; NEVER exposed on any public endpoint
  consent_at timestamptz not null default now(),
  consent_version text not null,
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_requests_ip_created_idx on public.service_requests (ip_hash, created_at desc);
create index if not exists service_requests_status_idx on public.service_requests (status, created_at desc);
create index if not exists service_requests_service_slug_idx on public.service_requests (service_slug);

-- Auto-update updated_at timestamp trigger
create or replace function public.touch_updated_at() returns trigger as $$
begin 
  new.updated_at = now(); 
  return new; 
end; 
$$ language plpgsql;

drop trigger if exists service_requests_touch on public.service_requests;
create trigger service_requests_touch before update on public.service_requests
for each row execute function public.touch_updated_at();

-- 2. Request Status History Table (Tracks workflow transitions & audit log)
create table if not exists public.request_status_history (
  id uuid primary key default gen_random_uuid(),
  request_id text not null references public.service_requests(request_id) on delete cascade,
  previous_status text,
  new_status text not null,
  changed_by text not null default 'admin',
  note text,
  created_at timestamptz not null default now()
);

create index if not exists request_status_history_req_idx on public.request_status_history (request_id, created_at desc);

-- 3. Contact & General Enquiries Table (Separated from service requests)
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_id text not null unique,
  full_name text not null,
  email text,
  mobile text not null,
  subject text not null,
  message text not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'resolved', 'closed')),
  admin_notes text,
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contact_enquiries_status_idx on public.contact_enquiries (status, created_at desc);

drop trigger if exists contact_enquiries_touch on public.contact_enquiries;
create trigger contact_enquiries_touch before update on public.contact_enquiries
for each row execute function public.touch_updated_at();

-- 4. Admin Users Table (For role-based admin dashboard authentication)
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  full_name text not null,
  role text not null default 'admin'
    check (role in ('super_admin', 'admin', 'officer')),
  password_hash text not null,
  salt text not null,
  active boolean not null default true,
  last_login timestamptz,
  created_at timestamptz not null default now()
);

-- Row Level Security: Enforce strict private server-side access only
alter table public.service_requests enable row level security;
alter table public.request_status_history enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.admin_users enable row level security;

-- No public policies: access allowed only via Supabase Service Role Key on the server.
