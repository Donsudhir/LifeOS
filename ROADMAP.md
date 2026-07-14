# Roadmap — Discovery → Build

Twelve phases. Each builds on the previous one. Do not skip ahead — see `START_HERE.md`.

| Phase | Name | Status | Output |
|---|---|---|---|
| 1 | Identity (who you are, values, vision, fears, strengths, weaknesses, decision style, energy, motivation, hates) | **In progress** — core profile captured; fears and personal wealth-ethics limits remain open | `DISCOVERY/Identity.md` |
| 2 | Life Areas map (Health, Fitness, Mental health, Career, Agency, Startup, Finance, Learning, Reading, Relationships, Family, Friends, Productivity, Home, Travel, Entertainment, Digital life) | **In progress** — initial scope captured | `DISCOVERY/Life_Areas.md` |
| 3 | Complete brain dump (every unfinished task, project, responsibility, worry) | **In progress** — deadlines, Inbox, and initial project portfolio captured; remaining notes and project constraints still need capture | `DISCOVERY/Todos.md`, `DISCOVERY/Habits.md`, `DISCOVERY/Inbox.md`, `DISCOVERY/Projects.md` |
| 4 | Goals (6mo / 1yr / 3yr / 10yr, measurable) | **In progress** — six-month scorecard and long-horizon outcomes captured; baselines and a few metric definitions remain open | `DISCOVERY/Goals_6Month.md`, `DISCOVERY/Long_Horizon_Goals.md` |
| 5 | Systems (daily/weekly/monthly/quarterly/annual routines) | **In progress** — capacity constraints, minimum day, and overload reset captured; calendar and training placement need calibration | `DISCOVERY/Systems.md` |
| 6 | AI behavior (what it knows, remembers, forgets, when it interrupts/stays silent, proactivity, tone, how it challenges you) | **In progress** — initial contract captured; notification, retention, and escalation limits remain open | `AI/Behavior.md` |
| 7 | Database (tables, relationships, properties, automations) | **In progress** — conceptual model accepted; taxonomy, finance, calendar, timezone, and retention details remain open | `Database/Conceptual_Model.md` |
| 8 | UI (screens, interactions, shortcuts) | **In progress** — information architecture and screen behavior accepted; interaction/display details remain open | `UI/Specification.md` |
| 9 | Integrations (Calendar, GitHub, Email, WhatsApp, fitness trackers, expenses, browser) | **In progress** — first-use integrations and authority model accepted; provider scopes and routing remain open | `Integrations.md` |
| 10 | AI Architecture (memory, planning, scheduling, knowledge graph, reflection, retrieval) | **In progress** — structured-memory pipeline, planning, review, and automation authority accepted; thresholds and implementation mechanics remain open | `Architecture/AI_Architecture.md` |
| 11 | Engineering (tech stack, folder structure, backend, frontend, database, deployment, agents) | **Initial release design complete** — managed stack, folder ownership, command contracts, security, tests, and release plan documented | `Engineering/Tech_Stack.md`, `Engineering/Folder_Structure.md`, `Engineering/API_Contracts.md`, `Engineering/Security_Operations.md` |
| 12 | Documentation & handoff for implementation | **Initial handoff complete** — PRD and implementation-ready vertical slice with mandatory reading order and deferred decisions | `PRD/Product_Requirements.md`, `IMPLEMENTATION_HANDOFF.md` |

## Ground rules

- Optimize for correctness, not speed — this system runs for years.
- Every decision made along the way is logged in `DECISIONS.md`, not left in chat.
- Every open item is logged in `QUESTIONS.md`, not guessed.
- Folders for phases 7–11 (`Database/`, `AI/`, `UI/`, `Architecture/`, `Engineering/`) are
  created when that phase actually starts — not pre-scaffolded empty.
- Open calibration items do not block implementation unless `IMPLEMENTATION_HANDOFF.md` marks
  them as a prerequisite for the currently planned slice.
