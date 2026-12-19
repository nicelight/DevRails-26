---
description: Thin adapter that reconciles already-decided task and Memory Bank state at a durable boundary.
status: active
---
# /mb-sync - Reconcile durable Memory Bank state

<objective>
Apply `.memory-bank/workflows/mb-sync.md` to reconcile already-written
authoritative task, requirement, feature/spec, index, evidence, and changelog
state. `/mb-sync` synchronizes decisions; it does not make them.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion` and
`.memory-bank/workflows/mb-sync.md`. Read only changed or
referenced Memory Bank/task/evidence surfaces needed for this boundary.

Prefer wave-boundary reconciliation after the owner records task decisions,
statuses and evidence. Reconcile earlier for dependent work or explicit
requests. Already consistent state needs no edits.

In manual flow, the invocation or its durable context identifies the explicit
top-level caller/owner that will own applicable post-sync gates and the next
handoff.

Do not require full sync for a local T0/T1 closure when only task
`status`, task `verify`, and compact `.protocols/<TASK>/run.md` changed.
</input_contract>

<hard_invariants>
- JSON task records remain authoritative for task status, dependencies, tier,
  gates, verification targets, and evidence markers.
- Status/closure/promotion ownership comes from
  `.memory-bank/workflows/tier-policy.md#tier-obligations`,
  `.memory-bank/workflows/tier-policy.md#closure-authority`, and
  `.memory-bank/workflows/mb-sync.md`.
- `/mb-sync` never infers or writes closure/failure/blocking/promotion,
  `planned -> ready`, dependent unblock, or dependent block when the explicit
  owner decision is absent.
- In scheduler mode, sync only state already written by `/autopilot` or
  `/autonomous`. A manual sync request grants no closure authority. Use only
  decisions already recorded by the owner.
- `spec-index.md` remains a pure registry; no decision bodies, feature status
  maps, ownership, or reverse usage are added.
- Do not create a new task/status/boundary/design lifecycle or guess stale
  product/design state.
</hard_invariants>

<operator_decisions>
If authoritative artifacts disagree, or reconciliation exposes a new product,
design, canonical-path, contract/state/data/storage/security/compatibility,
task-boundary/tier/dependency/verification, closure, or promotion decision,
stop with a consistency gap.

Interactive flow asks the operator/explicit owner and requires the answer to be
written to the existing owning artifact before sync resumes. Unattended flow
returns the gap to the scheduler for `HALT_CLARIFICATION_REQUIRED`,
`HALT_BLOCKING_QUESTIONS`, or `HALT_QUALITY_GATES` as applicable. A
recommendation/default is not an owner decision.
</operator_decisions>

<agent_discretion>
Within the canonical sync checklist, the agent chooses inspection order, tools,
and the minimum changed surfaces needed to prove consistency. It may repair
mechanical links/routers and reconcile already-decided state, but may not create
missing product/design/lifecycle decisions.
</agent_discretion>

<required_outputs>
As applicable, reconcile:
- task index/records and evidence links;
- requirements RTM and REQ lifecycle;
- epic/feature lifecycle separately from document status. Keep incompletely
  verified accepted results `implemented` in FT and RTM, preserving residual risk;
- truthful existing spec-backbone, spec-index, feature design links/status, and
  changed canonical specs without inventing design;
- accepted `boundary-map.md` links after path/heading changes;
- behavior-spec links as optional examples only;
- Memory Bank/root/subfolder routers;
- `.memory-bank/changelog.md` for meaningful durable changes only.

Report consistency gaps and promotion eligibility without applying
scheduler-owned promotion or final lifecycle transitions.
</required_outputs>

<validation>
Perform only sync-local consistency validation: re-read the links, indexes,
RTM, lifecycle/spec state, routers, evidence links, and changelog entries this
sync changed, and confirm that they agree with their already-authoritative
sources. `/mb-sync` does not run full `node .memory-bank/scripts/mb-lint.mjs` or
`/mb-doctor`.

Post-sync diagnostics belong to the scheduler or manual caller. A bare
skeleton or local T0/T1 closure creates no full sync, lint or strict doctor
requirement.
</validation>

<handoff_contract>
- Scheduler wave sync -> return to `/autonomous` or `/autopilot` for its
  readiness and promotion decisions. Recommend `/mb-doctor --strict` for
  queue diagnostics when relevant.
- Manual sync -> recommend the next action to the top-level owner.
  At feature or wave closure, `/tech-debt <scope>` can be useful.
- Missing owner decision or semantic contradiction -> stop and name the owning
  task/planning/design/closure repair route.
</handoff_contract>
