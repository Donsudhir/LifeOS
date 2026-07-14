# Decisions Log

Every architectural or product decision gets an entry here, in reverse-chronological order.
Never silently re-decide something already logged as "Accepted" — if it needs revisiting,
add a new entry that supersedes it and say why.

---

## 2026-07-13 — Adopt managed-stack vertical-slice implementation plan

**Decision:** Use the engineering plan in `Engineering/Tech_Stack.md` as the v1 default:
responsive Next.js/PWA on Vercel; Supabase Auth/Postgres/Storage; Drizzle and versioned SQL;
Inngest durable jobs; Nango integration authority; direct OpenAI through Vercel AI SDK;
FullCalendar; Sentry; and Vitest/Playwright/pgTAP. Begin with the narrow vertical slice in
`IMPLEMENTATION_HANDOFF.md`, not broad module scaffolding.

**Reasoning:** This managed TypeScript stack fits a single-user-first, relational, timeline-aware,
calendar-first, integration-heavy second brain while preserving clear migration, RLS, audit,
source, authority, and manual-fallback boundaries. The vertical slice validates the central loop
before multiplying integrations, AI autonomy, and module scope.

**Alternatives considered:** Neon plus separate auth/storage (viable runner-up but more initial
operations); document/realtime-first backend (rejected for relational history/finance/calendar
integrity); AWS/GCP-first platform (deferred until regional/compliance or scale needs justify
its operational cost); scaffolding all modules first (rejected because it creates empty surface
area rather than proving the core loop).

**Status:** Accepted as the v1 recommendation. Reassess before implementation if strict regional
AI processing, regulated-data requirements, or multi-user scope become non-negotiable.

---

## 2026-07-13 — Complete initial discovery and implementation handoff

**Decision:** Treat `IMPLEMENTATION_HANDOFF.md` as the canonical implementation entry point.
The initial discovery/architecture work is complete enough to begin the first vertical slice;
remaining questions are explicit deferred calibration rather than a reason to restart discovery.

**Reasoning:** The user asked to complete the knowledge base quickly without losing structure.
The handoff links the canonical product, behavior, data, UI, integration, AI, engineering, and
security contracts while preserving unresolved facts in `QUESTIONS.md`.

**Status:** Accepted. Future sessions must follow the handoff's reading order and update project
state/decisions/questions as implementation reveals real constraints.

---

## 2026-07-13 — Adopt cloud-first structured-memory AI architecture with governed automation

**Decision:** Make `Architecture/AI_Architecture.md` the canonical provider-neutral AI
architecture. LifeOS captures raw input first, processes it into structured and linked memory,
retrieves bounded evidence for planning, schedules calendar-first work, applies adaptive coaching
and decision guards, drafts reviews, and delivers only authorized automation through integrations.
High-confidence low-consequence results auto-accept; uncertain, sensitive, or consequential
results enter a batch review queue.

**Reasoning:** The user wants a capable second brain that can act on accumulated knowledge, not
a passive storage layer. The architecture makes memory structured, source-backed, reviewable, and
usable for tasks, suggestions, learning prompts, planning, and automation while preserving user
authority, consent, manual fallback, and explainability.

**Alternatives considered:** Raw-content archive with search only (rejected — cannot reason,
plan, or proactively help); manual review for every capture (rejected — excessive friction);
unrestricted autonomous mutation/external action (rejected — violates the consent, authority,
and predictable-regret guardrails).

**Status:** Accepted. Confidence thresholds, retrieval evaluation, provider routing/cost/latency,
prompt evaluation, background processing guarantees, and implementation security remain Phase 11
engineering decisions.

---

## 2026-07-13 — Adopt integration-ready manual fallback with explicit authority

**Decision:** Make `Integrations.md` the canonical integration contract. First-use integrations
are Google Calendar, GitHub, Gmail, WhatsApp reminders, health/fitness data, and browser
capture. Each connection has explicit one-time authority for defined action categories, visible
sync/stale status, provenance, revocation, and manual fallback. Phone push, calendar, and
WhatsApp are approved reminder surfaces subject to future quiet-hour/volume limits.

**Reasoning:** LifeOS must gain real-world context without losing control, privacy, or usability
when an account disconnects. Explicit authority prevents a connected service from becoming
blanket permission, while manual fallback avoids making the product unusable before every
integration is available.

**Alternatives considered:** Mandatory integration setup before first use (rejected — blocks
low-friction adoption); read-only forever (rejected — cannot support user-approved automation);
silent stale-data fallback (rejected — undermines trust and causes incorrect planning).

**Status:** Accepted. Provider-specific scopes, Gmail categories, health provider, calendar
selection, WhatsApp routing, and reminder limits remain open in `QUESTIONS.md`.

---

## 2026-07-13 — Adopt a quiet, calendar-first UI centered on Today and unified capture

**Decision:** Make `UI/Specification.md` the canonical UI behavior and information-architecture
specification. The default workspace is Today plus calendar, with one focus, at most five tasks,
today's habits/training, schedule, and material AI guidance. Navigation permanently exposes the
selected domains, while global keyboard, voice, mobile, browser/share, and chat inputs converge
on a single Inbox pipeline.

**Reasoning:** The user explicitly rejects tools that become more clutter. A calendar-first
workspace makes time and urgency visible, while the strict Today limit prevents strategic ideas
and full backlogs from overwhelming daily execution. Unified capture removes friction without
forcing premature project/task decisions.

**Alternatives considered:** Full calendar as the default surface (rejected — lacks the focus
and prioritized work layer); dashboard with all domains visible (rejected — conflicts with
zero-clutter principles); separate capture pipelines for every input channel (rejected — would
fragment memory and duplicate classification work).

**Status:** Accepted. Exact capture shortcuts, wide-desktop composition, notification display,
finance visual scope, and search ranking remain open in `QUESTIONS.md`.

---

## 2026-07-13 — Adopt a single-user, timeline-aware, calendar-first conceptual model

**Decision:** Make `Database/Conceptual_Model.md` the canonical vendor-neutral data model.
LifeOS v1 has one primary user plus contacts/clients, preserves meaningful timeline history and
reasons, uses calendar-first planning for concrete work while preserving flexible ambiguous
work, and starts finance with manual capture while modeling sources for future bank/UPI, email,
and message integrations.

**Reasoning:** The user needs LifeOS to remember not only current state but the context behind
changes, decisions, habits, money, and AI interventions. The model explicitly links goals,
projects, tasks, habits, calendar blocks, inbox items, contacts, agency pipeline, finance,
rules, AI recommendations, documents, and an append-only timeline. This supports an explainable
second brain instead of disconnected CRUD screens.

**Alternatives considered:** Multi-user/team support from day one (rejected — user-first scope
would add complexity before it is needed); current-state-only records (rejected — cannot support
learning, review, or explainable AI); time-blocking every vague task (rejected — creates false
precision and clutter); bank/UPI integration as a v1 prerequisite (rejected — manual capture is
needed first, but integration-ready provenance is preserved).

**Status:** Accepted. Physical schema and vendor choices remain deferred until technical
architecture. Open taxonomy, finance, timezone, retention, and calendar-policy decisions are in
`QUESTIONS.md`.

---

## 2026-07-13 — Adopt the initial AI behavior contract

**Decision:** Make `AI/Behavior.md` the canonical contract for LifeOS behavior before any agent
or model architecture is designed. LifeOS is proactive for specific actionable risks and
opportunities, uses an adaptive challenge style, captures useful context broadly with explicit
consent for highly sensitive information, and limits the normal Today view to one focus, five
tasks, habits, schedule, and material recommendations.

**Reasoning:** The user requires a second brain that is capable and anticipatory but does not
become noisy, coercive, or another administrative burden. Specifying interventions, silence,
memory, privacy, challenge voice, and failure behavior now prevents implementation from
defaulting to a generic chatbot or task manager.

**Alternatives considered:** Passive, user-initiated help only (rejected — does not meet the
"four steps ahead" requirement); unlimited proactive alerts and daily task lists (rejected —
conflicts with the minimum-friction and zero-clutter principles); saving sensitive data without
consent (rejected — conflicts with the user's consent requirement and secure handling).

**Status:** Accepted. Notification limits, quiet hours, personal sensitive-data definitions,
retention controls, and escalation thresholds remain open in `QUESTIONS.md`.

---

## 2026-07-13 — Use an urgency-based project portfolio, not a flat project list

**Decision:** Organize work into four explicit lanes: urgent revenue/client delivery, current
operating programs, the bounded LifeOS documentation project, and deferred strategic ventures.
Only selected, scoped items count as active execution; related ideas and future capabilities
remain in the Inbox or strategic backlog.

**Reasoning:** The user has many ambitious opportunities and reports losing momentum when too
many problems collide. A flat list would make every good idea feel urgent and recreate the
clutter LifeOS is intended to remove. The RTO voice agent has 10 ready customers and is thus
the highest confirmed near-term revenue opportunity, while healthcare AI venture stages and
LifeOS product capabilities need sequencing rather than concurrent execution.

**Alternatives considered:** Treat every listed idea as an active project (rejected — exceeds
attention capacity and obscures urgent commitments); discard later-stage ideas (rejected — they
remain valuable strategic context and are preserved in the portfolio).

**Status:** Accepted. Initial sequencing is in `DISCOVERY/Projects.md`; it must change when
real client deadlines, capacity, and project constraints become known.

---

## 2026-07-13 — Minimum safety boundary for wealth-building

**Decision:** LifeOS may support ambitious wealth-building, but will not plan, automate, or
optimize illegal, exploitative, coercive, or harmful activity. This boundary applies even if the
user has not set personal limits on what they want to achieve.

**Reasoning:** The user prioritizes money and stated no self-imposed limit on their ambitions,
while the product's accepted principles require ethical and morally correct behavior. Personal
ambition is valid context; it is not authorization to remove the product's minimum safety
boundary.

**Alternatives considered:** Treating "any way" as an unrestricted product requirement
(rejected — conflicts with the established ethical behavior requirement).

**Status:** Accepted. The user's own values-based boundaries remain an open discovery question.

---

## 2026-07-13 — Adopt explicit knowledge architecture and documentation governance

**Decision:** Make `KNOWLEDGE_ARCHITECTURE.md` the repository-wide governance standard. It
defines canonical document ownership, information classification, lifecycle, naming, history,
and session-close rules. Every future agent must read and follow it before creating or changing
documentation.

**Reasoning:** The user requires a structure strong enough that nothing is lost and the project
cannot decay into duplicated, unowned notes as it grows across sessions and agents. Existing
instructions required documentation, but did not define the canonical home or lifecycle of
each kind of information.

**Alternatives considered:** Relying on convention in `START_HERE.md` alone (rejected — too
general to prevent fragmentation); pre-creating every future documentation folder (rejected —
creates empty structure before real ownership is known).

**Status:** Accepted.

---

## 2026-07-13 — Future-self decision guard for predictable impulse regret

**Decision:** Define "four steps ahead" for impulsive decisions as a future-self decision
guard. Before an observable, unplanned action conflicts with a documented rule/goal and is
likely to cause regret, LifeOS names the conflict, offers the lowest-friction aligned
alternative, and permits a fast, non-shaming override. The initial example is an unplanned
Zomato/quick-delivery purchase; `Rs. 600` is illustrative, not a threshold.

**Reasoning:** The user explicitly wants LifeOS to do what their later, more disciplined self
would want — prevent predictable regret before it occurs, instead of merely recording it after
the fact. User agency must remain intact: the product cannot claim to stop an external purchase
without an authorized integration or turn guidance into a coercive barrier.

**Alternatives considered:** Post-hoc expense/regret tracking alone (rejected — too late);
automatic hard blocks (rejected — violates user agency and is technically unavailable without
explicit integration authorization).

**Status:** Accepted. Details still open: justified delivery exceptions, budgets/meal plans,
and other behavior categories that warrant this guard. See `CONTEXT/Decision_Guard.md` and
`QUESTIONS.md`.

---

## 2026-07-13 — Core product principles: longevity, minimum friction, second-brain+, ethical/ideology-aligned anticipation

**Decision:** Adopt five non-negotiable design principles for LifeOS, documented in
`CONTEXT/Design_Principles.md`: (1) built for years not a week, (2) minimum friction in every
functionality, (3) a second brain that reasons, not just stores, (4) ethically and morally
correct behavior, (5) aligned to the user's own ideology while staying proactively ahead of
them ("four steps ahead").

**Reasoning:** Stated directly by the user as the core bar for success — anything that fails
low-friction or long-term-retention tests is considered a design failure regardless of feature
completeness.

**Alternatives considered:** None — this is a foundational user-stated constraint, not a
tradeoff between options.

**Status:** Accepted. Follow-up questions (concrete definition of "four steps ahead", ethical
framework source, friction budget) are open in `QUESTIONS.md` and must be resolved before
Phase 6 (AI) and Phase 8 (UI) specs are finalized.

---

## 2026-07-13 — Adopt discovery-first repo structure

**Decision:** Structure this repository as a discovery-first LifeOS knowledge base
(`START_HERE.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `QUESTIONS.md`, `ROADMAP.md`,
`DISCOVERY/`, `CONTEXT/`, `AGENTS/`), rather than starting with code or a chosen tech stack.

**Reasoning:** Prior ChatGPT-based discovery process concluded that starting to build
immediately would force premature assumptions about goals, database, UI, and AI behavior.
Discovery must be documented in the repo itself, not left in chat history.

**Alternatives considered:** Dumping full chat history into the repo for the agent to read
(rejected — noisy, unstructured, hard for future sessions to use); starting directly with a
PRD/tech stack (rejected — violates the "assume nothing" principle).

**Status:** Accepted.
