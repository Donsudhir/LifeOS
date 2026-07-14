# Integration Contract

**Status:** Phase 9 v0, captured on 2026-07-13. This defines user-facing integration behavior
and permission boundaries. Provider SDKs, credentials, webhook mechanics, and deployment are
engineering decisions for later phases.

## Integration Principles

1. LifeOS remains useful without every integration. Manual capture, planning, and review must
   keep working when a provider is unavailable or disconnected.
2. Each connection is least-privilege by default and records its current permission/authority.
3. External writes require explicit one-time approval for a defined action category. A connected
   account is never blanket approval to modify anything.
4. Every import and external write records its source, timestamp, authority, and result.
5. Stale, failed, or disconnected data is visibly labeled; LifeOS must not silently treat it as
   current.
6. Secrets are never stored in general LifeOS memory or documentation.

## First Usable Version

### Google Calendar

**Purpose:** Read fixed commitments, show the real schedule, and support calendar-first planning.

**Read behavior:** Import calendar events with source/provenance and sync health status.

**Optional approved writes:** Create or update LifeOS calendar blocks only after the user grants
one-time authority for that defined category. Fixed external events are never moved by LifeOS.

**Failure behavior:** Show the last successful sync time and stale-data warning. Continue with
manual Calendar Blocks; do not claim availability is current.

### GitHub

**Purpose:** Track contribution consistency, repositories, portfolio activity, and potentially
relevant project signals.

**Read behavior:** Import selected-account contribution/activity data and explicitly connected
repositories. Associate data with career/portfolio metrics only when the relationship is clear.

**Write behavior:** Not approved by default. Any future repository, issue, or pull-request write
action requires its own explicit authority profile.

**Failure behavior:** Mark GitHub-based progress stale; retain manual contribution check-ins and
do not infer missing contributions from disconnected data.

### Gmail

**Purpose:** Surface user-authorized work signals such as client deadlines, applications,
opportunities, receipts, and follow-ups.

**Read behavior:** Process only approved account/mailbox scope and user-authorized categories or
senders. Extract candidate tasks, deadlines, contacts, and sources into reviewable Inbox items;
never silently create commitments from an email.

**Write behavior:** No sending, archiving, labeling, or deleting by default. Future writes need
separate explicit authority.

**Failure behavior:** Show stale status and keep manual capture/search working. Do not claim an
email deadline was checked after the last successful sync.

### WhatsApp Reminders

**Purpose:** Deliver selected urgent reminders where the user will notice them.

**Outbound behavior:** Send only the reminder types, phone/chat destinations, quiet hours, and
frequency approved by the user. Each message links back to the underlying LifeOS decision/task
where possible.

**Inbound behavior:** Not assumed for v1. Reading or processing chats requires separate,
explicit discovery and authorization.

**Failure behavior:** Log delivery failure, show it in-app, and fall back to enabled phone push
or calendar notification. Never report a reminder as delivered without provider confirmation.

### Health and Fitness Tracker

**Purpose:** Import health/fitness signals that support sleep, training, running, recovery, and
goal-progress views.

**Read behavior:** Read-only import for explicitly selected data categories and provider. This
may include activity, workout, steps, heart rate, sleep, or other metrics only after the user
selects them.

**Write behavior:** Not approved in v1.

**Failure behavior:** Mark imported health metrics stale; allow manual metrics and habit
check-ins to continue. Do not make medical claims from incomplete or stale data.

### Browser Capture

**Purpose:** Capture links, articles, videos, posts, ideas, and references into the unified
Inbox/knowledge pipeline.

**Behavior:** Browser extension or share flow sends a user-initiated capture with URL, title,
selected text/notes when available, capture time, and source context. It creates an Inbox Item,
not an automatic task or project.

**Write behavior:** User-initiated capture is the approved authority. Background capture or
browser-history collection is not assumed.

**Failure behavior:** Clearly indicate that capture was not saved and preserve user-entered text
locally until it can be retried where technically feasible.

## Reminder Delivery Policy

Approved reminder surfaces:

1. Phone push notification.
2. Calendar notification.
3. WhatsApp.

Reminder channel, quiet hours, maximum daily interruptions, and escalation thresholds remain
open. A reminder is sent only when the AI Behavior Contract permits an intervention and the
channel is approved for that reminder category.

## Future-Sprint Integrations

These remain documented as future candidates, not v1 requirements:

- Bank and UPI transaction sources.
- Instagram content capture and auto-sync research.
- Notion import.
- Other content sources, messaging systems, and expense systems.

Each must follow the same authority, provenance, stale-data, and manual-fallback model.

## Authority Model

Every connection has an authority profile with:

- Provider and account identity/reference.
- Allowed data categories.
- Read scope.
- Approved write action categories.
- Reminder destinations and allowed channels, where applicable.
- Consent timestamp and revocation state.
- Last successful sync, current status, and last error.

The user can revoke an authority profile. Revocation stops future access; records already
imported follow the product's future retention/deletion controls.

## Open Integration Decisions

- Which Gmail categories/senders should be processed first.
- Which health provider and data categories are desired.
- Which Google Calendar(s) are in scope and whether LifeOS creates a dedicated calendar.
- WhatsApp destination(s), quiet hours, reminder types, and daily volume limit.
- Whether GitHub repository activity beyond contributions is needed in v1.
- Exact bank/UPI provider and data-access possibilities when finance integration starts.