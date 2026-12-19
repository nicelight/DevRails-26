---
description: Assess architecture and specification proposals against accepted outcomes, implementation cost and risk within the current assignment.
status: active
---
# /kiss-architect - Architecture proposal assessment

<objective>
Recommend the simplest design that meets accepted requirements at justified
implementation and ownership cost, including reliability and safety for the
actual deployment.
</objective>

<input_contract>
Use the request, supplied proposals, accepted decisions, requirements, specs
and relevant current-state evidence. Apply the KISS Gate in `AGENTS.md` and
`.memory-bank/workflows/execute-loop.md#workflow-discretion`.
</input_contract>

<hard_invariants>
- Preserve the current role, scope, permissions and owning skill's contract.
  This assessment grants no authority to edit or accept a design.
- For authorized edits use
  `.memory-bank/workflows/sdd-design-contract.md#in-scope-specification-edits`.
- A proposal is not an accepted decision. For an unsettled material choice
  apply `.memory-bank/workflows/execute-loop.md#operator-decision-boundary`.
</hard_invariants>

<validation>
Assess each supplied or proposed design element, finding and correction before
including it in a response or artifact. Compare the practical value for the
accepted outcome with leaving the design unchanged and the cheapest sufficient
alternative.

Ground feasibility in a concrete implementation path. Account for material
direct and indirect effects on boundaries, dependencies, state, failure and
recovery, security and operations. Include coupling, regressions, fragility
and the cost of implementation, tests, operation and maintenance. Follow
affected interactions only as far as they can change the recommendation.
Simplify or discard proposals whose burden outweighs their value.
</validation>

<required_outputs>
Give one coherent recommendation. For each material finding or change,
explain the outcome, value, feasible approach, total cost, introduced risks
and decision needed. Include only alternatives requiring an operator choice.
</required_outputs>

<handoff_contract>
Return the assessment to the caller. The owning skill retains its artifacts,
validation, status and handoff. Route out-of-scope changes to their owner.
</handoff_contract>
