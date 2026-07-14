# Security, Privacy, and Operations

**Status:** Recommended Phase 11 v0, 2026-07-13. These are minimum implementation and release
requirements for a system that holds personal goals, health context, finance records, source
content, integrations, and AI-derived memory.

## Security Baseline

### Access Control

- Use Supabase Auth with Google OAuth and passwordless email fallback.
- Enforce a primary-owner allowlist for v1; do not expose open public registration.
- Enable Row Level Security on every application table and private storage bucket. Default deny.
- Server-only service credentials never enter client bundles, browser storage, source captures,
  screenshots, logs, or AI prompts.
- Require MFA on Vercel, Supabase, OpenAI, Inngest, Nango, Sentry, source-control, and domain/
  email-provider owner accounts.
- Separate development, staging, and production projects, secrets, data, and provider accounts.

### Secrets and External Credentials

- Provider access/refresh tokens live only in the integration gateway or approved secret manager,
  never in general Postgres records, Timeline Events, documentation, or AI memory.
- Application secrets live only in managed environment-secret settings and local developer secret
  files excluded from version control.
- Rotate/revoke credentials on suspected exposure; record operational remediation without copying
  the secret into the incident log.
- Redact authorization headers, cookies, tokens, raw content, and financial identifiers from logs.

### Sensitive Data

- Apply the consent gate in `AI/Behavior.md` before persisting highly sensitive information or
  sending it to cloud AI.
- Sensitive classifications include credentials, government identifiers, detailed medical data,
  account-access details, intimate/sexual data, highly private relationship data, and exact
  location/security details.
- Do not claim end-to-end encryption in v1. Managed encryption at rest/in transit is not a
  substitute for a deliberate field-level-encryption and key-lifecycle design.
- Store files/audio in private buckets; use short-lived signed access for authorized retrieval.
- Preserve a user-facing path to review, correct, export, archive, and delete eligible memory in
  later feature slices. Retention/deletion policy remains a product decision, not an omission.

### AI Data Handling

- Cloud AI is the default capability path, but raw sensitive content does not leave LifeOS until
  required consent is recorded.
- Use direct provider APIs from server workers; no client-side AI keys.
- Disable provider-hosted memory/thread/vector features for personal LifeOS memory unless a later
  decision explicitly evaluates their privacy, retention, and deletion behavior.
- Pass minimal scoped context to models; never place raw capture content in job payloads,
  monitoring events, analytics, or generic error reports.
- Preserve AI input/source references, processing version, output, confidence, and review
  outcome for explainability, but apply sensitivity and retention rules to those artifacts too.

## Integration Safety

- Authentication, AI-processing consent, integration authority, and delivery authority are
  distinct grants checked at action execution time.
- Each authority grants only provider, account, data category, read scope, write category,
  destination/channel, and time/volume scope explicitly approved by the user.
- External writes and messages are asynchronous, idempotent, auditable, and only marked
  successful after provider confirmation.
- Provider webhooks require signature verification, event deduplication, and scoped processing.
- Disconnected/stale sources are visibly labeled; manual fallback remains available.
- Gmail, WhatsApp, bank/UPI, and health integrations need their own privacy, scope, and provider
  compliance review before production activation.

## Reliability and Data Integrity

### Transactional Writes

Every consequential mutation writes, in one transaction:

1. Canonical domain record change.
2. Append-only Timeline Event.
3. Transactional outbox job when follow-up processing/delivery is needed.

No external API call occurs inside the database transaction. The worker consumes an outbox record
after commit and records result/retry state with a correlation ID.

### Jobs and Retries

- Use idempotency keys for outbox and provider operations.
- Classify failures: retryable transient error, authority/consent failure, validation failure,
  provider permanent failure, and unexpected defect.
- Retry only safe/idempotent work with bounded backoff; avoid retry storms.
- Show processing/delivery state to the user when it affects a promise or decision.
- Failed capture processing never loses raw source data; it remains retryable/manual-reviewable.

### Backups, Export, and Recovery

- Enable managed database backups and verify restore procedure before production use.
- Back up important private files separately; database backups alone do not guarantee restoration
  of deleted storage objects.
- Provide exportable owner data for core records and source metadata before relying on the system
  as a second brain.
- Rehearse database restore and file recovery using non-production data. Record recovery time and
  gaps found.

## Observability

- Use a correlation ID across user command, Timeline Event, outbox job, AI processing, provider
  action, and Sentry trace.
- Monitor failed processing, retry exhaustion, stale sync, unauthorized attempts, calendar sync
  errors, and undelivered reminders.
- Disable session replay and request-body capture by default. Do not emit raw personal content to
  Sentry, Vercel logs, Inngest event payloads, or analytics.
- Start without product analytics. Any later analytics requires explicit opt-in and a strict,
  metadata-only event allowlist.

## Testing Gates

### Unit and Integration

- Command validation and typed failure outcomes.
- Authority, consent, owner-scope, and rule/decision-guard evaluation.
- Calendar conflict/reschedule and timeline/outbox invariants.
- Idempotency and provider webhook replay behavior.
- Finance invariants before finance imports or budgets are activated.
- Sanitized AI evaluation fixtures for extraction, sensitivity, date parsing, and cases where AI
  must not silently create a commitment.

### Database

- pgTAP tests for RLS negative cases, owner isolation, immutable Timeline/Processing Result
  behavior, constraints, triggers, and private storage policy.
- Migration test from prior schema version for every production database change.

### End-to-End

- Sign-in and owner access.
- Typed capture to review accept/edit/reject.
- Task creation, completion, rescheduling, and Today cap.
- Mobile layout and PWA installation.
- Calendar conflict display and manual fallback during simulated provider outage.
- Real-device validation later for voice, push, and WhatsApp delivery.

## Deployment Flow

1. Pull request: lint/type/test, unit/integration/pgTAP suite, and preview deployment with fake
   providers only.
2. Staging: migration rehearsal, sanitized fixtures, integration sandbox/limited test account,
   e2e smoke test, observability checks.
3. Production: reviewed migration, deploy, smoke test, alert verification, no test fixtures or
   preview providers pointed at personal production data.
4. Rollback: application rollback plus forward-fix database migration; never destructive schema
   rollback against personal production history without an explicit recovery plan.

## Release Checklist

- [ ] Owner allowlist and platform MFA enabled.
- [ ] RLS/storage policies tested with deny-by-default behavior.
- [ ] Secrets separated by environment and absent from logs/source.
- [ ] Consent/authority checks enforced in commands and workers.
- [ ] Timeline/outbox/idempotency tests passing.
- [ ] Backup, export, and restore rehearsal completed.
- [ ] Error monitoring redaction confirmed.
- [ ] AI evaluation fixtures pass required no-mutation/sensitive-data cases.
- [ ] Integration sandbox behavior verifies stale/error/manual fallback.
- [ ] Production user journey works without optional integrations.

## Open Operational Decisions

- Production region and data-residency requirements, especially AI inference locality.
- Exact retention/deletion/export policy and user-facing controls.
- SLOs for capture persistence, planning response, processing latency, and provider sync staleness.
- Monthly AI cost cap and cost-alert thresholds.
- Incident-response channel and procedure for the single-owner v1.