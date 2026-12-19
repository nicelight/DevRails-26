---
description: Project Constitution — governing principles for AI-first development.
status: active
version: 1
project_principles: framework-default
ratified: null
last_updated: {{TODAY}}
---
# Project Constitution

## Purpose

This Constitution defines the non-negotiable principles that guide AI agents when planning, implementing, verifying, and synchronizing project work.

## Core Principles

### 0. Project Principles Status

Framework defaults apply until changed by accepted project policy. For
`project_principles: ratified|partial` record `ratified: YYYY-MM-DD`.
For unratified defaults, including an explicit interview skip (`skipped`),
keep `ratified: null`. Skipping an interview preserves accepted principles.

### I. AI-First Spec-Driven Development

Derive implementation from explicit product, requirements, features, design,
indexed tasks and applicable workflow rules. Do not invent scope. Apply
`.memory-bank/workflows/execute-loop.md#workflow-discretion`. General autonomy
never resolves a material architectural fork without a concrete prior decision.

### II. Memory Bank Is Durable Project Knowledge

Keep durable decisions, changed contracts, links and essential resume state
current at their owners. Chat is temporary. Avoid copying operational logs into
`.memory-bank/`.

### III. Schema-Backed Task Execution

Tasks MUST use the current schema-backed JSON task record model. If the framework uses `tier: T0|T1|T2|T3`, agents MUST route execution and verification through that tier model.

### IV. Minimal Verifiable Change

Prefer the smallest change that satisfies the task and a proportionate check.

### V. Evidence Before Done

Close only achieved work with sufficient factual support. For outstanding
material verification gaps, closure needs explicit operator acceptance of
the result and residual risk under
`.memory-bank/workflows/tier-policy.md#closure-authority`. Report incomplete
verification honestly. Skipping a check grants no acceptance or pass.

### VI. No Legacy Fallback and No Speculation

Do not rely on deprecated task formats or obsolete risk models. Keep material
unresolved choices visible as blockers. Distinguish assumptions from facts.

### VII. Context Discipline

Agents SHOULD read the smallest sufficient context for the task. Higher-tier or cross-cutting tasks MUST read relevant normative docs such as invariants, contracts, states, testing, and workflow policies.

### VIII. Synchronization

Record authoritative task state immediately. Reconcile affected relationships
when needed under `.memory-bank/workflows/mb-sync.md`. Unchanged knowledge
or navigation needs no rewrite.

## Governance

- Constitution has precedence over workflow habits and generated plans.
- MBB, spec-index, spec-backbone, invariants, contracts, states, testing, and workflow docs refine this Constitution; they must not contradict it.
- Amendments must include rationale and update affected docs if needed.
- Constitution should stay short. Put concrete project rules into `invariants.md`, `contracts/*`, `states/*`, or workflow policy docs.

**Version**: 1 | **Ratified**: not ratified | **Last updated**: {{TODAY}}
