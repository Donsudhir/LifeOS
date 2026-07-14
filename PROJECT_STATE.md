# Project State

## Current Phase

**Build 1 in progress — local Today/Capture vertical-slice UI and database foundation exist;
Supabase runtime, owner authentication, persistence, and background processing remain next.**

## Last Session (2026-07-13)

- Repository scaffolded from prior ChatGPT discovery conversation + user's raw brain dump.
- Extracted and structured into `DISCOVERY/` and `CONTEXT/`:
  - 6-month goals across Health, Career, Learning, Business (from `Personal_Operating_System_Context.md`)
  - Quit / Start habit lists
  - Non-negotiable rules ("Never" list)
  - Standing todo list (health/dental checkups, DSSB form, resumes, job platforms, client work,
    ideas repo, agency leads, etc.)
  - Draft data model (Domains + Entities: Goal, Project, Task, Habit) from the original POS doc
- No architecture, database, UI, or AI-agent design work has started yet — intentionally, per
  `START_HERE.md`.
- Added `CONTEXT/Design_Principles.md`: five core, non-negotiable product principles stated by
  the user (built for years not a week; minimum friction everywhere; a second brain that
  reasons, not just stores; ethically/morally correct; aligned to the user's ideology while
  staying proactively ahead of them). Logged as an accepted decision in `DECISIONS.md`. Raised
  three follow-up questions in `QUESTIONS.md` (concrete meaning of "four steps ahead", ethical
  framework source, friction budget).
- Defined the first concrete "four steps ahead" behavior in `CONTEXT/Decision_Guard.md`:
  anticipate predictable impulse regret before it happens, state the specific conflict, offer
  a low-friction aligned alternative, and allow a fast non-shaming override. The Zomato example
  is documented as a decision guard, not a hard spending threshold or an unsupported promise to
  control external transactions.
- Added `KNOWLEDGE_ARCHITECTURE.md` as the mandatory repository governance standard: every
  fact has one canonical home, unknowns stay in `QUESTIONS.md`, decisions are preserved with
  their rationale, and documents grow by stable domain rather than by session.
- Captured the first Phase 1 answers in `DISCOVERY/Identity.md` and derived implementation
  preferences in `CONTEXT/Personal_Profile.md`: broad mastery across physical, intellectual,
  creative, and entrepreneurial pursuits; morning/coffee-fueled focus; interest-led work;
  research + gut + logic decisions; money > curiosity > fear = competition as motivators.
  Values ranking, desired future life, fears, weaknesses, pet peeves, and ethical wealth
  boundaries remain open in `QUESTIONS.md`.
- Defined the north-star as all-round excellence: the user seeks high capability across domains
  while remaining energetic, joyful, playful, and fully alive. Elite individuals are learning
  benchmarks, not targets for narrow imitation or reasons to encourage unethical shortcuts,
  self-punishment, or unhealthy overwork.
- Captured ranked values, ideal future direction, self-sabotage patterns, workflow constraints,
  and the initial Phase 2 life-area map. The central recovery requirement is now explicit:
  during uncertainty or overload, LifeOS reduces clutter and restores one stabilizing direction
  rather than creating more tracking work. The user stated no personal limit on wealth-building;
  the product safety boundary against illegal, exploitative, coercive, and harmful activity
  remains non-negotiable.
- Advanced Phase 3 with a dated todo record and an Inbox. Immediate work is Bhavesh's work,
  Abhishek's work, resume variants, and Airdawg Labs; DSSB form is due 2026-07-13. Major
  opportunities remain uncommitted in `DISCOVERY/Inbox.md`. Active projects, client-work scope,
  DSSB purpose, and the user's remaining notes are still unresolved in `QUESTIONS.md`.
- Created `DISCOVERY/Projects.md` and sequenced work into urgent revenue/client delivery,
  operating programs, LifeOS discovery, and deferred strategic ventures. The RTO voice-agent
  pilot is active and urgent because the user reports 10 ready customers. Bhavesh's scope is a
  website plus introductory Instagram content; Abhishek's is a fashion-brand pre-launch page
  blocked by creative direction. Full delivery constraints remain in `QUESTIONS.md`.
- Advanced Phase 4 with `DISCOVERY/Goals_6Month.md` and
  `DISCOVERY/Long_Horizon_Goals.md`. Targets now cover income, agency revenue, RTO customers,
  job pay, strength, endurance, boxing, learning output, and 1/3/10-year outcomes. Baselines,
  RTO economics, portfolio-project scope, marathon metric, and sleep target remain open.
- Began Phase 5 in `DISCOVERY/Systems.md`: weekdays are constrained by a 09:00–17:00 office
  schedule and 30-minute commute each way; weekends are flexible deep-work capacity. The system
  now has a minimum-day floor and overload reset that reduces clutter to one stabilizing action.
  Detailed calendar, training placement, and a sustainable sleep target remain open.
- Calibrated the Systems v0 trial: strength Monday/Wednesday/Friday, boxing
  Tuesday/Thursday/Saturday, Tuesday/Thursday morning runs, daily post-training rehab, Saturday
  30-minute review, and daily call home. Office time may support personal work except job search
  and portfolio work. Sleep remains a temporary 00:00–05:30 pattern on some days while it is
  increased gradually.
- Began Phase 6 with `AI/Behavior.md`: LifeOS may proactively intervene for actionable
  deadlines, rule risks, overload, obvious better actions, slipping goals, and time-sensitive
  opportunities. It uses direct challenge for hard-risk cases and collaborative choices for
  ordinary planning; it remembers broadly with a sensitive-information consent gate; its normal
  Today output is capped at one focus, five tasks, habits, schedule, and material guidance.
- Began Phase 7 with `Database/Conceptual_Model.md`, now the canonical vendor-neutral data
  model. It supports a single primary user plus contacts/clients, meaningful history with
  reasons, calendar-first concrete planning, manual-first finance with integration-ready
  provenance, and explicit relationships across goals, projects, tasks, habits, rules, AI,
  money, knowledge, and reviews. `CONTEXT/Data_Model.md` is retained only as a superseded seed.
- Began Phase 8 with `UI/Specification.md`, defining a quiet, utilitarian, calendar-first
  interface. Today is the default workspace and is capped at one focus, five tasks, habits,
  schedule, and material AI guidance; keyboard, voice, mobile, browser/share, and chat capture
  all converge on Inbox. Full UI visual implementation details remain open in `QUESTIONS.md`.
- Began Phase 9 with `Integrations.md`, defining first-use Calendar, GitHub, Gmail, WhatsApp,
  health/fitness, and browser-capture connections. Integrations operate under explicit,
  revocable authority profiles, visibly mark stale data, and always retain manual fallback.
  `Database/Conceptual_Model.md` now includes Integration Connection and Authority Profile
  records for durable provenance and sync state.
- Began Phase 10 with `Architecture/AI_Architecture.md`: cloud-first AI captures raw input
  before processing, builds source-backed structured memory/knowledge links, assembles bounded
  evidence for planning, and automates only through explicit authority. High-confidence,
  low-consequence results auto-accept; uncertain, sensitive, or consequential results enter
  durable review-queue records before a user commitment or mutation is finalized.
- Completed Phase 11 engineering design: `Engineering/Tech_Stack.md`,
  `Engineering/Folder_Structure.md`, `Engineering/API_Contracts.md`, and
  `Engineering/Security_Operations.md` define the managed stack, code ownership, validated write
  paths, data/privacy controls, testing gates, operations, and deployment sequence.
- Completed Phase 12 handoff: `IMPLEMENTATION_HANDOFF.md` gives mandatory reading order,
  non-negotiable behavior, exact vertical-slice scope, exclusions, success criteria, and rules
  for updating knowledge during implementation.
- Added `PRD/Product_Requirements.md` as the concise product contract for the vertical slice.
  It links detailed canonical specs rather than duplicating them and defines functional,
  non-functional, out-of-scope, and acceptance requirements.
- Initialized `web/` as a Next.js TypeScript/Tailwind/App Router PWA using pnpm. The initial
  Today workspace is implemented with local in-memory state: one focus, five-task cap, typed
  fast capture, Inbox-review actions, task completion/deferral, desktop/mobile layouts, and
  manifest. Desktop/mobile Playwright checks plus lint, unit tests, and production build pass.
- Added the Supabase-ready vertical-slice foundation in `web/`: `.env.example`, migration
  `supabase/migrations/0001_vertical_slice.sql`, typed Drizzle schema, capture Zod contract,
  and unit test. Docker and the Supabase CLI are not available locally, so migration/RLS
  execution remains unverified until a Supabase runtime is configured.
- Implemented and tested `web/src/server/commands/capture-inbox-item.ts`. It validates capture
  input, requires explicit consent for highly sensitive memory, and defines the atomic Source →
  Inbox Item → Timeline Event → opaque Outbox Job write sequence through a repository interface.
  Four unit tests, lint, and production build pass. A concrete Supabase repository/endpoint is
  intentionally deferred until a runtime and credentials exist.

## Pending

- Configure a Supabase development project or local runtime, then apply and test the first
  migration, owner allowlist, private storage, and RLS policies.
- Implement a concrete Supabase repository/owner-authenticated endpoint for the tested capture
  command, then replace local UI state with canonical reads and writes.
- Add transactional outbox dispatch and Inngest capture-to-review processing after persistent
  commands exist.
- Resolve any `QUESTIONS.md` item only when its implementation slice requires it; do not guess.

## Current Decisions

Product, behavior, architecture, and v1 engineering decisions are logged in `DECISIONS.md`.
The v1 managed stack is recommended and documented; production region and email fallback remain
explicit confirmations in `QUESTIONS.md`.

## Next Steps

1. Configure Supabase development credentials and owner email outside source control.
2. Apply `web/supabase/migrations/0001_vertical_slice.sql` and add pgTAP RLS/audit tests.
3. Implement the Supabase repository and owner-authenticated endpoint for capture, then task
  and calendar commands using the migration.
4. Replace local Today state with owner-scoped reads and writes.
5. Add durable outbox/Inngest processing, then AI extraction/review with consent gates.
