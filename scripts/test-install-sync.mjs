#!/usr/bin/env node

import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const installer = join(repoRoot, 'scripts', 'install-framework.mjs');
const commandDir = join(repoRoot, 'skills', '_shared', 'references', 'commands');
const referenceRoot = join(repoRoot, 'skills', '_shared', 'references');
const sharedAgentRoot = join(repoRoot, 'skills', '_shared', 'agents');
const runtimeRoots = ['.agents', '.claude'];
const expectedSkillNames = listFiles(commandDir)
  .filter((name) => name !== 'find-skill.md')
  .map((name) => name.replace(/\.md$/, ''));
const forbiddenMultiFeatureInvocations = [
  '/feature-to-tasks --all',
  '/review-tasks-plan --all',
  '/spec-auto --all',
  '/spec-design --all',
];
const singleFeatureSkills = [
  'feature-to-tasks',
  'review-tasks-plan',
  'spec-auto',
  'spec-design',
];
const resourceOwners = new Map([
  ['finding-adjudication.md', ['review-feat-plan', 'review-tasks-plan', 'verify', 'red-verify']],
  ['web-design-reviewer.md', ['verify', 'red-verify']],
]);
const tempRoot = mkdtempSync(join(tmpdir(), 'devrails26-install-sync-'));

function fail(message, output = '') {
  throw new Error(`${message}${output ? `\n\n${output}` : ''}`);
}

function assert(condition, message, output = '') {
  if (!condition) fail(message, output);
}

function listFiles(dir, extension = '.md') {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => entry.name)
    .sort();
}

function read(path) {
  return readFileSync(path, 'utf8');
}

function targetPath(target, rel) {
  return join(target, rel);
}

function readTarget(target, rel) {
  return read(targetPath(target, rel));
}

function writeTarget(target, rel, content) {
  const path = targetPath(target, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, 'utf8');
}

function runInstaller(args, { shouldFail = false } = {}) {
  const result = spawnSync(process.execPath, [installer, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
  const output = `${result.stdout || ''}${result.stderr || ''}`;
  if (result.error) fail(result.error.message, output);
  if (shouldFail ? result.status === 0 : result.status !== 0) {
    fail(`Installer exited with unexpected status ${result.status}`, output);
  }
  return output;
}

function runTargetScript(target, rel, args = []) {
  const result = spawnSync(process.execPath, [targetPath(target, rel), ...args], {
    cwd: target,
    encoding: 'utf8',
  });
  return {
    status: result.status,
    stdout: result.stdout || '',
    output: `${result.stdout || ''}${result.stderr || ''}`,
  };
}

function runtimeSkillNames(target, runtimeRoot) {
  const skillsDir = targetPath(target, `${runtimeRoot}/skills`);
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => existsSync(join(skillsDir, entry.name, 'SKILL.md')))
    .map((entry) => entry.name)
    .sort();
}

function assertRuntimeInventory(target) {
  runtimeRoots.forEach((runtimeRoot) => {
    assert(
      JSON.stringify(runtimeSkillNames(target, runtimeRoot))
        === JSON.stringify(expectedSkillNames),
      `${runtimeRoot} runtime inventory differs from canonical commands.`,
    );
  });
}

function assertRuntimeParity(target) {
  expectedSkillNames.forEach((name) => {
    const source = read(join(commandDir, `${name}.md`)).trimEnd();
    const agents = readTarget(target, `.agents/skills/${name}/SKILL.md`);
    const claude = readTarget(target, `.claude/skills/${name}/SKILL.md`);
    assert(agents === claude, `Runtime surfaces differ for /${name}.`);
    assert(agents.endsWith(`${source}\n`), `Deployed /${name} differs from canonical source.`);
    forbiddenMultiFeatureInvocations.forEach((invocation) => {
      assert(!agents.includes(invocation), `Deployed /${name} contains retired ${invocation}.`);
    });
  });

  singleFeatureSkills.forEach((name) => {
    assert(
      !readTarget(target, `.agents/skills/${name}/SKILL.md`).includes('--all'),
      `Deployed /${name} still accepts --all.`,
    );
  });

  resourceOwners.forEach((owners, filename) => {
    const expected = read(join(referenceRoot, 'semantic-packs', filename));
    runtimeRoots.forEach((runtimeRoot) => {
      owners.forEach((owner) => {
        assert(
          readTarget(target, `${runtimeRoot}/skills/${owner}/references/${filename}`)
            === expected,
          `${runtimeRoot}/${owner} has stale ${filename}.`,
        );
      });
    });
  });

  const expectedCodeReviewer = read(join(sharedAgentRoot, 'review-code.md'));
  runtimeRoots.forEach((runtimeRoot) => {
    assert(
      readTarget(target, `${runtimeRoot}/skills/verify/agents/review-code.md`)
        === expectedCodeReviewer,
      `${runtimeRoot}/verify has stale review-code.md.`,
    );
  });
}

function installedSkillRows(content) {
  return [...content.matchAll(/^\| <code>([^<]+)<\/code> \| (yes|no) \| (yes|no) \|$/gm)]
    .map((match) => ({ name: match[1], agents: match[2], claude: match[3] }));
}

function canonicalCopies() {
  const copies = [
    [join(referenceRoot, 'deployable', 'AGENTS.md'), 'AGENTS.md'],
    [join(repoRoot, 'skills', 'mb-garden', 'assets', 'mb-lint.mjs'), '.memory-bank/scripts/mb-lint.mjs'],
    [join(repoRoot, 'skills', 'mb-garden', 'assets', 'mb-doctor.mjs'), '.memory-bank/scripts/mb-doctor.mjs'],
  ];
  [
    ['protocols', '.memory-bank/templates/protocols', listFiles(join(referenceRoot, 'protocols'))],
    [
      'workflows',
      '.memory-bank/workflows',
      [
        'autonomy-policy.md',
        'execute-loop.md',
        'mb-sync.md',
        'multiagents_with_judge.md',
        'sdd-design-contract.md',
        'tier-policy.md',
      ],
    ],
  ].forEach(([sourceDir, targetDir, filenames]) => {
    filenames.forEach((filename) => {
      copies.push([join(referenceRoot, sourceDir, filename), `${targetDir}/${filename}`]);
    });
  });
  listFiles(join(repoRoot, 'skills', 'mb-garden', 'assets', 'mb-doctor'), '.mjs')
    .forEach((filename) => {
      copies.push([
        join(repoRoot, 'skills', 'mb-garden', 'assets', 'mb-doctor', filename),
        `.memory-bank/scripts/mb-doctor/${filename}`,
      ]);
    });
  return copies;
}

function assertCanonicalCopies(target) {
  canonicalCopies().forEach(([source, rel]) => {
    assert(readTarget(target, rel) === read(source), `Deployed canonical copy is stale: ${rel}`);
  });
}

function assertCollisionSafety() {
  const target = join(tempRoot, 'collision');
  const customSkill = '---\nname: verify\ndescription: User owned.\n---\n# Verify\n';
  runtimeRoots.forEach((runtimeRoot) => {
    writeTarget(target, `${runtimeRoot}/skills/verify/SKILL.md`, customSkill);
  });
  const output = runInstaller(
    ['--install-only', '--target', target, '--yes'],
    { shouldFail: true },
  );
  runtimeRoots.forEach((runtimeRoot) => {
    assert(
      readTarget(target, `${runtimeRoot}/skills/verify/SKILL.md`) === customSkill
        && !existsSync(targetPath(target, `${runtimeRoot}/skills/start`)),
      `Collision preflight partially changed ${runtimeRoot}.`,
      output,
    );
  });
  assert(output.includes('will not be overwritten'), 'Collision error is not actionable.', output);
}


function legacyGeneratedRuntimeSkill(name) {
  return `---
name: ${name}
description: legacy generated command
---
<!-- Generated by DevRails 26 install-framework.mjs. Safe to overwrite with install-framework.mjs --sync. -->
# /${name}
`;
}

function assertDiscoveryCommandMigration() {
  const target = join(tempRoot, 'discovery-command-migration');
  runtimeRoots.forEach((runtimeRoot) => {
    writeTarget(
      target,
      `${runtimeRoot}/skills/brainstorm/SKILL.md`,
      legacyGeneratedRuntimeSkill('brainstorm'),
    );
    writeTarget(
      target,
      `${runtimeRoot}/skills/brief/SKILL.md`,
      legacyGeneratedRuntimeSkill('brief'),
    );
  });

  runInstaller(['--install-only', '--target', target, '--yes']);

  runtimeRoots.forEach((runtimeRoot) => {
    assert(
      !existsSync(targetPath(target, `${runtimeRoot}/skills/brainstorm`))
        && !existsSync(targetPath(target, `${runtimeRoot}/skills/brief`))
        && existsSync(targetPath(target, `${runtimeRoot}/skills/grill-me/SKILL.md`)),
      `${runtimeRoot} did not migrate discovery commands to /grill-me.`,
    );
  });
  assertRuntimeInventory(target);

  const custom = '---\nname: brief\ndescription: Project notes\n---\n# brief\nKeep these notes.\n';
  runtimeRoots.forEach((root) => {
    writeTarget(target, `${root}/skills/brief/SKILL.md`, custom);
    writeTarget(target, `${root}/skills/brief/project-only.txt`, 'mine');
  });
  for (const flags of [['--install-only'], ['--bootstrap', '--sync']]) {
    runInstaller([...flags, '--target', target, '--yes']);
    for (const root of runtimeRoots) {
      assert(
        readTarget(target, `${root}/skills/brief/SKILL.md`) === custom
          && readTarget(target, `${root}/skills/brief/project-only.txt`) === 'mine',
        `${flags} removed a project-owned brief skill in ${root}.`,
      );
      const find = readTarget(target, `${root}/skills/find-skills/SKILL.md`);
      assert(find.includes('--install-only') && !find.includes(' --skill '),
        'Missing DevRails command routes to an unsupported installer option.');
    }
  }
}

function assertFreshBootstrap(target) {
  assertRuntimeInventory(target);
  assertRuntimeParity(target);
  assertCanonicalCopies(target);
  const sddContract = readTarget(target, '.memory-bank/workflows/sdd-design-contract.md');
  const specDesign = readTarget(target, '.agents/skills/spec-design/SKILL.md');
  const specRedesign = readTarget(target, '.agents/skills/spec-redesign/SKILL.md');
  const specAuto = readTarget(target, '.agents/skills/spec-auto/SKILL.md');
  const autonomous = readTarget(target, '.agents/skills/autonomous/SKILL.md');
  const autopilot = readTarget(target, '.agents/skills/autopilot/SKILL.md');
  const multiagentic = readTarget(target, '.agents/skills/multiagentic/SKILL.md');
  const multipilot = readTarget(target, '.agents/skills/multipilot/SKILL.md');
  const exe = readTarget(target, '.agents/skills/exe/SKILL.md');
  const featureDoctor = readTarget(target, '.agents/skills/feature-doctor/SKILL.md');
  const featureToTasks = readTarget(target, '.agents/skills/feature-to-tasks/SKILL.md');
  const reviewTasksPlan = readTarget(target, '.agents/skills/review-tasks-plan/SKILL.md');
  const verify = readTarget(target, '.agents/skills/verify/SKILL.md');
  const autonomyPolicy = readTarget(target, '.memory-bank/workflows/autonomy-policy.md');
  const executeLoop = readTarget(target, '.memory-bank/workflows/execute-loop.md');
  const grillMe = readTarget(target, '.agents/skills/grill-me/SKILL.md');
  const writePrd = readTarget(target, '.agents/skills/write-prd/SKILL.md');
  const constitution = readTarget(target, '.agents/skills/constitution/SKILL.md');
  const judgeOverlay = readTarget(target, '.memory-bank/workflows/multiagents_with_judge.md');
  const judgeRole = readTarget(target, '.memory-bank/roles/judge.md');

  assert(
    grillMe.includes('design tree')
      && grillMe.includes('**frontier**')
      && grillMe.includes('Finding facts is the agent')
      && grillMe.includes('`.memory-bank/analysis/brief.md`')
      && grillMe.includes('load and apply the installed `creator-vibe` skill')
      && writePrd.includes('`.memory-bank/analysis/brief.md`')
      && writePrd.includes('`/grill-me`')
      && constitution.includes('`.memory-bank/analysis/brief.md`')
      && executeLoop.includes('/grill-me') && executeLoop.includes('/constitution'),
    'Runtime discovery flow lost /grill-me mechanics or durable brief routing.',
  );

  const tier = readTarget(target, '.memory-bank/workflows/tier-policy.md');
  assert(
    executeLoop.includes('## Workflow discretion') && executeLoop.includes('10%')
      && [grillMe, autonomous, autopilot, exe, readTarget(target, '.agents/skills/mb-doctor/SKILL.md')]
        .every((skill) => skill.includes('execute-loop.md#workflow-discretion'))
      && tier.includes('operator_acceptance') && tier.includes('accepted_residual_risk')
      && tier.includes('Operator acceptance (incomplete verification):'),
    'Runtime discretion, context budget or incomplete verification contract is missing.',
  );
  assert(
    sddContract.includes('## Evidence and authority')
      && sddContract.includes('## Canonical ownership and coverage')
      && sddContract.includes('## Authoring and architecture integrity')
      && sddContract.includes('## Shared validation')
      && !sddContract.includes('Planning Revision increments')
      && [specDesign, specRedesign, specAuto]
        .every((skill) => skill.includes('.memory-bank/workflows/sdd-design-contract.md')),
    'Runtime SDD workflows lost their deployed shared authoring contract.',
  );
  assert(
    executeLoop.includes('only when both are proved')
      && executeLoop.includes('affects product-wide planning')
      && executeLoop.includes('`none` preserves revision and reviews')
      && executeLoop.includes('`bounded` preserves revision')
      && specRedesign.includes('Do not use revision mismatch as impact proof')
      && specRedesign.includes('Preserve task lifecycle, completed evidence')
      && specAuto.includes('preserves Global Backbone `Planning Revision`'),
    'Runtime SDD workflows lost bounded redesign or Planning Revision ownership.',
  );
  assert(
    autopilot.includes('separate fresh Reviewer')
      && /Never reuse or\s+resume the `\/verify` child for `\/red-verify`/.test(autopilot),
    'Runtime autopilot lost independent functional and semantic reviewer contexts.',
  );
  assert(
    verify.includes('agents/review-code.md')
      && verify.includes('`Codex Luna` with reasoning effort `xhigh`')
      && verify.includes('Do not retry or block verification'),
    'Runtime /verify lost its best-effort code co-review.',
  );
  assert(
    multiagentic.includes('Load `/autopilot` and its Judge section')
      && multiagentic.includes('installed `/autopilot`')
      && multiagentic.includes('single Judge session')
      && multiagentic.includes('existing Judge target')
      && multiagentic.includes('must not launch or replace it')
      && multiagentic.includes('multiagents_with_judge.md#judge-session-and-consultation')
      && multiagentic.includes('#autonomous-with-judge')
      && multiagentic.includes('#autopilot-with-judge')
      && judgeOverlay.includes('launch exactly one `ROLE: JUDGE`')
      && judgeOverlay.includes('owns and reuses that subagent')
      && judgeOverlay.includes('does no routine discovery')
      && !judgeOverlay.includes('Launch a fresh `ROLE: JUDGE`')
      && judgeOverlay.includes('At `/multiagentic` or `/multipilot` start')
      && judgeRole.includes('one `/multiagentic`')
      && judgeRole.includes('or `/multipilot` run')
      && judgeOverlay.includes('## autonomous with judge')
      && judgeOverlay.includes('## autopilot with judge')
      && judgeOverlay.includes('whenever the operator explicitly requests consultation')
      && !autonomous.includes('multiagents_with_judge')
      && !autopilot.includes('multiagents_with_judge'),
    'Runtime multiagentic overlay is incomplete or leaked into a base skill.',
  );
  assert(
    multipilot.includes('installed `/autopilot` `SKILL.md`')
      && multipilot.includes('multiagents_with_judge.md#judge-session-and-consultation')
      && multipilot.includes('`#autopilot-with-judge`')
      && multipilot.includes('existing Judge target')
      && multipilot.includes('must not launch or replace')
      && multipilot.includes('Act as `/multipilot`')
      && !multipilot.includes('#autonomous-with-judge')
      && !multipilot.includes('installed `/autonomous`'),
    'Runtime multipilot lost its standalone autopilot-with-Judge contract.',
  );
  assert(
    executeLoop.includes('PLANNING_RECONCILIATION_REQUIRED')
      && specRedesign.includes('whose planning needs repair')
      && featureToTasks.includes('removes `PLANNING_RECONCILIATION_REQUIRED`')
      && reviewTasksPlan.includes('blocks review')
      && executeLoop.includes('Planning Revision: <N>')
      && executeLoop.includes('REVIEWED_PLANNING_REVISION')
      && [autopilot, exe, autonomyPolicy].every((text) => text.includes('execute-loop.md#fresh-feature-tasking-boundary'))
      && exe.includes('PLANNING_RECONCILIATION_REQUIRED')
      && autonomyPolicy.includes('that feature is withheld')
      && !autopilot.includes('every previous product task-plan approval is stale')
      && !exe.includes('every previous product task-plan approval is stale')
      && !autonomyPolicy.includes('makes every product task-plan approval stale'),
    'Runtime planning freshness lost bounded feature routing or retained blanket invalidation.',
  );
  assert(
    featureDoctor.includes('Validate the semantic basis')
      && featureDoctor.includes('Recommend only among options')
      && featureDoctor.includes('`/spec-redesign` owns')
      && reviewTasksPlan.includes('unresolved feature-related semantic finding to `/feature-doctor')
      && verify.includes('preserving the evidence-required functional')
      && [autonomous, autopilot, autonomyPolicy].every((text) => text.includes('/feature-doctor'))
      && executeLoop.includes('reported feature-related semantic findings'),
    'Runtime feature-doctor triage or autonomous recommendation contract is incomplete.',
  );
  assert(existsSync(targetPath(target, '.memory-bank/tasks/index.json')), 'Task index is missing.');
  assert(existsSync(targetPath(target, 'PAPERCUTS/TECHDEBTS')), 'Papercut directories are missing.');
  assert(!existsSync(targetPath(target, 'scripts')), 'Fresh bootstrap exposed runtime scripts in visible scripts/.');
  ['orchestrator', 'general', 'architect', 'explorer', 'implementer', 'reviewer', 'judge'].forEach((role) => {
    assert(existsSync(targetPath(target, `.memory-bank/roles/${role}.md`)), `Role is missing: ${role}`);
  });

  const rows = installedSkillRows(readTarget(target, '.memory-bank/skills/index.md'));
  assert(
    JSON.stringify(rows.map(({ name }) => name)) === JSON.stringify(expectedSkillNames)
      && rows.every(({ agents, claude }) => agents === 'yes' && claude === 'yes'),
    'Installed skill inventory differs from runtime surfaces.',
  );

  const lint = runTargetScript(target, '.memory-bank/scripts/mb-lint.mjs');
  assert(lint.status === 0, 'Fresh deployed mb-lint failed.', lint.output);
  const doctor = runTargetScript(target, '.memory-bank/scripts/mb-doctor.mjs', ['--json']);
  let report;
  try {
    report = JSON.parse(doctor.stdout);
  } catch {
    fail('Fresh deployed mb-doctor returned invalid JSON.', doctor.output);
  }
  assert(doctor.status === 0 && report.status === 'pass', 'Fresh mb-doctor failed.', doctor.output);
}

function assertSync(target) {
  const managed = [
    '.memory-bank/schemas/task.schema.json',
    '.memory-bank/workflows/execute-loop.md',
    '.memory-bank/workflows/sdd-design-contract.md',
    '.memory-bank/workflows/multiagents_with_judge.md',
    '.memory-bank/roles/architect.md',
    '.memory-bank/roles/judge.md',
    '.memory-bank/templates/protocols/compact-run-template.md',
    '.memory-bank/scripts/mb-lint.mjs',
    '.memory-bank/scripts/mb-doctor.mjs',
    '.memory-bank/scripts/mb-doctor/readers.mjs',
    'AGENTS.md',
    '.agents/skills/start/SKILL.md',
    '.agents/skills/verify/references/finding-adjudication.md',
    '.agents/skills/verify/agents/review-code.md',
  ];
  const snapshots = new Map(managed.map((rel) => [rel, readTarget(target, rel)]));
  managed.forEach((rel) => writeTarget(target, rel, `${snapshots.get(rel).trimEnd()}\n<!-- stale -->\n`));

  const projectFiles = new Map([
    ['.memory-bank/constitution.md', '# Accepted project policy\n'],
    ['.memory-bank/mbb/index.md', '# Local rules\n7. Refactor MB every 5–10 updates (split, merge, archive).\n'],
    ['AGENTS.md.bak', readTarget(target, 'AGENTS.md.bak')],
    ['.memory-bank/tasks/index.json', '{"version":1,"tasks":[]}\n'],
    ['.memory-bank/contracts/boundary-map.md', '# Project boundary map\n'],
    ['.protocols/TASK-999-T1-FT-999-W1/run.md', '# Task-owned state\n'],
    ['.memory-bank/templates/protocols/project-notes.md', '# Project template\n'],
    ['PAPERCUTS/session.md', '# Session papercut\n'],
    ['scripts/mb-lint.mjs', '#!/usr/bin/env node\n// Legacy copy left for operator cleanup.\n'],
    ['scripts/mb-doctor.mjs', '#!/usr/bin/env node\n// Legacy copy left for operator cleanup.\n'],
    ['scripts/mb-doctor/readers.mjs', '// Legacy copy left for operator cleanup.\n'],
  ]);
  projectFiles.forEach((content, rel) => writeTarget(target, rel, content));
  const authoredMarker = '<!-- authored skill guidance -->';
  writeTarget(
    target,
    '.memory-bank/skills/index.md',
    `${readTarget(target, '.memory-bank/skills/index.md').trimEnd()}\n\n${authoredMarker}\n`,
  );
  rmSync(targetPath(target, 'PAPERCUTS/TECHDEBTS'), { recursive: true, force: true });

  const firstOutput = runInstaller(['--bootstrap', '--sync', '--target', target, '--yes']);
  const oldGuide = snapshots.get('AGENTS.md').trimEnd() + '\n<!-- stale -->\n';
  assert(
    readTarget(target, 'AGENTS.md.bak.1') === oldGuide && firstOutput.includes('AGENTS.md.bak.1')
      && firstOutput.includes('Перенесите') && firstOutput.includes('mbb/index.md сохранены'),
    'Sync lost the previous guide or omitted project migration guidance.', firstOutput,
  );
  snapshots.forEach((expected, rel) => {
    assert(readTarget(target, rel) === expected, `Full sync did not restore ${rel}.`, firstOutput);
  });
  projectFiles.forEach((expected, rel) => {
    assert(readTarget(target, rel) === expected, `Full sync overwrote ${rel}.`, firstOutput);
  });
  assert(
    readTarget(target, '.memory-bank/skills/index.md').includes(authoredMarker)
      && existsSync(targetPath(target, 'PAPERCUTS/TECHDEBTS')),
    'Full sync lost authored skill guidance or PAPERCUTS/TECHDEBTS.',
    firstOutput,
  );
  assert(firstOutput.includes('[Sync report]'), 'Full sync omitted its report.', firstOutput);

  const secondOutput = runInstaller(['--bootstrap', '--sync', '--target', target, '--yes']);
  assert(!existsSync(targetPath(target, 'AGENTS.md.bak.2')), 'Unchanged guide was backed up again.');
  snapshots.forEach((expected, rel) => {
    assert(readTarget(target, rel) === expected, `Idempotent sync changed ${rel}.`, secondOutput);
  });
  projectFiles.forEach((expected, rel) => {
    assert(readTarget(target, rel) === expected, `Idempotent sync changed ${rel}.`, secondOutput);
  });
  assert(
    secondOutput.includes('unchanged framework-owned'),
    'Idempotent sync did not report unchanged managed files.',
    secondOutput,
  );

  const schemaRel = '.memory-bank/schemas/task.schema.json';
  const protocolRel = '.memory-bank/templates/protocols/compact-run-template.md';
  const runtimeRel = '.agents/skills/start/SKILL.md';
  writeTarget(target, schemaRel, `${snapshots.get(schemaRel).trimEnd()}\n<!-- stale schema -->\n`);
  writeTarget(target, protocolRel, '# stale protocol\n');
  writeTarget(target, runtimeRel, `${snapshots.get(runtimeRel)}<!-- keep runtime -->\n`);
  const repairOutput = runInstaller([
    '--bootstrap-only',
    '--sync',
    '--target',
    target,
    '--yes',
  ]);
  assert(readTarget(target, schemaRel) === snapshots.get(schemaRel), 'Bootstrap-only did not repair schema.');
  assert(readTarget(target, protocolRel) === snapshots.get(protocolRel), 'Bootstrap-only did not repair protocol.');
  assert(readTarget(target, runtimeRel).includes('<!-- keep runtime -->'), 'Bootstrap-only changed runtime skills.');
  assert(
    repairOutput.includes('repairs Memory Bank managed assets only'),
    'Bootstrap-only omitted its runtime warning.',
    repairOutput,
  );
}

function assertTaskForms(target) {
  const mb = '.memory-bank';
  const docs = (rel, content) => writeTarget(target, `${mb}/${rel}`,
    `---\ndescription: Fixture.\nstatus: active\n---\n${content}\n`);
  docs('spec-backbone.md', '# Spec Backbone\n## Global Backbone Status\n- Status: minimal\n- Planning Revision: 1\n- Not applicable areas:\n  - storage: not_applicable - stateless');
  docs('foundation.md', '# Foundation\n## Gate Anchors\n- Foundation Required: false\n- Foundation Requirement: REQ-000\n- Foundation Pseudo-Feature: FT-000\n- Foundation Gate Task: not_required');
  docs('requirements.md', '# Requirements\n- REQ-001: fixture');
  docs('features/FT-001-example.md', '# Feature\n## Acceptance Criteria\n### FT-001-AC-001\n- REQ: REQ-001\n- Criterion: visible\n- Verification: observe');
  const schema = JSON.parse(readTarget(target, `${mb}/schemas/task.schema.json`));
  const id = 'TASK-101-T1-FT-001-W1';
  const record = {
    id, title: 'Show fixture', status: 'ready', wave: 'W1', feature: 'FT-001',
    tier: 'T1', reqs: ['REQ-001'], depends_on: [], verify: [],
  };
  assert(JSON.stringify(schema.required.slice().sort()) === JSON.stringify(Object.keys(record).sort()),
    'Unexpected unconditional task fields.');
  const proof = `${mb}/features/FT-001-example.md#FT-001-AC-001`;
  const short = { ...record, source_artifacts: [proof] };
  const full = {
    ...short, touched_files: [], gates: [], docs: [], evidence_required: [],
    normative_inputs: [], constraints: [], invariants: [], verification_targets: [],
  };
  const save = (card) => {
    const file = `${card.id}.task.json`;
    writeTarget(target, `${mb}/tasks/index.json`, JSON.stringify({ version: 1, tasks: [{ id: card.id, file }] }));
    writeTarget(target, `${mb}/tasks/${file}`, JSON.stringify(card));
  };
  const check = (expected = 'MB_LINT_PASSED', error = false) => {
    const result = runTargetScript(target, `${mb}/scripts/mb-doctor.mjs`, ['--strict', '--json']);
    const report = JSON.parse(result.stdout);
    assert(result.status === (error ? 1 : 0) && report.findings.some(({ code }) => code === expected),
      `Expected deployed doctor finding ${expected}`, result.output);
  };
  save(full);
  check();
  save(short);
  check();
  save(record);
  check('FEATURE_ACCEPTANCE_UNCOVERED', true);
  for (const invalid of [{ gates: {} }, { docs: null }, { verify: undefined }]) {
    save({ ...short, ...invalid });
    check('MB_LINT_FAILED', true);
  }
  const t2 = {
    ...short, id: id.replace('-T1-', '-T2-'), tier: 'T2', purpose: 'Show fixture', success_outcome: 'Visible',
    touched_files: ['src/view.js'], normative_inputs: ['.memory-bank/architecture/system-architecture.md'],
    verification_targets: ['FT-001-AC-001 fixture'], evidence_required: ['FT-001-AC-001 RED: absent; GREEN: visible'],
  };
  save(t2);
  check();
  save({ ...t2, evidence_required: undefined });
  check('TASK_ACCEPTANCE_PROOF_MISSING', true);
  save({ ...t2, touched_files: undefined });
  check('TASK_HANDOFF_INCOMPLETE', true);

  save({ ...short, status: 'done' });
  writeTarget(target, `.protocols/${id}/run.md`, readTarget(target, `${mb}/templates/protocols/compact-run-template.md`));
  check('TASK_COMPACT_VERDICT_MISSING', true);
  save({ ...short, status: 'done', verify: [{
    operator_acceptance: 'I accept the change.', unverified: ['Browser test'], accepted_residual_risk: ['Rendering regression'],
  }] });
  check('TASK_OPERATOR_ACCEPTANCE');
  runInstaller(['--bootstrap', '--sync', '--target', target, '--yes']);
  assertRuntimeParity(target);
  assertCanonicalCopies(target);
  check('TASK_OPERATOR_ACCEPTANCE');
}

try {
  assertCollisionSafety();
  assertDiscoveryCommandMigration();

  const target = join(tempRoot, 'target');
  runInstaller(['--install-only', '--target', target, '--yes']);
  assertRuntimeInventory(target);
  assertRuntimeParity(target);
  assert(!existsSync(targetPath(target, '.memory-bank')), 'Install-only created Memory Bank.');

  const original = '# My project\r\n\r\n## Docs First\r\nUse approved rules.\r\n';
  writeTarget(target, 'AGENTS.md', original);
  const output = runInstaller(['--bootstrap', '--target', target, '--yes']);
  assert(readTarget(target, 'AGENTS.md.bak') === original && output.includes('AGENTS.md.bak'),
    'Bootstrap did not preserve the complete project guide.', output);
  assertFreshBootstrap(target);
  assertTaskForms(target);
  assertSync(target);

  const skeletonOnlyTarget = join(tempRoot, 'skeleton-only');
  const guide = read(join(referenceRoot, 'deployable', 'AGENTS.md'));
  const mixed = guide + '\n## Preserved Previous AGENTS.md\n\n' + original;
  writeTarget(skeletonOnlyTarget, 'AGENTS.md', mixed);
  writeTarget(skeletonOnlyTarget, 'CLAUDE.md', mixed);
  writeTarget(skeletonOnlyTarget, 'GEMINI.md', original);
  const bootstrapOnly = runInstaller(['--bootstrap-only', '--target', skeletonOnlyTarget, '--yes']);
  assert(
    readTarget(skeletonOnlyTarget, 'AGENTS.md.bak') === mixed
      && readTarget(skeletonOnlyTarget, 'AGENTS.md') === guide
      && readTarget(skeletonOnlyTarget, 'CLAUDE.md') === guide
      && readTarget(skeletonOnlyTarget, 'GEMINI.md') === original
      && bootstrapOnly.includes('GEMINI.md отличается от AGENTS.md')
      && bootstrapOnly.includes('Перенесите нужные правила из AGENTS.md.bak')
      && !bootstrapOnly.includes('Следующий шаг: /start'),
    'Bootstrap-only failed to preserve project guidance or gave incorrect handoff.', bootstrapOnly,
  );
  const separateCopy = guide + '\nEarlier framework instructions\n';
  writeTarget(skeletonOnlyTarget, 'GEMINI.md', separateCopy);
  writeTarget(skeletonOnlyTarget, 'AGENTS.md', separateCopy + '\nProject additions\n');
  const resync = runInstaller(['--bootstrap-only', '--sync', '--target', skeletonOnlyTarget, '--yes']);
  assert(resync.includes('GEMINI.md отличается от AGENTS.md')
    && readTarget(skeletonOnlyTarget, 'GEMINI.md') === separateCopy,
    'Sync silently retained or overwrote a divergent fallback guide.', resync);
  assert(existsSync(targetPath(skeletonOnlyTarget, '.memory-bank/tasks/index.json')), 'Bootstrap-only omitted Memory Bank.');
  runtimeRoots.forEach((runtimeRoot) => {
    assert(runtimeSkillNames(skeletonOnlyTarget, runtimeRoot).length === 0, 'Bootstrap-only installed runtime skills.');
  });

  console.log('install sync smoke passed');
} finally {
  rmSync(tempRoot, { recursive: true, force: true });
}
