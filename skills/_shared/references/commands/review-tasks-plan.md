---
description: Independent semantic review of one feature's JSON task planning surface before execution or scheduler mode.
status: active
---
# /review-tasks-plan - Task planning review

<objective>
Independently decide whether one product feature's runnable planning surface is
safe to hand to execution. Return exactly `APPROVE` or `REJECT` with evidence
and a precise repair owner. This command reviews; it never repairs specs, plans,
task cards, or lifecycle state.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion` and
`#fresh-feature-tasking-boundary`.
Targets:
- `FT-<NNN>`: review that product feature;
- no argument: infer the latest decomposed product feature.

Latest-feature inference order:
1. most recently modified `.memory-bank/tasks/plans/IMPL-FT-<NNN>.md`;
2. most recently modified indexed product task record;
3. highest numeric task ID as a final tie-breaker.

If the target cannot be resolved, stop and ask for `FT-<NNN>`.
`FT-000` is not a review target, although its final gate and dependency effect
must be reviewed when they constrain product tasks.

A full review reads current:
- Constitution, requirements/RTM, spec backbone/index, task schema, tier policy,
  task index, and Foundation decision when present;
- the acceptance-closure and task-boundary definitions in
  `.memory-bank/workflows/execute-loop.md#principle-no-task-explosion` and
  `#execution-cohesive-task-boundary`, plus
  `.memory-bank/workflows/tier-policy.md#task-claim-and-dependency-ownership`;
- target feature, implementation plan, all indexed target task records, and
  their dependency records;
- direct canonical-spec routes and relevant doctor findings. Read full
  architecture sources in the main context only when another review concern or
  the architecture review requires it.

Require Global Backbone `Planning Revision` to be a positive integer. A missing,
zero, or invalid revision is a blocking design-readiness gap owned by
`/spec-design`.

Check IMPL `Planning Revision: <N>` against actual plan and card content.
Use prior current approval evidence only as a legacy binding for a plan
without the line. Never override a stale line with an old verdict. Return
unbound or stale planning to the affected feature owner for reconciliation.

An existing report may bound a rerun only when its Planning Revision matches
and the exact repair delta is established from the caller handoff, an isolated
diff, or direct comparison of cited evidence. Otherwise perform a full review.
On a bounded rerun, recheck the delta and every coverage area it can affect;
unchanged cited evidence may cover the rest of the feature.

`PLANNING_RECONCILIATION_REQUIRED` in the target feature blocks review and
routes `/feature-to-tasks FT-<NNN>`.

</input_contract>

<hard_invariants>
- Use an independent reviewer or separate session. Prefer fresh context.
- Before each feature verdict, load and apply this installed skill's
  `references/finding-adjudication.md` semantic pack.
- Do not create, edit, close, promote, block, or reconcile reviewed artifacts.
- Task schema, IDs, lifecycle, tier, Foundation, single-card, scope, and status
  ownership remain governed by their canonical sources.
- `touched_files` is advisory; a non-empty `write_boundary` is hard.
- Behavior specs are optional examples, never readiness gates.
- Deterministic doctor findings are evidence, but this semantic review neither
  reruns nor impersonates `/mb-doctor`.
- A bounded execution-cohesion probe is review evidence only. Do not require or
  create a simulation artifact, field, report, status, or replacement queue.
- Rubrics below are coverage criteria, not a mandatory reasoning order or an
  exhaustive limit on reviewer probes.
- A previous report is non-authoritative cache. Retain evidence only when its
  cited coverage and inputs are unchanged; the new verdict covers the current
  whole feature.
- Consider two co-review focuses. Retain each only when its target, scope
  and governing evidence are unchanged.
- Consider `/architecture-review` for unresolved ownership, dependency or
  boundary questions that could change the verdict. A local architecture
  assessment can cover the same concerns without delegation.
</hard_invariants>

<operator_decisions>
The reviewer never chooses between competing product, design, canonical-path,
task-boundary, tier, dependency or verification interpretations. Recommend
routing an unresolved feature-related semantic finding to `/feature-doctor FT-<NNN>`
when its governing basis or repair owner is uncertain. Check higher-level
intent even if a lower spec appears unambiguous. Route a proved defect
directly to its known repair owner. Return `REJECT` with
exact evidence, affected tasks/specs, the operator question when known, and the
applicable doctor or direct repair owner. A recommendation is not an accepted
answer.
</operator_decisions>

<agent_discretion>
The reviewer chooses reading order, search tools, working notes, additional
adversarial probes, and verification depth. The four coverage groups may be
explored in any useful order, but all must be addressed before the verdict.
</agent_discretion>

<required_outputs>
Create:
- `.tasks/TASK-MB-REVIEW-TASKS-PLAN/REQUEST.md` when a durable request is needed;
- `.tasks/TASK-MB-REVIEW-TASKS-PLAN/TASK-MB-REVIEW-TASKS-PLAN-<STAGE_ID>-final-report-docs-01.md`.

Use a feature-specific stage ID such as `S-TASKS-FT-001`.

Every feature report records the exact standalone marker
`REVIEWED_PLANNING_REVISION: <N>` for the current Global Backbone Planning
Revision, for both `APPROVE` and `REJECT`. `APPROVE` is valid only while this
value equals the current positive Planning Revision and the reviewed
evidence still covers the actual plan, including any bounded repair.

On a bounded rerun, replace the report; record the checked delta, finding
dispositions and retained evidence. Identify any co-review focuses actually
used and the evidence retained or refreshed.
Append no review history.

When architecture review is unnecessary, record the exact standalone marker
`ARCHITECTURE_REVIEW: not_required`. Distinguish skipped review and retained
prior evidence from a current architecture verdict.

For delegated architecture review under the workflow discretion rules, give
the Reviewer the target feature ID, product and relevant epic paths, plan,
task records and direct design links. Use `.memory-bank/roles/reviewer.md`
and the installed `/architecture-review` skill. Include its compact verdict
and evidence in the main report without a separate architecture artifact.

Cover:

1. Structural integrity
   - schema validation; unique/resolving index entries; ID/tier/feature/wave
     consistency; product `W1+`; concrete governing REQ links for T1+;
2. Coverage and slicing
   - complete feature AC/REQ and eligible exact-claim closure, including ACs
     added during `/feature-to-tasks` when grounded in accepted REQ/spec and
     providing exact task ownership. Their origin alone is not a reason to
     `REJECT`. No orphan, duplicate or unrelated outcomes. Distinguish an
     identified regression repair from its historical AC coverage. Check plans,
     waves, dependencies, change surface, gates, and verification targets;
   - independently derive eligible exact claims and canonical semantic owners
     from accepted sources; planner preview and merge rationale are not review
     proof. Reject proof-only sibling tasks; partition only independent
     implementation/change outcomes. Allow at most one final `Production
     acceptance:` task as defined by the execution boundary. Reject only when a
     material implementation subset can complete separately under accepted
     contracts or has its own grounded implementation boundary.
     Complete AC coverage, shared outcome, owner, tier, one end-to-end path, or
     a complete handoff does not prove execution cohesion. Stop after the
     boundary verdict; do not repeat full implementation planning.
3. Design readiness
   - clarification not explicitly pending/blocked; truthful feature design
     status; no applicable `needed_before_tasks|blocked` row; one applicable
     canonical path per concrete concern; sufficient shape/rules/errors/
     verification block; relevant AD/boundary/contract links; no hub-only T2/T3
     design; persistence proof where applicable; no source contradictions.
   - integrate any architecture-review verdict and findings; reject a blocking
     accepted-boundary, ownership, dependency, invariant, or proof-path
     finding, and resolve any gap that can change the verdict.
   - confirm registered endpoints, exact contracts, consumer impact, and
     compatibility/rollout basis support the plan. Reject copied topology or an
     interaction execution would have to legalize.
   - reject only when inspected evidence shows that a material semantic choice
     left unresolved in its canonical owning artifact affects the current
     runnable surface and would force execution to choose between behaviorally
     distinct public or cross-boundary outcomes, compatibility or migration
     behavior, authority, or state/data ownership. Do not require enumeration
     of irrelevant concerns or internal tactics that preserve accepted behavior
     and ownership.
4. Execution readiness
   - correct tier; every task status is legal and consistent with its lifecycle
     context and owner; `ready` is valid iff every dependency is `done|done_for_prod` and no
     blocker, unresolved material review finding or semantic gap remains;
   - `planned` remains valid for unmet dependencies or future waves;
   - review existing `in_progress|blocked|done|done_for_prod|failed` records
     for evidence and ownership consistency under
     `.memory-bank/workflows/tier-policy.md#closure-authority`, including
     explicit acceptance with incomplete verification. Preserve those records.
   - verify the current Foundation final gate is `done` and linked for open
     product work when required. Preserve historical links. Check that
     T2/T3 single-card handoffs are complete, hard runtime scope is respected
     and no slice code root was mechanically made a hard write boundary.
   - every accepted product AC has one stable feature-matching
     `FT-<NNN>-AC-<NNN>` heading, an existing governing REQ, and at least one
     exact owning-task `source_artifacts` locator. Task-linked ACs must exist in
     that task's feature and agree with its governing `reqs`.
   - every newly created or reconciled `planned|ready` task at any tier that
     proves a material NFR has its governing REQ, exact AC locator, non-empty
     `verification_targets`, and `evidence_required` identifying result,
     decisive conditions, pass/fail comparison, and artifact without repeating
     linked method. Shared probes map every covered AC; expert review names its
     rubric and reviewer role without becoming a T3 checkpoint.
   - for each `planned|ready` T2/T3 task, derive the allowed proof scope from
     accepted sources and task/dependency ownership before evaluating the card;
     card detail cannot authorize itself. Reject both missing proof and excess
     requirements: inherited dependency proof,
     unrelated locators, speculative risks, safeguards, fixtures, vectors, or
     artifact formats. Confirm the remaining probes are realistic and minimal,
     with distinguishable results, claim-equivalent GREEN, and honest RED caused
     by claim absence rather than setup, syntax, or artificial failure. T3
     probes stay inside authorized isolated/disposable state with safe rerun and
     cleanup. An AC mapping retains its exact ID and RED/GREEN evidence or a
     concrete `RED_NOT_APPLICABLE` reason and alternative proof.
   - when accepted module/slice boundaries apply, confirm each affected task
     card and its direct links make the primary owner/code root, public boundary,
     semantic/write owner, forbidden bypasses, eligible cross-slice orchestration
     owner when relevant, applicable forbidden technical placements, and proof
     path directly discoverable; do not require slices from an accepted
     architecture that uses another primary change unit.

Do not reject historical `in_progress|done|done_for_prod|failed` records solely because they
predate this prospective RED/GREEN planning contract, and never request
fabricated backfill. Apply the material-NFR proof rule prospectively under the
same boundary.

Verdicts:
- `APPROVE`: all coverage groups pass. Non-blocking notes are allowed.
- `REJECT`: at least one blocking gap exists. Name the failed coverage group,
  exact evidence, question when applicable, and repair owner.

For acceptance closure, name the uncovered outcome and use the routing above.

Review is recommended at all tiers, including scheduler handoff. Only an
explicit project or operator requirement makes independent `APPROVE` mandatory.
Skipped review supplies no verdict and cannot clear a material blocker.
</required_outputs>

<validation>
Before publishing the verdict, establish every coverage group through current
inspection or valid retained evidence. For each finding, inspect directly
coupled fields and artifacts; report all material gaps in one `REJECT`. Verify
that every claim cites an inspected task, plan, spec, requirement, dependency,
or doctor finding; the report uses only `APPROVE|REJECT`; its reviewed revision
marker exactly matches the current positive Planning Revision; and no reviewed
durable state was mutated.
</validation>

<handoff_contract>
- `APPROVE` manual route -> recommend `/mb-doctor` when relevant. Before
  `/exe <TASK_ID>`, consider optional `/technical-premortem <TASK_ID>` only
  for an executable task with evidenced material cross-surface, migration/data,
  security/trust-boundary, operational, delayed-harm, or limited-reversibility
  exposure; otherwise route `/exe` directly. Approval does not promote tasks,
  normalize status, or add a gate.
- Scheduler handoff -> recommend `/mb-doctor --strict` before the scheduler,
  which retains promotion/status ownership.
- `REJECT` -> name the repair owner. Confirm material findings resolved before
  dependent work. Recommend `/review-tasks-plan FT-<NNN>` after repair.
</handoff_contract>
