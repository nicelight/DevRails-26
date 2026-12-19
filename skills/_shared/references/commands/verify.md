---
description: Independently verify one task outcome against its task-scoped normative basis and reproducible evidence.
status: active
---
# /verify - Verify one TASK outcome

<objective>
Prove or disprove one task's independently verifiable outcome. Record functional
evidence and exactly one `VERDICT: PASS|FAIL|NEEDS-CLARIFICATION` without
becoming an implementer, planner, scheduler, or adversarial semantic reviewer.
</objective>

<input_contract>
Expected `$ARGUMENTS`: one `TASK-NNN-TN-FT-NNN-WN`.

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
Honor omissions and authority on every probe and delegation. If verification
itself is skipped, issue no verdict. Otherwise require:
- exactly one matching indexed task record plus
  `.memory-bank/workflows/tier-policy.md#tier-obligations` and
  `#closure-authority`;
- `#task-claim-and-dependency-ownership`;
- `#tier-classification-and-escalation` when scope may be under-tiered,
  `#hard-write-boundary` when a boundary/alias is non-empty,
  `#task-scoped-acceptance-evidence` when its fields are populated, and
  `#claim-linked-red--green-for-t2t3` only for T2/T3;
- task-linked feature/REQ material needed for this outcome;
- direct task-linked applicable canonical SDD specs;
- current accepted graph row and exact contract heading for every task-scoped
  inter-module interaction;
- actual execution evidence and current handoff. Typical protocol:
  - T0/T1 -> `.protocols/<TASK_ID>/run.md`;
  - T2/T3 -> `context.md`, applicable `plan.md`, `progress.md`, `handoff.md`,
    existing `verification.md` and substantive `.tasks/<TASK_ID>/` artifacts.

Normal scheduler input is `in_progress`. Manual re-verification of another state
requires tier-appropriate execution evidence or an explicit request. Never
verify a merely `planned|ready` task as executed or silently reinterpret
`blocked|failed|done`.

Apply `#closure-authority` to direct calls and unfinished run handoffs.
Before continuing product verification or closing, check
`.memory-bank/workflows/execute-loop.md#fresh-feature-tasking-boundary`.
Stale planning requires repair. Historical evidence alone cannot authorize
current closure.

Point-of-use preflight confirms index/file/ID and ID-segment consistency, valid
tier, string-array `reqs`/`depends_on`, valid gate shapes when present, a
valid `verify` array and relevant evidence. This is not another full schema/review
gate. Missing required input returns `NEEDS-CLARIFICATION`; do not reconstruct
it from protocol prose.

An execute receipt is optional evidence, not required `/exe` input.
When reuse is unavailable, consider a permitted rerun or alternative proof.
Missing files for an omitted procedure are not themselves a blocker. Missing
normative inputs or evidence needed to judge the outcome still block PASS.
</input_contract>

<hard_invariants>
- For useful additional perspectives, consider this skill's
  `references/finding-adjudication.md` or a fresh code co-review using
  `agents/review-code.md` (suggested: `Codex Luna` with reasoning effort `xhigh`).
  Give it the target, governing evidence, scope and actual change surface.
  Do not retry or block verification merely for lack of a co-review.
  Returned findings are candidates only.
- Route only by `task.tier`; lifecycle/status ownership is canonical in
  `.memory-bank/workflows/tier-policy.md#closure-authority`.
- Verify this task's outcome and mapped AC/REQ subset, not the whole feature or
  acceptance assigned to other tasks.
- Treat `done` and `done_for_prod` dependency outcomes as prerequisites, not claims to prove.
  Applicable regression checks support the current task outcome and do not
  transfer ownership.
- Direct task-linked canonical specs outrank secondary task prose for their
  concerns. For T2/T3, feature links or `spec-index.md` alone are insufficient.
- Apply only spec families demanded by actual scope. Missing/conflicting/wrong
  canonical coverage is a planning/design blocker, not an implementation FAIL.
- Evidence requirements and verification targets state what must be proved;
  they are not proof. `/exe` local PASS is input, not automatic PASS.
- Executor claim-path evidence linked by the current attempt is supporting, not
  an independent observation or replacement for this command's functional
  proof. Never demand fabricated RED from historical `done|done_for_prod|failed` tasks.
- An execute receipt is self-attested supporting evidence. It does not prove
  that its declared snapshot preceded the command or that the reported result
  occurred, and it is never an independent observation by `/verify`.
- Advisory `touched_files` deviation is not material expansion by itself; hard
  allowed/forbidden scopes and semantic task boundaries remain strict.
- When direct task links define architecture boundaries, `PASS` requires both
  the functional outcome and the allowed architectural path. Limit this to the
  actual change surface; do not run a repository-wide architecture audit.
- Do not edit implementation, specs, AC, dependencies, tier/wave, task scope,
  BUG records, or follow-up tasks.
- `/verify` never invokes `/debug`. It may recommend a separate fresh
  `/debug <TASK_ID>` for an observed failure whose root cause or minimum
  correction is not evidence-backed; the functional verdict still follows this
  command's evidence-adequacy rules.
- Scheduler mode: never close/fail/block/promote tasks or dependents.
</hard_invariants>

<operator_decisions>
Do not validate a feature-related semantic finding from an apparently
unambiguous downstream specification alone. When the verdict depends on an
unresolved interpretation, return `NEEDS-CLARIFICATION` with the exact question,
affected proof and evidence. Recommend `/feature-doctor FT-<NNN>` for this
or a semantic violation whose repair may change planning or design, while
preserving the evidence-required functional verdict. Missing execution
evidence and proved implementation-only failures retain their direct owners.
In unattended work return any unresolved blocker and its exact resume route
to the scheduler.
</operator_decisions>

<agent_discretion>
Within the task-scoped normative basis, the verifier chooses evidence-reading
order, tools, the smallest credible independent checks, reproducible flows, and
depth proportional to tier and failure risk. It also chooses whether validating
a reuse candidate or safely rerunning/replacing its gate is the cheaper credible
path. Receipt reuse is an optional optimization, not a required verification
phase. Coverage criteria do not prescribe a fixed checklist order or require
irrelevant test categories.
</agent_discretion>

<required_outputs>
Build the minimum complete verification basis from:
- direct task-linked canonical SDD rules and verification targets;
- task purpose/outcome, anti-goals, constraints, invariants, runtime hard scope;
- mapped feature AC and concrete REQ behavior;
- gates/evidence requirements;
- `/exe` handoff, current behavior, actual changes including none, local
  results, and artifacts.

Before relying on a test, probe, receipt, or artifact in the verdict, confirm
that its observation materially supports the specific task/spec claim or
observable outcome it is cited to prove, rather than merely executing code or
checking an implementation detail. Inadequate evidence is not an implementation
failure: obtain the smallest credible permitted replacement check when safe, or use
the existing `NEEDS-CLARIFICATION` semantics when required proof cannot be
obtained. Treat this as ordinary claim-to-evidence mapping, not a separate
review phase or checklist.

For T2/T3 governed by a prospective path, inspect the task's claim mapping and
current execution evidence before assigning the verdict:
- for RED/GREEN, link the stable accepted claim to real
  pre-implementation RED caused by absence or incorrectness of that claim and
  claim-equivalent GREEN after implementation;
- a retry retains the original RED when one exists, links its failed gate
  evidence and correction, and provides fresh claim-equivalent GREEN for
  corrected applicable claims plus every required gate;
- a not-applicable path must retain the concrete reason accepted by planning
  and its alternative proof;
- a pre-implementation GREEN claim records that the planned probe passed before
  its production behavior changed; no artificial RED or speculative production
  change may follow;
- for omitted procedures, state the actual independent proof or gap.
  Never imply that operator risk acceptance establishes a verification result;
- T3 evidence must stay inside authorized isolated/disposable state and cover
  every task-owned harm-driving mapped claim required by accepted requirements
  or evidenced material risk.

These variants do not change verdict semantics. Independently prove the current
task outcome. Missing, artificial, unsafe, or contradictory required execution
evidence uses `VERDICT: NEEDS-CLARIFICATION` when it prevents a credible
verdict; an observed violation of the normative basis uses `FAIL`. Fresh
verifier-owned outcome evidence remains required; executor GREEN alone cannot
satisfy PASS.

Here `unsafe` means that required proof cannot be obtained safely and the
forbidden probe has not been executed. Evidence that a production/destructive
probe was already executed without required permission or outside a hard
allowed/forbidden boundary is an observed normative violation: use
`VERDICT: FAIL`, never `PASS`, and the existing policy route.

For each applicable linked architecture rule, confirm that accepted owners
change state and retain cross-module orchestration, required public boundaries
and registered `Consumer -> Provider` contracts are used, dependency direction
is preserved, and no forbidden write/bypass, second source of truth, or
misplaced business responsibility appeared. An observed violation is `FAIL`;
missing, stale, conflicting, or unregistered canonical coverage is
`NEEDS-CLARIFICATION`. Unrelated pre-existing drift is evidence unless it
invalidates the task outcome or proof.

When a linked runtime/state rule requires reproducibility, verify its known
initial state, safe rerun, observable result, and cleanup/isolation conditions.
Do not introduce this proof process without task-scoped normative evidence.

The verifier may ignore reuse candidates and run a permitted safe gate or
replacement probe. Prefer that direct path when the gate is cheap, receipt
eligibility is unclear, or validating the candidate would not be meaningfully
cheaper than rerunning it. Do not inventory or assess every receipt merely
because it exists.

When the verifier elects to reuse a specific current-attempt candidate, assess
that candidate before any probe or evidence write that may change its relevant
inputs. Use the `/exe` handoff locator, or the current `run.md` receipt
block for T0/T1, and ignore receipts marked `superseded` or supporting-only by
a later attempt. For each candidate actually considered for reuse:

- require one unambiguous block with `attempt`, `receipt_status`, `claim`,
  `command`, `cwd`, `exit_code`, `input_state_basis`, `completed_at`, and
  `evidence`;
- require a well-known local deterministic gate with an explicitly and
  conservatively bounded command read surface;
- independently inspect current source/diff and recompute the relevant source,
  config, dependency, generated/runtime, and redacted environment/toolchain
  state needed to compare with `input_state_basis`;
- accept elapsed time alone as non-invalidating for deterministic current-state
  evidence, unless an authoritative project/task/spec/gate freshness policy or
  volatile input requires a fresh observation;
- reject reuse for missing/ambiguous fields, state drift, incomplete input
  coverage, implicit/broad read surface, flaky/nondeterministic behavior,
  external state, a command that changed its relevant inputs, observed
  background mutation, or conflicting evidence.

An eligible candidate may satisfy the need to repeat that exact execute gate,
but remains supporting evidence. If a candidate is absent or rejected, use
a permitted safe rerun or alternative probe where needed. Return
`NEEDS-CLARIFICATION` only when required proof cannot be safely obtained or
reproduced from the available state; do not turn an unusable receipt into an
implementation `FAIL`.

Cover every task-scoped outcome, mapped AC/REQ item, applicable concrete spec
rule, gate, verification target, and evidence requirement, or record the exact
blocker. Verify observable behavior, non-goals, actual change scope, hard scope,
contract/state/data consistency, and real persistence proof when applicable.

Tier-specific independence remains:
- T0/T1 retain compact evidence rules from tier policy;
- T2 may reuse eligible supporting or expensive execute gates, but PASS
  requires at least one new verifier-owned outcome-level probe and independent
  grounding for every required task-scoped claim. One probe may cover multiple
  claims only when the report maps it to the complete affected claim set; no
  required claim may rely only on a receipt;
- T3 never permits reuse-only PASS. New verifier-owned functional evidence must
  cover every task-owned harm-driving claim required by accepted requirements
  or evidenced material risk; one probe is sufficient only when it demonstrably
  covers that set. `/red-verify` remains the separate hostile semantic review
  and is not duplicated here.

For UI/browser scope, use the smallest reproducible project-native automation,
record runtime/base URL and relevant viewport/device plus redacted artifacts,
and return `NEEDS-CLARIFICATION` when required behavior cannot be credibly
proved. When a running UI, relevant route, browser capability, and safe test
state are already accessible, the verifier may load this installed skill's
`references/web-design-reviewer.md` as an optional rendered-evidence lens.
Otherwise ordinary verification continues unchanged. Verdict scope remains
defined by the existing task/spec obligations.

Write:
- T0/T1 -> `.protocols/<TASK_ID>/run.md`;
- T2/T3 -> `.protocols/<TASK_ID>/verification.md`;
- substantive artifacts -> `.tasks/<TASK_ID>/`.

For new T2/T3 `verification.md` use
`.memory-bank/templates/protocols/verification-template.md` when available.
Update task-owned resume state in place, never recopy the template over it.
Command and tier policy rules outrank template placeholders.

Separate the verification evidence into:
- `executor claim path`: mapped claims, RED/GREEN, pre-GREEN, accepted
  alternative proof or omissions, and exact execution evidence locators;
- `reused execute evidence`: accepted candidates, supported claims, state and
  freshness basis, and exact receipt locations;
- `repeated checks`: reruns or replacement checks and the concise reason for
  choosing that path; no rejected-candidate inventory is required;
- `new targeted probes`: verifier-owned observations and their claim mapping.

Keep full receipts in their existing protocol/artifact locations.
Raw receipt output containing a standalone workflow verdict marker is not closure
evidence.

Use exactly one verdict:
- `VERDICT: PASS`: every required task-scoped check passed with credible
  evidence;
- `VERDICT: FAIL`: the observed task outcome violates the task-scoped normative
  basis or a required functional check;
- `VERDICT: NEEDS-CLARIFICATION`: input, evidence, scope/tier, canonical
  coverage, or reproducibility is missing, stale, contradictory, or unsafe.

Append a concise verdict/evidence summary and links to structurally valid
task `verify`. Keep an applicable operator acceptance last while its gap
persists. Report any changed basis to the lifecycle owner. If the record is
malformed, keep evidence in protocol/artifacts and route repair.
</required_outputs>

<validation>
Before PASS, confirm every required claim is reproducible from recorded
commands/flows/artifacts, no feature-wide requirement was misassigned, no
higher tier is needed and no material branch was silently resolved. Distinguish
honest claim-linked RED/GREEN, pre-GREEN, accepted alternatives and omissions.
No T2 required claim and no T3 task-owned harm-driving
claim required by accepted requirements or evidenced material risk relies only
on self-attested execute evidence, and every reused candidate is
current-attempt, state-matched, bounded-input, and auditably reported.

Higher-tier evidence returns `NEEDS-CLARIFICATION`, records original/required
tier and trigger and recommends the controlled rebuild/split route in tier
policy `#tier-classification-and-escalation`.
</validation>

<handoff_contract>
- Scheduler mode -> return verdict/evidence and recommended scheduler action;
  leave lifecycle unchanged.
- Manual T0/T1 PASS -> may set `done` or `done_for_prod` under the explicit-owner
  conditions in tier policy and after evidence is in task `verify`.
- T2 PASS -> recommend explicit owner/scheduler disposition. Consider
  `/red-verify --feature FT-<ID>` for product feature completion.
- T3 PASS -> recommend per-task `/red-verify <TASK_ID>` for semantic evidence.
  The owner decides closure under `tier-policy.md#closure-authority`.
- FAIL or NEEDS-CLARIFICATION -> the named lifecycle/planning/evidence owner.
- A difficult observed FAIL may additionally recommend separate
  `/debug <TASK_ID>`; this command does not invoke it, and the debug report
  cannot replace verifier-owned functional proof.

Semantic review, reconciliation, planning repair and scheduler transitions
belong to their respective owners. The outer agent may continue the authorized
assignment in this session, preserving required independence.
</handoff_contract>
