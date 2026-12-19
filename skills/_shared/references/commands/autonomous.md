---
description: Run the complete unattended DevRails workflow from authoritative product input to a terminal sequential JSON task queue.
status: active
---
# /autonomous - End-to-end unattended run

<objective>
Orchestrate Product/Design, tasking, readiness and queue execution
to one explicit end-to-end terminal state. This command
owns Product/Design phase sequencing, review budgets, and the outer run result.
It owns the bounded FT-000 Foundation execution phase, then delegates the
prepared product task scheduler and queue recovery to canonical `/autopilot`;
every child skill owns its outcome and local tactics.
</objective>

<input_contract>
Use when an explicit Product Brief, PRD/delta, or existing clarified project
state authorizes unattended work. Prefer `/autopilot` when a current,
executable product JSON queue already exists and the Foundation gate is closed or
truthfully `not_required`.

Preflight:
- `.memory-bank/` exists, otherwise route `/mb-init`;
- authoritative PRD/brief/delta input exists;
- `.memory-bank/workflows/{autonomy-policy,tier-policy,execute-loop,mb-sync}.md`
  exist;
- repository safety policy permits code edits but no unapproved marketplace
  install, deployment, production write, secret read, or out-of-repo
  infrastructure change.

If a required workflow is missing, return `HALT_POLICY_VIOLATION` in the command
response only, before creating/reusing the run protocol or making any other
durable write. Name every missing path in the reason and state that no run
protocol was started or changed; leave any existing
`.protocols/AUTONOMOUS-RUN/*` untouched. The repair owner is the external
DevRails installer: from an available DevRails checkout run
`node scripts/install-framework.mjs --bootstrap --target <project-path> --yes --sync`,
then resume `/autonomous`. Do not copy missing workflow rules inline.

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion` to every
phase, including child or resumed assignments and the user-facing next step.
Prefer isolated contexts for independent work. Lack of child contexts alone
does not block startup. Preserve independence for independent judgments.

For substantial existing code, establish the relevant current baseline before
applying the PRD delta. Recommend `/map-codebase` for missing coverage.

Create/reuse:
- `.protocols/AUTONOMOUS-RUN/plan.md`;
- `.protocols/AUTONOMOUS-RUN/status.md` using the durable run checkpoint
  contract in
  `.memory-bank/workflows/autonomy-policy.md#durable-run-checkpoint`;
- `.protocols/AUTONOMOUS-RUN/decision-log.md` for relevant decisions;
- `.tasks/TASK-AUTONOMOUS/` when substantive artifacts are needed.

Retain run metadata, scheduler mode, actual review coverage, decisions needed
for continuation, links to queue state, failure budget and terminal reason.
The protocol is resumable orchestration state. Link to authoritative records.
</input_contract>

<hard_invariants>
- Follow tier policy `#tier-obligations` and `#closure-authority`; load
  `#hard-write-boundary` only for a task/parallel boundary and
  `#tier-classification-and-escalation` only for a tier gap. Follow autonomy
  policy `#phase-ownership`, `#experimental-parallel-execution` when opted in,
  `#durable-run-checkpoint`, `#hard-stop-categories`,
  `#operator-decisions-and-local-tactics`, `#required-gates`, `#failure-budgets`,
  `#scheduler-failure-handling`, `#terminal-fallback`, `#run-state`, and
  `#terminal-states`, plus execute-loop
  `#planning-redesign-boundary`, `#fresh-feature-tasking-boundary`, and the
  applicable mb-sync contract.
- Canonical queue execution is sequential.
- `--experimental-parallel` remains opt-in and uses only existing autonomy-policy
  isolation rules. Never infer independence from advisory `touched_files`.
- Queue/task metadata comes only from indexed JSON task records. Preserve task
  schema, IDs, lifecycle `planned|ready|in_progress|blocked|done|done_for_prod|failed`, tier,
  waves, Foundation dependencies, and hard runtime scopes.
- During the Foundation phase, `/autonomous` owns promotion, selection, and
  final lifecycle decisions only for indexed `feature: "FT-000"` records. After
  Foundation is `not_required` or its gate is `done`, `/autopilot` owns those scheduler decisions
  only for product records. `/exe` owns `ready -> in_progress` for the concrete
  task selected by either scheduler. Neither phase may adopt or mutate the other
  phase's tasks.
- `/autonomous` must not restage `/autopilot`'s product-queue algorithm or
  reinterpret its task transitions. `/exe`, `/verify`, `/red-verify`, and
  `/mb-sync` keep the ownership defined by tier policy `#closure-authority`.
- The active scheduler writes every task closure/failure/blocking decision,
  status, and evidence link to the authoritative `.task.json` before any sync
  boundary.
- Reconcile changed state at the wave boundary or earlier for a real
  dependency or explicit request. `/mb-sync` never chooses closure or promotion.
- Distinguish optional procedures from required outcomes under autonomy policy
  `#required-gates`. A named skill recommends a route, not a mandatory launch.
- Preserve failure budgets and all existing terminal states; do not add a
  scheduler, status, lifecycle, or assumption registry.
</hard_invariants>

<operator_decisions>
Apply the shared autonomy policy. Use a delegated decision within scope.
Any material architectural fork requires the specific decision already
accepted. Otherwise halt before dependent work, even under broad autonomy.

Runtime observations, production code, and mapped baseline may establish
current behavior, constraints, and compatibility or migration evidence; they do
not authorize a new target architecture, contract, data ownership, or migration
route. Indexed task cards and workflow state remain authoritative for their
existing task, lifecycle, scheduler, and verification fields; they are not
independent sources of a new product or architecture target.

A difference between current state and an accepted target is a reconciliation
delta, not an authority conflict. If the accepted target and applicable
constraints yield one unambiguous route, record it in the existing owning
artifact and continue without re-asking. Conflicting target authorities or an
unresolved material compatibility, migration, or irreversible-behavior branch
outside authority must halt through the existing route below.

For a product-feature semantic finding, validate governing intent. Recommend
`/feature-doctor FT-<NNN>` when unclear. Preserve the doctor's handoff in
existing run state when needed for continuation.

For any remaining operator decision:
- record the exact question, affected scope/tasks, current evidence and owner
  in existing run state, linking any owning blocker artifact;
- do not infer acceptance;
- stop before affected writes or promotion with
  `HALT_CLARIFICATION_REQUIRED` for product/feature clarification or
  `HALT_BLOCKING_QUESTIONS` for design/contract/operator decisions;
- name its existing owning resume skill.

After the decision is applied at its source and affected prerequisites hold,
resume from the recorded boundary without replaying completed work.
Implementation tactics already inside authoritative scope remain agent choices,
not operator branches.
</operator_decisions>

<agent_discretion>
The orchestrator chooses efficient local tooling, context refreshes, and retry
tactics within budgets. It does not restage child-skill algorithms. Each child
skill chooses its own evidence-grounded local tactics within its input/output
contract.
</agent_discretion>

<required_outputs>
## Recommended route

Use current outcomes directly. Combine or omit procedures as appropriate.
Preserve actual dependencies, phase ownership and operator exclusions.

1. Pre-queue health: plain `/mb-doctor` with lint. Reserve strict diagnostics
   for a real executable queue.
2. Product/design:
   - when tool discovery helps, use `/find-skills`. Auto-use only installed
     project skills, never install missing ones without authorization;
   - apply current Constitution principles, including applicable defaults.
     Do not infer ratification or interview consent. Halt only for a material
     governance decision still outside authority;
   - `/write-prd` when PRD is not complete/current;
   - `/spec-auto --init`;
   - `/prd-to-features`;
   - recommend `/review-feat-plan`, especially for high-risk or large scope;
   - `/spec-design` for an initial backbone, reconcile an existing one in place
     under the planning redesign boundary;
   - required Foundation route below;
3. Foundation when `Foundation Required: true`:
   - `/foundation-to-tasks`;
   - assess FT-000 readiness, preferably with `/mb-doctor --strict`;
   - execute the bounded FT-000 phase under `## Foundation execution and
     resume` below; do not invoke `/autopilot` and do not select or mutate a
     product task;
   - continue only when required predecessors are `done|done_for_prod`, the
     named final gate is `done` and affected durable state is consistent.
   When Foundation is not required, require truthful `not_required` anchors and
   create no FT-000 queue.
4. Product tasking:
   - apply execute-loop `#fresh-feature-tasking-boundary` to every product
     feature except `FT-000`. Recommend `/spec-auto FT-<NNN>` for missing
     local design, `/feature-to-tasks` for tasking and `/review-tasks-plan`
     for independent review, within the review budget;
   - check actual readiness, preferably with `/mb-doctor --strict`.
5. Hand off the eligible product queue to the installed `/autopilot` contract.

### Review repair cycles

Apply one bounded loop independently to the `feature-plan` surface and each
actually reviewed `task-plan:FT-<NNN>` surface. The maximum is exactly `5`
completed `repair -> re-review` cycles per surface.

- The initial review starts at `0` completed cycles and is not a repair attempt.
- A cycle is one repair followed by re-review of the same surface. Increment its
  counter exactly once, after that re-review returns its verdict.
- Keep compact counters only for surfaces actually reviewed in the existing
  `## Review gates` section of `.protocols/AUTONOMOUS-RUN/status.md`; do not add
  a file, template, schema, policy field, or registry.
- `APPROVE` supports continuation while current. On `REJECT` follow the
  named repair route. A `/feature-doctor` halt consumes no cycle. Re-review
  is recommended after repair. Confirm real blockers are resolved before
  continuing even if re-review is skipped.
- On `REJECT` after completed cycle `5`, record existing
  `HALT_REVIEW_REJECT`, the latest findings, and the named repair owner. Do not
  enter another automatic repair cycle.
- On resume, never reset the counter. After an exhausted `REJECT` require
  operator-directed repair and proof of resolution. Require independent
  approval only when binding policy or the assignment requires it.

Unresolved structural or quality blockers use `HALT_QUALITY_GATES`.

## Foundation execution and resume

`/autonomous` directly owns only indexed FT-000 records in this phase. Apply
tier and autonomy policies and the `/mb-sync` reconciliation boundary.
Never invoke `/autopilot` or mutate a product task here.

Apply autonomy policy `#terminal-fallback` and `#durable-run-checkpoint` to
halts and blocked Foundation work. Before new work reconcile every FT-000
`in_progress` task from its record, current-attempt protocol, handoff, omissions,
decisions and any verdict. Resume the first incomplete authorized action
without replaying a possibly completed unsafe side effect. Ambiguity
or conflicting product-task ownership uses the
existing exact halt contract.

With no stranded FT-000 attempt and current readiness confirmed, execute the
remaining FT-000 dependency order sequentially under tier policy until the
named final gate is `done`. Before each selected task, record exact next action
in the existing outer run plan/status. `/exe <TASK_ID>` prepares
the protocol and writes `ready -> in_progress`. Foundation resume uses that outer
run state plus task protocols; the `/autopilot` checkpoint remains inactive and
outer `STATE` remains `RUNNING` until product handoff.

## Product scheduler delegation and resume

After Foundation is `not_required` or its named gate is `done`, entrust the
ready product queue to installed `/autopilot`, the only detailed product
scheduler. Reuse the existing run state and durable evidence without resetting counters, attempts,
or blockers. Initialize `/autopilot`'s checkpoint only at this handoff; do not
add Product/Design/Foundation values to its stage vocabulary.

`/tech-debt wave <N>` is advisory. Reuse a scheduler report if one exists.
Do not require a report or run a second review for the same boundary.

Any `/autopilot` `HALT_*` stops `/autonomous` with the same state, reason,
evidence, owner, and exact resume route. Do not replace it with a generic halt.
Product-queue `SUCCESS` proceeds to the final end-to-end validation below.
</required_outputs>

<validation>
Respect these existing budgets from autonomy policy/run plan:
- `max_retries_per_task`;
- `max_consecutive_failures`;
- `max_open_blockers`;
- `max_files_changed_per_task` when configured in the run plan;
- any explicit file, token, time, or run budget.

Use `HALT_FAILURE_BUDGET` or `HALT_BUDGET_EXCEEDED` when exceeded.

`SUCCESS` requires:
- no `ready|in_progress` tasks and no unresolved blocking work;
- current plans for all task-linked product features under the Fresh Feature
  Tasking Boundary, no unresolved blocking findings and actual readiness;
- each development task and feature has a valid disposition under tier policy
  `#closure-authority`, with binding project checkpoints respected;
- required REQ/AC outcomes are evidenced or explicitly accepted with
  incomplete verification. Preserve `implemented` for incompletely verified
  results. Disclose their scope, open checks and accepted risks with `SUCCESS`;
- run protocol and authoritative task records agree.

Allowed terminal states remain exactly:
- `SUCCESS`;
- `HALT_BLOCKING_QUESTIONS`;
- `HALT_CLARIFICATION_REQUIRED`;
- `HALT_REVIEW_REJECT`;
- `HALT_FAILURE_BUDGET`;
- `HALT_DEPENDENCY_DEADLOCK`;
- `HALT_POLICY_VIOLATION`;
- `HALT_QUALITY_GATES`;
- `HALT_BUDGET_EXCEEDED`.
</validation>

<handoff_contract>
After required-workflow preflight passes and the run protocol exists, record the
terminal result in `.protocols/AUTONOMOUS-RUN/status.md`:
- on halt, write the state, reason, evidence paths, any unresolved operator
  questions, and exact resume command; do not claim partial coverage as
  completion;
- on success, write `SUCCESS` and report the closed queue, actual verification
  and any accepted gaps. State the next recommended step or completion.

The missing-workflow branch above is response-only because that invocation
neither creates, reuses, nor changes a run protocol.
</handoff_contract>
