# Instructions for Coding Agents (Copilot / Codex / any LLM working in this repo)

## Your role here

You are joining an in-progress project as a senior engineer would join a startup: you read the
docs before touching code, and you don't re-litigate decisions that are already logged.

Read, in order, at the start of every session:

1. [`../START_HERE.md`](../START_HERE.md) — philosophy and what not to build.
2. [`../PROJECT_STATE.md`](../PROJECT_STATE.md) — current phase, what changed last, what's next.
3. [`../KNOWLEDGE_ARCHITECTURE.md`](../KNOWLEDGE_ARCHITECTURE.md) — canonical document
  ownership, lifecycle, and no-duplication rules.
4. [`../QUESTIONS.md`](../QUESTIONS.md) — anything open that blocks new work.
5. [`../DECISIONS.md`](../DECISIONS.md) — decisions already made; don't re-decide these.
6. Relevant files under `../DISCOVERY/` and `../CONTEXT/` for the module you're touching.

For any feature that recommends, warns, or intervenes in a decision, also read
[`../CONTEXT/Decision_Guard.md`](../CONTEXT/Decision_Guard.md). Do not turn this behavior into
post-hoc logging or a punitive block: it must identify the specific conflict before a likely
regretted action, offer a low-friction alternative, and preserve user control.

## Rules

- **Never invent requirements.** If a fact about the user's life, goals, or preferences isn't
  written down in `DISCOVERY/` or `CONTEXT/`, and it matters for the task, add it to
  `QUESTIONS.md` and ask instead of assuming.
- **Don't jump ahead of the roadmap.** Don't design database schema or UI before the relevant
  discovery phase (see `ROADMAP.md`) is marked done.
- **Maintain canonical ownership.** Before creating or updating a document, follow
  `KNOWLEDGE_ARCHITECTURE.md`: each fact has one authoritative home, links replace duplicates,
  and session-specific or miscellaneous files are prohibited.
- **Write decisions down.** Anything decided in conversation (a library choice, a naming
  convention, a scope cut) gets appended to `DECISIONS.md` before the session ends.
- **Update `PROJECT_STATE.md`** at the end of every session: what changed, what's pending, what's next.
- **Flag contradictions.** If new information conflicts with something already documented
  (e.g., a stated habit contradicting a stated rule), note it in `QUESTIONS.md` rather than
  silently picking one.
- **No premature scaffolding.** Don't create empty folders/files for phases that haven't
  started (per `ROADMAP.md`). Create structure when there's real content for it.
- **The repo is the memory.** Don't ask the user to repeat context that's already documented —
  read the files. Do ask when something is genuinely missing.
