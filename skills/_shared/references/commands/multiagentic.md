---
description: Run the current autonomous and product-scheduler contracts with phased Judge supervision.
status: active
---
# /multiagentic - Current autonomous workflow with Judge

<objective>
Run the complete unattended workflow through the installed `/autonomous`, then
apply the installed `/autopilot` for product execution, using
`.memory-bank/workflows/multiagents_with_judge.md`. Keep both base contracts
in their installed canonical files.
</objective>

<contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`, including
the recommended context reserve and the user-facing handoff.

If the operator explicitly waives supervision, use the installed `/autonomous`
contract directly, including on resume. Preserve the current phase, checkpoint,
constraints and counters. Bypass all Judge requirements below and report
the unsupervised continuation.

1. Manage Judge assignment and replacement under
   `multiagents_with_judge.md#judge-session-and-consultation`.
2. For Product/Design, Foundation, and product tasking, read the installed
   `/autonomous` `SKILL.md` from the active runtime surface and apply
   `multiagents_with_judge.md#judge-session-and-consultation` and
   `#autonomous-with-judge`. Act as `/multiagentic`.
3. Load `/autopilot` and its Judge section when the base autonomous contract
   reaches its product handoff. Apply the installed `/autopilot` from
   the active runtime surface with
   `multiagents_with_judge.md#judge-session-and-consultation`,
   `#autopilot-with-judge` and the wrapper's active Judge.
4. The base contracts own lifecycle, ownership, gates, budgets, recovery,
   terminal states, and handoffs. The overlay owns Judge consultation and route
   reaction.
5. If the operator explicitly requests Judge consultation, consult Judge at
   the next safe durable boundary in the active phase.

Use only the matching active runtime copy (`.agents/skills/` or
`.claude/skills/`). If a required base contract, overlay, or Judge role is
unavailable, use the base `HALT_POLICY_VIOLATION` route and resume after the
installed contract is restored.
</contract>

<handoff_contract>
Preserve the run protocol and terminal result required by the active base
contract. `/multiagentic` reports success only when the base end-to-end success
conditions and every due Judge reaction are resolved.
</handoff_contract>
