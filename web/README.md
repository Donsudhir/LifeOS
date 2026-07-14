# LifeOS Web

The responsive Next.js/PWA implementation of the LifeOS vertical slice lives here. The repository
root remains the canonical product knowledge base; read the root
[`IMPLEMENTATION_HANDOFF.md`](../IMPLEMENTATION_HANDOFF.md) before changing application behavior.

## Current Scope

Implemented locally:

- Responsive Today workspace with a calendar-first day timeline.
- One current focus and a strict five-task ceiling.
- Typed fast capture, local Inbox review state, task completion, and task deferral.
- PWA manifest and mobile navigation.
- Zod fast-capture contract plus a repository-backed capture command that creates Source, Inbox,
  Timeline, and opaque Outbox intent records transactionally.
- Supabase-ready SQL migration, typed Drizzle schema, environment template, and pnpm build policy.

Not connected yet:

- Supabase authentication, database, storage, RLS execution, and owner allowlist.
- Concrete Supabase repository adapter, authenticated command endpoint, transactional outbox
	dispatch, Inngest processing, and cloud AI extraction.
- Provider integrations, notifications, voice capture, and external writes.

The current UI intentionally uses local in-memory state until Supabase is configured. It must not
be represented as persistent personal memory.

## Local Commands

```powershell
pnpm dev
pnpm lint
pnpm test
pnpm build
```

The development server runs at `http://127.0.0.1:3000`.

## Environment

Use `.env.example` as the non-secret variable contract. Real values belong only in ignored local
environment files or managed deployment secrets. Never commit credentials, provider tokens, or
personal production data.

## Database

The first authoritative migration is
[`supabase/migrations/0001_vertical_slice.sql`](supabase/migrations/0001_vertical_slice.sql).
It requires a Supabase project or local Supabase runtime before it can be applied and RLS-tested.
The matching typed schema is
[`src/server/db/schema/vertical-slice.ts`](src/server/db/schema/vertical-slice.ts).

## Required Next Slice

1. Configure Supabase and set the non-secret environment contract locally.
2. Apply and test the migration, including owner allowlist and RLS negative cases.
3. Implement the Supabase repository adapter and owner-authenticated endpoint for the existing
	capture command, then replace local capture state with canonical records.
4. Add transactional outbox dispatch and Inngest capture-to-review processing.
5. Keep the Today UI bounded while connecting it to real data.
