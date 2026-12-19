---
description: Produce an advisory technical-debt report for an explicit change surface.
status: active
---
# /tech-debt - Advisory technical-debt report

<objective>
Inspect one explicit change surface for evidence-backed technical debt.
Report confirmed findings without changing implementation or workflow state.
</objective>

<input_contract>
Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`.
Invocation provides exactly one review intent:

```text
/tech-debt FT-<NNN>
/tech-debt wave <N>
/tech-debt <explicit path, diff, or change scope>
/tech-debt repo-wide
```

Resolve a feature or wave through the relevant indexed task records, durable
evidence, and actual changed files. `touched_files` is advisory and does not
prove the complete change surface.

`repo-wide` is valid only when explicitly requested. Do not widen a feature,
wave, path, diff, or other explicit scope to repository-wide review.
</input_contract>

<hard_invariants>
- For confirmed debt or an explicitly requested file, create one new Markdown
  report under `PAPERCUTS/TECHDEBTS/`.
- Never overwrite an existing report. Use a new collision-free filename; add a
  numeric suffix when the preferred filename already exists.
- Do not write or modify any other project file.
- Do not create or change requirements, features, tasks, specs, statuses,
  lifecycle state, blockers, gates, verdicts, resume routes, dashboards,
  registries, scheduler state, or a debt lifecycle.
- Do not launch another skill or agent.
- Finding no material debt is a successful result.
</hard_invariants>

<finding_admission>
Include a finding only when the inspected evidence shows an observable debt
mechanism with material impact on repeated change cost, coupling, regression
risk, reliability, or maintenance burden.

Style preference, function size, coverage percentage, dependency age, or absent
documentation alone is not a finding. Do not invent findings when evidence is
insufficient; record the uncertainty instead.
</finding_admission>

<required_outputs>
The report records:

- the exact checked scope;
- evidence and precise locations;
- confirmed findings, if any;
- practical impact, relative priority, and the smallest remediation direction;
- uncertainty where the evidence does not support a confident conclusion.

If no material debt is confirmed, state that and the checked scope in the
handoff. Omit an empty report unless a file was requested.
</required_outputs>

<validation>
For a written report confirm scope, evidence locations and that only the
report was created.
</validation>

<handoff_contract>
- Return the report path if written and whether material findings were confirmed.
- The report never blocks, repairs, promotes, or routes workflow state.
</handoff_contract>
