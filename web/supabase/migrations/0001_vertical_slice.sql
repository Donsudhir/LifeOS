begin;

create extension if not exists pgcrypto;

create table public.owner_allowlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now()
);

create unique index owner_allowlist_email_lower_idx
  on public.owner_allowlist (lower(email));

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  is_owner boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  consent_type text not null,
  scope jsonb not null default '{}'::jsonb,
  status text not null default 'granted' check (status in ('granted', 'revoked')),
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('manual', 'url', 'file', 'voice', 'integration')),
  raw_text text,
  source_url text,
  storage_path text,
  content_hash text,
  sensitivity text not null default 'normal' check (sensitivity in ('normal', 'sensitive', 'highly_sensitive')),
  metadata jsonb not null default '{}'::jsonb,
  captured_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (raw_text is not null or storage_path is not null or source_url is not null)
);

create table public.inbox_items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  source_id uuid not null unique references public.sources(id) on delete cascade,
  status text not null default 'unprocessed' check (status in ('unprocessed', 'processing', 'review', 'promoted', 'deferred', 'archived', 'failed')),
  capture_kind text check (capture_kind in ('note', 'task', 'idea', 'link')),
  summary text,
  promoted_entity_type text,
  promoted_entity_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  source_id uuid references public.sources(id) on delete set null,
  project_id uuid,
  area text,
  title text not null check (char_length(title) between 1 and 500),
  description text,
  status text not null default 'open' check (status in ('open', 'in_progress', 'blocked', 'deferred', 'completed', 'cancelled')),
  urgency text not null default 'later' check (urgency in ('now', 'today', 'later')),
  priority integer not null default 0 check (priority between 0 and 100),
  due_at timestamptz,
  estimated_minutes integer check (estimated_minutes is null or estimated_minutes > 0),
  energy text,
  is_next_action boolean not null default false,
  is_ambiguous boolean not null default false,
  blocker text,
  completed_at timestamptz,
  completion_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.calendar_blocks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete set null,
  title text not null check (char_length(title) between 1 and 500),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  timezone text not null,
  block_type text not null check (block_type in ('fixed', 'task', 'habit', 'focus', 'recovery', 'travel', 'personal')),
  status text not null default 'planned' check (status in ('planned', 'completed', 'skipped', 'cancelled')),
  flexibility text not null default 'flexible' check (flexibility in ('fixed', 'flexible')),
  source text not null default 'manual' check (source in ('manual', 'ai', 'integration')),
  reschedule_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table public.ai_processing_results (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  source_id uuid not null references public.sources(id) on delete cascade,
  inbox_item_id uuid not null references public.inbox_items(id) on delete cascade,
  processing_version text not null,
  provider text not null,
  model text not null,
  result jsonb not null,
  confidence numeric(4,3) not null check (confidence between 0 and 1),
  consequence_level text not null check (consequence_level in ('low', 'medium', 'high')),
  sensitivity_assessment text not null check (sensitivity_assessment in ('normal', 'sensitive', 'highly_sensitive')),
  status text not null default 'completed' check (status in ('completed', 'failed')),
  error_details jsonb,
  processed_at timestamptz not null default now()
);

create table public.review_queue_items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  processing_result_id uuid not null unique references public.ai_processing_results(id) on delete cascade,
  reason_for_review text not null,
  suggested_action text not null,
  priority integer not null default 0 check (priority between 0 and 100),
  status text not null default 'pending' check (status in ('pending', 'accepted', 'edited', 'deferred', 'rejected')),
  outcome_reason text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.knowledge_links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  source_entity_type text not null,
  source_entity_id uuid not null,
  target_entity_type text not null,
  target_entity_id uuid not null,
  relationship_type text not null,
  confidence numeric(4,3) check (confidence is null or confidence between 0 and 1),
  created_by text not null check (created_by in ('user', 'ai', 'integration')),
  note text,
  created_at timestamptz not null default now()
);

create table public.integration_connections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null,
  account_reference text not null,
  display_name text,
  status text not null default 'disconnected' check (status in ('connected', 'stale', 'disconnected', 'revoked', 'error')),
  connected_at timestamptz,
  last_successful_sync_at timestamptz,
  last_attempt_at timestamptz,
  last_error text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id, provider, account_reference)
);

create table public.authority_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  integration_connection_id uuid references public.integration_connections(id) on delete cascade,
  allowed_data_categories jsonb not null default '[]'::jsonb,
  read_scope jsonb not null default '[]'::jsonb,
  approved_write_actions jsonb not null default '[]'::jsonb,
  reminder_destinations jsonb not null default '[]'::jsonb,
  status text not null default 'active' check (status in ('active', 'revoked')),
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  entity_type text not null,
  entity_id uuid not null,
  event_type text not null,
  actor_type text not null check (actor_type in ('user', 'ai', 'integration', 'system')),
  actor_reference text,
  reason text,
  before_state jsonb,
  after_state jsonb,
  source_id uuid references public.sources(id) on delete set null,
  correlation_id uuid not null,
  occurred_at timestamptz not null default now()
);

create table public.outbox_jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  job_kind text not null,
  idempotency_key text not null unique,
  payload jsonb not null,
  status text not null default 'pending' check (status in ('pending', 'running', 'completed', 'failed', 'cancelled')),
  attempts integer not null default 0 check (attempts >= 0),
  available_at timestamptz not null default now(),
  completed_at timestamptz,
  last_error text,
  correlation_id uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index consent_records_owner_id_idx on public.consent_records(owner_id);
create index sources_owner_captured_at_idx on public.sources(owner_id, captured_at desc);
create index sources_owner_content_hash_idx on public.sources(owner_id, content_hash);
create index inbox_items_owner_status_idx on public.inbox_items(owner_id, status);
create index tasks_owner_status_due_at_idx on public.tasks(owner_id, status, due_at);
create index tasks_owner_urgency_idx on public.tasks(owner_id, urgency);
create index calendar_blocks_owner_starts_at_idx on public.calendar_blocks(owner_id, starts_at);
create index calendar_blocks_task_id_idx on public.calendar_blocks(task_id);
create index ai_processing_results_source_id_idx on public.ai_processing_results(source_id);
create index ai_processing_results_inbox_item_id_idx on public.ai_processing_results(inbox_item_id);
create index review_queue_items_owner_status_idx on public.review_queue_items(owner_id, status);
create index knowledge_links_owner_source_idx on public.knowledge_links(owner_id, source_entity_type, source_entity_id);
create index knowledge_links_owner_target_idx on public.knowledge_links(owner_id, target_entity_type, target_entity_id);
create index integration_connections_owner_status_idx on public.integration_connections(owner_id, status);
create index authority_profiles_owner_status_idx on public.authority_profiles(owner_id, status);
create index timeline_events_owner_occurred_at_idx on public.timeline_events(owner_id, occurred_at desc);
create index timeline_events_entity_idx on public.timeline_events(entity_type, entity_id);
create index outbox_jobs_status_available_at_idx on public.outbox_jobs(status, available_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.prevent_immutable_mutation()
returns trigger
language plpgsql
as $$
begin
  raise exception 'immutable record: %', tg_table_name;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, is_owner)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    exists (select 1 from public.owner_allowlist where lower(email) = lower(new.email))
  )
  on conflict (id) do update
  set email = excluded.email,
      display_name = coalesce(excluded.display_name, public.profiles.display_name),
      updated_at = now();
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create trigger profiles_set_updated_at before update on public.profiles
for each row execute procedure public.set_updated_at();
create trigger sources_set_updated_at before update on public.sources
for each row execute procedure public.set_updated_at();
create trigger inbox_items_set_updated_at before update on public.inbox_items
for each row execute procedure public.set_updated_at();
create trigger tasks_set_updated_at before update on public.tasks
for each row execute procedure public.set_updated_at();
create trigger calendar_blocks_set_updated_at before update on public.calendar_blocks
for each row execute procedure public.set_updated_at();
create trigger review_queue_items_set_updated_at before update on public.review_queue_items
for each row execute procedure public.set_updated_at();
create trigger integration_connections_set_updated_at before update on public.integration_connections
for each row execute procedure public.set_updated_at();
create trigger authority_profiles_set_updated_at before update on public.authority_profiles
for each row execute procedure public.set_updated_at();
create trigger outbox_jobs_set_updated_at before update on public.outbox_jobs
for each row execute procedure public.set_updated_at();

create trigger ai_processing_results_immutable
before update or delete on public.ai_processing_results
for each row execute procedure public.prevent_immutable_mutation();
create trigger timeline_events_immutable
before update or delete on public.timeline_events
for each row execute procedure public.prevent_immutable_mutation();

alter table public.owner_allowlist enable row level security;
alter table public.profiles enable row level security;
alter table public.consent_records enable row level security;
alter table public.sources enable row level security;
alter table public.inbox_items enable row level security;
alter table public.tasks enable row level security;
alter table public.calendar_blocks enable row level security;
alter table public.ai_processing_results enable row level security;
alter table public.review_queue_items enable row level security;
alter table public.knowledge_links enable row level security;
alter table public.integration_connections enable row level security;
alter table public.authority_profiles enable row level security;
alter table public.timeline_events enable row level security;
alter table public.outbox_jobs enable row level security;

create policy profiles_select_own on public.profiles
for select using (id = auth.uid());

create policy consent_records_owner_access on public.consent_records
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy sources_owner_access on public.sources
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy inbox_items_owner_access on public.inbox_items
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy tasks_owner_access on public.tasks
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy calendar_blocks_owner_access on public.calendar_blocks
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy ai_processing_results_owner_access on public.ai_processing_results
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy review_queue_items_owner_access on public.review_queue_items
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy knowledge_links_owner_access on public.knowledge_links
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy integration_connections_owner_access on public.integration_connections
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy authority_profiles_owner_access on public.authority_profiles
for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy timeline_events_owner_access on public.timeline_events
for select using (owner_id = auth.uid());
create policy outbox_jobs_owner_access on public.outbox_jobs
for select using (owner_id = auth.uid());

commit;