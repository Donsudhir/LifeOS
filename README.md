# LifeOS

A Personal Operating System — not a life tracker, not a todo app, not a Notion clone.
It exists to become the single interface between you and your life: executive assistant,
project manager, coach, planner, memory, and decision engine.

**Start here:** [START_HERE.md](./START_HERE.md)
**Ready to build:** [IMPLEMENTATION_HANDOFF.md](./IMPLEMENTATION_HANDOFF.md)

## Repo map

```
README.md            ← you are here
START_HERE.md         ← onboarding doc for any AI agent working on this repo
PROJECT_STATE.md      ← current phase, last session, next steps (update every session)
DECISIONS.md          ← architecture/product decisions + rationale (append-only log)
QUESTIONS.md          ← open questions blocking discovery (answer these before more docs get generated)
ROADMAP.md            ← the 12-phase discovery → build roadmap
KNOWLEDGE_ARCHITECTURE.md
					  ← canonical ownership and lifecycle rules for every piece of knowledge
IMPLEMENTATION_HANDOFF.md
					  ← exact reading order and first vertical-slice build contract

DISCOVERY/            ← raw extracted knowledge about you, your goals, your rules
CONTEXT/              ← structured personal context (profile, data model)
AGENTS/               ← instructions for how coding agents (Copilot/Codex) should operate here
AI/                   ← assistant behavior contract
Database/             ← canonical conceptual model
UI/                   ← screen and interaction specification
Architecture/         ← AI architecture
Engineering/          ← stack, folder, API, and security/release design
PRD/                  ← concise product requirements and vertical-slice acceptance criteria
web/                  ← initialized Next.js/PWA implementation of the vertical slice
```

The initial documentation and engineering handoff are complete. Remaining items in
`QUESTIONS.md` are calibration details for later releases or implementation decisions; they must
not be guessed, but they do not block the first vertical slice described in
`IMPLEMENTATION_HANDOFF.md`.
