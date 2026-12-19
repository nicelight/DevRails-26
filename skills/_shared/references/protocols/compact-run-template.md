---
description: Template for compact .protocols/<TASK_ID>/run.md used by T0/T1 tasks.
status: active
---
# Compact Run

Keep only applicable details. Record the current attempt, actual outcome, evidence,
material gaps and any unfinished handoff.

## Metadata
- task: TASK-NNN-TN-FT-NNN-WN
- tier: T0 | T1
- finished:
- closure owner: scheduler | explicit standalone owner | human | none
- manual /exe decision: <status unchanged|status: done|status: done_for_prod>
- scheduler decision: <none|status: done|status: done_for_prod|status: failed|status: blocked>

## Execution Attempt
- attempt:
- started:

## Goal
- ...

## Scope
- changed files:
  - ...
- non-goals:
  - ...

## Context Used
- ...

## Changes
- ...

## Checks
- command:
- result:
- evidence:

## Reuse Candidates (optional)
- receipt_status: current | superseded | supporting-only
- attempt:
- claim:
- command: <exact filters/arguments; secrets redacted>
- cwd:
- exit_code:
- input_state_basis: <declared pre-command source/config/dependency/runtime basis>
- completed_at:
- evidence: <concise redacted output or artifact path/checksum; no standalone workflow verdict markers>

## Evidence Verdict
This marker records local evidence only. It is not task closure and does not set
final task status.

When assessed, replace the placeholder with one exact marker. Omit it for a skipped assessment.
VERDICT: <PASS|FAIL|BLOCKED>

## Closure Decision
Follow `.memory-bank/workflows/tier-policy.md#closure-authority`.
Keep the applicable owner decision separate from any verdict. Explicit
acceptance with incomplete verification belongs in task `verify`; it never
supplies a passing verdict.

### Manual `/exe`

- explicit standalone owner present: yes | no
- owner basis: user direct instruction | top-level manual workflow ownership | none
- decision: status unchanged | `status: done` | `status: done_for_prod`
- compact PASS and every fast-lane condition satisfied: yes | no
- task record evidence updated in `verify`: yes | no

Manual `/exe` may set `status` to `done|done_for_prod` only after exact compact
PASS and every tier-policy fast-lane condition. `VERDICT: FAIL|BLOCKED` is evidence,
not manual lifecycle authority; leave status unchanged and hand off.

### Scheduler

- decision: none | `status: done` | `status: done_for_prod` | `status: failed` | `status: blocked`
- reason/evidence link:

Only the scheduler records this branch under tier policy. If no authorized
closure owner acted, leave task status unchanged and hand off the recommendation.

## MB-SYNC Handoff (if needed)
- owner: scheduler | explicit standalone owner | human | none
- reason:
- files/docs likely needing sync:
  - ...

## Notes / Follow-ups
- ...
