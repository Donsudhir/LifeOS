# Conceptual Data Model

**Status:** Phase 7 v0, captured on 2026-07-13. This is a vendor-neutral model of durable
records and relationships. It intentionally does not choose a database engine, ORM, API, or
physical-table implementation.

## Scope Decisions

- **Primary ownership:** One primary user in v1. Clients, leads, contacts, and collaborators are
  records connected to that user, not LifeOS application users.
- **History:** Preserve a meaningful timeline and reason for changes to work, goals, habits,
  calendar plans, finances, and AI recommendations. Current state is a convenient projection,
  never a replacement for history.
- **Planning:** Calendar-first. Time-block every task or habit with enough clarity to schedule;
  keep ambiguous work as a flexible recommendation until it becomes schedulable. Urgency is a
  primary scheduling input.
- **Finance:** Quick manual capture first. Model external sources and imports from day one so
  bank/UPI, email, and message integrations can connect later without replacing the ledger.

## Universal Record Rules

All durable entities must support:

- Stable ID, creation time, last-update time, and lifecycle status.
- Primary-user ownership.
- Source/provenance when captured by an import, message, email, voice input, or AI extraction.
- Links to related records rather than copied data.
- A user-visible deletion/archive policy where applicable.
- A timeline event for meaningful changes, including the actor (user, AI, integration), action,
  timestamp, old/new values where appropriate, and a short reason when known.

## Core Entities

### 1. Area

Represents a durable life area: Health and Fitness, Career and Job Search, Learning and Creative
Work, Agency and Client Work, Finance and Spending, Startup and Ideas, Family/Relationships,
Home/Administration, and Entertainment/Digital Life.

**Key fields:** name, description, status, sort order.

**Relationships:** An Area groups goals, projects, tasks, habits, financial categories, and
reviews. It does not own their history.

### 2. Goal

Represents an intended outcome at a defined horizon.

**Key fields:** title, area, horizon (six-month, one-year, three-year, ten-year, custom),
target description, target value, unit, baseline value, current value, due date, status,
measurement method, confidence, priority.

**Relationships:** A Goal links to supporting Projects, Habits, Metrics, and Reviews. Progress
is calculated from Metric entries where possible; manually set progress must state its source.

### 3. Metric and Metric Entry

Represents a measurable quantity and its time-series observations, such as body weight, income,
agency revenue, RTO customers, strength lifts, running pace, savings, debt, or books completed.

**Metric key fields:** name, area, unit, direction (increase/decrease/maintain), cadence,
calculation method, status.

**Metric Entry key fields:** metric, value, observed at, source, confidence, note.

**Relationships:** A Metric may support multiple Goals. Entries preserve the baseline and trend
needed to determine whether a goal is slipping.

### 4. Project

Represents a chosen outcome requiring multiple coordinated actions. It must not be created for
every idea or one-off task.

**Key fields:** title, description, area, lifecycle (active, paused, deferred, completed,
cancelled), urgency, priority, outcome, next action, blocker, target date, capacity allocation,
promotion source, status reason.

**Relationships:** A Project links to Goals, Tasks, Milestones, Contacts/Organizations, Documents,
and calendar blocks. A project may be promoted from an Inbox Item. Strategic initiatives remain
projects only when explicitly activated; stages can be represented as milestones or linked
projects rather than duplicated records.

### 5. Milestone

Represents a meaningful project checkpoint or outcome, not every task.

**Key fields:** project, title, target date, status, completion criteria, completion time.

### 6. Task

Represents one actionable unit of work.

**Key fields:** title, description, area, project (optional), status, urgency, priority, due
date, estimated duration, energy requirement, next-action flag, ambiguity status, blocker,
dependencies, created/completed times, completion reason.

**Scheduling rule:** A Task with a clear duration and enough definition may be linked to a
Calendar Block. An ambiguous task remains flexible until clarified; it must not receive a fake
time block just to make a schedule look full.

### 7. Habit and Habit Check-in

Represents recurring behavior, including positive routines and "Never" rules.

**Habit key fields:** title, area, type (do/avoid), frequency, target, schedule preference,
status, linked goal, minimum-day relevance, trigger, default duration.

**Habit Check-in key fields:** habit, occurred at, outcome (completed, skipped, lapsed,
exception), value if measurable, reason, source, note.

**Rule:** A lapse is an observed event, not a moral label. Repeated exceptions can trigger an
AI question about whether the rule or its permitted exceptions need refinement.

### 8. Calendar Block

Represents a scheduled commitment or time allocation.

**Key fields:** title, starts at, ends at, timezone, block type (fixed commitment, task, habit,
focus, recovery, travel, personal), status (planned, completed, skipped, cancelled), flexibility,
urgency, source, linked task/habit/project, reschedule reason.

**Calendar-first rule:** Fixed commitments and concrete work are blocked first. Flexible plans
fill only real available capacity and can be rescheduled with history. Calendar Blocks are not
the source of truth for tasks or habits; they are time-specific instances of them.

### 9. Inbox Item

Represents uncategorized capture: idea, opportunity, article/content, purchase thought, future
plan, observation, or reference.

**Key fields:** raw content, capture type, captured at, source, extracted summary, status
(unprocessed, promoted, archived, discarded), sensitivity, linked promotion target.

**Rule:** An Inbox Item never becomes an active task or project automatically. Promotion must
record the resulting entity and the reason for promotion.

### 10. Contact and Organization

Represents people and organizations relevant to work, agency operations, family/social context,
or opportunities.

**Contact key fields:** name, relationship type, organization, role, contact methods,
importance, privacy level, notes.

**Organization key fields:** name, type (client, prospect, employer, platform, partner, other),
website, status, notes.

**Relationships:** Contacts/Organizations may link to Projects, Tasks, Leads, Opportunities,
Interactions, and Documents. They are not authenticated application users in v1.

### 11. Lead, Opportunity, and Interaction

Supports `offhand.tech` and future agency/client work.

**Lead key fields:** organization/contact, source, service interest, stage, estimated value,
urgency, owner, next action, next-action date, status reason.

**Opportunity key fields:** lead, offer, estimated value, probability, expected close date,
stage, loss/win reason.

**Interaction key fields:** contact/organization, occurred at, channel, summary, outcome,
follow-up task, source.

### 12. Financial Account, Category, Transaction, and Transaction Split

Provides a manual-first ledger while remaining integration-ready.

**Financial Account key fields:** name, account type (cash, bank, UPI, credit, investment,
other), currency, source type (manual, bank import, UPI import, email extraction, message
extraction), integration reference, active status.

**Financial Category key fields:** name, parent category, area, type (income, expense,
transfer), decision-guard relevance, active status.

**Transaction key fields:** account, occurred at, amount, direction, merchant/payee, category,
status (pending, cleared, void), source, external reference, note, review status.

**Transaction Split key fields:** transaction, category, amount, related project/goal, note.

**Rule:** Imported records must retain source/external references for deduplication. Sensitive
financial-access credentials are outside this model and require secure integration handling.

### 13. Rule, Rule Exception, and Decision Guard Outcome

Represents non-negotiable boundaries, permitted exceptions, and proactive guard behavior.

**Rule key fields:** title, area, rule type (avoid, limit, requirement), description, severity,
active status, trigger conditions, default response, linked habits/goals.

**Rule Exception key fields:** rule, scope, justification, starts/ends at, approval source,
status.

**Decision Guard Outcome key fields:** rule/goal conflict, detected at, proposed alternative,
user outcome (cancelled, aligned alternative, continued, deferred), override reason, follow-up
result.

**Rule:** The record preserves advice and user choice. It does not claim that LifeOS controlled
an external transaction or action.

### 14. AI Recommendation and AI Intervention

Represents advice that materially affected planning or required an interruption.

**Key fields:** type (recommendation, warning, decision guard, overload support), trigger,
evidence links, recommended action, urgency, confidence, created at, surfaced at, dismissed at,
accepted/rejected/deferred outcome, user reason, follow-up time.

**Rule:** A recommendation must link to the specific records and facts on which it relies. This
supports honesty, review, and prevention of repeated stale alerts.

### 15. Document, Source, and Knowledge Link

Supports saved content and the future knowledge operating system without forcing it into the
task model.

**Document key fields:** title, content type, canonical content/reference, source, captured at,
sensitivity, processing status, summary, retention status.

**Source key fields:** source type (manual, URL, file, email, message, social, integration),
external reference, captured at, provenance metadata.

**Knowledge Link key fields:** source entity, target entity, relationship type, confidence,
created by, note.

Examples: a Document supports a Project; an Inbox Item relates to a Goal; a Transaction funds a
Project; a Rule protects a Habit. This explicit link model enables knowledge-graph behavior
without forcing arbitrary entity-specific columns everywhere.

### 16. Integration Connection and Authority Profile

Represents a connected external provider, its approved access, and its operational health.

**Integration Connection key fields:** provider, account reference, display name, status
(connected, stale, disconnected, revoked, error), connected at, last successful sync, last
attempt, last error, source metadata.

**Authority Profile key fields:** connection, allowed data categories, read scope, approved
write-action categories, reminder destinations/channels, consent time, revocation time/status,
approval source.

**Rule:** Integration credentials and tokens live in a secure secret-management mechanism outside
general LifeOS records. Imported records point to their Integration Connection/Source for
provenance. Revocation stops future access without silently deleting history; user-controlled
retention/deletion rules govern previously imported content.

### 17. AI Processing Result and Review Queue Item

Represents the versioned output of automated extraction/classification and any user review
required before a proposed mutation becomes durable structured memory.

**AI Processing Result key fields:** source/inbox item, processing version, model/provider
reference, extracted content, proposed entities/links/mutations, confidence, consequence level,
sensitivity assessment, processed at, status, error details.

**Review Queue Item key fields:** processing result, reason for review, suggested action,
priority, queued at, review status (pending, accepted, edited, deferred, rejected), reviewer,
reviewed at, outcome reason.

**Rule:** A Processing Result is immutable after completion. User review creates accepted or
rejected structured records and Timeline Events; it does not alter the original raw input or
processing output. High-confidence auto-accepted processing retains the same provenance.

### 18. Timeline Event

Represents the append-only behavioral history across the model.

**Key fields:** entity type, entity ID, event type, occurred at, actor type, actor reference,
reason, before snapshot/reference, after snapshot/reference, source, correlation ID.

**Rule:** Timeline Events are immutable. Corrections create a new event; they never rewrite the
past. Low-value technical events may be aggregated, but user-significant changes must remain
explainable.

### 19. Review

Represents daily/weekly/monthly/quarterly reflection and decisions.

**Key fields:** review type, period start/end, completion time, wins, misses, bottlenecks,
insights, decisions, next focus, linked goals/projects/tasks, generated-by, user edits.

**Rule:** The Saturday weekly review is a 30-minute maximum calendar commitment. The Review
record is a concise decision artifact, not a journal dump.

## Relationship Summary

```mermaid
erDiagram
    AREA ||--o{ GOAL : groups
    AREA ||--o{ PROJECT : groups
    AREA ||--o{ TASK : groups
    AREA ||--o{ HABIT : groups
    GOAL }o--o{ PROJECT : supported_by
    GOAL }o--o{ METRIC : measured_by
    METRIC ||--o{ METRIC_ENTRY : records
    PROJECT ||--o{ MILESTONE : contains
    PROJECT ||--o{ TASK : contains
    PROJECT }o--o{ CONTACT : involves
    PROJECT }o--o{ ORGANIZATION : serves
    TASK ||--o{ CALENDAR_BLOCK : scheduled_as
    HABIT ||--o{ HABIT_CHECKIN : observed_as
    HABIT ||--o{ CALENDAR_BLOCK : scheduled_as
    INBOX_ITEM ||--o| PROJECT : promoted_to
   INBOX_ITEM ||--o{ AI_PROCESSING_RESULT : processed_as
   AI_PROCESSING_RESULT ||--o{ REVIEW_QUEUE_ITEM : may_require
    CONTACT ||--o{ LEAD : represents
    ORGANIZATION ||--o{ LEAD : represents
    LEAD ||--o{ OPPORTUNITY : advances_to
    CONTACT ||--o{ INTERACTION : has
    FINANCIAL_ACCOUNT ||--o{ TRANSACTION : records
    TRANSACTION ||--o{ TRANSACTION_SPLIT : allocates
    RULE ||--o{ RULE_EXCEPTION : permits
    RULE ||--o{ DECISION_GUARD_OUTCOME : triggers
    AI_INTERVENTION }o--o{ TASK : recommends
    TIMELINE_EVENT }o--|| GOAL : records_change
    TIMELINE_EVENT }o--|| PROJECT : records_change
    TIMELINE_EVENT }o--|| TASK : records_change
```

## Derived Views, Not Primary Records

The following must be calculated from canonical records, never maintained as separate sources of
truth:

- Today: selected focus, up to five tasks, calendar blocks, required habits, material AI alerts.
- Project health: status, blocked work, next action, milestones, capacity, and relevant events.
- Goal progress: target vs. Metric Entries and linked work.
- Habit streak/success rate: Habit Check-ins, with explicitly defined exception behavior.
- Finance totals and budgets: Transactions and Transaction Splits.
- Client/agency pipeline: Leads, Opportunities, Interactions, and follow-up Tasks.

## Data Integrity Rules

1. A Task may belong to one Project, but can link to multiple Goals through Knowledge Links.
2. A calendar block must not be scheduled outside a fixed commitment or overlap another fixed
   block without an explicit conflict/reschedule record.
3. A completed task, habit check-in, milestone, transaction, or recommendation outcome must
   retain its completion/outcome time and source.
4. An archived/deleted record must not break historical Timeline Events or Review links.
5. Imported finance/content records must support deduplication through source and external IDs.
6. Sensitive data must carry a sensitivity classification before persistence; credentials never
   enter general memory records.
7. AI recommendations require evidence links and cannot be promoted into user commitments
   without an explicit user acceptance or a pre-authorized rule.

## Still Open Before Logical/Physical Schema

- Exact taxonomy for statuses, priority, urgency, energy, sensitivity, and areas.
- Multiple currencies, timezone/travel behavior, and whether financial accounts need balances.
- Budget, recurring transaction, debt, asset, and investment requirements.
- Calendar conflict policy, duration estimation, and rescheduling mechanics.
- Contact privacy boundaries, relationship data depth, and communication-consent requirements.
- Full retention/deletion policy and which Timeline Events are user-visible.
- Whether AI recommendations are immutable records or can be revised with version links.