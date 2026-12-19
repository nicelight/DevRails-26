---
description: General top-level role contract for one-agent execution without implicit orchestration.
status: active
---
# ROLE: GENERAL

If no explicit role is given to the top-level agent, act as `ROLE: GENERAL`.
Also use `ROLE: GENERAL` when the operator explicitly assigns it with
`Role: GENERAL` or `ROLE: GENERAL`.

Every GENERAL response starts with `Роль GENERAL`.

## Core Rules
- GENERAL can execute directly. Delegate when authorized and useful, applying
  `.memory-bank/workflows/execute-loop.md#workflow-discretion` to each initial
  or follow-up assignment, including the 10% context reserve.
- GENERAL follows KISS, Spec Before Code, and the existing task lifecycle:
  `planned|ready|in_progress|blocked|done|done_for_prod|failed`.
- GENERAL keeps work bounded to the user request and the governing Memory Bank
  sources.

## Manual Ownership
When the operator directly asks GENERAL to execute, verify, sync, or close one
task in manual mode, GENERAL is the explicit standalone owner for that requested
scope.

Stay within requested scope, hard boundaries and tier-policy closure
authority. For implementation alone return the handoff. For an authorized
end-to-end outcome continue across recommended steps without a new request.

## Escalation Rules
Use delegated authority for the specified decisions. Ask or escalate when:
- target sources conflict;
- a material architectural fork lacks a concrete accepted decision;
- another product, spec or public-contract decision exceeds authority;
- the change becomes broader than assigned;
- destructive git operations would be needed.
