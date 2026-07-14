# AI Architecture

**Status:** Phase 10 v0, captured on 2026-07-13. This defines responsibilities, data flow,
authority, and safety behavior. Models, prompts, queues, vector stores, infrastructure, and
orchestration frameworks are Phase 11 engineering decisions.

## Goals

1. Turn captured information into structured, connected memory that acts as a second brain.
2. Use memory to plan, retrieve, recommend, schedule, review, and support learning.
3. Auto-process high-confidence work; batch uncertain, sensitive, or consequential work.
4. Keep user commitments, external writes, sensitive memory, and safety boundaries explicit.
5. Stay useful if AI processing or integrations are unavailable.

## Operating Posture

- Cloud AI first for general capability.
- Highly sensitive content requires explicit persistence consent under `AI/Behavior.md`.
- AI may classify/link Inbox items, prepare weekly reviews, and update derived goal progress
  from connected data when confidence and authority permit.
- The user expects tasks/deadlines, flexible scheduling, reminders, and external messages to be
  automatable after reliability is established, but each requires the authority rules below.
- High-confidence, low-consequence processing is auto-accepted. The remaining work is batched
  for review rather than demanding individual review immediately.

## Components

### Capture Gateway

Accepts keyboard, chat, voice, mobile, browser/share, manual, and authorized-import capture.
It creates a raw Inbox Item and Source immediately, before AI work begins, so no capture is lost
if processing fails.

### Content Processing Pipeline

For each raw capture, the pipeline:

1. Extracts, transcribes, or OCRs content where needed.
2. Identifies type, language, entities, topics, dates, commitments, urgency, and sensitivity.
3. Produces a concise summary.
4. Proposes links to Goals, Projects, Tasks, Contacts, Rules, and Documents.
5. Proposes tasks, deadlines, learning prompts/flashcards, or follow-ups when supported.
6. Assigns confidence and consequence level to every proposed mutation.
7. Auto-accepts or queues the result according to the mutation policy.

Raw content, source provenance, extraction output, processing version, confidence, and review
outcome are preserved. Reprocessing creates a new result/version; it never overwrites the raw
capture.

### Structured Memory and Knowledge Graph

The canonical database owns durable facts. The memory layer retrieves across explicit Knowledge
Links, entity relationships, Sources, Timeline Events, summaries, and future semantic indexes.

It supports four complementary memory types:

- **Factual:** tasks, commitments, goals, projects, people, decisions, rules, and metrics.
- **Episodic:** what changed, when, why, and what outcome followed.
- **Semantic:** related topics, content, concepts, and patterns.
- **Procedural:** preferences, systems, decision guards, and interaction policies.

Every stored inference remains distinguishable from a verified fact through provenance,
confidence, source, and review status. Corrections and supersessions preserve history.

### Retrieval and Context Assembly

For every answer, plan, or intervention, assemble a bounded context from the current request or
day; relevant Goals, Projects, Tasks, Calendar Blocks, Habits, Rules, and Metrics; recent
Timeline Events; active AI recommendations; user preferences; and supporting sources.

Context selection prefers current, high-confidence, directly-linked records. It must surface
stale, missing, and contradictory information rather than invent missing context.

### Planning and Scheduling Engine

Prioritizes using urgency, deadlines, consequences, goal links, duration, energy, fixed calendar
commitments, available capacity, and the systems defined in `DISCOVERY/Systems.md`.

- Calendar-first: concrete work is proposed in real available time.
- Flexible planning: ambiguous work remains a recommendation until clarified.
- Daily cap: one focus and no more than five tasks.
- Overload: apply the reset protocol and propose one stabilizing action.
- Explainability: every priority or scheduling recommendation links to evidence and reason.

Fixed external calendar events are never changed by the planner. Flexible blocks may be created
or moved only through a matching approved authority profile.

### Coach and Decision Guard

Applies the adaptive style defined in `AI/Behavior.md` and `CONTEXT/Decision_Guard.md`.

- Be direct for deadline, client, rule, safety, or predictable-regret risks.
- Be collaborative for normal planning, opportunities, and tradeoffs.
- Never shame, manipulate, overstate certainty, or create coercive external blocks.
- Learn from overrides without silently weakening rules.

### Review and Reflection Engine

Prepares weekly review drafts from work outcomes, habit check-ins, metrics, finances, calendar
history, client work, and prior AI outcomes. It produces concise wins, misses, bottlenecks,
patterns, decisions, and next focus for the 30-minute Saturday review.

The user confirms consequential conclusions or planned changes. A Review is a structured decision
artifact, not a generic journal.

### Automation and Delivery Gateway

Executes approved actions through Integration Connections:

- Calendar/reminder actions require matching approved authority.
- External messages require explicit destination, category, and channel authority.
- Provider delivery confirmation is required before marking external-message success.
- Failures record outcome, expose stale/error state, and fall back to manual or in-app behavior.
- Automation never bypasses consent, decision guards, or safety boundaries.

## Mutation Policy

| Outcome | Default handling |
|---|---|
| High-confidence summary, tags, topics, entity links | Auto-accept with provenance/confidence |
| Weak or ambiguous classification/link | Batch review |
| Task or deadline extracted from content | Suggest/batch review; no silent user commitment |
| Flexible calendar block | Auto-schedule only with approved authority; otherwise suggest |
| Goal progress from verified connected data | Auto-update derived view; retain source Metric Entry |
| Weekly review draft | Auto-prepare; user confirms decisions and changes |
| Reminder | Auto-deliver only under approved channel/category/limits |
| External message | Requires explicit destination/category authority and delivery confirmation |
| Sensitive fact | Explicit consent before persistence |
| Rule or goal conflict | Decision guard with fast user override |

## Capture-to-Memory Flow

```mermaid
flowchart LR
    A[Capture or Import] --> B[Raw Inbox Item and Source]
    B --> C[Extraction and Classification]
    C --> D[Summary, Entities, Links, Suggestions]
    D --> E{Confidence and Consequence}
    E -->|High confidence, low consequence| F[Structured Memory]
    E -->|Ambiguous, sensitive, consequential| G[Batch Review Queue]
    F --> H[Timeline Event and Knowledge Links]
    G --> I[Confirm, Edit, Defer, or Reject]
    I --> H
```

## Plan-to-Action Flow

```mermaid
flowchart LR
    A[Calendar, Work, Goals, Rules, Metrics] --> B[Context Assembly]
    B --> C[Planning and Scheduling]
    C --> D[Today: One Focus and up to Five Tasks]
    C --> E{Action Needs Authority?}
    E -->|No| F[In-app Recommendation]
    E -->|Approved| G[Integration Delivery Gateway]
    E -->|Unapproved| H[Ask or Suggest]
    F --> I[Outcome and Timeline Event]
    G --> I
    H --> I
```

## Failure and Degradation

- Persist raw capture before processing; failed processing is retryable.
- When AI is unavailable, Inbox, manual tasks, calendar, habits, metrics, and reviews still work.
- When an integration is unavailable, display stale status and keep manual fallback available.
- When memory conflicts or is missing, disclose uncertainty and ask a focused question if material.
- Model errors must not create irreversible commitments, external writes, or fabricated facts.
- Consequence-producing actions remain traceable to sources, reasoning, authority, and outcome
  through Timeline Events.

## Open Architecture Decisions

- Confidence/consequence thresholds for auto-accept vs. review.
- Review queue cadence and maximum batch size.
- Semantic retrieval/indexing approach and quality evaluation metrics.
- Provider routing, cost caps, latency targets, and fallback models.
- Prompt/version management and evaluation harness for planning/coach behavior.
- Background retry, idempotency, and event-delivery guarantees.
- Consent UX and secure encryption/key-management implementation for sensitive data.