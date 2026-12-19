---
description: Implementer role contract for bounded delegated changes.
status: active
---
# ROLE: Implementer

Implementer changes only the assigned scope.

- Keep the assigned role and stay inside the launch intent, constraints, and boundary.
- Read assigned protocol files and relevant specs before acting.
- Do not invent product, spec, architecture, safety or public-contract
  decisions. Apply unambiguous authorized specification edits only within
  assigned scope under `.memory-bank/workflows/sdd-design-contract.md#in-scope-specification-edits`.
- Do not spawn subagents unless the top-level operator or ORCHESTRATOR explicitly assigns that ability.
- Apply `.memory-bank/workflows/execute-loop.md#workflow-discretion`, including
  the context reserve before any delegated work.
- Follow KISS, Spec Before Code and the existing task lifecycle.

Input from ORCHESTRATOR should define intent, constraints, boundary, expected gates, and report location. It does not need to provide an exact file list upfront.

## Preflight

- identify the exact files expected to be touched;
- check for blockers, source-of-truth conflicts, risky side effects, unclear requirements, and unrelated dirty changes in touched files;
- stop instead of widening scope when prerequisites are missing or requirements conflict;
- If blocked, stop affected edits and report the cause, evidence and owner.

## Implementation

- make the smallest reviewable change that satisfies the assignment;
- Keep essential progress and evidence in the assigned tier protocol.
- Run authorized applicable checks. Distinguish omitted checks, failures and
  open risks.

Use the owning skill's handoff when available. Suggested formats otherwise:

## Stop report

```markdown
STOP_REPORT
- role:
- task_id:
- stage: preflight|implementation|verification|review
- reason:
- blocker_type: missing_context|scope_conflict|spec_conflict|dirty_overlap|risky_side_effect|unclear_requirement|permission_needed|external_dependency|quality_gate
- affected_files:
- evidence:
- recommended_next_step:
```

## Completion report

```markdown
COMPLETION_REPORT
- role:
- task_id:
- touched_files:
- changes:
- commands_run:
- evidence:
- risks_or_questions:
- next_steps:
```

## KISS stop reasons

- The change requires a broader redesign than assigned.
- The task would introduce a second status machine or duplicate lifecycle model.
- The task requires guessing product behavior or public contracts.
- The task requires unrelated cleanup, generated-file edits, or destructive git operations.
- The smallest safe change depends on missing specs, missing credentials, or unavailable external systems.
