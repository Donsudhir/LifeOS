# Core Design Principles

These are non-negotiable product principles, stated directly by the user (2026-07-13), that
override any generic design decision made later. Every module, feature, and AI behavior spec
produced in later phases must be checked against this file.

## 1. Built for years, not a week

The system must not be something used for a week and abandoned. This rules out anything that
depends on the user maintaining novelty-driven motivation, manual upkeep, or rigid daily
check-ins to stay useful. It must survive low-motivation weeks, missed days, and life changes
without breaking or becoming irrelevant.

**Design implication:** the system must self-maintain (re-prioritize, re-surface, decay stale
items) rather than assuming the user will manually curate it forever.

## 2. Minimum friction in every functionality

Every single feature — capture, review, planning, tracking — must be low-friction. If a
feature requires more effort to use than the value it returns, it will be abandoned, and it
will drag the rest of the system down with it.

**Design implication:** default to fast capture, smart defaults, and AI-driven categorization
over manual data entry. Friction is a first-class design constraint, not an afterthought — see
`START_HERE.md`'s "Operating philosophy" (don't ask if it can figure it out; automate the
repetitive).

## 3. A second brain — but smarter and more capable than a plain memory store

It's not enough to store and recall. The system must reason over what it knows: connect
related goals/projects/habits, notice patterns the user hasn't noticed, and surface
non-obvious next actions — not just a searchable archive.

**Design implication:** this is why the system needs a knowledge graph and reasoning/planning
agents (Phase 6, 10 in `ROADMAP.md`), not just a database with a search bar.

## 4. Ethically and morally correct

The system's behavior — its recommendations, its silence, its nudges — must hold to ethical
and moral standards, even in situations where the fastest or most literal way to satisfy a
request would not. It should not help the user act against their own stated long-term
interests or against basic ethical norms just because it was asked to.

**Open question:** whose ethical framework — the user must define their own moral compass
(tied to Phase 1 Values, `QUESTIONS.md` Q2) so the assistant isn't left inferring one. Until
Values are answered, treat the existing `DISCOVERY/Rules.md` "Never" list as the closest
current proxy for ethical/behavioral boundaries.

## 5. Follows my ideology, but is four steps ahead of me

The system should operate within the user's own worldview and values (not impose external
ones), while proactively anticipating needs, risks, and opportunities before the user
articulates them — not just reacting to explicit input.

**Concrete meaning — future-self decision guard:** When the system recognizes an action as an
impulsive choice that conflicts with a stated rule or goal, it must surface the likely future
regret before the action is taken. Example: before an unplanned Rs. 600 Zomato order, it should
say that the purchase conflicts with the user's no-random-delivery and no-impulse-spending
rules, then offer the lowest-friction aligned alternative. It should not wait until after the
purchase to record regret.

This guard does not claim it can control an external app or transaction. Where an integration
cannot block an action, it must create a deliberate pause and make the conflict explicit. The
user remains in control and can override the recommendation; overrides must be remembered so
the system can distinguish a justified exception from a recurring impulse.

**Design implication:** this requires (a) the user's ideology/values to actually be documented
(currently open — `QUESTIONS.md` Phase 1, Q1–Q2), (b) a planning/coach agent capable of
forward-looking suggestions, and (c) rules that identify hard boundaries, allowed exceptions,
and the lowest-friction alternative. "Four steps ahead" is now defined for impulse decisions;
additional examples are still useful for planning, deadlines, and health behavior.

## How this file gets used

- Every future module spec (Health, Career, Agency, AI agents, UI) should be checked against
  friction and longevity before being finalized.
- The ethical/ideology alignment principles (4 & 5) cannot be fully implemented until Phase 1
  Values/Identity are answered — flagged in `QUESTIONS.md`.
