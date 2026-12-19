---
description: Execute one indexed JSON task within its semantic and hard runtime boundaries, then produce tier-routed evidence and handoff.
status: active
---
# /exe - Execute one TASK

<objective>
Execute one selected `TASK-NNN-TN-FT-NNN-WN` and leave reproducible
protocol/evidence for verification and the lifecycle owner. `/exe` is not a
scheduler.
</objective>

<input_contract>
Expected `$ARGUMENTS`: one concrete `TASK-NNN-TN-FT-NNN-WN`.

The caller has already selected this task. `/exe` never scans the queue or
chooses another task.

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion` to the
assignment, delegation, skipped steps and user-facing next step. Resolve:
- `.memory-bank/tasks/index.json` and exactly one matching indexed task record;
- `.memory-bank/workflows/tier-policy.md#tier-obligations` and
  `#closure-authority`, including any unfinished run handoff;
- `#task-claim-and-dependency-ownership`;
- `#tier-classification-and-escalation` for possible escalation,
  `#hard-write-boundary` only when a boundary/alias is non-empty,
  `#task-scoped-acceptance-evidence` when its fields are populated, and
  `#claim-linked-red--green-for-t2t3` only for T2/T3;
- the task's direct feature/REQ context needed to interpret its outcome;
- direct task-linked canonical SDD specs and executable constraints;
- current `boundary-map.md` module, dependency-graph, and contract blocks when
  the task changes or crosses a registered module boundary;
- behavior specs only when linked in `source_artifacts` and useful as
  non-authoritative examples.

For product tasks, confirm plan currency and current Foundation dependencies
under `.memory-bank/workflows/execute-loop.md#fresh-feature-tasking-boundary`
and `#planning-redesign-boundary`.
Plan review is recommended for every tier, not a prerequisite by default.
FT-000 keeps its dedicated Foundation path.

Use task `purpose`, `success_outcome`, `anti_goals`, `source_artifacts`,
`normative_inputs`, `constraints`, `invariants`, `verification_targets`,
`evidence_required`, and `runtime_context` when present. For T0/T1, do not load
broad global planning docs by default. For T2/T3, direct task-linked applicable
canonical specs are mandatory; feature links and `spec-index.md` alone are not
execution context.

Point-of-use preflight must confirm:
- index/file/ID resolution and matching ID tier/feature/wave segments;
- valid `tier: T0|T1|T2|T3` and executable lifecycle state;
- every dependency exists and is `done|done_for_prod`;
- dependency outcomes are authoritative prerequisites; execute only the
  selected task's owned outcome and integration delta;
- no unresolved execution blocker in the resolved task context;
- success is observable from AC/REQ/spec/gates/verification targets;
- the selected task, its direct feature/REQ context, and direct task-linked
  canonical specs are mutually consistent;
- for a product task, no `PLANNING_RECONCILIATION_REQUIRED`, stale planning
  basis or unresolved material finding;
- T2/T3 direct canonical coverage is applicable and concrete enough to avoid
  guessing shape, rules, errors, and verification;
- a selected `planned|ready` T2/T3 task satisfies the prospective proof path
  in tier policy;
- actual work fits the semantic outcome/AC/REQ/spec boundary, tier, deliberate
  hard allowed/forbidden scopes, and stop conditions;
- when linked rules define architecture boundaries, the tactic keeps state
  changes and cross-module orchestration with their accepted owners, uses
  required public boundaries, preserves source-of-truth and dependency
  direction, creates no unaccepted cross-module contract or forbidden
  command/write bypass, and honors linked orchestration-placement rules;
- for a task that changes a provider, current graph traversal covers every
  affected consumer until a compatible contract stops propagation; uncovered
  consumers make the feature tasking surface stale;
- within an open domain-modeling choice, prefer the affected area's local style;
  material boundary or ownership changes use the existing operator-decision
  routes;
- before creating, moving, or renaming a project-authored source file, resolve
  its applicable ownership, reuse, or tooling boundary; inspect the nearest
  relevant local pattern and governing manifests, configuration, resolution,
  or registration; preserve framework placement, required or reserved filename
  parts, import/module identity, public path, package export, route, and build
  target; apply `AGENTS.md#source-path-semantics` when choosing its filename and
  complete path;
- for an Alembic migration under an accepted linear topology, preflight may
  resolve the current head transiently to set or verify the new revision's
  direct `down_revision`; do not propagate it as a repository-current-head
  assertion or update historical feature tests, and run the existing
  project-level graph contract unchanged;
- the current attempt and essential resume evidence are coherent or can be
  initialized safely. Missing optional reports do not block execution.

Stop before implementation if the task is missing/malformed, still
`blocked|failed|done`, has unmet dependencies, lacks required T2/T3 context, is
objectively contradictory, is unverifiable, lacks the required T2/T3
prospective proof path, or is materially under-tiered.

Missing/invalid Global Planning Revision stops product execution for design
repair. A reconciliation marker, stale plan or graph drift affects only the
selected feature and its actual consumers. Preserve statuses and unaffected
plans. Recommend `/feature-to-tasks FT-<NNN>` for local planning repair,
`/spec-redesign` for shared changes and applicable review and doctor checks.
An absent required edge stops the affected implementation.

For a selected `planned` task, write `planned -> ready` only when this preflight
proves it runnable; otherwise leave it `planned` and stop. A selected `ready`
task may start. A selected `in_progress` task is resume-only: reconcile its
current Execution Attempt, protocol, handoff, verdicts, and observable work
before acting. A completed `/exe` handoff routes forward unless the owner
recorded an authorized retry for this attempt or resolved the reported
blocker. Never replay an unsafe or non-idempotent effect that may have
already occurred.
</input_contract>

<hard_invariants>
- Authoritative routing and status ownership come from the tier policy sections
  named in the input contract; never use legacy `risk` fields.
- `/exe` owns `ready|done_for_prod -> in_progress` for the task selected by its
  caller. For `done_for_prod`, it executes only the recorded production-acceptance
  remainder. It never selects queue work, promotes dependents, or makes final
  `done|failed|blocked` decisions in scheduler mode.
- Before invocation the scheduler records `next action: /exe <TASK_ID>`
  in the Foundation run plan/status or at product `current stage: execute`.
  It does not write `ready -> in_progress` itself.
- Manual T0/T1 fast-lane closure follows tier policy `#closure-authority` when
  applicable. `/exe` never closes T2/T3 or records operator acceptance as its
  own verdict. Return actual evidence and gaps to the scheduler or explicit
  owner for disposition under tier policy.
- `touched_files` is advisory and non-exhaustive. Confirm and record the actual
  change surface; extra files are allowed only for the same outcome/spec/tier
  and inside hard scopes.
- A non-empty `runtime_context.write_boundary` is hard. Never touch
  `forbidden_scope`; any needed widening or accidental violation stops work.
- Limit architecture checks to direct task links and the actual change surface;
  do not turn task execution into a broad repository architecture audit. A
  tactic that needs or introduces a departure from an applicable linked rule
  stops work.
- The dependency graph is closed-world. An absent edge grants no
  implementation authority. Apply accepted edge corrections only at their
  canonical owner before relying on them.
- Do not rerun or reconstruct dependency proof. Applicable regression checks
  support the selected task outcome and do not adopt dependency claims.
- Preserve unrelated user changes and do not edit generated package-local
  `skills/*/{agents,references,scripts}/shared-*` files.
- Do not opportunistically rename brownfield source. A move or rename must be
  required by the selected outcome, remain inside semantic and hard scopes, and
  preserve applicable imports, module declarations, references, exports,
  manifests/resolution, registration, routing, build targets, and
  case-sensitive compatibility.
- Do not change tier in place; tier is embedded in task identity, file path,
  index, and dependencies.
- Selecting or starting a task does not grant an unapproved production,
  destructive, privileged, secret-reading, or other external side effect.
- Recommended T2/T3 production proof follows
  `.memory-bank/workflows/tier-policy.md#claim-linked-red--green-for-t2t3`.
  It grants no broader permission or lifecycle authority.
</hard_invariants>

<operator_decisions>
Within scope and write authority, correct an unambiguous specification at
its existing owner under
`.memory-bank/workflows/sdd-design-contract.md#in-scope-specification-edits`.
Reconcile affected references and plan impact before relying on the change.
No separate design or tasking invocation is needed. Current implementation
drift inside the accepted outcome is execution evidence.

For a material product, acceptance, architecture, API/event/data/state/storage,
security/compatibility, ownership, tier, dependency or verification choice
outside authority, stop the affected work before expanding it. This includes
every material architectural fork without a previously accepted specific
decision. Preserve the question, effects, safe partial changes and owner.
Ask in interactive work or return `HALT_CLARIFICATION_REQUIRED` for product
clarification or `HALT_BLOCKING_QUESTIONS` for design/contract decisions to
the scheduler with the exact resume route. Resume when the owning sources
and dependent plan are consistent.
</operator_decisions>

<agent_discretion>
Within the selected outcome, applicable specs, tier, and hard scopes, the agent
chooses exploration order, tools, implementation tactic, local decomposition,
actual file set, claim-equivalent test/probe shape, and the cheapest sufficient
project-native checks. No fixed code-reading order or test-category checklist
is required.
</agent_discretion>

<required_outputs>
Use `.tasks/<TASK_ID>/` only for substantive evidence/reports.

Preserve the current attempt, actual work, evidence, omissions, open
decisions and next action needed for safe resume. Recommended protocol:
- T0/T1: `.protocols/<TASK_ID>/run.md` with task/tier, goal/non-goals,
  context, preflight-confirmed change surface, changes, checks, evidence,
  local `VERDICT: PASS|FAIL|BLOCKED` when assessed, owner/decision and handoff.
- T2/T3: `.protocols/<TASK_ID>/{context,plan,progress,verification,handoff}.md`.
  Keep the attempt in `context.md`. Record only applicable sections and link
  existing evidence. Leave independent verification to the verifier.

For files needed, initialize only missing ones from these framework shapes:
- T0/T1 `run.md` ->
  `.memory-bank/templates/protocols/compact-run-template.md`;
- T2/T3 `context.md` -> `.memory-bank/templates/protocols/context-template.md`;
- T2/T3 `plan.md` -> `.memory-bank/templates/protocols/plan-template.md`;
- T2/T3 `progress.md` -> `.memory-bank/templates/protocols/progress-template.md`;
- T2/T3 `verification.md` ->
  `.memory-bank/templates/protocols/verification-template.md`;
- T2/T3 `handoff.md` -> `.memory-bank/templates/protocols/handoff-template.md`.

Existing protocol files are task-owned resume state. Update them in place,
never copy a template over them. Shapes guide evidence, not lifecycle. If
a needed template is absent, preserve the same facts and recommend bootstrap
or sync. Never treat an unfilled template as evidence.

Before the first prospective T2/T3 probe, implementation, or external side
effect:
1. complete preflight and, when applicable, durably write the selected task's
   `planned -> ready` transition;
2. initialize or reconcile the necessary tier protocol;
3. in `run.md` for T0/T1 or `context.md` for T2/T3, create or reuse one neutral
   `## Execution Attempt` block with `attempt` and `started`;
4. durably enter `in_progress` from `ready` or, for an authorized production
   remainder, from `done_for_prod` with a distinct attempt preserving the
   development evidence. Protocol/evidence bookkeeping may precede this
   transition.

Reuse a prepared attempt for the same work. Resume a coherent unfinished
`in_progress` attempt without replay. For an eligible same-task retry,
create one new attempt for the recorded correction and mark older same-claim
receipts `superseded` or `supporting-only`. Do not add owner, invocation-basis, or mode
metadata to the attempt. A legacy `in_progress` protocol without the block may
add it only when durable work/handoff evidence unambiguously identifies the
unfinished attempt and replay is safe; otherwise stop.

For a T2/T3 prospective path, recommend tier-policy Claim-Linked RED/GREEN.
When using it:
- resolve only the selected task's owned claim mapping and choose the smallest
  credible claim-scoped probe;
- on the initial attempt, a mapped claim receives honest claim-specific RED
  before its first production change. Setup, syntax, unrelated, or artificial
  failure does not qualify. Pre-implementation GREEN preserves the evidence and
  avoids production changes for that claim; complete any remaining accepted
  task outcome instead of routing early merely because no claim remains RED;
- on retry, retain the original durable RED when one exists, bind the new
  attempt to the failed gate evidence and correction, and obtain fresh
  claim-equivalent GREEN for corrected applicable claims. Reassess affected
  gates after handoff. The original probe need not become RED again;
- an accepted not-applicable path uses its planned alternative proof; T3 uses
  only its authorized isolated/disposable evidence surface;
- after changing production behavior, require claim-equivalent GREEN. Probe
  changes remain equally strong and are explained.

Record applicable claim mapping, attempt, skips, RED source and result, retry
correction basis, GREEN result, probe changes and artifact paths in progress
and link them from the handoff. Never imply an omitted check ran. These labels are
execution evidence, not `VERDICT` or `SEMANTIC_VERDICT` markers. GREEN may
separately qualify as a reuse candidate; RED never replaces final gate evidence
or gets backfilled for historical `done|done_for_prod|failed` tasks.

Execution evidence must record:
- actual changed files, including none, and any advisory `touched_files`
  deviation rationale;
- hard allowed-write compliance and whether forbidden scope was touched;
- task/spec outcome compliance;
- commands actually run, results, concise evidence paths, omitted or
  unavailable checks and any material gaps;
- linked boundary/spec rules followed, including write owner, public boundary,
  accepted graph/contract path when applicable, and any drift discovered;
- next verification targets and recommended owner.

For a material NFR, record the observed value or qualitative result, decisive
conditions, comparison with the accepted target/criterion and artifact, or
the exact gap. Human/expert review records the criterion and qualified result.

Prefer task gates, applicable linked-spec targets and the cheapest credible
project-native lint/typecheck/test/integration checks for touched behavior.
Avoid categories used only to fill a template. T0 docs-only work may use
inspected diff. For T1 prefer a cheap relevant check when available.
Distinguish omitted procedures, unavailable evidence and proven failures.

Reusable execute evidence is optional. When `/exe` proposes one of its
results for reuse by `/verify`, record one complete receipt in the existing
protocol: normally `run.md` for T0/T1 or `progress.md` for T2/T3. The receipt is
a self-attested `reuse candidate`, not independent, cryptographic, or
harness-generated proof that the command ran as reported.

Offer a candidate only for a well-known local deterministic gate whose actual
read surface can be conservatively and unambiguously bounded. Do not offer
reuse when inputs are implicit, broad, or unknown; when relevant untracked,
generated, runtime, toolchain, or environment state cannot be covered; when
the command is flaky or external-state-dependent; when it changes a relevant
input; or when uncontrolled background mutation is observed. Do not treat
`touched_files`, the task change surface, elapsed time, or a claim to cover the
whole applicable project as a substitute for the command read surface.

For each candidate, record one logically connected block containing:
- `attempt` and `receipt_status: current|superseded|supporting-only`;
- `claim`: exact task outcome, AC/REQ, gate, verification target, or concrete
  spec rule the result is offered to support; `tests passed` is insufficient;
- `command`: exact command, filters, and arguments, with secrets redacted;
- `cwd`;
- `exit_code`;
- `input_state_basis`: the declared pre-command input snapshot, including the
  repository revision or equivalent source basis, relevant tracked/staged/
  unstaged/untracked/deleted deviations, relevant generated/runtime inputs,
  and only necessary redacted environment/toolchain qualifiers;
- `completed_at`;
- `evidence`: concise observable output or artifact/report path plus checksum
  when a preserved artifact exists.

Capture the declared snapshot immediately before the command and complete the
receipt immediately afterward. This ordering remains executor self-attestation;
do not describe it as independently proven. Do not persist unredacted secrets
or standalone `VERDICT:` / `SEMANTIC_VERDICT:` lines as raw command output that
could be mistaken for workflow closure evidence.

For proposed reuse, point the handoff to the exact current-attempt receipt
location and mark older same-claim receipts from previous execution/retry
attempts `superseded` or supporting-only. Evidence produced directly by
`/add-tests` is supporting-only; after all relevant changes, only a final gate
run owned and recorded by `/exe` may become a reuse candidate.
</required_outputs>

<validation>
Before handoff, confirm:
- no prospective T2/T3 probe, implementation write, or external side effect
  occurred before durable `in_progress`, and the current task status agrees
  with its tier protocol and Execution Attempt;
- the completed task outcome respects all
  authoritative specs, constraints, invariants, anti-goals, and hard scopes;
- actual files, reproducible local evidence and remaining gaps are recorded;
- every proposed reuse candidate satisfies the bounded-input rules, is linked
  from the current handoff, and does not claim independent provenance;
- T2/T3 handoff distinguishes actual claim-linked evidence, alternatives
  and gaps for the closure owner;
- no unresolved material branch was silently decided;
- tier did not need escalation.

For tier escalation apply tier policy `#tier-classification-and-escalation`.
Preserve original/required tier, trigger, partial changes/evidence and
recommended split or rebuild with a replacement ID.
</validation>

<handoff_contract>
- Scheduler mode -> return actual evidence and gaps to the scheduler.
  Never mutate final lifecycle.
- Manual T0/T1 -> record eligible compact closure or recommend `/verify`
  or explicit owner disposition.
- T2/T3 -> recommend `/verify <TASK_ID>`, then per-task `/red-verify`
  for T3 after functional proof. Respect skips and actual coverage.
- Blocker/tier/design expansion -> the named planning/design repair owner.
- A difficult failure without an evidence-backed cause may recommend a separate
  fresh `/debug <TASK_ID>`; `/exe` never invokes `/debug`.

Verification, full reconciliation and dependent promotion belong to their
respective owners. The outer agent may continue the authorized assignment
in this session, preserving required independence.
</handoff_contract>
