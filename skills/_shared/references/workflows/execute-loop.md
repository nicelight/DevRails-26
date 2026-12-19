---
description: Workflow: PRD → FT → TASK loop (interactive or autonomous).
status: active
---
# Execute loop (PRD → Feature → Tasks)

## Workflow discretion

Across skills, roles and modes, the routes below are recommendations. Preserve
the SDD chain from accepted intent through requirements, features and current
specs to indexed tasks, actual outcomes and a resumable next action. Within
scope, combine steps, choose the depth and method, reuse current work and skip
unnecessary procedures. A handoff tells you who can do what next. It neither
requires a pause nor authorizes work beyond the request.

- Respect an explicit skip, including on resume. Do not repeat the procedure
  under another name. Carry the instruction forward only where the next actor
  needs it. A skipped review, test or diagnostic produces no verdict. Apply
  `tier-policy.md#closure-authority` for explicit operator acceptance with
  incomplete verification. Preserve known defects and distinguish acceptance
  from verified success.
- Concrete project rules, safety, permissions, scope, unresolved target
  decisions, real dependencies and truthful lifecycle transitions still apply.
  Skill-specific formats and verdicts govern the operations actually performed.
  A missing optional report, model or child context does not block progress.
- During execution an authorized writer may amend the owning spec directly
  for an unambiguous correction or accepted decision. Check affected consumers,
  reconcile only changed links, plans and cards, and continue from the current
  task when still applicable. Use `#planning-redesign-boundary` for a change in
  planning meaning. No separate design cycle is required. A material
  architecture choice without a settled answer triggers `#operator-decision-boundary`.
- Before delegating or reassigning work, check available context capacity and
  occupancy for yourself and the recipient. Count inherited input, the brief,
  expected reads, tool results, work and reply. Delegate only if estimated
  recipient usage after the assignment is at most 90% of its total window
  (at least 10% free). Without telemetry, estimate conservatively. Narrow or
  split the assignment, or use a fresh context, if it may not fit.
- After recording a task outcome, the manual owner or scheduler applies
  `AGENTS.md#project-knowledge` for context-aware upkeep of priming files.
- In user-facing workflow handoffs recommend one concrete next action with
  purpose and relevant ID. For blockers name the decision and resume point.
  If the request is complete with no useful next step, say so. Keep machine
  outputs and internal verdict formats intact.

## Principle: no task explosion
- `/prd-to-features` creates L1–L3 only (product/requirements/epics/features) and does not
  write testing documentation.
- `/write-prd` owns PRD-level decisions. `/feature-doctor` validates and routes
  reported feature-related semantic findings.
- Acceptance closure applies when an observable edge/failure outcome or
  non-functional quality can itself block acceptance or realize a significant
  accepted risk: it closes through an accepted REQ/feature AC or a sourced
  authoritative out-of-scope disposition, then exact task mapping, planned
  proof, and the actual verification or explicit risk acceptance. Missing product targets/scope decisions remain
  `/write-prd` blockers; agents do not invent them.
- `/spec-init` creates lightweight pre-PRD framing state in `.memory-bank/spec-backbone.md` after `/write-prd` and before `/prd-to-features`, while `.memory-bank/spec-index.md` remains a pure spec registry/index.
- `/spec-design` establishes the initial backbone and Foundation decision after
  product decomposition. `/spec-redesign` guides changes to an accepted backbone.
- Global Backbone `Planning Revision` starts at `0`, becomes `1` on the first
  successful initial design, and changes later only under
  `#planning-redesign-boundary`. Product task-plan `APPROVE` is valid only for
  the current revision.
- `/foundation-to-tasks` creates normal `FT-000` foundation JSON tasks and the final foundation gate when foundation is required; execute/verify that queue before product feature tasking.
- `/feature-to-tasks FT-<NNN>` closes applicable canonical concern coverage and
  creates the implementation plan plus complete JSON task records with direct
  relevant spec links. Discovery, concern-lens order, and slicing tactics are
  agent-selected inside the command contract.
- Simple material-quality methods stay in REQ/AC/task records; a subject spec
  owns only non-trivial reproducible measurement detail. Tasks proving a
  material NFR carry concrete `verification_targets` and `evidence_required`
  at every tier, including compact T0/T1 work.
- Newly created or reconciled `planned|ready` T2/T3 cards map only task-owned
  outcomes and integration delta. Dependency proof is not inherited;
  `evidence_required` stays minimal while required probe method remains in the
  task package. `/review-tasks-plan` rejects missing and excess proof without a
  new workflow stage.
- For a small bug within an accepted AC, use the matching active task or
  add one scoped card to its feature, update the plan delta and check the
  regression. Preserve completed records. No new PRD or system design is due.

## Planning Redesign Boundary

- When an accepted change can affect existing plans, assess its impact at
  the source, including PRD, requirements, feature, spec or backbone edits.
  Trace the changed outcome to affected consumers. Use `none|bounded|global`
  for the same decision only once, even if several owners apply it.
- Planning Revision increments exactly once only when both are proved: durable
  planning semantics changed, and the change affects product-wide planning.
  Durable semantics are architecture units or ownership, accepted boundaries,
  feature acceptance, task slicing, dependencies, tiers, compatibility or
  rollout, verification obligations, or the Foundation path. Shared location,
  broad wording, schema/API/config text, or implementation detail alone is not
  proof of global impact.
- `none` preserves revision and reviews. `bounded` preserves revision and names
  only affected product features. `global` increments revision and affects all
  task-linked product features. Uncertain impact blocks for evidence; it does
  not default to `global`.
- For `bounded`, write the exact body marker
  `PLANNING_RECONCILIATION_REQUIRED` only in affected task-linked feature docs
  whose planning needs repair. It changes neither Global Backbone Status nor
  Planning Revision.
- If write scope prevents the update, identify the pending reconciliation,
  affected scope and next owner in the governing source or existing handoff.
  Keep affected work on hold until the owner applies it. Do not claim that
  an unchanged revision proves readiness.
- Reconcile affected product features under `#fresh-feature-tasking-boundary`.
  Revisit Foundation only if its decision or executable baseline changed.
  Preserve task statuses, completed evidence and unaffected approvals.
- When Foundation becomes required or its gate changes, link open product
  tasks (`planned|ready|in_progress|blocked`) to the current gate directly or
  transitively before resuming product work. The gate must be `done`.
  Preserve historical dependencies of `done|done_for_prod|failed` records
  even when Foundation becomes `not_required`. Recheck current prerequisites
  if any such work resumes.

## Fresh Feature Tasking Boundary

- For complex work prefer one feature per fresh context. An Architect can use
  `/spec-auto FT-<NNN>` for missing design and `/feature-to-tasks FT-<NNN>`
  for the plan and cards. Share applicable decisions and durable state.
  In a long run keep the current feature and next action in the existing plan.
- On successful planning or reconciliation, bind the actual plan to the
  current positive Global Backbone revision with the standalone line
  `Planning Revision: <N>` in `.memory-bank/tasks/plans/IMPL-FT-<NNN>.md`.
  Clear `PLANNING_RECONCILIATION_REQUIRED` only after affected plans and cards
  agree with the target. A legacy plan without that line may use an applicable
  `APPROVE` report with matching `REVIEWED_PLANNING_REVISION: <N>`.
- Promotion, selection, execution, resume and closure require current planning.
  Check for pending changes to the governing requirement or acceptance
  criteria for this outcome, including unresolved handoffs from a PRD edit.
  A revision match alone cannot validate a changed plan, unresolved material
  finding or unfinished reconciliation. Repair the affected scope and leave
  other eligible features runnable. Do not reset task statuses.
- Recommend independent `/review-tasks-plan FT-<NNN>`, especially for high
  risk or unattended work. Neither plan review is a default prerequisite at
  any tier or in any mode. Address material findings at their named owner.
  If an independent verdict is requested, use a separate reviewer or session.

## Execution-Cohesive Task Boundary

A task owns one material implementation/change result that can complete and be
proved independently. Proof is completion evidence, not a task boundary; later
work may compose or depend on the result without completing it.

Split only independent implementation/change results. Keep tests, probes,
failure/retry/rollout/rollback checks, and UAT with their implementation task;
group production-only configuration and checks in at most one final task per
feature. Files, layers, artifacts, tests, AC count, commands, and modules do not
create a boundary without a distinct implementation result.

## Interactive mode (you stay)
1) `/grill-me -> /constitution` when raw or uncertain product discovery is needed; a clear authoritative product source may start at `/constitution` or `/write-prd` according to Constitution state
2) `/constitution` for contextual governing principles when `.memory-bank/constitution.md` is missing or `project_principles` is framework-default|skipped|missing; if principles are already ratified/partial, continue to `/write-prd`; if explicitly skipped, continue with framework-default/skipped principles
3) `/write-prd` (creates clarified .memory-bank/prd.md)
4) `/spec-init` (updates .memory-bank/spec-backbone.md framing and .memory-bank/spec-index.md registry)
5) `/prd-to-features` (fills L1–L3)
6) Consider `/review-feat-plan`, especially for large or high-risk work
7) `/spec-design` (minimal is valid for local/simple feature-set pressure)
8) For required Foundation use `/foundation-to-tasks`, consider `/mb-doctor --strict`,
and complete `FT-000` work through its final gate (`done`)
9) Pick one top feature; use `/feature-doctor FT-001` for an explicit feature
   blocker or a semantic finding reported by planning or verification
10) `/feature-to-tasks FT-001` (resolves feature design concerns through subject-based canonical specs and creates IMPL plan + complete `TASK-NNN-TN-FT-NNN-WN` records for this feature)
11) Consider `/review-tasks-plan FT-001` and `/mb-doctor` for T3, complex T2,
Foundation, dependencies, stale docs or risky links. Prefer strict diagnostics
for an autonomous handoff.
12) Execute tasks from `.memory-bank/tasks/index.json` and indexed `*.task.json` records one-by-one:
   - run `/exe TASK`, then the verification, semantic, closure, and sync route
     in `tier-policy.md#tier-obligations` and
     `tier-policy.md#closure-authority`; `/exe` owns its detailed
     start/attempt/resume contract
   - start with a current feature plan and a runnable task
   - `/exe` reads the indexed task card and direct task-linked canonical specs; structural single-card readiness is owned by `/mb-doctor`, while semantic contradictions remain implementer blockers
   - a required higher tier follows
     `tier-policy.md#tier-classification-and-escalation`
13) Rerun `/review-tasks-plan FT-<NNN>` after a wave only when execution changed
verdict-relevant specs/claims, task outcome/slicing/proof obligations,
dependencies, tier, scope, or unresolved plan assumptions. A current `APPROVE`
survives status/evidence-only closure and mechanically equivalent
locator/traceability corrections that preserve the canonical owner and claim
and pass applicable deterministic checks.
14) Apply `#planning-redesign-boundary` directly or via `/spec-redesign` to accepted
backbone/contract changes after initial design.

## Autonomous end-to-end mode (start and leave)
1) `/autonomous`
2) after Product/Design and applicable Foundation planning, it applies
`#fresh-feature-tasking-boundary`
3) `/autonomous` directly owns the bounded FT-000 phase until its final gate
is `done`. The recommended route is
`/foundation-to-tasks -> /mb-doctor --strict -> /exe + /verify -> /mb-sync`. Never invoke `/autopilot` for Foundation or mutate
product tasks in that phase
4) Foundation resume uses the outer run plan plus authoritative FT-000 task
records/protocols; `/autopilot` scheduler stages begin only at product handoff
5) after Foundation completion, hand the current runnable product queue
to canonical `/autopilot`; `/autonomous` does not copy its product-queue
recovery, selection, task-stage, wave-boundary, or no-ready algorithm
6) `/autopilot` owns product promotion, selection, final lifecycle decisions,
and queue recovery; selected-task `/exe` owns protocol preparation and
`ready -> in_progress`; `tier-policy.md` owns tier gates and closure authority;
`autonomy-policy.md` owns scheduler failure/retry semantics, the durable
checkpoint, budgets, hard stops, and terminal vocabulary; `mb-sync.md` owns
boundary reconciliation only
7) `/autonomous` preserves any scheduler halt unchanged and reports final
end-to-end `SUCCESS` only for completed work. Disclose any operator-accepted
verification gaps and residual risk.

## Autonomous executor only
Use `/autopilot` for an existing indexed product queue with current planning
when Foundation is `not_required` or its named gate is `done`. Recommend
strict doctor before selection and after wave sync to detect drift.

## Parallel vs sequential
- Canonical execution is sequential: finish one task's execute/verify/closure
  decision before selecting the next task.
- `touched_files` is advisory and must not be used to prove task independence.
- Experimental parallel execution is available only through explicit
  `--experimental-parallel`, pairwise-disjoint hard
  `runtime_context.write_boundary`, isolated worktrees/sandboxes, and the
  remaining autonomy-policy exclusions. If any proof is missing, fall back to
  sequential execution.
- Write each task decision promptly. Reconcile changed state at the wave
  boundary or earlier when needed by a dependent task or requested by the
  owner. Use `/mb-sync` where helpful. Unchanged documents need no edit.

## Operator-decision boundary
- Choose technical means within the assignment. Exercise explicit delegated
  discretion within its limits. Neither silence nor a recommendation is consent.
- Stop affected work at any material architectural fork unless the concrete
  choice is already settled. General autonomy never settles that fork.
  Ask also when an unresolved product target, scope, safety constraint or
  external effect requires authority you lack.
- In unattended mode record the exact question and owning resume action and
  use the existing clarification/blocking halt. Apply the answer to its
  canonical owner and resume only the affected work.
