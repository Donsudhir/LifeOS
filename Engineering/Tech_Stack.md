# Engineering Architecture and Tech Stack

**Status:** Recommended Phase 11 v0, 2026-07-13. This is the practical managed-stack proposal
selected under the user's "propose a practical managed stack" preference. It is the v1 default
unless data-residency, regulated health-data, or other requirements later invalidate it.

## Architecture Principles

- Build a responsive web app plus installable PWA from one TypeScript codebase.
- Keep the relational, auditable LifeOS domain model in PostgreSQL; vendors are replaceable,
  core data is not.
- Persist raw capture before AI or integration work.
- Run long-running or retried work outside user request handlers.
- Treat consent, integration authority, audit history, and manual fallback as product features.
- Deliver a narrow vertical slice before broad module scaffolding.

## Recommended Managed Stack

| Concern | Choice | Reason |
|---|---|---|
| Web/PWA | Next.js App Router, React, TypeScript, pnpm on Vercel | Responsive full-stack web delivery, previews, route handlers, and installable PWA from one codebase. |
| UI | Tailwind CSS, accessible Radix/shadcn-style primitives, `lucide-react`, FullCalendar React | Fits the quiet operational UI; supports keyboard-first interactions and calendar-first planning. |
| Validation | Zod and React Hook Form | Shared validation for UI, server commands, AI structured output, and integration payloads. |
| Authentication | Supabase Auth: Google OAuth plus passwordless email magic-link/OTP fallback | Matches the chosen sign-in experience with managed identity and session handling. |
| Core database/files | Supabase Postgres, Row Level Security, private Supabase Storage | Managed relational data, owner-scoped access, private source/audio/file storage. |
| Server-side queries/migrations | Drizzle ORM, `pg`, Drizzle Kit, versioned SQL via Supabase CLI | Typed relational access; SQL migrations are authoritative and reviewable. |
| Search | PostgreSQL full-text search plus `pg_trgm`; `pgvector` only when measured retrieval quality needs it | Transparent and low-complexity first search layer; avoid a separate vector database early. |
| Durable jobs | Inngest Cloud and SDK | Retries, scheduled work, idempotency, processing visibility, and durable workflows for capture, sync, review, and reminders. |
| Integration gateway | Nango Auth and Functions | Keeps provider credentials, token refresh, scopes, rate limits, and sync mechanics outside LifeOS domain data. |
| AI | Vercel AI SDK with direct OpenAI API initially | Provider abstraction with structured output; cloud-first capability while allowing later provider changes. |
| Voice | Private upload to Supabase Storage, async transcription worker | Voice capture without placing audio content in request logs or job event payloads. |
| PWA | Next.js manifest initially; add Serwist only for an explicit offline-capture outbox | Installability without broad sensitive-page caching or accidental offline data exposure. |
| Error/trace monitoring | Sentry, with redaction and replay/request-body capture disabled | Full-stack error visibility without copying personal content into observability tools. |
| Notifications | Web Push first; Calendar and WhatsApp after authority/routing requirements are complete | Push supports the PWA with lower operational burden; WhatsApp needs business sender, opt-in, and delivery status. |
| Tests | Vitest, Playwright, pgTAP, Supabase local CLI | Covers business logic, UI/PWA flows, RLS/constraints/audit rules, and local database policy tests. |

## Primary System Boundaries

```mermaid
flowchart LR
    U[User: Web or PWA] --> W[Next.js on Vercel]
    W --> A[Supabase Auth]
    W --> D[(Supabase Postgres)]
    W --> S[Private Supabase Storage]
    W --> J[Inngest Jobs]
    J --> AI[OpenAI via Vercel AI SDK]
    J --> I[Nango Integration Gateway]
    I --> X[Calendar, Gmail, GitHub, Health]
    J --> N[Web Push or WhatsApp Delivery]
    W --> E[Sentry: redacted errors/traces]
```

## Data and Security Boundaries

### PostgreSQL Is Canonical

PostgreSQL owns core domain records, timeline history, authority profiles, review decisions, and
the transactional outbox. Third-party services must never become the canonical location for
tasks, commitments, memory, or user decisions.

### Storage Is Private

Files, raw voice audio, and source attachments live in private storage buckets. Database records
store metadata, content hash, sensitivity, source link, retention state, and short-lived signed
access only.

### Jobs Carry IDs, Not Personal Payloads

Inngest events contain opaque IDs and correlation IDs only. Workers fetch owner-scoped records
from Postgres. Raw capture content, email bodies, calendar bodies, financial details, and tokens
must not be sent in job payloads, monitoring logs, or analytics.

### Authority Is Enforced Server-Side

Authentication, sensitive-memory consent, integration authority, and reminder/delivery authority
are separate checks. Every worker rechecks authority immediately before an AI persistence,
external write, or message delivery. A prior consent screen is not sufficient enforcement.

### Single-User First Is Not Public Signup

Use an approved owner allowlist after the first owner account is established. Row Level Security
defaults to deny; service-role credentials stay server-only. Public multi-user onboarding is not
part of v1.

## Vertical Slice: First Usable Release

The first slice proves LifeOS's core promise before integration or module sprawl.

### Included

1. Owner sign-in through Google OAuth and passwordless email fallback.
2. Today workspace: one focus, up to five tasks, manual day calendar, and selected task actions.
3. Manual task creation, completion, defer/reschedule, and timeline history.
4. Fast typed capture into Inbox.
5. Capture-to-review pipeline: raw capture persists synchronously, AI extracts structured
   suggestions asynchronously, user accepts/edits/rejects promotion into a Task or Knowledge
   Link.
6. Source provenance, AI Processing Result, Review Queue, Timeline Event, owner RLS, audit
   invariants, and a transactional outbox.
7. Private file storage and basic PWA installability.

### Explicitly Excluded from the First Slice

- Gmail, GitHub, Calendar, WhatsApp, health, finance, and browser-extension connections.
- Voice capture and semantic embeddings.
- Automatic calendar scheduling, reminders, and external messages.
- Vector search, budget dashboards, broad module scaffolding, and multi-user collaboration.

The exclusions are sequencing, not rejection. They activate only after the vertical slice is
secure, tested, and useful.

## Release Sequence After the Vertical Slice

1. **Foundation:** region/owner setup, consent copy, managed projects, platform MFA, secrets,
   schema migrations, RLS, storage buckets, and test environment.
2. **Vertical slice:** the included scope above.
3. **Reliability:** outbox dispatch, job idempotency, retry policy, processing-status UI,
   observability redaction, backup/export/restore rehearsal.
4. **Calendar read:** Nango-backed Google Calendar read-only connection, selected calendars,
   fixed-event conflict visibility, stale status. No calendar writes yet.
5. **Capture expansion:** voice upload/transcription, then browser capture. Add embeddings only
   if measured full-text retrieval is insufficient.
6. **Selected integrations:** GitHub read-only activity, Gmail selected labels/senders, health
   imports, Web Push, WhatsApp delivery, and finance sources, each as its own authority and
   reliability slice.
7. **Automation:** flexible scheduling, reminders, approved external messages, review drafts,
   and derived goal progress as evaluation data proves reliability.

## Minimum Initial Schema

Implement only the records required by the vertical slice:

- Profile/owner record and consent records.
- Source and Inbox Item.
- Task and Calendar Block.
- AI Processing Result and Review Queue Item.
- Knowledge Link.
- Timeline Event.
- Integration Connection/Authority Profile placeholders.
- Transactional `outbox_job` record.

Other entities in `Database/Conceptual_Model.md` remain modeled but are added only when their
feature slice requires them.

## Testing and Operational Gates

### Before Any Production Data

- RLS negative tests for every exposed table and private storage bucket.
- Append-only audit/timeline and raw-source version tests.
- Consent and authority tests for all mutation types.
- Idempotent outbox/job tests and schedule-conflict tests.
- AI mutation-policy fixtures, including cases that must not silently create commitments.
- Playwright tests for sign-in, typed capture, review accept/edit/reject, task scheduling, mobile
  Today layout, and PWA installation.

### Production Operations

- Separate development, staging, and production provider projects.
- Preview deployments use fake providers and never access production personal data.
- Correlation ID spans command, database mutation, job run, provider action, and Sentry trace.
- Alert on failed processing, retry exhaustion, stale sync, unauthorized action attempts, and
  undelivered reminders, without including raw personal content.
- Use versioned SQL migrations in CI/CD. Rehearse database and file-storage recovery separately.

## Important Deferrals and Assumptions

- Email fallback means passwordless magic link or OTP, not password-based authentication.
- Data residency, particularly whether AI inference must remain in India, is unresolved. If it
  becomes mandatory, reassess the AI/provider choice before implementation.
- Gmail is intentionally later despite being a first-use integration selection: its scopes and
  compliance verification require a dedicated, narrow authorization slice.
- WhatsApp requires a business sender, explicit opt-in, template/recipient rules where required,
  and provider delivery webhooks. Web Push is the lower-risk first reminder channel.
- Bank/UPI integration is deferred until the user names feasible providers and desired scope.
- No product analytics initially. Any future analytics is opt-in and metadata-only.
- Do not claim end-to-end encryption in v1. Field-level encryption changes search and AI
  capability and needs an explicit later design.

## Alternatives Considered

### Neon + Clerk/Better Auth + Separate Storage

Viable if database portability/branching becomes more important than backend consolidation, but
adds more components to secure and operate in the first iteration.

### Convex/Firebase-Style Backend

Deferred because LifeOS requires relational joins, append-only audit history, finance-ready
integrity, and complex calendar/planning queries that suit PostgreSQL more naturally.

### AWS/GCP Managed Platform

Deferred because it adds operational burden before there is a validated workflow. Reconsider for
strict regional processing, regulated/compliance requirements, native health/bank needs, or
multi-user scale.