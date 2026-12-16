// Static validation for all three platform builds. No network, no deps.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
const ok = (cond, msg) => { console.log(`${cond ? 'ok  ' : 'FAIL'} ${msg}`); if (!cond) failures++; };
const read = (p) => readFileSync(join(root, p), 'utf8');

// Manifests parse and agree on name/version
const manifests = ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json', 'agy/plugin.json'];
const parsed = {};
for (const m of manifests) {
  try { parsed[m] = JSON.parse(read(m)); ok(true, `${m} parses`); }
  catch (e) { ok(false, `${m} parses (${e.message})`); }
}
const names = ['.claude-plugin/plugin.json', '.codex-plugin/plugin.json', 'agy/plugin.json']
  .map((m) => parsed[m]?.name);
ok(new Set(names).size === 1 && names[0] === 'dl-soft-ui', `plugin name consistent: ${names.join(', ')}`);
const versions = ['.claude-plugin/plugin.json', '.codex-plugin/plugin.json', 'agy/plugin.json']
  .map((m) => parsed[m]?.version);
ok(new Set(versions).size === 1, `version consistent: ${versions.join(', ')}`);
ok(parsed['.codex-plugin/plugin.json']?.skills === './skills/', 'codex manifest points at ./skills/');
ok(parsed['.claude-plugin/marketplace.json']?.plugins?.[0]?.name === 'dl-soft-ui', 'marketplace lists dl-soft-ui');

// Skills: frontmatter name matches directory, description present, both trees
function checkSkills(base) {
  const dirs = readdirSync(join(root, base)).filter((d) => statSync(join(root, base, d)).isDirectory());
  for (const d of dirs) {
    const p = join(base, d, 'SKILL.md');
    if (!existsSync(join(root, p))) { ok(false, `${p} exists`); continue; }
    const text = read(p);
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    ok(!!fm, `${p} has frontmatter`);
    ok(new RegExp(`^name:\\s*${d}\\s*$`, 'm').test(fm?.[1] ?? ''), `${p} name matches directory`);
    ok(/description:/.test(fm?.[1] ?? ''), `${p} has description`);
  }
  return dirs;
}
const rootSkills = checkSkills('skills');
const agySkills = checkSkills('agy/skills');
ok(JSON.stringify(rootSkills.sort()) === JSON.stringify(agySkills.sort()),
  `agy skills mirror root skills (${agySkills.join(', ')})`);

// AGY copies are byte-identical to canonical skills
function tree(dir, prefix = '') {
  return readdirSync(join(root, dir)).flatMap((e) => {
    const rel = prefix ? `${prefix}/${e}` : e;
    return statSync(join(root, dir, e)).isDirectory() ? tree(join(dir, e), rel) : [rel];
  });
}
let identical = true;
for (const rel of tree('skills')) {
  const a = read(join('skills', rel));
  const bPath = join('agy/skills', rel);
  if (!existsSync(join(root, bPath)) || read(bPath) !== a) { identical = false; console.log(`     drift: ${rel}`); }
}
ok(identical, 'agy/skills byte-identical to skills/ (run scripts/sync-agy.mjs)');

// Starter CSS is fresh
const before = read('skills/soft-ui/assets/starter/soft-ui.css');
execFileSync(process.execPath, [join(root, 'scripts/build-starter.mjs')], { stdio: 'pipe' });
ok(read('skills/soft-ui/assets/starter/soft-ui.css') === before,
  'starter soft-ui.css matches references (run scripts/build-starter.mjs)');

// Required files per platform
for (const p of ['commands/soft-ui.md', 'agents/soft-ui-designer.md',
  'agy/agents/soft-ui-designer.md', 'agy/rules/AGENTS.md', 'agy/README.md',
  'README.md', 'LICENSE', 'NOTICE.md',
  'skills/soft-ui/references/tokens.css', 'skills/soft-ui/references/components.css',
  'skills/soft-ui/references/design-system.md', 'skills/soft-ui/references/patterns.md',
  'skills/soft-ui/references/checklist.md', 'skills/soft-ui/assets/starter/index.html',
  'skills/soft-ui/scripts/check-soft-ui.mjs']) {
  ok(existsSync(join(root, p)), `${p} exists`);
}

// Checker passes on the starter itself
try {
  execFileSync(process.execPath,
    [join(root, 'skills/soft-ui/scripts/check-soft-ui.mjs'), join(root, 'skills/soft-ui/assets/starter')],
    { stdio: 'pipe' });
  ok(true, 'check-soft-ui.mjs clean on starter');
} catch (e) {
  ok(false, `check-soft-ui.mjs clean on starter\n${e.stdout?.toString() ?? ''}`);
}

console.log(failures ? `\n${failures} failure(s)` : '\nall checks passed');
process.exit(failures ? 1 : 0);
