---
description: Decompose a clarified PRD into Memory Bank product, requirements, epics, and features.
status: active
---
# /prd-to-features - Clarified PRD -> product plan

<objective>
Derive the canonical L1-L3 product structure from an already clarified PRD:
- `.memory-bank/product.md`;
- `.memory-bank/requirements.md` with stable `REQ-*` IDs and RTM;
- `.memory-bank/epics/EP-*.md`;
- `.memory-bank/features/FT-*.md`;
- `.memory-bank/index.md`.

This command owns product decomposition, not PRD clarification, architecture
design, testing policy, task generation, or implementation planning.
</objective>

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
<input_contract>
Require:
- `.memory-bank/prd.md` with `type: prd`,
  `clarification_status: complete`, and `constitution_checked: true`;
- `.memory-bank/spec-backbone.md` with
  `Pre-PRD Spec Status: ready_for_prd` and explicit decomposition inputs;
- a pure `.memory-bank/spec-index.md`.

Read the Constitution before writing. Use spec-backbone decomposition inputs
and only canonical specs routed by spec-index that are relevant to the current
PRD. Do not load every SDD spec by default.

Stop and route to the owning command when an input is missing, stale,
placeholder-only, blocked, internally inconsistent, or has broken relevant
links:
- PRD/Constitution issue -> `/write-prd` or `/constitution`;
- framing/index issue -> `/spec-init`.
</input_contract>

<hard_invariants>
- Do not write/clarify the PRD, perform architecture design, create TASK records
  or implementation plans, choose test levels, define global testing gates, or
  create/modify `.memory-bank/testing/*`. `/prd-to-features` does not create or modify files
  under `.memory-bank/testing/`.
- Do not let a lower-precedence PRD or feature override Constitution or an
  authoritative canonical spec.
- `FT-000` is reserved for Foundation Dev Path and is never a product feature.
- Do not set feature `spec_design_status: complete` before the global design
  backbone exists and feature concerns are actually satisfied.
- Do not add clarification metadata to every feature; it is only for an
  explicit feature-level decomposition blocker.
- Product feature acceptance criteria use stable
  `FT-<NNN>-AC-<NNN>` IDs. Preserve an ID while its accepted behavior is the
  same; never renumber or reuse an existing ID.
</hard_invariants>

<operator_decisions>
Choose decomposition within the accepted product and delegated scope. Ask
about remaining operator-owned choices affecting product scope, REQ/EP/FT
boundaries, acceptance, actors, behavior, ownership or traceability.

In interactive mode, ask one question or a small group of tightly related
questions, explain what the decomposition choice changes, and optionally
recommend an option. The recommendation is not accepted without an explicit
answer. Apply accepted decomposition decisions in the owning product artifact,
remove contradictions and revalidate. If the answer changes PRD scope, behavior
or acceptance, update the PRD through its owner before affected decomposition.

In autonomous mode, if a required operator decision is missing, record the
question and affected artifacts and set terminal state
`HALT_BLOCKING_QUESTIONS`; do not write the affected decomposition as fact.
</operator_decisions>

<required_outputs>
Reconcile only affected product artifacts and links. Use
`.protocols/PRD-BOOTSTRAP/plan.md` or `decision-log.md` only for needed resume
state or decision provenance.

Update `product.md` with product identity, core value, audience, primary flow,
constraints, and non-goals. Update `requirements.md` with stable `REQ-*` IDs,
out-of-scope items, and RTM `REQ -> Epic -> Feature -> Test`.

Each epic records value, success metrics, acceptance criteria, evidence-backed
source/normative/constraint links when useful. Set epic `status: draft` by
default; promote it to document `status: active` only after its open questions
are closed. This document status is not the task lifecycle.

Each feature records its outcome and epic context. Use cases and edge/failure
behavior may live directly in the relevant AC without separate summaries:
- `## Acceptance Criteria` with one
  `### FT-<NNN>-AC-<NNN>` block per accepted criterion. Each block names at
  least one governing `REQ-*` on an exact `- REQ: REQ-<NNN>[, ...]` line, the
  observable criterion, and its verification method;
- acceptance closure for every material product outcome: each observable
  edge/failure outcome that can itself block acceptance or realize a
  significant accepted risk names one or more covering AC IDs, or records an
  authoritative `Disposition: out_of_scope` with its source and
  `Change route: /write-prd`. Several related outcomes may share one AC;
- for each material NFR, an owning `REQ-*` that preserves the observable
  quality, accepted numeric target or qualitative criterion, and general
  pass/fail-changing conditions. Its feature AC preserves the feature-specific
  application, observable criterion, and verification method; do not duplicate
  the full requirement across artifacts;
- optional evidence-backed source artifacts, normative inputs,
  constraints/invariants, and verification targets;
- optional `## Behavior specs` routing only; do not create behavior JSON;
- document `status: draft` and `lifecycle: planned` for new features by default;
- candidate canonical links only when grounded in evidence; omit
  `spec_design_status` unless its existing truthful state must be preserved.

When the clarified PRD leaves a feature-level blocker, optional metadata remains:

```yaml
clarification_status: pending|blocked
last_clarified: null
clarification_questions: 0
```

If a material outcome has neither a covering AC nor an authoritative exclusion,
or a material NFR lacks an accepted target/criterion or decisive condition,
stop the affected decomposition. PRD-owned acceptance changes route to
`/write-prd`; decomposition-only repair remains owned here.

Update annotated navigation only where it changes. If a delta affects
existing plans, reconcile under
`.memory-bank/workflows/execute-loop.md#planning-redesign-boundary`.
Preserve historical evidence without treating it as proof of changed behavior.
</required_outputs>

<agent_discretion>
Choose source-reading order, tools, decomposition technique, epic/feature
grouping, filenames/slugs, and the smallest coherent product structure. Use
traceability, independent product value, acceptance cohesion, and downstream
designability as coverage criteria, not a mandatory reasoning sequence.
`Smallest coherent` does not mean the fewest features.

A bounded scan can expose hidden feature boundaries. Focus on candidates
where authoritative evidence
shows multiple independently acceptable user outcomes or acceptance clusters,
distinct lifecycle/release/rollback units, or actor/authority/boundary paths
that may produce standalone product outcomes. Split only when concrete parts
have their own observable product result and acceptance and can be verified or
released independently. A pressure signal alone is not a split decision;
technical layers, migrations, integrations, or security concerns alone are not
product features. Stop the focused analysis once the boundary is sufficient or
an operator-owned ambiguity is identified. Do not persist a score, matrix, or
pressure rationale; record only material accepted decisions through the
existing decision route.
</agent_discretion>

<validation>
Verify:
- every derived claim is supported by the clarified PRD or authoritative
  linked evidence;
- every requirement has a stable `REQ-*` ID;
- every product feature AC has a unique stable ID matching its feature and at
  least one existing governing `REQ-*`;
- every material product outcome satisfies the acceptance-closure contract
  above;
- each epic/feature traces to requirements or an explicit accepted delta;
- each feature boundary was checked proportionally to evidence, and no concrete
  independently acceptable product outcome remains hidden inside another
  feature;
- no product feature uses `FT-000`;
- blockers and optional clarification metadata are truthful;
- no task or testing-policy artifact was created;
- preserve the accepted backbone or leave it pending before initial design.
</validation>

<handoff_contract>
Recommend `/review-feat-plan` especially for high-risk, large or autonomous
work. Approval is required only by explicit project or operator policy.
For a ready decomposition, recommend initial `/spec-design`, `/spec-redesign`
for a changed shared design, or local `/feature-to-tasks FT-<NNN>` when the
accepted backbone and Foundation path suffice.

If one feature is explicitly pending/blocked, `/feature-doctor FT-<NNN>` may
resolve it before review/design. Do not copy or recommend the entire downstream
execution chain from this leaf command.
</handoff_contract>
