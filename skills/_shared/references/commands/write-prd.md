---
description: Turn a discovery brief, Constitution, or explicit product source into a clarified PRD.
status: active
---
# /write-prd - Product input -> clarified PRD

<objective>
Create or update `.memory-bank/prd.md` as the clarified, Constitution-checked
product source for `/spec-init` and `/prd-to-features`.

This command resolves product-level ambiguity. It does not decompose the PRD
into epics/features or perform architecture/task design.
</objective>

<input_contract>
Require at least one current product source:
- `.memory-bank/analysis/brief.md`;
- legacy `.memory-bank/analysis/product-brief.md` or relevant
  `.memory-bank/analysis/brainstorming/BR-*.md` migration evidence;
- explicit operator-provided product or PRD text/file;
- existing `prd.md` or `.memory-bank/prd.md` being clarified.

Read `.memory-bank/constitution.md`. Read only relevant optional context from
discovery, product/requirements, glossary/invariants, spec-backbone,
spec-index, canonical contracts/states/runbooks/testing docs, and `$ARGUMENTS`.

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
For a product delta, reconcile only affected PRD content and dependencies.
An implementation defect against unchanged acceptance needs no PRD update.
Without a source, request explicit product input or recommend `/grill-me`.
A missing Constitution needs restoration before declaring it checked.
Skipping the interview preserves the applicable principles.
</input_contract>

<creator_vibe_contract>
For new or materially changed ideas that depend on taste, experience or
implicit intent, apply the installed `creator-vibe` skill to the brief, sources
and operator answers. Preserve the intended experience and distinctive center
while making behavior and acceptance explicit.

Creator-vibe is an interpretation lens, not product authority. Constitution,
authoritative sources, and explicit accepted decisions still govern; inferred
intent cannot fill a material ambiguity, create a requirement, or choose a
branch for the operator.
</creator_vibe_contract>

<hard_invariants>
- Constitution and explicit accepted operator decisions outrank lower-level
  product evidence.
- Do not weaken, reinterpret, or silently override the Constitution.
- Ground every material PRD claim in source evidence or an accepted answer.
- Do not create product decomposition, feature/task records, implementation
  plans, or SDD design specs.
- A recommendation/default is not an operator decision; silence is not consent.
</hard_invariants>

<operator_decisions>
Inspect the PRD for material ambiguity across these coverage areas, in any
order:
- functional scope and behavior;
- users/actors and UX flows;
- domain/data model;
- non-functional qualities;
- integrations and external dependencies;
- edge cases/failure handling;
- constraints/tradeoffs and terminology;
- acceptance criteria, verification, and completion signals;
- unresolved markers such as `NEEDS CLARIFICATION`, `TBD`, `TODO`, or `???`.

Treat a non-functional quality as material when its failure would itself block
product/feature acceptance or realize a significant accepted risk. Its product
basis must identify the observable quality, an accepted numeric target or
qualitative success criterion, conditions that can change pass/fail, and a
verification-method class. A human/expert review is valid when it names the
observable qualitative criterion and reviewer type; detailed rubric/evidence
design belongs downstream only when non-trivial.

Never invent or silently interpret a material target or pass/fail parameter.
If authoritative sources and accepted operator decisions do not settle one,
keep the existing clarification blocker and resume through `/write-prd`.

Ask about unresolved operator-owned choices affecting product behavior,
scope, architecture, data, decomposition, testing, operations, security,
compliance or acceptance. Adapt the interview to the evidence: ask
one question or a small group of tightly related questions, use multiple choice
or open form, explain impact, and optionally recommend an option. Do not impose
a question quota, fixed questionnaire, or short-answer word limit. Do not ask
decorative questions for already-authoritative evidence.

In unattended use, if a required operator decision is missing, record
the question and affected PRD sections and stop with
`HALT_BLOCKING_QUESTIONS` or `HALT_CLARIFICATION_REQUIRED`.
</operator_decisions>

<required_outputs>
Create or update `.memory-bank/prd.md` with:

```yaml
---
description: Product Requirements Document.
status: draft
type: prd
clarification_status: pending
constitution_checked: true
---
```

Use a stronger project template when required. Otherwise cover applicable topics:
Source Inputs, Product Summary, Goals, Non-goals, Users / Actors, Functional and
Non-functional Requirements, Data / Domain Model, UX / Interaction Flow,
Integrations / Dependencies, Edge Cases / Failure Handling, Acceptance
Criteria, Verification Strategy, Clarifications, and Unresolved Blockers.

Keep `## Clarifications` for a complete PRD. For material answers:
- group related decisions in a concise dated entry with references;
- apply the decision to the owning PRD section;
- remove contradictory wording. For changes affecting existing plans, apply
  `.memory-bank/workflows/execute-loop.md#planning-redesign-boundary`.
  Mark affected existing features within scope or identify the pending repair
  and owner in the changed PRD section until reconciled;
- rerun the Constitution check for affected content.

If a Constitution change is required, record `## Constitution Amendment
Candidates` with current principle, conflict, proposed amendment, and rationale;
keep the dependent PRD handoff blocked until the operator resolves the amendment
route.
</required_outputs>

<agent_discretion>
Choose reading order, tools, analysis depth, question form/grouping, and PRD
wording. Use risk and downstream impact to prioritize clarification. Working
notes may stay in context; only durable decisions, blockers, and required PRD
content belong in canonical artifacts.
</agent_discretion>

<validation>
Set:
- `clarification_status: complete` only when no high-impact ambiguity or
  blocking marker remains;
- `pending` when clarification remains and decomposition must wait;
- `blocked` when an unresolved decision prevents a reliable PRD.

Set `constitution_checked: true` only after the current PRD content passes the
Constitution gate. Keep blockers in `## Unresolved Blockers`, not hidden in
prose. Revalidate source consistency after every accepted decision.
</validation>

<handoff_contract>
With `clarification_status: complete` and `constitution_checked: true`,
recommend `/prd-to-features` if decomposition inputs are current, otherwise
`/spec-init`. For a blocker, name the decision or Constitution repair needed
to resume `/write-prd`.
</handoff_contract>
