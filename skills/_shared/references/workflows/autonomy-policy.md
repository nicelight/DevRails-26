---
description: Guardrails, failure handling, budgets, and terminal states for unattended runs.
status: active
---
# Autonomy policy

## Default mode
- Apply `execute-loop.md#workflow-discretion`, including delegation, context
  capacity, skips, direct spec repairs and the user-facing next step.
- Prefer interactive mode unless the user explicitly requested unattended execution.
- Canonical scheduler execution is sequential: select, execute, verify, and
  record one task before selecting the next.
- Parallel task execution is experimental and disabled unless the run was
  explicitly invoked with `--experimental-parallel`.

## Phase ownership
- `/autonomous` owns Product/Design sequencing and the bounded Foundation
  execution phase. During that phase it may promote/select/close only indexed
  `feature: "FT-000"` records; product records remain untouched.
- `/autopilot` owns only the eligible product queue after the
  Foundation is `not_required` or its named gate task is `done`. It may read
  FT-000 gate/dependency evidence but must not execute or mutate an FT-000
  record.
- Foundation execution is not delegated to `/autopilot` and introduces no
  scope flag, persisted mode, second queue, registry, schema, lifecycle, or
  protocol family.
- Each active scheduler selects and checkpoints only tasks in its phase; the
  invoked `/exe` owns protocol preparation and `ready -> in_progress` for that
  concrete selected task.
- If product execution creates an approved FT-000 foundation-extension task,
  `/autopilot` halts with the existing exact evidence/owner/resume contract;
  `/autonomous` resumes its Foundation phase and returns to product execution
  only after the extension gate and readiness gates pass.

## Experimental parallel execution
- Record the opt-in in `.protocols/AUTONOMOUS-RUN/status.md`.
- Never use advisory `touched_files` as proof that tasks are disjoint.
- Parallel candidates require non-empty, deliberately hard, pairwise-disjoint
  `runtime_context.write_boundary` values under the normalized segment rule in
  `tier-policy.md#hard-write-boundary`, plus isolated worktrees/sandboxes.
- Lexical disjointness is necessary, not sufficient. The opt-in does not
  require concurrency; if existing durable checkpoint/recovery, filesystem
  aliasing, or external-output isolation cannot be proved without new workflow
  state, keep the canonical sequential execution.
- T3 tasks and tasks that write shared/governing state, package manifests,
  lockfiles, CI, or global configuration remain sequential.
- If isolation or non-overlap cannot be proved, fall back to sequential without
  treating the fallback as an error.
- This option adds no task status, schema field, registry, or lifecycle.

## Durable run checkpoint
- `.protocols/AUTONOMOUS-RUN/status.md` is the resumable orchestration
  checkpoint for `/autonomous` and `/autopilot`; it is not authoritative task
  state or a second task registry.
- Keep the checkpoint compact and linked to authoritative indexed task records.
  When active, it records:
  - current task, or `none` during a run-level stage;
  - current stage, using the scheduler-owned vocabulary defined by
    `/autopilot`;
  - last durable child verdict or handoff path;
  - next action.
- Preserve relevant authority, omissions, unresolved checks and operator
  decisions across handoffs. Never schedule an explicitly skipped action on
  resume. If a checkpoint names it, reassess the needed outcome from the
  evidence and update the next action, preserving any real blocker.
- The scheduler checkpoint becomes active when `/autopilot` queue execution
  begins. Before `/autonomous` enters its product scheduler phase,
  Product/Design/Foundation resume is owned by the existing run plan, review
  coverage/counters, decision log, authoritative artifacts, FT-000 task records,
  and their task protocols. The scheduler checkpoint block may be absent or
  explicitly inactive; do not invent non-scheduler stage values.
- Initialize the scheduler checkpoint only at the product handoff, after the
  Foundation gate is closed and the product queue is ready.
- Update the checkpoint immediately before a child stage and again after its
  durable handoff or verdict is written. Do not advance it from transient
  conversation state alone.
- `next action` names the exact unfinished scheduler action. Set it to `none`
  only after the terminal result is durably recorded.
  Never overwrite an unfinished `red-verify`, `closure`, or `wave-boundary`
  checkpoint with `selection` merely because no task is currently
  `in_progress`.
- On resume, reconcile every checkpoint value with the indexed `.task.json`,
  task protocol, handoff, and verdict evidence before acting. Never trust the
  checkpoint alone or use it to override authoritative lifecycle state.
  For a replaced ID, confirm the authorized handoff under
  `tier-policy.md#tier-classification-and-escalation` and resume normal
  selection. Never dispatch the retired ID.
  Apply `#terminal-fallback` to prior halts. Reassess `blocked` tasks under
  `tier-policy.md#closure-authority` on recovery and when causes change,
  before new selection. Resume restored attempts before starting new work.
- Queue summaries in run status are derived snapshots or links. The lifecycle
  remains `planned|ready|in_progress|blocked|done|done_for_prod|failed` only in
  indexed task records.

`done_for_prod` closes dependencies and is terminal for development scheduling
under `tier-policy.md#closure-authority`. It is not a production verdict.

## Hard-stop categories
- security / compliance ambiguity
- external contracts or partner APIs with unknown behavior
- destructive data migrations
- secret reads / prod writes / deploys

## Operator decisions and local tactics
- Apply decisions fixed by Constitution, an explicit operator decision or
  policy, an active accepted ADR, an authoritative canonical spec, or
  clarified product sources. Exercise delegated discretion within its scope.
  Stop on **any material architectural fork** without a previously accepted
  concrete decision, even under broad delegation.
- Runtime observations, production code, and mapped baseline may establish
  current behavior, constraints, and compatibility or migration evidence; they
  do not authorize a new target architecture, contract, data ownership, or
  migration route. Indexed task cards and workflow state remain authoritative
  for their existing task, lifecycle, scheduler, and verification fields; they
  are not independent sources of a new product or architecture target.
- A difference between current state and an accepted target is a reconciliation
  delta, not an authority conflict. If the accepted target and applicable
  constraints yield one unambiguous route, record it in the existing owning
  artifact and continue without re-asking. Conflicting target authorities or an
  unresolved material compatibility, migration, or irreversible-behavior
  branch outside authority must halt through the existing route below.
- Any unresolved material product, UX/acceptance, architecture, API/event/data/
  state/storage/security/compatibility, Foundation, task-boundary, tier,
  dependency or verification branch beyond authority is not an allowed
  assumption. Record the exact question and halt with
  `HALT_CLARIFICATION_REQUIRED` or `HALT_BLOCKING_QUESTIONS` plus the owning
  interactive resume skill.
- A recommendation, framework preference, reversible/conservative default,
  silence, or continued reasoning is not operator consent.
- Choose implementation tactics, naming inside an accepted contract,
  exploration order, tools and sufficient evidence within approved scope/tier.
- Keep a consequential delegated choice at its canonical owner. Preserve only
  decision context and assumptions needed for resume in existing run status
  or `.protocols/AUTONOMOUS-RUN/decision-log.md`. Never attribute an agent
  choice to the operator.

## Required gates
- Use `execute-loop.md#fresh-feature-tasking-boundary` for current product plan
  eligibility in selection, resume and success checks. For local gaps only
  that feature is withheld. Missing/invalid Global Planning Revision halts
  product work for design repair. Preserve task statuses.
- Validate actual structural readiness and binding project constraints before
  selection/promotion, after reconciliation and before success. Recommend
  `/mb-doctor --strict` at these boundaries. Its `MB_LINT_PASSED` covers lint
  on the same state. Assess findings by cause. A deviation from recommended
  procedure alone, unavailable diagnostic or acceptance warning does not halt
  the workflow. Do not claim a skipped or failing diagnostic passed.
- Apply `tier-policy.md#tier-obligations` and `tier-policy.md#closure-authority`.
  Preserve truthful omissions, evidence and explicit risk acceptance.
  The active scheduler writes each lifecycle decision before reconciliation.

## Failure budgets
- max_retries_per_task: 2
- max_consecutive_failures: 3
- max_open_blockers: 3

## Scheduler Failure Handling

`/autopilot` and `/autonomous` apply this counting, retry-safety, and
failure-disposition contract. Automatic `diagnose` applies only to `/autopilot`
product tasks; `/autonomous` FT-000 Foundation execution keeps its existing
disposition.

- Count a completed Execution Attempt once when evidence proves task failure,
  including compact local evidence, `/verify` `VERDICT: FAIL` or per-task
  `/red-verify` `SEMANTIC_VERDICT: semantic-fail`. Record the actual basis.
  An omission, evidence gap, unfinished `/exe`, replay, resume, `/debug`,
  additional finding, `NEEDS-CLARIFICATION`, `semantic-concern` or blocker
  alone does not increment the count. `max_retries_per_task: 2` permits the
  initial attempt plus two retries.
- Before the third unsuccessful attempt, same-task retry requires an
  evidence-backed correction inside accepted task identity, outcome, scope,
  tier, dependencies, specs, and hard runtime boundaries, without replaying an
  unsafe or non-idempotent side effect. The task stays `in_progress`. The
  scheduler records the correction basis before re-invoking `/exe`; `/exe` owns
  attempt creation, resume, and replay safety. Reassess the corrected result.
- `/autopilot` may checkpoint `diagnose` and use `/debug <TASK_ID>` when
  durable failure evidence supports neither a safe same-task correction nor an
  evidence-based disposition. `/debug` neither increments nor extends the
  retry budget; checkpoint and report recovery remain owned by `/autopilot`.
- Carry advisory recurrence/prevention evidence into the existing correction,
  disposition, or bug/follow-up handoff. A same-task retry may include its
  guardrail only when the accepted task and minimum correction require it.
- Disposition follows evidence: a proven upstream or authority gap becomes
  `blocked` with exact halt, owner, and resume route; proven task-local failure
  without a safe retry becomes `failed`; an inconclusive mapping before the
  third unsuccessful attempt keeps `in_progress` and uses the existing
  quality/clarification halt with evidence owner and resume route.
- After the third unsuccessful attempt no fourth is permitted. A proven
  upstream or authority gap remains `blocked`; every other task-local or
  inconclusive disposition becomes `failed`.
- For product tasks, resolve each feature-related semantic finding against
  governing intent before repair. Recommend `/feature-doctor FT-<NNN>` when
  unclear. Respect the identified owner or preserve the decision handoff and
  halt. Missing evidence and proved implementation-only failures with fixed
  semantics retain their direct owners.
- A failed disposition writes `in_progress -> failed` with the actual failure
  evidence. Before the next readiness decision, create a
  `.memory-bank/bugs/` note or route a normal indexed follow-up through its
  planning owner. Same-run follow-up needs current planning and readiness.
- `NEEDS-CLARIFICATION` and `semantic-concern` do not establish success.
  Resolve the underlying issue. For a remaining verification gap only, apply
  `tier-policy.md#closure-authority`. Execution blockers remain non-done.
- Mark direct dependents of every `failed|blocked` task `blocked` before another
  promotion pass. Repeat the pass so no downstream task is promoted through a
  failed or blocked dependency.
- Record retry, consecutive-failure, and open-blocker counters in
  `.protocols/AUTONOMOUS-RUN/status.md`. Exceeding an applicable failure limit
  yields `HALT_FAILURE_BUDGET`; a successful task resets the
  consecutive-failure count.

The scheduler owns these lifecycle decisions. `/exe`, `/verify`,
`/red-verify`, and `/mb-sync` only return or reconcile their existing evidence
and ownership deltas.

## Terminal fallback
- Preserve a specific `HALT_*`, reason, owner and resume route while its
  cause persists. On resume verify the exact release condition against
  current evidence. Record resolution, retain other blockers and counters,
  then use the remaining applicable halt, return to `RUNNING` at the first
  unfinished authorized action or record the newly established terminal result.
- Use `HALT_DEPENDENCY_DEADLOCK` only for genuine dependency-only graph
  exhaustion: every unfinished record owned by the active phase is non-runnable
  solely because its task dependencies are unfinished.

## Run state
- `STATE: RUNNING` is the only non-terminal run state. It means the outer
  `/autonomous` or standalone `/autopilot` run still has an authorized next
  action.
- `/autonomous` keeps `STATE: RUNNING` throughout Product/Design and Foundation;
  closing the Foundation gate never writes an intermediate `SUCCESS`.
- `/autopilot` writes the terminal product-queue result to `STATE`; in an outer
  `/autonomous` run, that result is accepted only with the end-to-end gates
  required by `/autonomous`.

## Terminal states
- `SUCCESS`
- `HALT_BLOCKING_QUESTIONS`
- `HALT_CLARIFICATION_REQUIRED`
- `HALT_REVIEW_REJECT`
- `HALT_FAILURE_BUDGET`
- `HALT_DEPENDENCY_DEADLOCK`
- `HALT_POLICY_VIOLATION`
- `HALT_QUALITY_GATES`
- `HALT_BUDGET_EXCEEDED`
