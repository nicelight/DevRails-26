---
description: Sequentially execute a current indexed product JSON task queue to a terminal state.
status: active
---
# /autopilot - Run an existing product JSON task queue

<objective>
Act as the scheduler for an already prepared product JSON task queue. Select,
execute, verify, close/block/fail, synchronize, and promote product tasks until
the queue reaches an explicit terminal state. Do not create PRD, product
features, design, the initial task queue, or execute FT-000 Foundation work.

In this command, `task` and `queue` mean only indexed records whose `feature`
is not `FT-000`. FT-000 records are read-only Foundation history.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`, including
delegation capacity, skips and user-facing handoff. The scheduler owns the
actual queue decisions. Named commands describe recommended ways to obtain
the outcomes within each skill's authority.
Require:
- non-empty `.memory-bank/tasks/index.json` and resolving schema-valid
  `.memory-bank/tasks/*.task.json` records;
- `.memory-bank/schemas/task.schema.json`;
- installed `.memory-bank/workflows/{tier-policy,execute-loop,autonomy-policy,mb-sync}.md`
  exist;
- load tier policy `#tier-obligations` and `#closure-authority`, plus
  `#hard-write-boundary` only for a task/parallel boundary and
  `#tier-classification-and-escalation` only for a tier gap;
- load autonomy policy `#phase-ownership`, `#experimental-parallel-execution` when
  opted in, `#durable-run-checkpoint`, `#hard-stop-categories`,
  `#operator-decisions-and-local-tactics`, `#required-gates`, `#failure-budgets`,
  `#scheduler-failure-handling`, `#terminal-fallback`, `#run-state`, and
  `#terminal-states`;
- valid Global Backbone Status and current Foundation anchors/dependencies
  under `.memory-bank/workflows/execute-loop.md#planning-redesign-boundary`.
  When required, the named final gate is `done` and its prerequisites satisfy
  tier policy. No FT-000 record remains `planned|ready|in_progress|blocked`;
- positive integer Global Backbone `Planning Revision`;
- at least one indexed product task whose `feature` is not `FT-000`;
- classify each task-linked feature by current plan and real blockers under
  `.memory-bank/workflows/execute-loop.md#fresh-feature-tasking-boundary`.
  Plan review is recommended at every tier. Absence of an advisory approval
  does not block eligibility;
- no unresolved blocking operator decision;
- assess readiness before the run, on resume and before later selections.
  Recommend `node .memory-bank/scripts/mb-doctor.mjs --strict` under autonomy
  policy `#required-gates`. Distinguish actual blockers from diagnostic gaps.
  When a real gap is solely the consequence of the exact unfinished checkpoint,
  permit only that recovery action, then reassess before promotion, selection
  or success. Unrelated blocking gaps use the applicable halt.

Every product task must preserve JSON schema, matching ID/tier/feature/wave segments,
legal lifecycle, valid dependencies, feature existence, product `W1+`/reserved
FT-000 W0 rules, and authoritative `task.tier`. Every T2/T3 task must have the
complete single-card handoff: purpose/outcome, direct applicable canonical SDD
links, expected advisory change surface and/or deliberate hard write boundary,
verification path, concrete REQ links, and valid dependencies.

Tasks whose title starts with `Production acceptance:` are production-only
acceptance work. During development, exclude them from promotion, selection,
unfinished/deadlock checks, and success gates. Leave them `planned` for explicit
`/exe <TASK_ID>` after production deployment.

For mixed work apply `tier-policy.md#closure-authority` to `done_for_prod`.
Historical `verify` entries do not create queue work.

If no product record exists, return
`HALT_QUALITY_GATES: no schema-backed product task records found in .memory-bank/tasks/index.json`
and recommend `/feature-to-tasks FT-<NNN>` for the next explicit product
feature. If the Foundation gate is unfinished or
any FT-000 work remains unresolved, return `HALT_QUALITY_GATES` with
`/autonomous` as the Foundation execution/resume owner.
Missing/invalid tier is `HALT_POLICY_VIOLATION`; clarification/design/Foundation/
handoff/readiness gaps use the applicable clarification or quality halt and
repair route.

A missing/invalid Global Planning Revision halts all product work and routes
repair through the design owner. With a valid revision, a stale plan or
reconciliation marker makes only that task-linked feature ineligible.
Keep task statuses unchanged and reconcile affected plans individually
under the Fresh Feature Tasking Boundary.
</input_contract>

<hard_invariants>
- `/autopilot` owns only product task promotion and selection, final
  `done|done_for_prod|failed|blocked` decisions, task and dependent unblocking,
  failure budget and terminal queue result. Installed `/exe` owns
  `ready -> in_progress` for the selected task.
- It never executes or mutates an FT-000 record.
- Child ownership remains canonical in
  `.memory-bank/workflows/tier-policy.md#closure-authority`: `/exe` implements,
  `/verify` provides functional verdict, `/red-verify` provides semantic
  verdict, and `/mb-sync` only reconciles already-written state.
- Canonical execution is sequential. Select and finish one task's execute,
  verification, lifecycle decision, and evidence write before selecting the
  next.
- Do not promote, select, resume, or verify a task whose feature is ineligible;
  checkpoint its local repair route instead.
- Prefer a fresh context for each task. Resume from reconciled durable
  evidence, never inherited conversational state. For independent `/verify`
  and `/red-verify` prefer separate fresh Reviewer contexts.
  Never reuse or resume the `/verify` child for `/red-verify`. Preserve actual
  independence without requiring child contexts to start the run.
- `--experimental-parallel` remains opt-in and follows autonomy policy exactly:
  isolated worktrees/sandboxes plus pairwise-disjoint non-empty hard
  `write_boundary`; never infer independence from `touched_files`. Fallback
  is sequential.
- Scheduler writes each final task decision/status/evidence to the authoritative
  `.task.json` before `/mb-sync`.
- `/debug` is supporting evidence; `/autopilot` owns its invocation, retry
  decision, and lifecycle disposition.
- Reconcile changed state at wave boundaries or earlier on a real current
  dependency or owner request. Reuse current work. Recommend `/mb-sync`.
- Consider `/tech-debt wave <N>` when useful. Its advisory result or absence
  never changes lifecycle, gates, terminal state, or resume authority.
- Do not add a schema, lifecycle, scheduler, registry, or persisted mode field.
</hard_invariants>

<operator_decisions>
Apply accepted decisions and delegated authority under autonomy policy.
A material architectural fork requires a previously accepted concrete decision.
For product-feature semantic findings validate governing intent. Recommend
`/feature-doctor FT-<NNN>` for unclear semantics. If used, follow or persist
its handoff. Keep affected work open and withhold dependents until resolved.

For another operator decision, record its question, affected state, evidence,
and owner; stop with the applicable halt and exact owning resume skill.

An ordinary implementation tactic within the approved task/spec boundary is not
an operator decision.
</operator_decisions>

<agent_discretion>
The scheduler chooses efficient context refreshes, executor invocation, and
bounded retry tactics within policy/budgets. It does not duplicate or constrain
the internal method of `/exe`, `/verify`, or `/red-verify`.
</agent_discretion>

<required_outputs>
Create/reuse `.protocols/AUTONOMOUS-RUN/status.md` with run metadata, task-plan
review coverage, operator blockers/applied decisions, queue summary linked to
JSON records, failure budget, and terminal state. This is not authoritative task
state. Maintain the durable run checkpoint required by
`.memory-bank/workflows/autonomy-policy.md#durable-run-checkpoint`.

Scheduler-specific `current stage` values are exactly:
`selection|execute|verify|red-verify|diagnose|closure|wave-boundary`. They are
orchestration checkpoint values, not task lifecycle states. Do not persist them
in the task schema or use another stage vocabulary.

## Recovery-first scheduler loop

At scheduler start, after interruption, and before every promotion/selection
cycle, reconcile the run checkpoint, durable task evidence and input contract.
Apply autonomy policy `#terminal-fallback` and `#durable-run-checkpoint` to
halts and blocked work. Recovery order is checkpoint, `in_progress` tasks, then
promotion/selection. Reconcile applicable skips, permissions and risk
acceptances before dispatch. Do not overwrite a checkpoint or start new work
until durable evidence proves the earlier action complete or safely superseded.

### Checkpoint recovery

Before inspecting the ready queue, reconcile any checkpoint whose `next action`
still names scheduler work, even when no task is `in_progress`:

1. `selection` with `current task: none` has no selected-task action to replay.
   For backward-compatible recovery only, a legacy `selection` checkpoint that
   names a task is reconciled without a lifecycle write: a still-runnable
   `planned|ready` task is checkpointed at `execute` with exact next action
   `/exe <TASK_ID>`; an `in_progress` or final task uses the rules below.
2. An `execute` checkpoint with a selected `planned|ready` task re-invokes
   `/exe <TASK_ID>` after reconciling the checkpoint and any prepared protocol.
   An `in_progress` task enters task recovery below. `verify`, task-level
   `red-verify`, and `closure` checkpoints also reconcile the named task through
   those rules. If the task is already final, first prove the lifecycle/evidence
   write and derive the next required scheduler action from durable queue/feature
   state; do not assume selection.
3. A `diagnose` checkpoint reconciles the current Execution Attempt, durable
   unsuccessful-attempt count, failure evidence, next action, and expected
   `/debug` report, then resumes `### Diagnostic recovery`. Reuse only a report
   bound to the current attempt and change surface.
4. A feature `red-verify` checkpoint (current task `none`) identifies
   the FT in its next action. Reconcile the feature document and current
   evidence or explicit feature-level acceptance under tier policy
   `#closure-authority`. Resume the reviewer only when still needed, permitted
   and safe. Preserve a quality halt for an unresolved verification gap.
   Checkpoint the derived next action.
5. A `wave-boundary` checkpoint resumes the first incomplete applicable action:
   feature/T3 dispositions, reconciliation, readiness, planning changes,
   any chosen `/tech-debt wave <N>` report, then selection. Use
   `last durable child verdict/handoff` and linked artifacts to skip completed
   actions. Reconcile explicitly omitted steps without launching them.
   Confirm actual prerequisites before returning to selection.
   If `next action` names `/tech-debt`, reconcile its existing report path or
   inspect the current-scope report evidence before invoking it again. If the
   prior side effect is ambiguous, record an unavailable advisory handoff and
   never create a second report merely because the scheduler resumed.
6. If checkpoint stage, selected task, prior side effect, or completion
   cannot be reconciled safely, invoke no child and promote/select no task.
   Record the recovery decision, evidence, owner, and exact resume route, then
   use the existing halt matching the cause.

### In-progress task recovery

Reconcile all product `in_progress` tasks sequentially in stable index order. While any remains
unresolved, do not write `planned -> ready` and do not select a different
`ready` task. For each task:

1. Reconcile the authoritative `.task.json`, checkpoint, task protocol, neutral
   current-attempt metadata when present, `/exe` handoff, functional verdict,
   and semantic verdict. The task record and durable
   evidence win over a stale checkpoint. Determine the first incomplete durable
   stage; do not replay a stage merely because the scheduler restarted.
2. Before invoking a child stage, write the task/stage, last durable evidence,
   and intended next action to the run checkpoint. After the child writes its
   handoff or verdict, update `last durable child verdict/handoff` and `next
   action` from that artifact before continuing.
3. Only after the current attempt, stage, and any required replay are proved safe,
   continue from the first incomplete stage:
   - pending authorized retry or interrupted execution with its blocker
     resolved -> checkpoint `execute` and resume `/exe <TASK_ID>` from the
     recorded decision without recounting the prior failure;
   - no current `/exe` handoff and no evidence of a possibly completed
     unsafe/non-idempotent execution -> checkpoint `execute`, then
     `/exe <TASK_ID>`; otherwise use the recovery halt in step 4;
   - unresolved blocking `/exe` handoff, proven task failure by any method,
     NEEDS-CLARIFICATION or semantic-concern -> reconcile the finding under
     `.memory-bank/workflows/autonomy-policy.md#scheduler-failure-handling`;
   - forward handoff -> assess outstanding proof against current evidence,
     exclusions and actual authority under `tier-policy.md#closure-authority`.
     When appropriate, checkpoint `verify` for `/verify <TASK_ID>` or, after
     functional proof for T3, `red-verify` for `/red-verify <TASK_ID>`;
   - sufficient evidence (including compact local T0/T1 where eligible) or
     applicable explicit acceptance and no remaining blocker -> checkpoint
     `closure`. Write lifecycle and evidence immediately and update the
     checkpoint from the authoritative task record;
   - unresolved material verification gap -> retain the open result and use
     `HALT_QUALITY_GATES` with the exact evidence/acceptance route. Do not
     count an omission as a failed attempt or replay a skipped check.
4. If current attempt, stage, or safe replay cannot be
   proved, invoke no child and promote/select no work. Record the recovery
   decision, conflicting or missing evidence, owner, and exact resume route,
   then use the existing policy, quality, clarification, or blocking halt that
   matches the cause. In particular, never replay a possibly completed unsafe
   or non-idempotent side effect to manufacture missing evidence.

### Diagnostic recovery

Apply
`.memory-bank/workflows/autonomy-policy.md#scheduler-failure-handling`. When
failure evidence supports neither
a safe task-local correction nor disposition, checkpoint `current task`,
`current stage: diagnose`, last durable evidence, exact next action, and the
expected
`.tasks/<TASK_ID>/<TASK_ID>-S-DEBUG-final-report-docs-01.md` when using
`/debug <TASK_ID>`. Prefer a fresh context.

On resume, prove the unsuccessful-attempt count and reuse only a matching
current-attempt report; never replay an ambiguously completed mutating probe.
Then apply the policy-owned retry, disposition, or evidence-owner halt.
`/debug` does not add retry capacity. If count or child completion cannot be
proved, preserve `in_progress`, record the evidence gap and owner/resume route,
and use the matching existing halt.

Continue to the next stranded `in_progress` task only after the current task has
a durable scheduler decision and no terminal halt was recorded. The recovery
pass completes only when no unresolved `in_progress` task remains.

Only after checkpoint recovery leaves no unfinished scheduler action and task
recovery leaves no unresolved `in_progress` task, run the normal
selection loop:

1. checkpoint `current task: none`, `current stage: selection`, and the next
   promotion/selection action;
2. run a separate product promotion pass, writing `planned -> ready` only for
   eligible features when every dependency is `done|done_for_prod` and no
   unresolved blocking finding, bug or decision remains. Write dependent
   blocking decisions only to affected records;
3. select one eligible product `ready` task by earliest wave and stable index
   order;
4. confirm readiness, then checkpoint the selected task at `execute` with
   exact `next action: /exe <TASK_ID>`. The executor prepares or reconciles
   the tier protocol and writes `ready -> in_progress`;
5. apply the same handoff, evidence and closure decisions as in task recovery.
   Only a forward handoff can advance to verification or closure;
6. write the final closure/failure/blocking decision and evidence, including
   any explicit incomplete acceptance under `tier-policy.md#closure-authority`,
   then update the checkpoint. Unresolved findings prevent normal closure, and
   failures/blockers follow the referenced autonomy-policy contract;
7. when this closes the last implementation task of a product feature with T2,
   checkpoint `current task: none`, `current stage: red-verify` and the
   lifecycle write as last durable evidence. Name the actual next action.
   Recommend `/red-verify --feature FT-<ID>`. Require adequate feature-level
   evidence or separate explicit feature acceptance under tier policy.
   An unresolved gap uses the same quality halt. Update the checkpoint
   from the durable feature disposition;
8. continue eligible work in the wave without ordinary per-task full sync.

At each wave boundary:
1. checkpoint `current task: none` and `current stage: wave-boundary`;
2. confirm due T2 feature and T3 task dispositions under tier policy;
3. reconcile affected durable state. Reuse prior work when current;
4. check readiness, preferably with the strict doctor including lint;
5. reconcile affected plans. Recommend `/review-tasks-plan FT-<NNN>` for
   changed verdict-relevant specs/claims, task outcome/slicing/proof
   obligations, dependencies, tier, scope, or plan assumptions. An existing
   `APPROVE` survives status/evidence-only closure or mechanically equivalent
   locators preserving the canonical owner and claim.
   If Global Backbone Planning Revision changed, stop the boundary and use the
   global-revision stale-planning route from the input contract instead;
6. if taking the advisory report step, checkpoint `wave-boundary` with next
   action `/tech-debt wave <N>` and retain its handoff or unavailability.
   No report is needed merely to advance;
7. start the next recovery-first cycle and promotion/dependent-blocking pass.

Autonomy policy owns retry eligibility, `failed|blocked` mapping, failed-task
BUG/follow-up evidence, dependent blocking, and failure budgets. A
schema-backed follow-up created through the normal planning owner is considered
in the same run only after its plan and dependencies are ready. Verifiers do
not create it independently.

If recovery leaves no unresolved product `in_progress` task and no eligible
product `ready` task remains:
- preserve an unresolved halt under autonomy policy `#terminal-fallback`;
- ineligible task-linked features remain -> `HALT_QUALITY_GATES` with the first
  feature's concrete repair owner and route;
- all development work closed -> check final plan coverage and success;
- only when every unfinished product record is non-runnable solely because its
  task dependencies are unfinished -> record exact dependency evidence and
  `HALT_DEPENDENCY_DEADLOCK`;
- for any other cause, keep the applicable specific halt and its owner/resume
  route.
</required_outputs>

<validation>
Keep existing `max_retries_per_task`, `max_consecutive_failures`,
`max_open_blockers`, configured `max_files_changed_per_task`, and any explicit
token/time/run budgets plus terminal vocabulary from autonomy policy/run status.
Do not claim success unless:
- no product task is `ready|in_progress` and no blocking product queue work
  remains;
- all task-linked product plans are current and blocking findings resolved;
- all development task and feature outcomes meet `tier-policy.md#closure-authority`,
  including any explicit operator acceptance of incomplete verification;
- Foundation remains `not_required` or its named gate task remains `done`;
- actual readiness, consistency and binding project checks are satisfied;
- run protocol matches authoritative JSON records.

Terminal states remain:
`SUCCESS|HALT_BLOCKING_QUESTIONS|HALT_CLARIFICATION_REQUIRED|HALT_REVIEW_REJECT|HALT_FAILURE_BUDGET|HALT_DEPENDENCY_DEADLOCK|HALT_POLICY_VIOLATION|HALT_QUALITY_GATES|HALT_BUDGET_EXCEEDED`.
</validation>

<handoff_contract>
Record terminal `STATE`, reason, evidence, unresolved decisions, and exact
resume route in `.protocols/AUTONOMOUS-RUN/status.md`. Report any incomplete
verification and expressly accepted risks even on `SUCCESS`. Recommend the
next action or state completion. New product/design/planning work outside
this queue requires an explicit halt with its repair owner.
</handoff_contract>
