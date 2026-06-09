-- Shakkhi database schema (PostgreSQL / Supabase)
-- Run this in the Supabase SQL editor, or: psql < supabase/schema.sql
-- Safe to re-run: drops are commented out by default.

-- ---------- Enums ----------
do $$ begin
  create type case_category as enum (
    'rape','rape_and_murder','child_sexual_abuse','underage_sexual_violence',
    'gang_rape','attempted_rape','custodial_sexual_violence','institutional_abuse',
    'trafficking_related','other'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type victim_age_group as enum ('child','adolescent','adult','unknown');
exception when duplicate_object then null; end $$;

do $$ begin
  create type victim_gender as enum ('female','male','other','unknown');
exception when duplicate_object then null; end $$;

do $$ begin
  create type victim_identity_status as enum ('anonymous','consented','publicly_reported','protected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type accused_status as enum (
    'accused','arrested','charged','on_trial','convicted','acquitted','absconding','unknown'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type verification_level as enum ('unverified','single_source','corroborated','court_confirmed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type publication_status as enum ('draft','published','unpublished','archived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type source_type as enum ('news','court','police','ngo','government','other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type person_role as enum ('victim','accused','convicted','witness','official');
exception when duplicate_object then null; end $$;

do $$ begin
  create type privacy_level as enum ('public','restricted','private');
exception when duplicate_object then null; end $$;

do $$ begin
  create type legal_event_type as enum (
    'incident','report_filed','arrest','charge_sheet','trial','verdict','appeal','other'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type user_role as enum ('admin','moderator','researcher','volunteer');
exception when duplicate_object then null; end $$;

-- ---------- Tables ----------
create table if not exists cases (
  id uuid primary key default gen_random_uuid(),
  case_code text unique not null,
  title text not null,
  summary text not null,
  incident_date date,
  report_date date,
  division text,
  district text,
  upazila text,
  category case_category not null,
  victim_age_group victim_age_group not null default 'unknown',
  victim_gender victim_gender not null default 'unknown',
  victim_identity_status victim_identity_status not null default 'anonymous',
  case_background text,
  accused_status accused_status not null default 'unknown',
  legal_status jsonb not null default '{}'::jsonb,
  verification_level verification_level not null default 'unverified',
  publication_status publication_status not null default 'draft',
  last_updated timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_cases_category on cases(category);
create index if not exists idx_cases_division on cases(division);
create index if not exists idx_cases_incident_date on cases(incident_date);
create index if not exists idx_cases_publication on cases(publication_status);

create table if not exists persons (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references cases(id) on delete cascade,
  role person_role not null,
  display_name text,
  anonymized_name text,
  age int,
  gender victim_gender,
  occupation text,
  relationship_to_case text,
  accused_status accused_status,
  public_record_only boolean not null default false,
  privacy_level privacy_level not null default 'private',
  notes text
);
create index if not exists idx_persons_case on persons(case_id);

create table if not exists sources (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references cases(id) on delete cascade,
  source_type source_type not null,
  title text not null,
  url text not null,
  publisher text,
  publication_date date,
  reliability_score int check (reliability_score between 1 and 5),
  archived_url text,
  notes text
);
create index if not exists idx_sources_case on sources(case_id);

create table if not exists legal_events (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references cases(id) on delete cascade,
  event_type legal_event_type not null,
  event_date date,
  description text,
  source_id uuid references sources(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists idx_events_case on legal_events(case_id);

create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  submitter_name text,
  submitter_contact text,
  submitted_data jsonb not null,
  status text not null default 'pending',
  reviewer_notes text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists correction_requests (
  id uuid primary key default gen_random_uuid(),
  case_id uuid references cases(id) on delete set null,
  requester_name text,
  requester_contact text,
  request_type text not null default 'correction',
  message text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text unique,
  role user_role not null default 'volunteer',
  created_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  old_value jsonb,
  new_value jsonb,
  created_at timestamptz not null default now()
);
create index if not exists idx_audit_entity on audit_logs(entity_type, entity_id);

-- ---------- updated_at / last_updated trigger ----------
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  new.last_updated = now();
  return new;
end; $$ language plpgsql;

drop trigger if exists trg_cases_updated on cases;
create trigger trg_cases_updated before update on cases
  for each row execute function set_updated_at();

-- ---------- Row Level Security ----------
-- Public can read ONLY published cases and their related public rows.
-- All writes go through the service role (server) or authenticated staff.
alter table cases enable row level security;
alter table persons enable row level security;
alter table sources enable row level security;
alter table legal_events enable row level security;
alter table submissions enable row level security;
alter table correction_requests enable row level security;
alter table audit_logs enable row level security;
alter table users enable row level security;

-- Public read of published cases
drop policy if exists "public read published cases" on cases;
create policy "public read published cases" on cases
  for select using (publication_status = 'published');

drop policy if exists "public read sources of published" on sources;
create policy "public read sources of published" on sources
  for select using (exists (
    select 1 from cases c where c.id = sources.case_id and c.publication_status = 'published'
  ));

drop policy if exists "public read events of published" on legal_events;
create policy "public read events of published" on legal_events
  for select using (exists (
    select 1 from cases c where c.id = legal_events.case_id and c.publication_status = 'published'
  ));

-- Persons: only public-record rows of published cases are readable.
drop policy if exists "public read public persons" on persons;
create policy "public read public persons" on persons
  for select using (
    privacy_level = 'public' and exists (
      select 1 from cases c where c.id = persons.case_id and c.publication_status = 'published'
    )
  );

-- Anyone may INSERT a submission or correction request (anon intake).
drop policy if exists "anyone can submit" on submissions;
create policy "anyone can submit" on submissions for insert with check (true);

drop policy if exists "anyone can request correction" on correction_requests;
create policy "anyone can request correction" on correction_requests for insert with check (true);

-- NOTE: staff read/write (moderation, audit) should use the service role key on
-- the server, or add policies keyed to auth.uid() and a staff users table.
