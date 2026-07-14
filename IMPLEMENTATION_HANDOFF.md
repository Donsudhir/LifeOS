# Implementation Handoff

## Build Readiness

LifeOS discovery is sufficiently complete to begin the first vertical slice. This repository is
the product source of truth. Do not replace its decisions with generic task-app assumptions.

The build goal is a responsive web app plus PWA that proves one loop end to end:

> Capture a thought quickly, preserve it safely, turn it into structured/reviewable memory,
> promote it into real work when appropriate, and show only the next useful actions on Today.

## Mandatory Reading Order

Read these before writing code:

1. [START_HERE.md](START_HERE.md)
2. [PROJECT_STATE.md](PROJECT_STATE.md)
3. [KNOWLEDGE_ARCHITECTURE.md](KNOWLEDGE_ARCHITECTURE.md)
4. [DECISIONS.md](DECISIONS.md)
5. [QUESTIONS.md](QUESTIONS.md)
6. [Product Requirements](PRD/Product_Requirements.md)
7. [AI Behavior Contract](AI/Behavior.md)
8. [Conceptual Data Model](Database/Conceptual_Model.md)
9. [AI Architecture](Architecture/AI_Architecture.md)
10. [UI Specification](UI/Specification.md)
11. [Integration Contract](Integrations.md)
12. [Engineering Architecture and Tech Stack](Engineering/Tech_Stack.md)
13. [Implementation Folder Structure](Engineering/Folder_Structure.md)
14. [API and Command Contracts](Engineering/API_Contracts.md)
15. [Security, Privacy, and Operations](Engineering/Security_Operations.md)

Then read the relevant discovery documents under `DISCOVERY/` for the domain being implemented.

## Accepted Foundation

- Single primary user in v1; clients/leads/contacts are records, not app users.
- Responsive Next.js web app plus PWA.
- Google sign-in with passwordless email fallback.
- Managed stack: Vercel, Supabase Auth/Postgres/Storage, Drizzle, Inngest, Nango, direct OpenAI
  through Vercel AI SDK, FullCalendar, Sentry, Vitest/Playwright/pgTAP.
- PostgreSQL is canonical. Timeline history, sources, authority, and review decisions are durable.
- Calendar-first planning for concrete work; ambiguous work stays flexible.
- Today shows one focus, at most five tasks, relevant habits/training, schedule, and material AI
  guidance. It does not show the full backlog.
- Cloud AI first, with sensitive-data consent and source-backed, reviewable memory.
- High-confidence/low-consequence capture processing may auto-accept; uncertain, sensitive, and
  consequential results enter batch review.
- Integrations operate under explicit, revocable authority and show stale status with manual
  fallback.
- No code path may bypass owner authorization, consent/authority checks, Timeline Events, or the
  transactional outbox for consequential mutation.

## First Vertical Slice

### In Scope

1. Owner authentication and primary-user allowlist.
2. Owner-scoped database, RLS, private storage, audit timeline, and transactional outbox.
3. Today view with manual day calendar, one focus, and up to five tasks.
4. Manual task create/complete/defer/reschedule with conflict-aware calendar blocks.
5. Fast typed capture to Inbox.
6. Async capture processing into an immutable AI Processing Result.
7. Review queue where a user accepts, edits, defers, or rejects a proposal to create a Task or
   Knowledge Link.
8. Source provenance, processing status, failure/retry visibility, and core automated tests.
9. PWA manifest/installability, without broad offline caching of private pages.

### Not in Scope Yet

- Provider integrations: Calendar, Gmail, GitHub, WhatsApp, health, finance, browser extension.
- Voice capture, embeddings, vector retrieval, automatic scheduling, reminders, and external
  messages.
- Health, finance, agency, learning, project, and goal module depth beyond what the vertical
  slice needs.
- Multi-user collaboration, public signup, generic analytics, and broad background automation.

## Required Implementation Sequence

1. Initialize the Next.js TypeScript/PWA repository following `Engineering/Tech_Stack.md` and
   `Engineering/Folder_Structure.md`.
2. Configure separate development/staging/production managed-service projects and secrets.
3. Implement owner authentication, owner allowlist, RLS default-deny policies, private buckets,
   and test harnesses before feature work.
4. Add only the minimum physical schema and migrations named in `Engineering/Tech_Stack.md`.
5. Implement commands and invariants from `Engineering/API_Contracts.md`.
6. Build Today, Inbox capture, Tasks, Calendar Blocks, and review UI in that order.
7. Add Inngest capture processing with opaque-ID events, idempotency, audit/outbox, AI structured
   output, and batch review policy.
8. Add unit, pgTAP, Playwright, and sanitized AI-evaluation tests before production data.
9. Perform staging migration/restore/authority testing before first production use.
10. Only then begin the release sequence in `Engineering/Tech_Stack.md`.

## Non-Negotiable Product Behaviors

- Never turn raw capture into a task/project/calendar commitment without the defined promotion
  or authority rules.
- Never claim an external action, message, or transaction occurred without provider confirmation.
- Never hide stale integration data.
- Never shame a lapse, overload state, or missed task.
- Never treat a generic AI guess as a verified personal fact.
- Never expose sensitive content, credentials, or tokens in logs, jobs, analytics, or prompts
  outside the approved consent/authority model.
- Never expand Today beyond one focus and five tasks to make the dashboard feel comprehensive.

## Documentation Update Rules During Implementation

- Append material decisions to `DECISIONS.md` before ending a session.
- Add missing requirements, conflicts, and policy gaps to `QUESTIONS.md`; do not invent answers.
- Update `PROJECT_STATE.md` with real implementation status, failures, and next step.
- Keep requirements canonical: link to the root knowledge base rather than copying product rules
  into source-code comments or duplicate project docs.
- Create implementation documents only where `KNOWLEDGE_ARCHITECTURE.md` gives them a stable
  ownership reason.

## Open Decisions That Must Be Resolved or Safely Deferred

These do not block local development of the first vertical slice, but must not be guessed:

- Data residency and AI-inference locality.
- AI budget/cost cap, response latency target, and auto-accept/review thresholds.
- Retention, review, correction, export, and deletion policy for stored memories.
- Notification channels, quiet hours, volume limits, and escalation thresholds.
- Final sleep transition, health/calendar constraints, and baseline metrics.
- Finance model scope, calendar auto-rescheduling, timezone/travel, taxonomy choices, and
  timeline visibility.
- Google Calendar scopes, Gmail categories/senders, health provider/data types, WhatsApp routing,
  GitHub activity scope, and bank/UPI provider feasibility.
- Client/RTO project delivery constraints and the Stake football-betting rule conflict.

## Definition of Vertical-Slice Success

The slice is successful only when the owner can sign in, capture a text thought, see it persist
immediately in Inbox, have it processed asynchronously into a reviewable suggestion, accept/edit
or reject it, create/schedule real work, and see the result correctly bounded on Today — with
source provenance, timeline history, owner isolation, and test coverage intact.

Do not move on merely because screens render. The product loop, audit behavior, privacy gates,
and recovery path must work together.