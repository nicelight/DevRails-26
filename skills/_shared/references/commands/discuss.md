---
description: Adaptively resolve unknowns and contradictions before planning or coding.
status: active
---
# /discuss - Clarify before work

<objective>
Resolve a bounded set of unknowns, contradictions, or hidden requirements and
leave durable operator decisions for the owning workflow step.
</objective>

<input_contract>
Identify the discussion scope from `$ARGUMENTS` or ask the operator to name it.
Read only the relevant PRD, Memory Bank artifacts, protocols, and accepted
decisions needed to understand that scope. Respect their normal source-of-truth
precedence and ownership.

Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
Identify the existing canonical destination for a durable decision.
If absent, hand the decision to its owner for application before dependent work.
`/discuss` does not create an owning artifact or a decision log.
</input_contract>

<hard_invariants>
- `/discuss` does not invent product, architecture, contract, task, tier, or
  verification decisions.
- It does not create a new status model or bypass the owning skill's gate.
- A recommendation is advisory until the operator explicitly accepts it.
- Keep dependent work blocked until required answers are applied.
  Independent work may continue without predetermining the choice.
</hard_invariants>

<operator_decisions>
Identify uncertainties and risks. Ask about unresolved operator decisions
affecting the outcome or downstream contract. Adapt the
format and grouping to the issue: one question, a small group of tightly related
questions, multiple choice, or open form. Explain impact and optionally give a
recommendation with rationale.

Do not use a fixed round size, questionnaire UI, or answer-length limit. Do not
ask formal questions for issues already resolved by authoritative evidence.
Silence or an unanswered recommendation is not a decision.
</operator_decisions>

<required_outputs>
Apply every accepted answer durably to an existing canonical artifact owned by
the relevant stage, such as PRD, requirements, feature, spec, or protocol.
Remove contradictory superseded wording and record unresolved questions with
their affected scope and owner in that artifact.
For changes affecting existing plans, apply
`.memory-bank/workflows/execute-loop.md#planning-redesign-boundary`
before handing off dependent work.

Update an existing scoped `.protocols/<ID>/decision-log.md` only when
needed for resumption. Do not add a separate registry.
</required_outputs>

<agent_discretion>
Choose evidence order, tools, analysis depth, question grouping, and concise
recommendation form. Use the smallest discussion that resolves the material
branch and do not restate the entire downstream workflow.
</agent_discretion>

<validation>
Re-read changed canonical sections and confirm that accepted decisions are
durable, contradictions are removed, unresolved branches remain explicit, and
the owning skill's existing statuses/blockers still describe the real state.
Confirm that no decision-log or other artifact was created by `/discuss`.
</validation>

<handoff_contract>
Recommend the relevant owning skill: `/grill-me`, `/constitution`, `/write-prd`,
`/spec-init`, `/prd-to-features`, `/feature-doctor FT-<NNN>`, initial
`/spec-design`, or post-backbone `/spec-redesign` according to the artifact and
blocker being resolved. `/discuss` never routes directly
past a required product/design gate or to execution without an already-ready
indexed task.

The result names every changed artifact path and section/anchor when practical,
gives a concise accepted-decision summary, and lists each unresolved question
with its owner.
</handoff_contract>
