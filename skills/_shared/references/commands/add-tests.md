---
description: Add the cheapest sufficient regression coverage inside one existing in-progress indexed task.
status: active
---
# /add-tests - Improve task-scoped coverage

<objective>
Add useful tests that prove the selected task outcome and catch meaningful
regressions without widening its product/spec boundary or creating a testing
workflow of its own.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion` to
permissions, omissions and the next step. Require one concrete
`TASK-NNN-TN-FT-NNN-WN` that:
- resolves uniquely through `.memory-bank/tasks/index.json`;
- has `status: in_progress`;
- has an outcome/AC/REQ/spec boundary covering the proposed test behavior.

Read the task record, `.memory-bank/workflows/tier-policy.md#tier-obligations`,
`#closure-authority`, `#hard-write-boundary` when applicable, linked
specs/verification targets, implementation evidence, and project-native test
configuration needed for the chosen check.
</input_contract>

<hard_invariants>
- Reuse the existing task ID, lifecycle, tier, protocol, and evidence paths.
  Do not create synthetic testing tasks, a second lifecycle, or new task fields.
- Test files outside advisory `touched_files` are allowed only for the same
  outcome and inside hard allowed/forbidden scopes; record the deviation.
- Do not weaken assertions, disable failures, introduce decorative tests, or
  substitute screenshots for behavior proof.
- For spec edits beyond the test assignment, recommend the existing owner:
  `/spec-redesign` for shared changes, `/foundation-to-tasks` for Foundation
  detail or `/feature-to-tasks` for product detail.
- `/add-tests` does not own task closure or scheduler transitions.
</hard_invariants>

<operator_decisions>
If useful coverage requires a new product behavior, contract, state/data,
security/compatibility rule, task-boundary/tier change, external dependency, or
verification-policy choice beyond authority, stop the affected work. This
includes any material architectural fork without a settled concrete answer.
Ask the operator or return the blocker to the unattended scheduler with
the exact question and owning resume route. Resume once the governing
decision is applied and relevant inputs are consistent.
A recommendation is not an accepted decision.
</operator_decisions>

<agent_discretion>
The agent chooses exploration order, tools, test level, test shape, fixtures,
and proportional flakiness checks. Select the narrowest credible proof: a unit,
integration/contract, e2e, or existing project-native check according to the
actual behavior and regression risk. No requirement exists to fill every test
category or put browser/e2e first.
</agent_discretion>

<required_outputs>
- scoped test changes;
- exact commands/results and substantive artifacts in the existing task's
  tier-selected paths:
  - T0/T1 -> `.protocols/<TASK_ID>/run.md`;
  - T2/T3 -> current protocol and applicable `.tasks/<TASK_ID>/` evidence;
- recorded actual test files, advisory deviations, hard-scope compliance,
  flakiness evidence when relevant, and remaining blockers.
</required_outputs>

<validation>
Prefer observing the meaningful regression fail and the implementation
pass. Report actual coverage and unverified behavior separately. Never
authorize or encode an unresolved product/design decision.
</validation>

<handoff_contract>
Return evidence to the executor, verifier, scheduler or explicit task owner
under `.memory-bank/workflows/tier-policy.md#closure-authority`.
Recommend the relevant planning owner for out-of-scope coverage.
</handoff_contract>
