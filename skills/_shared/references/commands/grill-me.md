---
description: Grill a product idea to shared understanding and keep its Product Brief durable.
status: active
---
# /grill-me - Product discovery by grilling

<!-- Grilling mechanics adapted from https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md -->

<objective>
Stress-test a raw or uncertain product idea until the operator and agent share
a clear understanding. Keep the settled result in
`.memory-bank/analysis/brief.md` for `/constitution` and `/write-prd`.

Follow `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
An authoritative product source can go straight to PRD work without discovery.
Read the existing brief and relevant project evidence when present. If only
legacy `.memory-bank/analysis/product-brief.md` or
`.memory-bank/analysis/brainstorming/BR-*.md` exists, use it as migration
context. Where product intent depends on taste, experience or implicit choices,
load and apply the installed `creator-vibe` skill.
</objective>

<grilling>
A useful method is a **design tree**: every decision branches into the
decisions that depend on it.

In **rounds**, the **frontier** is every decision whose prerequisites are
settled. Consider asking the whole frontier together, numbering the questions
and giving recommended answers. Defer dependent questions until their
prerequisites are settled.

Suggested format:

```
❓ **Q1** - **<question title>**: <question body>

➡️ <recommended answer>
```

Each answer can change which questions are useful next.

Finding facts is the agent's job. Use repository evidence, tools, research,
and bounded exploration as useful rather than asking the operator for facts
that can be discovered. Running research delays only the dependent branches.
Obtain explicit answers for unresolved operator-owned choices.

Use intent, users, problem, desired outcome, value, product direction, MVP
boundary, non-goals, success, constraints, risks, assumptions, and open
questions as a coverage lens, not a fixed questionnaire.

When material questions are settled, a final confirmation of shared
understanding can resolve any remaining doubt.
</grilling>

<durable_output>
Keep `.memory-bank/analysis/brief.md` resumable when decisions, findings or
open questions change. Update `.memory-bank/analysis/index.md` only for
changed routing or decision state. Keep material current findings,
sources, explicit decisions and rationale, constraints, rejected or deferred
directions, and open questions; do not preserve the interview transcript.

Suggested brief shape (omit empty sections, retain metadata and `## Decision`):

```md
---
description: Durable Product Brief produced by /grill-me.
status: draft
type: product-brief
decision: blocked
---
# Product Brief

## Intent
## Problem / Users / Outcome
## Product Direction
## MVP Boundary / Non-goals
## Findings / Sources
## Decisions / Rationale
## Constraints / Risks / Assumptions
## Rejected / Deferred
## Open Questions
## Decision
blocked
```

Keep recommendations and unresolved choices separate from accepted decisions.
Set `status: active`, `decision: proceed` and `## Decision` to `proceed`
when authoritative input settles the scope and any required confirmation is
obtained. Keep the brief link and decision current in the analysis index.
</durable_output>

<agent_discretion>
Choose the exploration order, ideation techniques, tools, number of useful
directions, and grouping of findings according to the maturity of the idea.
Stop expanding when additional ideas no longer improve the operator's decision.
Keep a clear concept short; explore a genuinely divergent problem more deeply.
</agent_discretion>

<handoff_contract>
For `decision: proceed` recommend `/write-prd`, or `/constitution` first
if unresolved governing principles matter. For a blocked brief, name the
question needed to resume `/grill-me`.
</handoff_contract>
