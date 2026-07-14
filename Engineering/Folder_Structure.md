# Implementation Folder Structure

**Status:** Recommended Phase 11 v0, 2026-07-13. This is the target structure for the planned
Next.js TypeScript repository. It defines ownership boundaries before code is created.

## Repository Layout

```text
lifeos/
├── app/                         # Next.js route segments, layouts, and route handlers only
│   ├── (auth)/
│   ├── (workspace)/
│   │   ├── today/
│   │   ├── calendar/
│   │   ├── inbox/
│   │   ├── projects/
│   │   ├── goals/
│   │   ├── finance/
│   │   ├── health/
│   │   ├── agency/
│   │   ├── learning/
│   │   └── knowledge/
│   ├── api/                     # Thin HTTP/webhook endpoints
│   │   ├── integrations/
│   │   ├── webhooks/
│   │   └── health/
│   ├── manifest.ts
│   ├── layout.tsx
│   └── page.tsx
├── components/                  # Reusable UI, no domain orchestration
│   ├── ui/                      # Accessible primitives
│   ├── layout/
│   ├── calendar/
│   └── capture/
├── features/                    # User-facing domain modules
│   ├── today/
│   ├── inbox/
│   ├── tasks/
│   ├── calendar/
│   ├── projects/
│   ├── goals/
│   ├── habits/
│   ├── review/
│   ├── knowledge/
│   ├── finance/
│   ├── agency/
│   └── integrations/
├── server/                      # Server-only application/domain logic
│   ├── auth/
│   ├── db/
│   │   ├── schema/
│   │   ├── queries/
│   │   ├── mutations/
│   │   └── policies/
│   ├── commands/                # Validated use cases invoked by UI/API/workers
│   ├── planning/
│   ├── ai/
│   ├── integrations/
│   ├── jobs/
│   ├── storage/
│   ├── notifications/
│   ├── audit/
│   └── security/
├── contracts/                   # Shared schemas/types; source of API/AI payload validation
│   ├── commands/
│   ├── events/
│   ├── ai/
│   └── integrations/
├── lib/                         # Small framework-agnostic helpers; no domain ownership
├── hooks/                       # Client React hooks only
├── styles/
├── public/
├── supabase/
│   ├── migrations/              # Authoritative versioned SQL migrations
│   ├── seed.sql
│   └── tests/                   # pgTAP: RLS, constraints, audit invariants
├── inngest/
│   ├── client.ts
│   └── functions/               # Durable background workflows
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── fixtures/                # Sanitized AI-evaluation and provider fixtures
│   └── helpers/
├── docs/                        # Generated/implementation-facing docs only; repository knowledge
│                                # base remains canonical outside the code subtree until handoff
├── .github/workflows/
├── package.json
├── drizzle.config.ts
├── next.config.ts
├── tailwind.config.ts
└── playwright.config.ts
```

## Ownership Rules

### `app/`

Routes compose screens and call validated server commands. They do not contain direct SQL,
provider SDK operations, authorization decisions, or durable business rules.

### `features/`

Each feature owns its screen-specific components, local view state, selectors, and user flows.
Feature code may depend on shared components/contracts and invoke commands, but must not reach
directly into another feature's storage/provider implementation.

### `server/commands/`

Each command represents one user or authorized automation intent, such as `captureInboxItem`,
`acceptReviewSuggestion`, `rescheduleTask`, or `createCalendarBlock`. A command is responsible
for validation, owner/authority checks, transaction boundary, timeline event, and outbox record.

Commands are the only normal write path for UI/API requests. Background workers use the same
commands or explicitly documented system commands; they never bypass audit and authority checks.

### `server/db/`

`schema/` expresses typed access mapped to SQL migrations. `queries/` has read models;
`mutations/` exposes transaction-safe persistence helpers; `policies/` centralizes server-side
authorization predicates that complement RLS. Do not embed domain planning logic in SQL helpers.

### `server/ai/`

Owns provider adapters, structured-output schemas, context assembly, processing policy,
evaluation, and redaction. It never writes domain records directly; it calls commands after the
mutation/review policy has selected an allowed action.

### `server/integrations/`

Owns Nango/provider adapters, sync cursor handling, scope validation, provider mapping, and
stale/error reporting. It does not define user-facing domain policy or store provider tokens.

### `inngest/functions/`

Each function receives opaque IDs/correlation IDs, fetches scoped records, executes durable work,
and invokes commands. Raw personal payloads and credentials never enter event data.

### `contracts/`

Zod schemas are shared contracts for commands, HTTP endpoints, background events, AI structured
output, and integration payloads. Types are inferred from schemas, not maintained separately.

### `supabase/migrations/`

Contains the ordered, append-only SQL evolution of the physical model. Production schema changes
must be a reviewed migration plus pgTAP coverage where data integrity, RLS, or audit behavior is
affected. Schema push is not the production migration path.

## Dependency Direction

```mermaid
flowchart TB
    UI[app + features + components] --> C[contracts]
    UI --> CMD[server commands]
    API[route handlers/webhooks] --> C
    API --> CMD
    JOB[inngest functions] --> C
    JOB --> CMD
    CMD --> DB[server db]
    CMD --> AUDIT[audit + outbox]
    CMD --> AUTH[auth + security]
    AI[server ai] --> C
    AI --> CMD
    INT[server integrations] --> C
    INT --> CMD
    DB --> SQL[supabase migrations]
```

No UI component may import server credentials, database clients, job clients, AI providers, or
integration SDKs. No provider adapter may bypass commands to mutate domain state.

## Vertical-Slice File Ownership

The first release should add only the modules it needs:

- `features/today`, `features/inbox`, `features/tasks`, and `features/calendar`.
- `server/commands/capture`, `server/commands/task`, `server/commands/calendar`, and
  `server/commands/review`.
- `server/ai/extraction` and `inngest/functions/process-capture`.
- Minimal schema/migrations for owner, source, inbox, task, calendar, processing, review,
  knowledge links, timeline, consent, and outbox.
- Playwright flows for sign-in, capture, review, and scheduling; pgTAP for ownership/audit/RLS.

Do not pre-create empty feature directories for finance, agency, health, integrations, or AI
modules until their first real vertical slice begins.

## Documentation Boundary

The LifeOS knowledge base remains the product source of truth. Code-adjacent documentation in
`docs/` may explain implementation decisions, generated API references, or runbooks, but it must
link back to the canonical root documents rather than copy requirements into a second knowledge
base.