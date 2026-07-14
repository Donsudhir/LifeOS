# UI Specification

**Status:** Phase 8 v0, captured on 2026-07-13. This is a behavior and information-architecture
specification, not a component-library or visual-implementation decision.

## Experience Direction

LifeOS is a quiet, utilitarian, calendar-first operational workspace. It must feel like a calm
chief of staff, not a motivational app, gamified habit tracker, or dense personal-data archive.

The interface prioritizes scanning, decisive action, and fast capture. A user should always
know: what matters now, what time is committed, what is at risk, and where to put a new thought.
Everything else stays available but hidden until requested.

## Global Structure

### Desktop Layout

- Persistent left navigation for the user's selected frequent destinations.
- Main workspace for the current screen.
- Optional contextual inspector/AI panel only when it changes the current decision; it must not
  be permanently open by default.
- A global fast-capture control that can be reached by keyboard shortcut or visible compact
  control.
- A global search/command entry for knowledge retrieval and navigation.

### Primary Navigation

The following destinations are permanently visible:

1. Today
2. Calendar
3. Inbox
4. Projects
5. Goals
6. Finance
7. Health and Fitness
8. Agency
9. Learning
10. Knowledge and Search

Settings, archive/history, documents, and integrations are reachable through a secondary menu
or command search. They must not compete with daily operational navigation.

## Today: Default Workspace

Today is the default desktop surface. It combines Today dashboard and calendar behavior while
preserving the daily-output limit from `AI/Behavior.md`.

### Required Regions

1. **Current focus:** exactly one named focus with its next action and, when relevant, its
   scheduled time block.
2. **Day timeline:** chronological calendar blocks, fixed commitments first, then flexible work.
3. **Five-task list:** no more than five selected tasks, with urgency, project context, and
   simple completion/reschedule actions.
4. **Required habits/training:** only habits and training commitments relevant today.
5. **AI guidance:** shown only if it materially changes the best next action or warns about a
   specific risk. It names its evidence and offers an action, not generic encouragement.
6. **Fast capture:** always available without leaving Today.

### Explicitly Hidden by Default

- Full backlog.
- Deferred strategic ventures.
- Random Inbox items.
- Future months.
- Low-confidence AI thoughts.
- Long historical timelines.

### Overload State

When LifeOS detects or the user declares overload, Today switches to a reduced state: one reset
action, one stabilizing task, and only the nearest calendar commitments. It does not show the
remaining backlog, scorecards, or multiple competing recommendations.

## Calendar

Calendar is the planning and truth surface for time.

- Default view: day/week based on the user's last useful view; open to Today on the current day.
- Fixed commitments are visually distinct from flexible blocks.
- Concrete tasks and habits can be scheduled as blocks; ambiguous work remains in a flexible
  planning queue until clarified.
- Drag/reschedule actions must request a reason only when the change affects a deadline, goal,
  rule, or repeated pattern. Ordinary schedule movement must stay fast.
- Conflicts with fixed commitments are visible before a new block is placed.
- Rescheduled and skipped blocks preserve their timeline history.

## Fast Capture

The user expects all of these capture channels to converge on one Inbox pipeline:

1. Global keyboard shortcut plus short text input.
2. Chat-style entry inside LifeOS.
3. Voice capture with transcription.
4. Mobile quick capture.
5. Browser extension or system share sheet for links/content.

### Capture Flow

1. Capture immediately without requiring a category.
2. Save raw content and source to Inbox.
3. AI extracts suggested type, entities, urgency, and links with confidence.
4. The user sees a lightweight suggestion only when classification is ambiguous, sensitive, or
   creates a task/project/calendar commitment.
5. A confirmed item is promoted into the appropriate canonical record; the Inbox source remains
   linked for provenance.

Fast capture must never force an immediate decision, a project form, or a multi-field task form.

## Screen Responsibilities

### Inbox

Process or defer captured items. Inbox shows raw captures first, with optional AI suggestions;
it does not automatically transform every item into work.

### Projects

Show active projects by urgency and lane: urgent revenue/client delivery, operating programs,
LifeOS discovery, and deferred strategic initiatives. Each project foregrounds outcome, next
action, blocker, due date, and linked calendar work. Deferred work is clearly separated from
active work.

### Goals

Show six-month scorecard and longer horizons through measurable progress, trends, and linked
work. Do not turn every long-horizon aspiration into a dashboard alert.

### Finance

Support quick manual income/expense capture, categorized transaction review, budget/progress
views when designed, and decision-guard context for relevant spending. External finance sources
are integration surfaces, not a prerequisite for first use.

### Health and Fitness

Show today's scheduled training, rehabilitation, health rules, check-ins, and relevant progress
metrics. Do not represent a skipped workout as moral failure.

### Agency

Show client delivery, leads, opportunities, follow-ups, and revenue-context work. The RTO agent
and client work should be easy to distinguish by urgency and outcome.

### Learning

Show reading, writing, mathematics, coding, skill practice, and linked knowledge without
forcing the user to treat learning as a task-management exercise.

### Knowledge and Search

Provide natural-language search and browse across captured content, documents, ideas, decisions,
projects, and relationships. Search results must show source and confidence where generated by
AI extraction.

## Interaction Rules

- Use calendar blocks for hard commitments and concrete work; keep ambiguous work flexible.
- Every substantive item opens a contextual inspector for details, timeline, linked records,
  and AI rationale rather than navigating away by default.
- Destructive archive/delete actions require confirmation and preserve historical links according
  to the data model.
- AI suggestions must be clearly distinguishable from user commitments and external facts.
- One action should be sufficient for common outcomes: complete, reschedule, defer, open source,
  or ask AI why.
- Avoid modal chains, dashboard-card nesting, decorative analytics, streak pressure, and
  persistent chat windows.

## Responsive Behavior

### Mobile

- Prioritize fast capture, Today, the current calendar timeline, next action, and critical
  decision guards.
- Use bottom navigation for Today, Calendar, Inbox/Capture, Projects, and Search; other areas
  remain accessible through a compact menu.
- One content column; no permanent inspector panel.
- Calendar uses agenda/day views before a dense week grid.

### Desktop

- Supports side navigation, wider week calendar, project/context inspector, and split timeline
  plus selected-task views.
- Content density improves scanning but may not cause overlapping text, unpredictable resizing,
  or hidden actions.

## Visual Constraints

- Quiet, utilitarian, work-focused visual language with restrained styling and clear hierarchy.
- Dense but breathable layouts; no marketing hero, motivational banner, or ornamental dashboard.
- Stable dimensions for timeline rows, task controls, counters, and toolbars.
- Familiar icons for operational controls with tooltips; text buttons reserved for clear commands.
- Accessibility: keyboard-first capture/navigation, readable contrast, clear focus states, and
  no color-only status communication.

## Open UI Decisions

- Exact keyboard shortcut and voice-capture activation behavior.
- Whether Today defaults to a split calendar/task view or calendar-first vertical layout on wide
  desktop.
- Notification presentation: in-app only, operating-system notifications, email, messages, or a
  limited combination.
- Finance visual scope for v1: quick capture only vs. transaction list/budget/dashboard.
- Search-result ranking, saved views, and how much AI explanation appears by default.