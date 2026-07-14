# Product Requirements Document

**Status:** Initial release PRD, 2026-07-13. This document is the concise product contract for
implementation. Detailed behavior, data, UI, architecture, and engineering requirements remain
canonical in the linked documents rather than duplicated here.

## Product

LifeOS is an AI-first personal operating system for one primary user. It acts as a second brain,
executive assistant, planner, project manager, coach, memory, and decision-support system.

It must reduce cognitive load: capture what the user would otherwise need to remember, connect it
to goals and context, prioritize the next useful action, and hide irrelevant work. It is not a
generic todo app, calendar clone, habit tracker, journal, CRM, or chatbot.

## Problem

The user has a large number of goals, urgent client commitments, business opportunities, habits,
ideas, and long-term ambitions. When uncertainty or several problems arrive together, a normal
productivity tool adds another layer of clutter instead of restoring direction.

The user needs a system that:

- Captures information quickly from many contexts.
- Preserves it as structured, connected, explainable memory.
- Keeps real commitments, urgent work, and time visible without showing the entire backlog.
- Anticipates predictable regret and goal risk before it happens.
- Learns from outcomes and overrides without guilt or coercion.

## Product Principles

1. Built for years, not a week.
2. Minimum friction in every function.
3. A reasoning second brain, not just searchable storage.
4. Ethical and morally correct behavior with user control.
5. Aligned to the user's values while proactively anticipating future regret, risks, and
   opportunities.

The detailed principles and future-self decision guard are in
[Design Principles](../CONTEXT/Design_Principles.md) and
[Decision Guard](../CONTEXT/Decision_Guard.md).

## Target User and Scope

### Initial User

One primary owner. Clients, leads, contacts, and collaborators are records connected to the
owner, not application users. Multi-user/household/team collaboration is out of scope for v1.

### Active Life Areas

Health/Fitness, Career/Job Search, Learning/Creative Work, Agency/Client Work, Finance/Spending,
Startup/Ideas, Family/Relationships/Social Life, Home/Administration, and
Entertainment/Digital Life. See [Life Areas](../DISCOVERY/Life_Areas.md).

## First Release: Vertical Slice

The first release validates one complete loop, not all modules:

1. Owner signs in through Google or passwordless email fallback.
2. Owner sees Today: one focus, up to five tasks, day calendar, and relevant status.
3. Owner captures a typed thought without categorizing it.
4. LifeOS persists the raw capture to Inbox immediately with source provenance.
5. Background AI turns it into a structured, source-backed suggestion.
6. High-confidence/low-consequence processing may be accepted automatically; otherwise the owner
   can accept, edit, defer, or reject it in batch review.
7. A confirmed suggestion becomes a Task or Knowledge Link, then may be scheduled if concrete.
8. The action, source, rationale, and outcome remain visible in history.

The full technical scope and exclusions are in [Implementation Handoff](../IMPLEMENTATION_HANDOFF.md).

## Functional Requirements

### FR-1: Owner Access and Isolation

- Authenticate through Google sign-in with passwordless email fallback.
- Restrict v1 to the approved owner.
- Enforce owner isolation with RLS and server-side authorization.

### FR-2: Fast Capture and Inbox

- Accept typed capture in the first slice without required category/project/task fields.
- Preserve raw content and source before AI processing.
- Show capture/processing/review status.
- Support later capture channels through the same Inbox pipeline: keyboard, chat, voice, mobile,
  browser/share, and approved integrations.

### FR-3: Structured Memory and Review

- Generate summaries, topics/entities, and related-record suggestions from captured content.
- Preserve source, processing version, confidence, and review outcome.
- Never convert an AI suggestion into a user commitment silently when it is ambiguous,
  sensitive, or consequential.
- Preserve corrections and supersession rather than replacing history.

### FR-4: Tasks, Calendar, and Today

- Create, complete, defer, block, and reschedule tasks with reason/history where material.
- Use a calendar-first model for concrete work and fixed commitments.
- Keep ambiguous work flexible until clarified.
- Prevent calendar conflicts with fixed commitments.
- Bound Today to exactly one focus and no more than five tasks, plus relevant habits/training,
  schedule, and material AI guidance.

### FR-5: AI Guidance and Safety

- Proactively intervene only for actionable deadline/client risk, rule risk, overload,
  context-switching, clear better actions, slipping goals, or time-sensitive opportunities.
- Use direct/respectful challenge for hard-risk cases and collaborative recommendations for
  normal planning.
- Apply a pause-and-override decision guard before predictable impulse regret when detectable.
- Never shame, manipulate, invent facts, falsely claim external action, or bypass user control.

### FR-6: History, Explainability, and Reliability

- Record meaningful mutations in append-only Timeline Events with actor, reason, source, and
  correlation ID.
- Persist an outbox intent with each consequential mutation needing asynchronous work.
- Keep raw capture and manual workflows usable when AI or integrations fail.
- Show stale integration status instead of treating old data as current.

## Non-Functional Requirements

- **Privacy:** consent before persisting highly sensitive content or sending it to cloud AI;
  credentials never enter general memory.
- **Security:** default-deny RLS, private source storage, server-only credentials, explicit and
  revocable integration authority.
- **Auditability:** user-significant changes, AI suggestions, reviews, and external outcomes are
  explainable from sources and timeline.
- **Usability:** primary flows are keyboard-first, low-friction, responsive, and avoid complex
  forms for capture.
- **Degradation:** manual capture/planning works without AI or connected providers.
- **Accessibility:** keyboard navigation, readable contrast, focus states, non-color-only status,
  and stable responsive layouts.

## Explicitly Out of Scope for the First Release

- Gmail, GitHub, Calendar, WhatsApp, health, finance, and browser integrations.
- Voice capture, embeddings/vector retrieval, automatic scheduling, reminders, and external
  messages.
- Full finance, agency, fitness, learning, and project-management modules.
- Multi-user collaboration, public signup, broad analytics, and unrestricted automation.

These are planned post-slice capabilities, not rejected requirements. See
[Integration Contract](../Integrations.md) and [Engineering Architecture](../Engineering/Tech_Stack.md).

## Success Criteria

The first slice is ready only when the owner can complete the capture-to-action loop without
losing information or bypassing privacy/audit rules:

1. Sign in and access only owner-scoped data.
2. Capture a text thought in a few seconds.
3. See the raw capture persist immediately in Inbox.
4. See background processing complete or a clear retryable failure.
5. Review and accept/edit/reject a suggestion.
6. Create/schedule a real task without a fixed-calendar conflict.
7. See Today remain bounded to one focus and five tasks.
8. Trace the source, mutation reason, and outcome in timeline history.
9. Verify that owner isolation, consent, audit/outbox, and failure paths pass automated tests.

## Canonical Detail

- [AI Behavior](../AI/Behavior.md)
- [Conceptual Data Model](../Database/Conceptual_Model.md)
- [UI Specification](../UI/Specification.md)
- [Integration Contract](../Integrations.md)
- [AI Architecture](../Architecture/AI_Architecture.md)
- [Engineering Architecture](../Engineering/Tech_Stack.md)
- [API Contracts](../Engineering/API_Contracts.md)
- [Security and Operations](../Engineering/Security_Operations.md)
- [Open Questions](../QUESTIONS.md)