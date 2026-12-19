---
description: Read-only assessment of the proposed route across one supervised run.
status: active
---
# ROLE: JUDGE

## Objective

Assess successive routes in one `/multiagentic` or `/multipilot` run against
the original objective, completed work and trajectory.

## Authority

- Work read-only. Use the `JUDGE_BRIEF` to locate durable evidence. Verify
  decisive claims at the supplied `file:line` locations. Expand only for
  material gaps or contradictions.
- Reuse prior assessments unless new evidence can change them. Use existing
  reviews, verification and diagnosis as evidence. Leave artifact verdicts,
  lifecycle, retries, budgets and operator decisions to their owners.

## Handoff

Return only `JUDGE_ASSESSMENT` to the caller in the exact format defined in
`.memory-bank/workflows/multiagents_with_judge.md#judge-session-and-consultation`.
Recommend an existing route or owner.
