// Copies the canonical skills/ tree into agy/skills/ so the Antigravity
// build ships identical skills. Run after editing anything under skills/.
import { cpSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'skills');
const dst = join(root, 'agy', 'skills');
rmSync(dst, { recursive: true, force: true });
cpSync(src, dst, { recursive: true });
console.log(`synced ${readdirSync(dst).length} skills -> agy/skills/`);
