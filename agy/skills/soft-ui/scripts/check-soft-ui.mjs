#!/usr/bin/env node
// Soft UI drift checker: scans CSS/HTML/JSX/Vue/Svelte files for the
// common ways a screen falls out of the DL Soft UI system.
// Usage: node check-soft-ui.mjs <path> [more paths]
// Exit 1 when findings exist. Findings are leads — verify in context
// (e.g. #fff as primary-button text is correct; #fff as a card is not).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const EXT = new Set(['.css', '.scss', '.html', '.jsx', '.tsx', '.vue', '.svelte']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'build', '.next']);
const targets = process.argv.slice(2);
if (!targets.length) { console.error('usage: check-soft-ui.mjs <path> [...]'); process.exit(2); }

function walk(p, out = []) {
  const s = statSync(p);
  if (s.isDirectory()) {
    if (SKIP.has(basename(p))) return out;
    for (const e of readdirSync(p)) walk(join(p, e), out);
  } else if (EXT.has(extname(p))) out.push(p);
  return out;
}

const files = targets.flatMap((t) => walk(t));
const findings = [];
const add = (file, line, msg) => findings.push(`${file}:${line}  ${msg}`);
let sawFocus = false, sawReduced = false, sawForced = false;

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  if (/:focus-visible/.test(text)) sawFocus = true;
  if (/prefers-reduced-motion/.test(text)) sawReduced = true;
  if (/forced-colors/.test(text)) sawForced = true;
  const isTokenFile = /tokens|theme|variables/i.test(basename(file));
  text.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    const n = i + 1;
    if (/background(-color)?\s*:\s*(#fff(fff)?|white|#000(000)?|black)\b/i.test(line))
      add(file, n, `pure white/black surface — use --canvas/--surface/--card: ${line.slice(0, 90)}`);
    if (/box-shadow\s*:[^;]*rgba?\(\s*0\s*,\s*0\s*,\s*0/i.test(line) && !/inset/.test(line))
      add(file, n, `single black drop shadow — use paired --button/--workspace/--frame-shadow: ${line.slice(0, 90)}`);
    if (!isTokenFile && /#[0-9a-f]{6}\b/i.test(line) && /(background|color|border|fill|stroke)\s*:/i.test(line)
        && !/var\(--/.test(line))
      add(file, n, `hard-coded color outside token file — reference a --variable: ${line.slice(0, 90)}`);
    if (/border-radius\s*:\s*(2[4-9]|[3-9]\d)px/i.test(line) && /btn|button|input|field/i.test(line))
      add(file, n, `oversized radius on a control — controls are 10-12px: ${line.slice(0, 90)}`);
  });
}
if (files.length) {
  if (!sawFocus) findings.push('(project)  no :focus-visible styling found');
  if (!sawReduced) findings.push('(project)  no prefers-reduced-motion handling found');
  if (!sawForced) findings.push('(project)  no forced-colors handling found');
}
if (findings.length) {
  console.log(findings.join('\n'));
  console.log(`\n${findings.length} finding(s) in ${files.length} file(s). Verify each in context.`);
  process.exit(1);
}
console.log(`clean: ${files.length} file(s), no Soft UI drift found.`);
