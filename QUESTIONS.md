# Open Questions

These block further discovery or contain contradictions worth resolving. Answer directly in
this file (or in conversation, then have the agent fold the answer back in here) — do not let
the coding agent guess.

## Phase 1 — Identity (unanswered)

**Captured answers are in `DISCOVERY/Identity.md`; only unresolved questions remain.**

1. **Biggest fears** — Failure, regret, being average, money, health, losing parents, never
   building something meaningful, other?

## Values / ethics clarification

- Your personal values rank Money, Freedom, Mastery, Health, and Family. You stated that you
  currently want no personal limit on what you achieve in pursuit of wealth. What personal
  lines must not be crossed for a life you would still respect? The product will not assist with
  illegal, exploitative, coercive, or harmful activity regardless of the answer.

## Contradictions / assumptions to validate

- **Stake football betting** appears in your todo list ("bet on stake football") alongside a
  hard rule of "no impulse purchases" and a broader discipline-focused 6-month plan (quitting
  smoking/weed/intoxicants, fixing sleep, building financial discipline for the agency). Is
  betting something you want LifeOS to actively track/support, something you want limited
  (e.g., budgeted, logged, capped), or something that should be added to the "Never" list
  instead? Needs a decision before Habits/Rules modules are finalized.
- **Caffeine** — attachment says "reduce caffeine (none after afternoon)"; your message says
  "caffeine a little" under quit and separately "avoiding coffee after afternoon" under
  start — treating these as the same rule (cut back overall, hard stop after early afternoon).
  Confirm this is correct, and confirm what "afternoon" means as a cutoff time.
- **"Todos" vs. recurring habits** — Some brain-dump items (e.g., health/dental checkup, DSSB
  form, resumes, Airdawg Labs application) are one-time todos, while others （job applications,
  GitHub contributions, gym, reading, essays) are daily habits. `DISCOVERY/Todos.md` and
  `DISCOVERY/Habits.md` currently split them this way — confirm the split is right, especially
  for "apply for all kinds of platforms like Outlier and Mercor" (one-time setup vs. ongoing).

## Missing details needed before Todos/Goals can be made measurable

- DSSB form — deadline is 2026-07-13; what the form is for remains unknown.
- Bhavesh's work — deliverables are a website and Instagram page with introductory posts. What
  brand inputs, assets, post count, approval process, and delivery date are required?
- Abhishek's work — deliverable is a fashion-brand pre-launch page. What are the brand name,
  audience, launch date, conversion goal, available assets, and approval process?
- RTO voice agent — 10 ready customers are reported. What exact workflow should it automate,
  who are the customers, what integrations/access are available, what counts as success, and
  what is the pilot price and delivery date?
- Agency name is `offhand.tech`; current leads, target customer profile, offer, outreach
  channel, and weekly activity target remain unknown.
- Major ideas are captured in `DISCOVERY/Inbox.md`; other ideas remain in the user's notes and
  need a later inbox capture.
- Active projects are captured in `DISCOVERY/Projects.md`; most current blockers and next
  actions are now explicit. Continue to add unknown delivery constraints here, not as guesses.
- **Current LifeOS blocker** — fear of building the wrong thing. The documented phased
  discovery process is the response; do not jump prematurely to implementation.
- Weight gain target: confirmed as 75kg → 85kg (from attachment) — confirm still current.
- No target dates given yet for individual health/career objectives beyond the "next 6 months"
  window — do all objectives share the same 6-month deadline, or do some need their own?

## Goal measurement details

- **Baselines** — record current monthly personal income, agency revenue, RTO customer count,
  body weight, strength lifts, running pace/distance, boxing experience, debt, and savings.
  Targets are documented, but LifeOS cannot calculate progress without starting values.
- **Marathon target** — confirm that "5:30 or lesser pace" means 5:30 minutes per kilometre or
  specify a different unit/finish-time target.
- **Sleep target** — you proposed sleeping 00:00–05:30, which is 5.5 hours and may conflict
  with health, recovery, weight-gain, and athletic goals. Confirm the intended schedule or the
  minimum acceptable sleep duration before this is used as a rule.
- **RTO target** — the six-month target is 100–1,000 paying customers. Define the service
  pricing, desired monthly recurring revenue, pilot-to-paid conversion goal, and scope so this
  can be assessed as a business outcome rather than a raw customer count.
- **Portfolio-project target** — define how many portfolio projects are required, their desired
  quality bar, and whether the RTO agent or LifeOS counts toward this target.

## System Calibration

- **Sleep transition** — 00:00–05:30 is the temporary pattern on some days, with sleep time to
  increase gradually. Define the final sleep/wake target and the cadence/criteria for change.
- **Training details** — the trial schedule is strength Monday/Wednesday/Friday, boxing
  Tuesday/Thursday/Saturday, Tuesday/Thursday morning runs, and daily post-training rehab.
  Define durations plus sprinting and sparring placement after recovery/capacity are assessed.
- **Weekly review / call home** — resolved: Saturday review, maximum 30 minutes; call home daily.
- **Weekday constraints** — provide approximate meal, personal-care, and fixed-commitment
  timings before LifeOS creates a real calendar template.

## Engineering Confirmations

- The v1 stack and hosting plan are documented in `Engineering/Tech_Stack.md`; do not reopen
  them casually. Confirm or revise only if data residency, regulated-data obligations, or
  multi-user requirements materially change the constraints.
- **Email fallback:** confirm that passwordless email magic link/OTP is acceptable in place of a
  password-based sign-in.
- **Production region:** identify any location/residency requirement for personal data and AI
  inference before production account creation.

## Core design principles — follow-ups (from `CONTEXT/Design_Principles.md`, 2026-07-13)

- **"Four steps ahead" — partially resolved.** For impulsive decisions, LifeOS must anticipate
  predictable future regret before the action happens, pause briefly, name the exact conflict,
  offer the lowest-friction aligned alternative, and preserve a fast override. The full policy
  is in `CONTEXT/Decision_Guard.md`. More examples are still needed later for planning,
  deadlines, and health behavior.
- **Ethical framework** — values are now captured in `DISCOVERY/Identity.md`, but personal
  wealth-building boundaries remain unanswered. The product minimum safety boundary is logged
  in `DECISIONS.md`; state any additional personal limits that must guide LifeOS.
- **Friction budget** — is there a concrete bar for "low friction" (e.g., "any capture action
  must take under 10 seconds", "never more than 2 taps to log something")? Without a bar this
  principle can't be tested against future UI/UX specs (Phase 8).
- **Decision-guard boundaries** — define which food-delivery purchases are justified, whether
  there is a spending cap/allowance or pre-approved meal plan, and which other behaviors should
  use the same pause-and-override protocol. See `CONTEXT/Decision_Guard.md`.

## AI Behavior Calibration

- **Notification limits** — choose notification channels, quiet hours, and a maximum number of
  proactive interruptions per day. The AI may intervene only for documented actionable reasons.
- **Sensitive memory** — the system asks before saving highly sensitive information and never
  stores credentials in general memory. Name any additional topics that should always require
  confirmation or should never be retained.
- **Memory controls** — define the future retention, review, correction, and deletion behavior
  for stored memories.
- **Escalation thresholds** — define when missed client deadlines, habit lapses, or repeated
  goal slippage require stronger intervention rather than a normal recommendation.

## Database Model Calibration

- **Finance scope** — after manual transactions, do you need recurring transactions, budgets,
  debt, assets, investments, multiple currencies, or account balances in the first release?
- **Calendar policy** — define whether LifeOS may automatically reschedule flexible blocks, how
  far it may move them, and how it should display conflicts with fixed commitments.
- **Taxonomies** — confirm whether standard lists for status, priority, urgency, energy, area,
  and sensitivity are acceptable initially, or whether you need custom labels from day one.
- **Time and travel** — should v1 assume a single timezone, or must it support travel/timezone
  changes from the start?
- **Contacts and relationships** — what relationship/contact detail is useful enough to store,
  and what should always require sensitive-data confirmation?
- **Timeline visibility** — should the user see the full history for every record, or only
  meaningful decisions and changes by default?

## UI Calibration

- **Capture activation** — choose the global keyboard shortcut and voice-capture behavior.
- **Today desktop composition** — choose between a split calendar/task view and a calendar-first
  vertical layout on wide screens.
- **Notification display** — choose whether proactive alerts appear in-app only, through OS
  notifications, via email/messages, or through a limited combination.
- **Finance surface** — decide whether v1 needs only quick manual capture or also a transaction
  list, budget view, and dashboard.
- **Search behavior** — define default ranking and how much AI explanation appears in results.

## Integration Calibration

- **Google Calendar** — identify the calendars in scope and whether LifeOS should create and
  manage a dedicated calendar for its flexible blocks.
- **Gmail** — identify the first approved categories or senders to process (for example client,
  job, receipts, or a selected label) rather than granting broad implicit processing.
- **WhatsApp reminders** — define approved destination(s), quiet hours, reminder categories,
  and the maximum daily message volume.
- **Health data** — choose provider and data categories (activity, workouts, steps, sleep,
  heart rate, etc.) before any connection is requested.
- **GitHub** — confirm whether contribution consistency alone is enough initially, or selected
  repository/issue/PR activity is also required.
- **Future finance** — identify feasible bank/UPI providers and whether email/message receipt
  extraction is acceptable when transaction integration is added.

## AI Architecture Calibration

- **Automation thresholds** — define a practical high-confidence threshold and maximum batch
  size/cadence for review, or authorize an engineering default to be tested and revised.
- **Cost and latency** — provide a monthly AI budget and acceptable response-time tradeoff for
  normal capture, search, planning, and heavy content processing.
- **External messages** — define which message categories, destinations, and situations may be
  sent automatically after authority is granted; do not leave broad send authority implicit.
- **Learning outputs** — define whether automatically generated flashcards/prompts should appear
  in Learning by default or wait in batch review.
