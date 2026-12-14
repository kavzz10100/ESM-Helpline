-- ============================================================================
-- ESM NETWORK - DATABASE SCHEMA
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
    check (status in ('received', 'in_review', 'volunteer_assigned', 'awaiting_documents', 'in_progress', 'completed', 'closed')),
  priority text not null default 'normal'
    check (priority in ('low', 'normal', 'high', 'urgent')),
  assigned_to text,               -- Admin / Officer assigned to this request
  follow_up_date date,
  follow_up_note text,
  public_note text,               -- Short, non-sensitive note visible to customer on /track
  internal_notes text,            -- Private admin notes; NEVER exposed on any public endpoint
  consent_at timestamptz not null default now(),
  consent_version text not null,
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep existing installations aligned with the application workflow.
alter table public.service_requests
  add column if not exists priority text not null default 'normal',
  add column if not exists follow_up_date date,
  add column if not exists follow_up_note text;

alter table public.service_requests
  drop constraint if exists service_requests_status_check;
alter table public.service_requests
  add constraint service_requests_status_check
  check (status in ('received', 'in_review', 'volunteer_assigned', 'awaiting_documents', 'in_progress', 'completed', 'closed'));
alter table public.service_requests
  drop constraint if exists service_requests_priority_check;
alter table public.service_requests
  add constraint service_requests_priority_check
  check (priority in ('low', 'normal', 'high', 'urgent'));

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

-- Insert a new request and its initial status event as one database transaction.
create or replace function public.create_service_request_with_history(
  p_request_id text,
  p_service_slug text,
  p_full_name text,
  p_relationship text,
  p_mobile text,
  p_email text,
  p_location text,
  p_preferred_contact text,
  p_preferred_language text,
  p_message text,
  p_consent_version text,
  p_ip_hash text
) returns setof public.service_requests
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  created_request public.service_requests;
begin
  insert into public.service_requests (
    request_id, service_slug, full_name, relationship, mobile, email, location,
    preferred_contact, preferred_language, message, consent_version, ip_hash,
    status, priority
  ) values (
    p_request_id, p_service_slug, p_full_name, p_relationship, p_mobile, p_email, p_location,
    p_preferred_contact, p_preferred_language, p_message, p_consent_version, p_ip_hash,
    'received', 'normal'
  )
  returning * into created_request;

  insert into public.request_status_history (
    request_id, previous_status, new_status, changed_by, note
  ) values (
    created_request.request_id, null, 'received', 'System / Online Submission',
    'New service request submitted via ESM Network website.'
  );

  return next created_request;
end;
$$;

-- Update a request and append a history event atomically.
create or replace function public.update_service_request_with_history(
  p_request_id text,
  p_updates jsonb,
  p_changed_by text
) returns setof public.service_requests
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  current_request public.service_requests;
  updated_request public.service_requests;
  history_note text;
begin
  select * into current_request
  from public.service_requests
  where request_id = p_request_id
  for update;

  if not found then
    raise exception 'Service request not found.' using errcode = 'P0002';
  end if;

  update public.service_requests
  set
    status = case when p_updates ? 'status' then p_updates->>'status' else current_request.status end,
    priority = case when p_updates ? 'priority' then p_updates->>'priority' else current_request.priority end,
    assigned_to = case when p_updates ? 'assigned_to' then p_updates->>'assigned_to' else current_request.assigned_to end,
    follow_up_date = case when p_updates ? 'follow_up_date' then (p_updates->>'follow_up_date')::date else current_request.follow_up_date end,
    follow_up_note = case when p_updates ? 'follow_up_note' then p_updates->>'follow_up_note' else current_request.follow_up_note end,
    public_note = case when p_updates ? 'public_note' then p_updates->>'public_note' else current_request.public_note end,
    internal_notes = case when p_updates ? 'internal_notes' then p_updates->>'internal_notes' else current_request.internal_notes end,
    updated_at = now()
  where request_id = p_request_id
  returning * into updated_request;

  if current_request.status is distinct from updated_request.status
     or current_request.assigned_to is distinct from updated_request.assigned_to
     or current_request.public_note is distinct from updated_request.public_note then
    history_note := nullif(p_updates->>'public_note', '');
    if history_note is null then
      history_note := case
        when current_request.status is distinct from updated_request.status
          then 'Status changed from ' || current_request.status || ' to ' || updated_request.status || '.'
        else 'Request assignment or public update changed.'
      end;
    end if;

    insert into public.request_status_history (
      request_id, previous_status, new_status, changed_by, note
    ) values (
      p_request_id, current_request.status, updated_request.status, p_changed_by, history_note
    );
  end if;

  return next updated_request;
end;
$$;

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
grant usage on schema public to service_role;

revoke all on table public.service_requests from public, anon, authenticated;
revoke all on table public.request_status_history from public, anon, authenticated;
revoke all on table public.contact_enquiries from public, anon, authenticated;
revoke all on table public.admin_users from public, anon, authenticated;

grant select, insert, update, delete on table public.service_requests to service_role;
grant select, insert, update, delete on table public.request_status_history to service_role;
grant select, insert, update, delete on table public.contact_enquiries to service_role;
grant select, insert, update, delete on table public.admin_users to service_role;

revoke all on function public.create_service_request_with_history(text, text, text, text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.create_service_request_with_history(text, text, text, text, text, text, text, text, text, text, text, text) to service_role;
revoke all on function public.update_service_request_with_history(text, jsonb, text) from public, anon, authenticated;
grant execute on function public.update_service_request_with_history(text, jsonb, text) to service_role;

-- 5. Veteran / Family User Profiles
create table if not exists public.user_profiles (
  id text primary key,
  email text unique not null,
  full_name text not null,
  mobile text default '',
  district text default '',
  state text default '',
  avatar_url text default '',
  service_branch text default '',
  service_category text default '',
  rank_service_no text default '',
  echs_polyclinic text default '',
  notify_email boolean not null default true,
  notify_sms boolean not null default true,
  auth_provider text not null default 'email'
    check (auth_provider in ('email', 'google')),
  has_password boolean not null default true,
  password_hash text default '',
  salt text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_profiles
  add column if not exists notify_email boolean not null default true,
  add column if not exists notify_sms boolean not null default true;

drop trigger if exists user_profiles_touch on public.user_profiles;
create trigger user_profiles_touch before update on public.user_profiles
for each row execute function public.touch_updated_at();

-- 6. Saved Document Checklists per User Profile
create table if not exists public.saved_checklists (
  id text primary key,
  user_id text not null,
  user_email text not null,
  service_key text not null,
  title text not null,
  official_authority text not null default '',
  official_portal_url text not null default '',
  checked_ids jsonb not null default '{}'::jsonb,
  completed_count integer not null default 0,
  total_count integer not null default 0,
  saved_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists saved_checklists_user_idx on public.saved_checklists (user_email, updated_at desc);

drop trigger if exists saved_checklists_touch on public.saved_checklists;
create trigger saved_checklists_touch before update on public.saved_checklists
for each row execute function public.touch_updated_at();

-- 7. Personal Documents Vault per User Profile
create table if not exists public.user_documents (
  id text primary key,
  user_id text not null,
  user_email text not null,
  file_name text not null,
  doc_type text not null,
  mime_type text not null default 'application/octet-stream',
  size_bytes integer not null default 0,
  data_url text not null,
  uploaded_at timestamptz not null default now()
);

create index if not exists user_documents_user_idx on public.user_documents (user_email, uploaded_at desc);

alter table public.user_profiles enable row level security;
alter table public.saved_checklists enable row level security;
alter table public.user_documents enable row level security;

revoke all on table public.user_profiles from public, anon, authenticated;
revoke all on table public.saved_checklists from public, anon, authenticated;
revoke all on table public.user_documents from public, anon, authenticated;

grant select, insert, update, delete on table public.user_profiles to service_role;
grant select, insert, update, delete on table public.saved_checklists to service_role;
grant select, insert, update, delete on table public.user_documents to service_role;
