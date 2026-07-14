# Knowledge Architecture

## Purpose

This repository is the long-term source of truth for LifeOS. It must stay understandable after
years of use, across people, agents, and implementations. Information is structured for
retrieval and change, not accumulated as notes.

## Non-negotiable rules

1. **One fact, one canonical home.** A fact, rule, decision, or requirement is written in one
   authoritative document. Other documents link to it; they do not copy it.
2. **Every new item has a type before it has a file.** Classify the information using the map
   below before writing it down.
3. **Unknown is not a requirement.** Missing, contradictory, or unconfirmed information goes
   to `QUESTIONS.md`, never into a specification as an assumption.
4. **History is preserved deliberately.** When a decision or rule changes, record what
   superseded it and why. Do not overwrite the old reasoning or leave two active versions.
5. **No miscellaneous dumping ground.** Do not create `notes.md`, `ideas2.md`, `final.md`, or
   session-specific files. Create a document only when it has a stable purpose and a canonical
   place in this architecture.

## Canonical map

| Information type | Canonical location | Rule |
|---|---|---|
| Repository purpose and map | `README.md` | Entry point only; keep it short. |
| Agent onboarding and project philosophy | `START_HERE.md` | Mandatory first read for every agent. |
| Current phase, last work, immediate next steps | `PROJECT_STATE.md` | Current state only; replace stale status. |
| Accepted or superseded product/technical decision | `DECISIONS.md` | Append-only log with rationale and status. |
| Missing fact, ambiguity, conflict, or user question | `QUESTIONS.md` | Remove only after the answer is recorded canonically. |
| Phase order and planned discovery output | `ROADMAP.md` | No implementation detail. |
| Repository structure, document ownership, and lifecycle | `KNOWLEDGE_ARCHITECTURE.md` | This document. |
| Raw user facts, goals, habits, rules, brain-dump items | `DISCOVERY/` | Preserve the discovered fact; label uncertainty. |
| Structured, cross-cutting personal model and enduring principles | `CONTEXT/` | Derive from validated discovery; link back rather than duplicate. |
| Coding-agent operating instructions | `AGENTS/` | Implementation behavior, not personal facts. |
| Module, product, architecture, database, AI, UI, or engineering specs | Corresponding phase folder | Create only when that phase begins and the document has real content. |

## Information lifecycle

Every new piece of meaningful information follows this path:

1. **Capture:** Record it quickly in the relevant `DISCOVERY/` document, or `QUESTIONS.md` if
   it is unknown or conflicts with existing knowledge.
2. **Classify:** Decide whether it is a user fact, an operating rule, an open question, a
   decision, current state, or a future specification.
3. **Canonicalize:** Move or distill it into its single authoritative location when it has been
   validated. Leave a link from the original location when that helps retrieval.
4. **Connect:** Link it to directly affected goals, rules, decisions, or specs. Do not repeat
   the full content in each place.
5. **Evolve:** When it changes, mark the earlier item superseded and record the reason and
   successor. Never silently edit history into a different meaning.

## Document standards

- Use `Title_Case.md` for durable documents and descriptive headings inside them.
- State the scope and status when a document is draft, partial, accepted, or superseded.
- Prefer concise rules and examples over broad prose.
- Include only facts that are known, their source when relevant, and open questions when not.
- Link related documents using relative Markdown links.
- Do not duplicate checklists, rules, goals, or requirements across files. Link to the
  canonical file instead.

## Session close checklist

Before an agent ends a session, it must confirm:

1. New facts are in their canonical documents, not only in chat.
2. Decisions have entries in `DECISIONS.md`.
3. Uncertainty and conflicts are in `QUESTIONS.md`.
4. Links and affected documents reflect the change without duplicating content.
5. `PROJECT_STATE.md` says exactly what changed and what comes next.

## Repository growth rule

The repository should grow by domain and phase, not by session. A new folder or document must
answer two questions before it is created: "What stable responsibility does it own?" and "Why
does an existing canonical document not own this information?"