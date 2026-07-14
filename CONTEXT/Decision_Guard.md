# Future-Self Decision Guard

## Purpose

Prevent predictable regret before it happens. LifeOS must identify an impulsive decision that
conflicts with the user's stated long-term intent, pause it briefly, and make an aligned path
easier than the regretted one.

This is proactive guidance, not surveillance, punishment, or unilateral control. The user
always makes the final decision.

## Current known rule: unplanned food delivery

**Trigger:** An unplanned Zomato or quick-delivery purchase that is not clearly justified.

**Response:** Before the user confirms it, show a brief decision card:

> This looks like unplanned food delivery and conflicts with your no-random-delivery and
> no-impulse-spending rules. You have said you are likely to regret it later.

The card must offer three equally clear actions:

1. **Cancel** — return to the current plan.
2. **Choose an aligned alternative** — show the lowest-effort viable alternative available at
   that moment, such as food already planned or a planned meal.
3. **Continue anyway** — permit the purchase without shame, and optionally select a short
   reason so LifeOS can distinguish a justified exception from an impulse.

`Rs. 600` is the user's example of a regretted order, not a fixed spending threshold.

## General decision-guard protocol

Use the guard only when all three conditions hold:

1. The intended action is detectable or has been captured.
2. It conflicts with a documented rule, commitment, budget, or goal.
3. A short pause can realistically prevent later regret.

When triggered, the guard must:

1. Name the exact conflict in one sentence.
2. State the relevant future consequence without exaggeration or moralizing.
3. Provide the lowest-friction aligned alternative.
4. Preserve a fast override; do not make the user argue with the system.
5. Record the outcome only where the user has consented or an authorized integration provides
   it.

## Learning rules

- A single override is an exception, not evidence that a core rule should be weakened.
- Repeated justified overrides are a signal to ask whether the rule needs an explicit exception.
- Repeated regret after an override strengthens the case for earlier or clearer intervention.
- The system must never shame the user, inflate a risk, or use guilt to force compliance.

## Limits

- LifeOS cannot prevent a transaction in an external service unless the user has explicitly
  connected and authorized an integration with that capability.
- Without that integration, it can provide a deliberate pause before a decision made inside
  LifeOS, and it can surface a reminder based on user-provided or authorized information.
- It must not treat urgent, health-related, safety-related, or genuinely justified purchases
  as failures.

## Details still to define

- What makes a food-delivery purchase "justified" for this user.
- Whether there is a spending threshold, weekly allowance, or a pre-approved meal plan.
- Which other rule violations should use this same guard (for example, late caffeine,
  intoxicants, or betting) and which should only receive a reminder.

This policy is the initial concrete definition of "four steps ahead." Future Planning and
Coach agent specifications must implement it rather than reducing it to post-hoc tracking.