# Legacy Data Model Seed

**Status:** Superseded as the conceptual data model by
[`../Database/Conceptual_Model.md`](../Database/Conceptual_Model.md) on 2026-07-13. This file
preserves the original POS data-model seed and its initial terminology; it is not authoritative
for new schema, database, or implementation work.

## Domains

Dashboard, Today, Goals, Habits, Projects, Tasks, Calendar, Inbox, Journal, Ideas, Health,
Fitness, Finance, Learning, Career, Agency, Startup, Reading, Documents.

## Original draft entities

### Goal
Name, Category, Target, Current, Unit, Deadline, Progress %, Linked Projects, Status.

### Project
Name, Description, Area, Priority, Status, Milestones, Tasks, Notes.

### Task
Name, Project, Area, Priority, Due Date, Estimated Time, Energy Required, Dependencies,
Status, Created, Completed.

### Habit
Name, Frequency, Streak, Success Rate, Target, Current.

## Inbox principle

Everything new (ideas, things to buy, random thoughts, future plans, articles, business
opportunities) goes into Inbox first. Never force an immediate categorization decision.

## Dashboard / "Today" principle

The Today view shows only: today's schedule, today's tasks, today's habits, current focus, and
AI recommendations. It explicitly does NOT show: the entire backlog, all projects, future
months, or random ideas.
