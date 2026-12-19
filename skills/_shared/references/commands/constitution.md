---
description: Adaptively clarify and maintain the Project Constitution governing layer.
status: active
---
# /constitution - Project Constitution

<objective>
Create or maintain `.memory-bank/constitution.md` as the short, top-level
governing layer for AI-first project work before `/write-prd` when possible.

The Constitution owns durable governing principles, agent autonomy rules,
Definition of Done, human checkpoints, and non-negotiables. It does not replace
the Product Brief, PRD, MBB, specs, contracts, states, testing docs, workflow
policies, or tier policy.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
Read relevant evidence from:
- `.memory-bank/constitution.md`;
- `.memory-bank/analysis/brief.md`, or legacy product-brief and brainstorming
  artifacts when migrating an existing project;
- `.memory-bank/mbb/index.md`, `.memory-bank/spec-backbone.md`, and
  `.memory-bank/spec-index.md`;
- `.memory-bank/invariants.md` and applicable contracts/states/testing/workflow
  docs;
- `AGENTS.md` and `$ARGUMENTS`.

If the Constitution is missing, create it from the current framework skeleton.
Its minimum frontmatter remains:

```yaml
description: Project Constitution - governing principles for AI-first development.
status: active
version: 1
project_principles: framework-default
ratified: null
last_updated: YYYY-MM-DD
```

A missing or blocked discovery brief still allows general governance discussion.
</input_contract>

<hard_invariants>
- Ground project-specific principles only in accepted operator answers,
  explicit instructions, AGENTS.md, or existing authoritative project docs.
- Do not invent domain principles, Spec Kit hooks, command aliases, migration
  machinery, governance engines, or a second tier/status model.
- Do not silently weaken or override existing authoritative rules.
- An explicit interview skip allows `/write-prd` with existing principles.
  For defaults, set `skipped` or retain `framework-default` with a concise
  skip decision. Never downgrade accepted rules or infer a skip from silence.
</hard_invariants>

<operator_decisions>
An adaptive interview can resolve open governing branches. Cover only
applicable topics that lack authoritative answers:
- project level (`enterprise|medium|junior`); for non-enterprise work, an
  explicit `DO NOT Overengineering`-equivalent principle;
- architecture priority such as KISS or stability;
- Definition of Done and required checks;
- scope of standing delegation and human checkpoints. Keep one-off grants
  scoped to their assignment. General autonomy does not resolve a material
  architectural fork without a previously accepted concrete decision;
- applicable critical non-negotiables such as security/privacy, no data loss,
  backward compatibility, performance, accessibility/UX consistency, low
  maintenance, or an operator-defined rule.

For example, ask the most relevant unresolved question, offer two mutually
exclusive choices plus `свой вариант`, and label the best fit
`Рекомендую этот вариант`. Explain impact and adapt the next question to
accepted answers. Avoid a fixed pass count or artificial answer-length limit.

Recommendations and suggested answers become authoritative only after explicit
operator acceptance. In unattended use, apply only decisions already fixed by
authoritative policy; otherwise stop with the active workflow's existing
`HALT_BLOCKING_QUESTIONS` or `HALT_CLARIFICATION_REQUIRED` state.
</operator_decisions>

<required_outputs>
Ensure the Constitution reflects the current durable governing state from
accepted evidence and sets `project_principles`:
- `ratified`: all applicable governing criteria have accepted answers;
- `partial`: some criteria remain open and the operator explicitly chooses to
  proceed;
- `framework-default`: generated defaults only;
- `skipped`: the operator explicitly skipped the interview on unratified defaults.

Record the ratification date for `ratified|partial` and keep `ratified: null`
for `framework-default|skipped`.

Edit the file only when durable governing state has changed or the existing
contract needs repair. Do not append per-run evidence review/history or mirror
the final chat handoff; preserve durable decisions, unresolved conflicts, and
provenance needed by future agents.

Record accepted decisions in a compact `## Governance Decisions` or
`## Interview Notes` section when provenance helps future agents. Remove
contradictory superseded wording. Keep concrete domain rules in their existing
canonical invariants/contracts/states/workflow artifacts.
</required_outputs>

<agent_discretion>
Choose the order of evidence review, question grouping, tools, and document
wording. Reuse authoritative answers without re-asking. Keep the Constitution
short and use the minimum interview needed to resolve material governance
branches.
</agent_discretion>

<validation>
Before saving, check consistency with MBB, spec-backbone/spec-index, invariants,
applicable contracts/states/testing/workflow policies, AGENTS.md, and the
`T0|T1|T2|T3` model. If a conflict needs an operator decision, do not choose a
side; record the conflict and keep the dependent handoff blocked.
</validation>

<handoff_contract>
Report the resulting `project_principles`, material decisions and conflicts.
Recommend `/write-prd` when ready, including after an explicit interview skip.
For a governing conflict name the decision needed to resume `/constitution`.
</handoff_contract>
