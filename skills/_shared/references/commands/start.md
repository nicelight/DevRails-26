---
description: Resolve the next useful DevRails action from the request and durable project state when the workflow route is unclear.
status: active
---
# /start — Resolve next workflow owner

<objective>
Resolve the current state and recommend the next useful action. Continue
within the assignment when authorized. Ask a focused question only for a
missing decision outside your authority.
</objective>

<input_contract>
Use `$ARGUMENTS` as operator focus when present.

If `.memory-bank/` is missing, treat the repository root as `<target-repo>`
unless the operator supplied another target. Accept `<devrails-checkout>` only
when supplied by the operator or already verifiable by its
`scripts/install-framework.mjs`.

When both paths are known, return this command with shell-safe resolved paths:

```bash
node <devrails-checkout>/scripts/install-framework.mjs --bootstrap --target <target-repo> --yes
```

Otherwise ask for the checkout path and stop. Do not call `/mb-init`, run local
bootstrap logic, copy helpers, install dependencies, or create the skeleton.
After external bootstrap, rerun `/start`.

When `.memory-bank/` exists, read `.memory-bank/index.md`,
`.memory-bank/workflows/execute-loop.md#workflow-discretion`,
the interactive route as needed, and only
the product, PRD, baseline, spec/foundation, feature, task, review, protocol, or
handoff records needed to resolve the current incomplete boundary. File
existence and conversation memory are not workflow state; use authoritative
statuses, verdicts, Planning Revision, dependencies, and durable handoffs.
</input_contract>

<hard_invariants>
- `/start` writes no artifact or lifecycle state; the selected skill owns
  its mutations and handoff.
- Select no unattended mode without an explicit operator instruction.
- Do not create roadmap or task state without a clarified PRD/delta.
- Respect scope, dependencies, Foundation, project policy and material
  architecture stops. A suggested review or diagnostic is not a prerequisite.
- Choose among eligible targets only within delegated scope.
</hard_invariants>

<routing_contract>
Resume a valid unfinished handoff within the request. Check current planning
under `.memory-bank/workflows/execute-loop.md#fresh-feature-tasking-boundary`,
the card, actual changes and unresolved decisions. Preserve explicit skips
and operator-accepted gaps. For new planning on substantial existing code,
`/map-codebase` can supply missing baseline evidence.

Otherwise recommend the most useful next action from the interactive route.
Reuse current work. A local correction may go straight to the affected spec
or task. Do not restart discovery or design just to follow the sequence.
</routing_contract>

<validation>
The recommendation identifies its purpose and relevant target, the precise
resume condition for a blocker, or completion if no work remains.
</validation>
