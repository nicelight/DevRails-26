/**
 * Owns protocol evidence, terminal closure, RED/T3 gates, and brownfield compatibility.
 * Does not own task planning, Foundation, acceptance coverage, or reporting.
 * Preserve terminal gap suppression and aggregate finding order exactly.
 */

import { isPlainObject, normalizeRel } from './readers.mjs';

const TASK_INDEX_REL = '.memory-bank/tasks/index.json';
const COMPACT_TIERS = new Set(['T0', 'T1']);
const DONE_STATUSES = new Set(['done', 'done_for_prod']);
const TERMINAL_STATUSES = new Set(['done', 'failed']);
const LEGACY_TERMINAL_GAP_CODES = new Set([
  'TASK_DONE_EVIDENCE_MISSING',
  'TASK_RED_VERIFY_EVIDENCE_MISSING',
  'TASK_RED_VERIFY_VERDICT_MISSING',
]);
const FULL_PROTOCOL_TIERS = new Set(['T2', 'T3']);
const FULL_PROTOCOL_STATUSES = new Set(['in_progress', 'done', 'done_for_prod', 'failed']);
const FULL_PROTOCOL_FILES = ['context.md', 'plan.md', 'progress.md', 'verification.md', 'handoff.md'];
const EVIDENCE_WORD_RE = /\b(evidence|result|fail|failed|error|output|log|artifact|report)\b/i;
const FAIL_EVIDENCE_RE = /\bverdict\s*:?\s*fail(?:ed)?\b|\bfail(?:ed)?\b|\berror\b/i;
const PATH_MARKER_RE =
  /(?:^|[\s"`'])(?:\.{1,2}\/|\/|[A-Za-z]:\\)[^\s"`']+|\b[A-Za-z0-9_.-]+\/[A-Za-z0-9_.\/-]+\b|\b[\w.-]+\.(?:md|txt|log|json|xml|html|htm|png|jpg|jpeg|webm|mp4)\b/i;

// Examples, quoted output and the three choices printed by old compact templates
// are not standalone verdicts. Preserve ordering within a retained attempt log.
function evidenceText(text) {
  return text.replace(/\r\n/g, '\n')
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\1[ \t]*$|(?![\s\S]))/gm, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^#{1,6} (?:Examples?|History|Historical decisions|Templates?)[ \t]*$[\s\S]*?(?=^#{1,6} |(?![\s\S]))/gim, '')
    .replace(/^VERDICT: PASS\nVERDICT: FAIL\nVERDICT: BLOCKED$/gm, '');
}

function lastVerdict(text, semantic = false) {
  const marker = semantic
    ? /^ {0,3}SEMANTIC_VERDICT: (semantic-pass|semantic-fail|semantic-concern)[ \t]*$/gim
    : /^ {0,3}VERDICT: (PASS|FAIL|BLOCKED|NEEDS-CLARIFICATION)[ \t]*$/gim;
  let verdict;
  for (const [, value] of text.matchAll(marker)) verdict = value.toLowerCase();
  return verdict;
}

export function createTerminalCompatibilityChecks(context) {
  const ROOT = context.root;
  const { options, addFinding } = context;
  const {
    absolute,
    basename,
    isFile,
    joinRelative,
    listFiles,
    readText,
    relativeFromRoot,
  } = context.readers;
  const legacyTerminalGaps = new Map();

  function hasOperatorAcceptance(task) {
    if (!DONE_STATUSES.has(task.status) || !Array.isArray(task.verify)) return false;
    const entry = task.verify.at(-1);
    const concrete = (value) => typeof value === 'string' && value.trim().length > 0
      && !/^(?:tbd|todo|none|n\/a|not[_ -]?applicable|skip(?:ped)?|\.{3}|<[^>]+>|\{\{[^}]+\}\})$/i.test(value.trim());
    const filled = (items) => Array.isArray(items) && items.length > 0 && items.every(concrete);
    return isPlainObject(entry) && concrete(entry.operator_acceptance)
      && filled(entry.unverified) && filled(entry.accepted_residual_risk);
  }

  function readVerdict(file, semantic = false) {
    try {
      return lastVerdict(evidenceText(readText(file)), semantic);
    } catch {
      return undefined;
    }
  }

  function verificationEntries(value) {
    if (typeof value === 'string') {
      // Card summaries may append the reason to a failure. Never infer PASS from prose.
      return evidenceText(value).replace(/^(VERDICT: FAIL|SEMANTIC_VERDICT: semantic-fail)(?=[ \t:]).*$/gim, '$1');
    }
    if (Array.isArray(value)) return value.map(verificationEntries).join('\n');
    if (!isPlainObject(value)) return '';
    return Object.entries(value).map(([key, child]) =>
      (hasNonEmptyEvidenceValue(child) ? key + '\n' : '') + verificationEntries(child)
    ).join('\n');
  }

  function currentResults({ id, task }) {
    const entries = verificationEntries(task.verify);
    const compact = COMPACT_TIERS.has(task.tier);
    const protocol = absolute('.protocols', id, compact ? 'run.md' : 'verification.md');
    const functional = [lastVerdict(entries), readVerdict(protocol)].filter(Boolean);
    const redFiles = redVerificationFiles(id);
    const redProtocol = absolute('.protocols', id, 'red-verification.md');
    const redReport = absolute('.tasks', id, `${id}-S-RED-VERIFY-final-report-docs-01.md`);
    const semantic = [readVerdict(redProtocol, true), readVerdict(redReport, true)].filter(Boolean);

    // Fall back to historical evidence only without a current verdict.
    if (!semantic.length) semantic.push(...artifactVerdicts(redFiles, true));
    if (!compact && !functional.length) functional.push(...artifactVerdicts(statusEvidenceFiles(id)));
    const cardSemantic = lastVerdict(entries, true);
    if (cardSemantic && cardSemantic !== 'semantic-pass') semantic.push(cardSemantic);
    return { functional, semantic, redFiles };
  }

  function artifactVerdicts(files, semantic = false) {
    return files.filter((file) => !file.endsWith('.log'))
      .map((file) => readVerdict(file, semantic)).filter(Boolean);
  }

  function checkTerminalProtocol(record) {
    const { task, id, rel } = record;
    const results = DONE_STATUSES.has(task.status) ? currentResults(record) : null;
    if (results && hasOperatorAcceptance(task) && !results.functional.includes('fail')
      && !results.semantic.includes('semantic-fail')) {
      addFinding('warning', 'TASK_OPERATOR_ACCEPTANCE',
        `${id}: operator accepted the result with incomplete verification and residual risk.`,
        { path: rel, task_id: id });
      return true;
    }
    checkFullProtocolTask(record, results);
    checkCompactDoneProtocol(record, results);
    checkTerminalEvidence(record);
    return false;
  }

  function checkFullProtocolTask(record, results) {
    const { id, rel, task } = record;
    if (!FULL_PROTOCOL_TIERS.has(task.tier)) return;
    if (!FULL_PROTOCOL_STATUSES.has(task.status)) return;
  
    const severity = options.strict ? 'error' : 'warning';
    const missing = missingFullProtocolFiles(id);
    if (missing.length) {
      addFinding(severity, 'TASK_FULL_PROTOCOL_MISSING', `${rel}: ${task.tier} ${task.status} task is missing full protocol files.`, {
        path: rel,
        task_id: id,
        details: {
          missing: missing.map((file) => normalizeRel(joinRelative('.protocols', id, file))),
        },
        suggested_fix: `Create .protocols/${id}/ with context.md, plan.md, progress.md, verification.md, and handoff.md.`,
      });
    }
  
    if (hasCompactOnlyProtocol(id)) {
      addFinding(severity, 'TASK_COMPACT_ONLY_PROTOCOL', `${rel}: ${task.tier} ${task.status} task uses compact-only protocol.`, {
        path: rel,
        task_id: id,
        suggested_fix: `Replace compact .protocols/${id}/run.md-only state with the full protocol file set.`,
      });
    }
  
    if (task.status === 'in_progress') return;
  
    const verified = results
      ? results.functional.length && results.functional.every((verdict) => verdict === 'pass')
      : FAIL_EVIDENCE_RE.test(verificationEntries(task.verify)) || hasFailureEvidence(id);
    if (!verified) {
      const code = DONE_STATUSES.has(task.status) ? 'TASK_DONE_EVIDENCE_MISSING' : 'TASK_FAILED_EVIDENCE_MISSING';
      const expected = DONE_STATUSES.has(task.status) ? 'PASS' : 'FAIL/error';
      addTerminalClosureFinding(record, results?.functional.includes('fail'), severity, code, `${rel}: ${task.tier} ${task.status} task has no ${expected} verification evidence/verdict.`, {
        path: rel,
        task_id: id,
        suggested_fix: `Record ${expected} evidence in task.verify, .protocols/${id}/, or .tasks/${id}/.`,
      });
    }
  
    if (results && (task.tier === 'T3' || results.semantic.includes('semantic-fail'))) {
      const { redFiles, semantic } = results;
      if (!redFiles.length) {
        addTerminalClosureFinding(record, semantic.includes('semantic-fail'), severity, 'TASK_RED_VERIFY_EVIDENCE_MISSING', `${rel}: ${task.tier} ${task.status} task has no red-verify evidence.`, {
          path: rel,
          task_id: id,
          suggested_fix: `Record red-verify evidence in .protocols/${id}/red-verification.md or .tasks/${id}/.`,
        });
      } else if (
        (!semantic.length || semantic.some((verdict) => verdict !== 'semantic-pass'))
        && !hasOwnerAcceptedSemanticFindings(task)
      ) {
        addTerminalClosureFinding(
          record,
          semantic.includes('semantic-fail'),
          severity,
          'TASK_RED_VERIFY_VERDICT_MISSING',
          `${rel}: ${task.tier} ${task.status} task has no closure-eligible red-verify semantic verdict.`,
          {
            path: rel,
            task_id: id,
            details: { files: redFiles.map((file) => normalizeRel(relativeFromRoot(file))) },
            suggested_fix: `Record SEMANTIC_VERDICT: semantic-pass in .protocols/${id}/red-verification.md or a red-verify artifact.`,
          }
        );
      }
  
    }
  }
  
  function checkCompactDoneProtocol(record, results) {
    const { id, rel, task } = record;
    if (!DONE_STATUSES.has(task.status) || !COMPACT_TIERS.has(task.tier)) return;
  
    const runRel = normalizeRel(joinRelative('.protocols', id, 'run.md'));
    const runAbs = absolute(runRel);
    if (!isFile(runAbs)) {
      const severity = options.strict || task.tier === 'T1' ? 'error' : 'warning';
      addFinding(severity, 'TASK_COMPACT_RUN_MISSING', `${rel}: ${task.tier} ${task.status} task is missing compact ${runRel}.`, {
        path: rel,
        task_id: id,
        details: { expected: runRel },
        suggested_fix: `Create ${runRel} with checks, evidence, and VERDICT: PASS.`,
      });
      return;
    }
  
    let text = '';
    try {
      text = readText(runAbs).replace(/\r\n/g, '\n');
    } catch (err) {
      addFinding('error', 'TASK_COMPACT_RUN_UNREADABLE', `${runRel} could not be read: ${err.message}`, {
        path: runRel,
        task_id: id,
      });
      return;
    }
  
    const hasCompactPassVerdict = lastVerdict(evidenceText(text)) === 'pass'
      && results.functional.every((verdict) => verdict === 'pass')
      && !results.semantic.includes('semantic-fail');

    if (options.strict && !hasCompactPassVerdict) {
      addFinding('error', 'TASK_COMPACT_VERDICT_MISSING', `${runRel}: strict mode requires VERDICT: PASS for a ${task.status} ${task.tier} task.`, {
        path: runRel,
        task_id: id,
        suggested_fix: 'Record a clear VERDICT: PASS after verification succeeds.',
      });
    }
  
    if (!hasCompactPassVerdict && !hasEvidenceContent(text) && !hasTaskEvidence(task)) {
      const severity = options.strict ? 'error' : 'warning';
      addFinding(severity, 'TASK_COMPACT_EVIDENCE_MISSING', `${runRel}: compact protocol has no concrete evidence marker.`, {
        path: runRel,
        task_id: id,
        suggested_fix: 'Record command output, artifact/log path, or a short result summary in the compact run.',
      });
    }
  }
  
  function checkTerminalEvidence(record) {
    const { id, rel, task } = record;
    if (!DONE_STATUSES.has(task.status) && task.status !== 'failed') return;
    if (DONE_STATUSES.has(task.status) && COMPACT_TIERS.has(task.tier)) return;
    if (FULL_PROTOCOL_TIERS.has(task.tier)) return;
  
    if (hasTaskEvidence(task) || hasProtocolOrArtifactEvidence(id)) return;
  
    const code = DONE_STATUSES.has(task.status) ? 'TASK_DONE_EVIDENCE_MISSING' : 'TASK_FAILED_EVIDENCE_MISSING';
    const expected = DONE_STATUSES.has(task.status) ? 'pass/result/verdict evidence' : 'failure/error/verdict evidence';
    const severity = options.strict ? 'error' : 'warning';
    addFinding(severity, code, `${rel}: ${task.status} task has no minimal ${expected}.`, {
      path: rel,
      task_id: id,
      suggested_fix: 'Record verification evidence in task.verify, .protocols/<TASK_ID>/run.md, or task artifacts.',
    });
  }
  
  function checkFailedTaskClosure(records) {
    const failedRecords = records.filter((record) => record.task.status === 'failed');
    if (!failedRecords.length) return;
  
    for (const failed of failedRecords) {
      if (hasBugDocMentioningTask(failed.id) || hasFollowUpReferencingTask(records, failed.id)) continue;
  
      const severity = options.strict ? 'error' : 'warning';
      addFinding(
        severity,
        'FAILED_BUG_OR_FOLLOWUP_MISSING',
        `${failed.rel}: failed task has no bug doc mentioning ${failed.id} and no follow-up task depending on or referencing it.`,
        {
          path: failed.rel,
          task_id: failed.id,
          suggested_fix: `Create a .memory-bank/bugs/ bug note mentioning ${failed.id} or add an indexed follow-up task that references it.`,
        }
      );
    }
  }
  
  function isLegacyTerminalRecord(record) {
    const task = record?.task;
    return Boolean(
      task
      && TERMINAL_STATUSES.has(task.status)
      && isPlainObject(task.runtime_context)
      && Object.prototype.hasOwnProperty.call(task.runtime_context, 'allowed_write_scope')
    );
  }
  
  function addTerminalClosureFinding(record, failed, severity, code, message, extra = {}) {
    if (failed || !isLegacyTerminalRecord(record) || !LEGACY_TERMINAL_GAP_CODES.has(code)) {
      addFinding(severity, code, message, extra);
      return;
    }

    const gaps = legacyTerminalGaps.get(record.id) ?? new Set();
    gaps.add(code);
    legacyTerminalGaps.set(record.id, gaps);
  }
  
  function addLegacyTerminalCompatibilitySummary(records) {
    const legacyRecords = records.filter((record) => isLegacyTerminalRecord(record));
    if (!legacyRecords.length) return;
  
    const gapTypeCounts = {};
    for (const gaps of legacyTerminalGaps.values()) {
      for (const code of gaps) {
        gapTypeCounts[code] = (gapTypeCounts[code] ?? 0) + 1;
      }
    }
  
    addFinding(
      'info',
      'TASK_LEGACY_TERMINAL_COMPATIBILITY',
      `Accepted ${legacyRecords.length} legacy terminal task records; preserved historical closure gaps for ${legacyTerminalGaps.size} records without treating them as new acceptance evidence.`,
      {
        path: TASK_INDEX_REL,
        details: {
          legacy_terminal_records: legacyRecords.length,
          records_with_preserved_gaps: legacyTerminalGaps.size,
          gap_types: gapTypeCounts,
        },
      }
    );
  }
  
  function hasTaskEvidence(task) {
    if (!Array.isArray(task.verify)) return false;
    return task.verify.some((entry) => hasEvidenceMarker(entry));
  }
  
  function hasEvidenceContent(text) {
    const normalized = String(text ?? '').replace(/\r\n/g, '\n');
    if (PATH_MARKER_RE.test(normalized)) return true;
  
    return normalized.split('\n').some((rawLine) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || /\bverdict\s*:/i.test(line)) return false;
      if (/^(?:[-*]\s*)?(?:evidence|checks?|result|output|log|artifact|report)\s*:\s*(?!n\/a\b|none\b|tbd\b|todo\b|\.{3}$).+/i.test(line)) {
        return true;
      }
      return /\b(fail(?:ed)?|error|output|log|artifact|report|result)\b/i.test(line);
    });
  }
  
  function hasEvidenceMarker(value) {
    if (typeof value === 'string') {
      return EVIDENCE_WORD_RE.test(value) || PATH_MARKER_RE.test(value);
    }
    if (Array.isArray(value)) {
      return value.some((item) => hasEvidenceMarker(item));
    }
    if (!value || typeof value !== 'object') {
      return false;
    }
    return Object.entries(value).some(([key, child]) => {
      return EVIDENCE_WORD_RE.test(key) || hasEvidenceMarker(child);
    });
  }
  
  function hasNonEmptyEvidenceValue(value) {
    if (Array.isArray(value)) return value.some((item) => hasNonEmptyEvidenceValue(item));
    if (value && typeof value === 'object') return Object.values(value).some((item) => hasNonEmptyEvidenceValue(item));
    return String(value ?? '').trim().length > 0;
  }

  function missingFullProtocolFiles(id) {
    return FULL_PROTOCOL_FILES.filter((file) => !isFile(absolute('.protocols', id, file)));
  }
  
  function hasCompactOnlyProtocol(id) {
    const runAbs = absolute('.protocols', id, 'run.md');
    if (!isFile(runAbs)) return false;
    return missingFullProtocolFiles(id).length > 0;
  }
  
  function redVerificationFiles(id) {
    const protocolFile = absolute('.protocols', id, 'red-verification.md');
    const files = isFile(protocolFile) ? [protocolFile] : [];
    return [
      ...files,
      ...listFiles(absolute('.tasks', id)).filter((file) => isRedVerificationFile(file)),
    ];
  }
  
  function hasOwnerAcceptedSemanticFindings(task) {
    const entry = Array.isArray(task.verify) && task.verify.at(-1);
    return Boolean(entry
      && entry.stage === 'owner_lifecycle_closure'
      && entry.mode === 'manual_explicit_owner'
      && entry.decision === 'done'
      && typeof entry.gate_summary?.red_verification === 'string'
      && entry.gate_summary.red_verification.startsWith('OWNER-ACCEPTED')
      && Array.isArray(entry.accepted_evidence)
      && entry.accepted_evidence.length > 0
      && Array.isArray(entry.accepted_residual_risk)
      && entry.accepted_residual_risk.length > 0);
  }
  
  function isRedVerificationFile(file) {
    return /red/i.test(basename(file));
  }
  
  function hasBugDocMentioningTask(taskId) {
    const bugDir = absolute('.memory-bank', 'bugs');
    return listFiles(bugDir)
      .filter((file) => /\.md$/i.test(file))
      .some((file) => {
        try {
          return readText(file).includes(taskId);
        } catch {
          return false;
        }
      });
  }
  
  function hasFollowUpReferencingTask(records, taskId) {
    return records.some((record) => {
      if (record.id === taskId) return false;
      if (Array.isArray(record.task.depends_on) && record.task.depends_on.includes(taskId)) return true;
      return taskReferencesId(record.task, taskId);
    });
  }
  
  function taskReferencesId(value, taskId) {
    if (typeof value === 'string') return value.includes(taskId);
    if (Array.isArray(value)) return value.some((item) => taskReferencesId(item, taskId));
    if (!value || typeof value !== 'object') return false;
    return Object.entries(value).some(([key, child]) => key.includes(taskId) || taskReferencesId(child, taskId));
  }
  
  function hasProtocolOrArtifactEvidence(taskId) {
    const files = [
      ...listFiles(absolute('.protocols', taskId)).filter((file) => /\.(md|txt|log|json)$/i.test(file)),
      ...listFiles(absolute('.tasks', taskId)).filter((file) => /\.(md|txt|log|json)$/i.test(file)),
    ];
  
    if (!files.length) return false;
  
    return files.some((file) => {
      try {
        const text = readText(file);
        return FAIL_EVIDENCE_RE.test(text) || EVIDENCE_WORD_RE.test(text) || PATH_MARKER_RE.test(text);
      } catch {
        return false;
      }
    });
  }
  
  function statusEvidenceFiles(taskId) {
    return [
      ...listFiles(absolute('.protocols', taskId)).filter((file) => /\.(md|txt|log|json)$/i.test(file)),
      ...listFiles(absolute('.tasks', taskId)).filter((file) => /\.(md|txt|log|json)$/i.test(file)),
    ].filter((file) => !isRedVerificationFile(file));
  }

  function hasFailureEvidence(taskId) {
    return statusEvidenceFiles(taskId).some((file) => {
      try {
        return FAIL_EVIDENCE_RE.test(readText(file));
      } catch {
        return false;
      }
    });
  }

  return {
    addLegacyTerminalCompatibilitySummary,
    checkFailedTaskClosure,
    checkTerminalProtocol,
    evidenceText,
    lastVerdict,
  };
}
