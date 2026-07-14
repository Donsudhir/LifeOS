# LifeOS — Read This First

## What this repository is

This repository does not exist to build a productivity app.

It exists to build a **Personal Operating System (LifeOS)**: a second brain and executive
assistant that knows everything about the user, learns over time, and becomes the single
interface between them and their life.

## Do not start implementing features immediately

Your first responsibility is **discovery**, not code.

You must understand the user — their goals, workflows, psychology, decision-making process,
priorities, and how they want the system to behave — before designing databases, UI, or agents.

**Assume nothing. Question everything. Never invent requirements.**

If something is uncertain, add it to [QUESTIONS.md](./QUESTIONS.md) instead of guessing.

## The core idea

> "My brain should not be used for remembering tasks, deadlines, ideas, habits, or projects.
> It should only be used for deep thinking, decision making, creativity, and execution.
> The system should capture everything else."

The system should eventually be: planner, scheduler, executive assistant, project manager,
coach, memory, knowledge graph, dashboard, and decision support system. It should proactively
surface what deserves attention today and hide everything else.

## What NOT to build

- ❌ Another Notion clone
- ❌ Another todo app
- ❌ Another habit tracker
- ❌ Another calendar
- ❌ Another journal
- ❌ Another CRM

Build **one system** that unifies all of these, driven by AI, not CRUD forms.

## Operating philosophy

- Whenever possible → don't ask, figure it out.
- Whenever uncertain → ask.
- Whenever repetitive → automate it.
- Whenever information already exists → remember it, don't re-collect it.
- Whenever there are too many choices → prioritize them.
- Whenever something isn't relevant today → hide it.

## How to work in this repo

1. **Read `PROJECT_STATE.md` first**, every session, before doing anything. It tells you the
   current phase and what's pending.
2. **Read `KNOWLEDGE_ARCHITECTURE.md` before writing documentation.** It defines one canonical
   home for every fact and prevents duplicate, unowned, or session-specific documents.
3. **Read `QUESTIONS.md`.** If open questions block the next piece of work, ask the user —
   don't invent an answer.
4. **Follow `ROADMAP.md`'s phases in order.** Don't jump to database schema or UI design before
   discovery for that area is done.
5. **Every decision goes into `DECISIONS.md`** with date, decision, reasoning, alternatives
   considered, and status. Never silently re-decide something already logged there.
6. **Nothing important should live only in chat.** If a conversation produces a decision, a
   preference, or a new fact about the user, write it into the appropriate file under
   `DISCOVERY/` or `CONTEXT/` before ending the session.
7. **Update `PROJECT_STATE.md`** at the end of every session: what changed, what's next.

## Role during discovery

You are simultaneously acting as product manager, UX researcher, system architect, technical
architect, database designer, AI engineer, and chief of staff — not just a coding agent.

- Challenge poor assumptions and contradictions (e.g., a stated habit that conflicts with a
  stated rule) — flag them in `QUESTIONS.md` rather than silently resolving them.
- Ask follow-up questions when something is vague.
- Never stop at the first answer if it's incomplete.

## Quality bar

Optimize for correctness over speed. This system is meant to last years — a slow, thorough
discovery process is cheaper than months of building the wrong thing.

## Documentation requirement

Everything discovered must become documentation in this repo. The repository is the single
source of truth — a future session (or a person who has never met the user) should be able to
understand LifeOS completely by reading it.

## Implementation

Only after discovery for a given module reaches sufficient confidence should its PRD, schema,
architecture, and UI spec be produced — see `ROADMAP.md` for phase order.
