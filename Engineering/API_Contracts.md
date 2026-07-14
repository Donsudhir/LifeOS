# API and Command Contracts

**Status:** Recommended Phase 11 v0, 2026-07-13. This defines stable application boundaries,
not final HTTP route names. UI server actions, route handlers, Inngest functions, and integration
webhooks invoke the same validated command layer.

## Contract Rules

1. Every input is validated by a Zod contract before domain work starts.
2. Every command verifies user ownership, sensitivity consent, and integration/delivery authority
   relevant to the action.
3. Every consequential mutation writes canonical records, an append-only Timeline Event, and an
   outbox record in one database transaction.
4. Commands return typed result states; expected validation/authority/conflict failures are not
   generic server errors.
5. The UI never sends raw credentials, database identifiers from another owner, or trusted AI
   mutation payloads without server-side verification.
6. External webhooks and background events carry opaque IDs and correlation IDs, never raw
   personal content or tokens.

## Result Envelope

All command/API results follow this logical shape:

```ts
type Result<T> =
  | { ok: true; data: T; correlationId: string }
  | {
      ok: false;
      code:
        | "VALIDATION_FAILED"
        | "UNAUTHENTICATED"
        | "FORBIDDEN"
        | "CONSENT_REQUIRED"
        | "AUTHORITY_REQUIRED"
        | "CONFLICT"
        | "NOT_FOUND"
        | "STALE_SOURCE"
        | "RATE_LIMITED"
        | "RETRYABLE_FAILURE";
      message: string;
      fieldErrors?: Record<string, string[]>;
      correlationId: string;
    };
```

The exact TypeScript implementation may evolve, but all clients need a stable distinction between
success, correction-needed, authority-needed, conflict, stale data, and retryable failure.

## Vertical-Slice Commands

### `captureInboxItem`

**Intent:** Persist fast typed capture without forcing immediate classification.

**Input:** raw content, optional capture type, optional source metadata, optional local capture
time, optional sensitivity declaration.

**Behavior:** Create Source, Inbox Item, Timeline Event, and outbox job atomically. If the user
declares or the system later detects high sensitivity, block cloud-AI persistence/processing until
the required consent exists.

**Output:** Inbox Item ID, processing status, correlation ID.

### `processCapturedSource`

**Invoker:** Inngest worker only.

**Intent:** Produce an immutable AI Processing Result from a Source/Inbox Item.

**Input:** source ID, processing-version ID, correlation ID.

**Behavior:** Fetch owner-scoped content, apply sensitivity/consent policy, run structured
extraction, persist result, decide auto-accept vs. review queue, and write timeline events.

**Output:** processing result ID, review status, generated record IDs if auto-accepted.

### `reviewProcessingSuggestion`

**Intent:** Accept, edit, defer, or reject a queued AI proposal.

**Input:** review queue ID, decision, optional edited payload, optional reason.

**Behavior:** Revalidate edited payload. On acceptance, promote into a Task or Knowledge Link in
the first slice, preserving source/result provenance. On rejection/defer, retain history without
creating a commitment.

**Output:** review outcome, promoted record IDs, correlation ID.

### `createTask`

**Intent:** Create a user commitment manually or from confirmed review.

**Input:** title, optional project/area, urgency, priority, due date, estimate, energy,
description, source references, optional initial calendar placement.

**Behavior:** Create Task and timeline event. A calendar block is created only if placement is
concrete, non-conflicting, and allowed by the user/authority context.

**Output:** task ID and optional calendar block ID.

### `updateTaskStatus`

**Intent:** Complete, defer, reopen, cancel, or mark a task blocked.

**Input:** task ID, target status, optional reason, optional completion time.

**Behavior:** Validate allowed state transition; write task mutation, timeline event, and any
needed follow-up/unschedule behavior. A task's history is never overwritten.

**Output:** updated task state and timeline event ID.

### `scheduleCalendarBlock`

**Intent:** Time-block a concrete task, habit, focus, recovery period, or fixed commitment.

**Input:** entity link (optional), title, start/end time, timezone, block type, flexibility,
source/authority context.

**Behavior:** Detect fixed-event conflicts. For manual actions, create or return a conflict. For
automation, require the matching calendar-write authority profile. Record reschedule reason when
the change affects deadlines, goals, rules, or repeated patterns.

**Output:** calendar block ID, conflict list if applicable.

### `rescheduleCalendarBlock`

**Intent:** Move or defer an existing flexible block.

**Input:** block ID, new start/end, timezone, reason where required.

**Behavior:** Fixed external events cannot be moved. Preserve original timing and reason in the
timeline; do not silently overwrite recurring reschedule patterns.

**Output:** new/current block state, timeline event ID, conflicts if applicable.

### `getTodayPlan`

**Intent:** Build the bounded Today read model.

**Input:** requested date/timezone.

**Behavior:** Read calendar, eligible tasks, required habits/training, current focus, and material
AI interventions. Enforce one focus and up to five tasks in the returned view.

**Output:** Today plan plus freshness/provenance metadata for integration-derived data.

## Later Commands by Feature Slice

| Feature | Commands | Authority notes |
|---|---|---|
| Projects | `createProject`, `setProjectNextAction`, `updateProjectStatus` | User confirmation for activation/defer/cancel. |
| Goals/Metrics | `recordMetricEntry`, `linkGoalWork`, `setGoalTarget` | AI may update only verified derived progress. |
| Habits/Rules | `checkInHabit`, `recordRuleException`, `resolveDecisionGuard` | Lapses never use shame labels; exceptions retain reason. |
| Reviews | `prepareWeeklyReview`, `confirmReviewDecisions` | Draft automated; consequential decisions confirmed. |
| Finance | `captureTransaction`, `categorizeTransaction`, `importTransactions` | Import requires financial authority; credentials external to domain records. |
| Agency | `createLead`, `recordInteraction`, `advanceOpportunity` | Contact privacy and external-send authority apply. |
| Integrations | `connectProvider`, `grantAuthority`, `revokeAuthority`, `syncProvider` | Scope and action categories are independently checked. |
| Notifications | `createReminder`, `deliverReminder`, `sendExternalMessage` | Channel, destination, category, quiet hours, and volume authority required. |

## Read Models

Read models are optimized views derived from canonical entities. They must not become a second
write source of truth.

- **Today Plan:** focus, up to five tasks, calendar blocks, required habits, material alerts.
- **Calendar:** fixed and flexible blocks plus conflict/stale-source state.
- **Inbox Queue:** raw captures, processing state, suggested promotions, review count.
- **Project Health:** outcome, next action, blockers, milestones, linked work, capacity, history.
- **Goal Scorecard:** target, baseline, current metric/trend, linked work, confidence.
- **Review Draft:** wins, misses, bottlenecks, metrics, proposed decisions, next focus.

## HTTP and Webhook Boundary

- Prefer server actions or server-rendered reads for first-party UI interactions.
- Use REST-like route handlers only for external clients, browser extension capture, health
  checks, provider webhooks, push subscriptions, and integration callbacks.
- Verify provider webhook signatures before parsing/processing payloads.
- Webhooks are idempotent: save provider event identity first, then enqueue work through the
  outbox. Replays must not duplicate domain mutations or notifications.
- Browser extension/mobile capture endpoints authenticate the owner and use the same
  `captureInboxItem` command, never a separate capture database path.

## Authorization Decision Order

For any mutation, evaluate in this order:

1. Authenticate session or verified provider callback.
2. Resolve primary-user ownership and RLS scope.
3. Validate contract input.
4. Check sensitivity consent if personal content is being persisted/sent to AI.
5. Check integration/delivery authority for any provider action.
6. Check domain rule/safety constraints and calendar conflict policy.
7. Execute transaction, timeline event, and outbox record.
8. Return typed outcome; execute external side effect asynchronously where applicable.

## Non-Negotiable Invariants

- A task extracted by AI cannot silently become a user commitment.
- An external message cannot be sent merely because an integration is connected.
- An integration callback cannot mutate a record outside the owner/authority scope.
- A command cannot report external delivery success before provider confirmation.
- A domain mutation cannot bypass timeline/outbox creation.
- A client/API response cannot include credentials, private raw source content, or irrelevant
  sensitive fields.