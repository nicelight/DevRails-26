---
description: Tier classification, protocol, verification, closure, and MB-SYNC policy.
status: active
---
# Tier Policy

## Tier Classification and Escalation

Every task record has one authoritative `tier: T0|T1|T2|T3`; do not use a
separate `risk` model.

- `T0` — typos, formatting, broken links, or safe documentation changes with no
  runtime, contract, state, data, security, or test impact.
- `T1` — one local function, small component, local unit test, or contained
  behavior change with low blast radius.
- `T2` — APIs, contracts, events, schemas, state machines, lifecycle changes,
  data behavior, migrations, multiple modules, or meaningful domain logic.
- `T3` — auth, permissions, secrets, security-sensitive behavior, deploy/runtime
  or production impact, irreversible migration, data loss, payments,
  compliance, or destructive operations.

When evidenced scope triggers several tiers, use the highest. `touched_files`
is advisory and non-exhaustive; another file needed for the same outcome does
not raise tier unless actual behavior, boundaries, data/state/security/runtime
impact, dependencies, or blast radius trigger it. A non-empty
`runtime_context.write_boundary` remains hard.

Tier is embedded in task identity. When execution or verification requires a
higher tier, stop scope growth, record original/required tier, trigger, partial
changes/evidence, and split recommendation. Route rebuild or split to
`/foundation-to-tasks` for FT-000, `/feature-to-tasks` otherwise. Resolve
ambiguity under `execute-loop.md#workflow-discretion`. Never choose below
evidenced risk.

Only with explicit operator approval may the planning owner replace an
unfinished task (`planned|ready|in_progress|blocked`) with new IDs:
- If a retained dependency would dangle or the transfer is ambiguous, stop
  before replacement and return to its owner.
- Move the original JSON unchanged to `.protocols/<OLD>/` with its evidence.
  Link old and new IDs in the handoff. Replace the old index entry without
  closing, failing or reusing the old ID.
- Carry prerequisites forward, relink unfinished dependents, plans and any
  affected Foundation gate. Preserve completed records. Validate the index
  and dependency graph.
- Before resuming, the lifecycle owner reconciles partial work, attempts,
  counters, permissions, skips and any run checkpoint. Never replay completed
  effects or transfer verdicts to a changed outcome.

Recommend product plan review and applicable doctor checks before `/exe`.

## Hard Write Boundary

`runtime_context.write_boundary` and its deprecated read alias
`allowed_write_scope` use literal project-root-relative POSIX paths, never
globs. Omitted or empty values add no path allow-list; semantic task scope,
`forbidden_scope`, stop conditions, assignment permissions, and sandbox policy still
apply.

Each non-empty entry:
- may have one trailing `/`, removed before comparison;
- must not be absolute or drive-qualified, contain `.` / `..` segments, empty
  segments, backslash, ASCII control characters, leading/trailing segment
  whitespace, `*`, or `?`;
- permits the normalized path itself and its lexical subtree.

Comparison is case-sensitive and lexical, without requiring path existence.
Split normalized paths on `/`: a path is inside an entry when the entry's
segment array is its prefix. Two boundaries overlap when any normalized entry
from either boundary is a segment prefix of an entry from the other; string
prefix alone is insufficient. Thus `src` contains `src/a.js`, while `src/a`
and `src/ab` do not overlap. Brackets and braces are literal path characters,
so `app/[id]/page.tsx` is valid.

The boundary covers task-outcome creates, modifications, and deletions; both
sides of a rename must be inside it. Required workflow bookkeeping and evidence
writes already owned by the active skill do not need listing, but retain their
output and lifecycle ownership. This contract grants no external side effect
and does not replace filesystem isolation.

## Task Claim And Dependency Ownership

An exact AC or canonical proof-obligation locator used in a task's proof mapping
assigns that claim's proof to the task. Governing `reqs` and context links do
not. Task proof scope contains only its owned observable outcome and integration
delta: exact task-owned feature ACs, material NFR results not covered by them,
and T3 harm-driving outcomes required by accepted requirements or evidenced
material risk. For `FT-000`, exact task-owned `REQ-000` or canonical proof
obligations replace feature ACs.

`depends_on` keeps dependency outcomes as prerequisites and their proof with the
owning task; execution trusts them only at `done|done_for_prod`.
Regression checks for current changes support only the current task outcome and
never adopt dependency claims, probes, preserved GREEN, or evidence.

REQs and canonical specs remain authority and constraints; links do not adopt
every contained statement as a claim. Planner detail, plausibility, tier, edge
cases, safeguards, fixtures, vectors, or artifact formats do not expand proof
scope without accepted requirements or evidenced material risk. A spec rule is
a claim only when it defines a distinct task-owned acceptance result not covered
by an AC or material NFR. Missing ownership blocks planning. Claim locators must
resolve; a section locator is valid only when the whole section is one
obligation. Invented suffixes are invalid.

## Task-Scoped Acceptance Evidence

Compact protocol changes depth, not acceptance obligations. Map actual proof
and any gaps to `verification_targets` and `evidence_required`. Apply
`#closure-authority` to unresolved checks.
A newly created or reconciled `planned|ready` T2/T3 task maps its task-owned
proof scope through `verification_targets`; its `evidence_required` follows the
claim-linked contract below.
A newly created or reconciled `planned|ready` task proving a material NFR has
both fields non-empty and linked to its governing REQ and exact feature AC.
Evidence records the observed value or qualitative result, decisive
conditions, pass/fail comparison, and artifact; human/expert review is an
evidence method that names its criterion or rubric, reviewer role, and artifact,
not a T3 checkpoint.

This does not require those fields for every T0/T1 task and adds no gate,
status, lifecycle, or protocol family.

## Claim-Linked RED / GREEN For T2/T3

Each `evidence_required` item must be task-owned, grounded, necessary for an
unambiguous verdict, and non-duplicative. Keep one concise result contract per
probe: claim locators, expected RED/GREEN or accepted alternative proof,
decisive comparison, and artifact. Keep required probe method in
`verification_targets` or a direct testing link; do not repeat canonical prose.
A shared probe must distinguish each claim result. Tier, convenience, or a
missing harness does not justify `RED_NOT_APPLICABLE`; its reason explains why
claim absence cannot or should not be observed without falsifying the task.

Recommended for initial execution after `ready -> in_progress`: obtain honest
pre-implementation RED for each applicable claim before changing its production
behavior, then claim-equivalent GREEN. Setup, syntax, unrelated, or artificial
failure is not RED. Pre-implementation GREEN is preserved and prevents an
unneeded production change for that claim. `/exe` owns task start, Execution
Attempt, retry execution, resume/replay safety, and evidence-recording mechanics
and recommends `/verify`. Autonomy policy owns scheduler retry eligibility
and disposition. Before losing a baseline, disclose any resulting proof gap.
Respect skips even on resume. A skipped probe is neither RED nor a reason
for `RED_NOT_APPLICABLE`.

When used, `/verify` independently proves the current task outcome. RED/GREEN,
pre-implementation GREEN, and accepted alternative proof remain supporting
execution evidence and do not change verdict semantics; pre-implementation
GREEN alone is neither `PASS` nor `NEEDS-CLARIFICATION`. T3 proof covers every
task-owned harm-driving claim required by accepted requirements or evidenced
material risk, in already authorized isolated/disposable state with safe rerun
and cleanup. `/red-verify` retains its hostile semantic role.

Do not fabricate or backfill this evidence for historical
`in_progress|done|done_for_prod|failed` tasks. Preserve the planned method
and distinguish equivalent observations from missing proof.

## Tier Obligations

Apply `execute-loop.md#workflow-discretion`. The indexed card is the task-scoped
execution and verification handoff. Always retain `id`, `title`, `status`,
`wave`, `feature`, `tier`, `reqs`, `depends_on` and `verify`. Omit other arrays
only when no applicable content is due. Read omitted arrays as empty. Every
newly created or reconciled `planned|ready` T2/T3 record has non-empty
`purpose`, scalar `success_outcome`, direct task-relevant canonical SDD paths,
grounded scope, concrete REQ linkage, valid dependencies, and at least one real
gate command or non-empty `verification_targets`. Assess applicability and
sufficiency against the actual outcome.

Recommended evidence by tier for manual and scheduler work:
- `T0`: compact `run.md` with inspected diff and outcome evidence. No separate
  `/verify` or `/red-verify` needed for sound local closure. No full `/mb-sync`
  for isolated changes to status, task `verify` and the compact protocol.
- `T1`: T0 plus the cheapest relevant local lint/typecheck/unit check when
  available. Distinguish skipped checks from unavailable or inapplicable ones.
- `T2`: full protocol, applicable task/spec gates and `/verify` `VERDICT: PASS`.
  Per-task `/red-verify` is optional. After all implementation tasks for a
  product feature containing T2 close, use `/red-verify --feature FT-<ID>`
  and record its `SEMANTIC_VERDICT` in the feature document. FT-000 has
  no product feature-completion step.
- `T3`: full protocol, `/verify` `VERDICT: PASS` and per-task `/red-verify`
  `SEMANTIC_VERDICT: semantic-pass` before closure. Keep T3 isolation and
  authorization regardless of method.

Keep substantive artifacts under `.tasks/<TASK_ID>/`. Reconcile affected
durable state at wave/feature boundaries, earlier when a current dependency
needs consistent RTM/index/spec/contract/changelog state or the owner requests it.
No rewrite of unchanged state is needed.
`/mb-doctor --strict` diagnoses the full recommended procedure.

## Closure Authority

Closure authority comes from the active outer workflow; an Execution Attempt
carries no manual/scheduler mode and grants none. No persisted `mode` field is
used.

On direct calls, reconcile any unfinished handoff for this work, including
applicable `.protocols/AUTONOMOUS-RUN/status.md` and linked decisions, before
acting. Respect the current stage, permissions, skips and budgets. A stage
request does not transfer scheduler ownership. For an explicit operator
transfer, reconcile and record the handoff in the existing run checkpoint
before taking over. Stop on conflicting ownership.

Product continuation and closure require current planning under
`execute-loop.md#fresh-feature-tasking-boundary` in both modes.
Only the lifecycle owner may unblock a task once all blockers are resolved
and prerequisites met. Restore started work to `in_progress` at the first
unfinished action and unstarted work to `planned`. Check each dependent
separately. Stop if attempt history or replay safety is unclear.

For either mode, close only an implemented outcome within scope, with
sufficient current facts for its claims and risks. Assess T2 feature completion
separately from its tasks. Equivalent evidence may suffice without the
recommended procedure. A required independent judgment needs real independent
evidence. Never infer a verdict from a template, stale report or omitted check.

If material verification remains open, only the operator may explicitly accept
the specific delivered result **and** its residual risk with incomplete
verification. Skipping a step, delegating choices or authorizing closure is
insufficient. Before relying on acceptance, reconcile it with the actual
outcome and outstanding risks. Preserve prior evidence and the gap:
- For a task, the lifecycle owner appends this final object to `verify` with
  concrete nonempty values at closure:
  ```json
  {"operator_acceptance":"<operator decision accepting this result>","unverified":["<remaining check>"],"accepted_residual_risk":["<explicitly accepted risk>"]}
  ```
- For a product feature containing T2 with incomplete feature-level verification,
  record a separate explicit decision under `## Semantic Verification` in the feature
  document on its own line:
  `Operator acceptance (incomplete verification): <decision, gap and accepted risk>`.
  Honor applicable legacy lines in documents without that section. When the
  result changes or the gap closes, preserve the decision as history without
  the standalone marker.
  Task acceptance does not imply feature acceptance or vice versa.

Without sufficient evidence or that decision, keep the affected result open.
Neither path overrides a current `FAIL` or `semantic-fail`, proven defect,
missing implementation, authorization, safety boundary or binding project
rule. Report incomplete verification explicitly. Never claim `PASS`,
`semantic-pass` or `verified` on that basis.
Keep affected feature/epic and RTM lifecycle at most `implemented` until
verified. Reassess on material change. Never reuse acceptance for another result.

Only the lifecycle owner writes `done` or, when only production acceptance
remains outside the development disposition, `done_for_prod`. Either satisfies
ordinary dependencies, including with explicit risk acceptance. Required
Foundation predecessors accept either status. The named final gate requires
`done` and cannot close as `done_for_prod`.

Scheduler flow:
- `/autonomous` owns promotion, selection, and final lifecycle decisions only
  for its bounded FT-000 Foundation phase; `/autopilot` owns them only for the
  product queue after the Foundation gate closes.
- `/exe` implements the selected task, `/verify` returns the functional verdict,
  and `/red-verify` returns semantic verdicts when used. They do not
  close/fail/block/promote in scheduler flow. The scheduler can use the same
  compact local T0/T1 evidence as a manual owner within the limits below.
- The scheduler writes its closure/failure/blocking decision, final status, and
  evidence links to the authoritative indexed `.task.json` immediately after
  the task and before `/mb-sync`. `/mb-sync` only reconciles already-written
  state.

Manual flow:
- Closure requires an explicit standalone owner: either the user asked the
  current top-level agent to close the task, or the top-level
  agent/orchestrator recorded ownership of one concrete TASK workflow.
  Subagent prompts do not grant it.
- Manual top-level `/exe` may close T0/T1 directly only for task-local work
  without a hard runtime boundary or T2/T3 trigger, with respected hard scopes,
  actual compact evidence and local `VERDICT: PASS` in `run.md` plus a summary
  in `verify`. Record necessary extra files outside advisory `touched_files`.
- Manual `/verify PASS` may close T0/T1 only with explicit closure ownership
  and completed task `verify` and protocol evidence. Otherwise return the
  verdict, evidence and recommendation without changing status.
- For T2/T3 or explicit risk acceptance, the standalone owner makes the
  lifecycle decision separately. A T3 semantic issue requires owner review
  or follow-up. The owner may reopen, block, fail, or create follow-up work.
  Do not trust an existing `done|done_for_prod` over unresolved findings.

Without authority or a closure basis, leave status open and name the
outstanding evidence, decision or tier repair and its owner.
