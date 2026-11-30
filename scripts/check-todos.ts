/**
 * check:todos (BRIEF.md section 10).
 *
 * Lists every TODO(Dena) left in src/content: a note to fill something in.
 *   Default:       warns and exits 0 (development).
 *   --production:  exits 1 if anything is listed. The production deploy runs this.
 *
 * Replaces check:placeholders (2026-11-24): placeholder case studies are gone, so there's
 * nothing else to catch.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = process.cwd();
const CONTENT = join(ROOT, 'src/content');
const production = process.argv.includes('--production');

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const rel = (p: string) => relative(ROOT, p).split(sep).join('/');
const todos: string[] = [];

for (const file of walk(CONTENT).filter((f) => /\.(mdx?|tsx?|json)$/.test(f))) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.includes('TODO(Dena)')) todos.push(`${rel(file)}:${i + 1}  ${line.trim()}`);
    });
}

if (todos.length === 0) {
  console.log('check:todos: no TODO(Dena) left in src/content.');
  process.exit(0);
}

const report = `TODO(Dena) in content:\n  - ${todos.join('\n  - ')}`;
if (production) {
  console.error(`check:todos (production): ${todos.length} to resolve before deploy.\n${report}`);
  process.exit(1);
}
console.warn(`check:todos (dev warning): ${todos.length} still to fill in.\n${report}`);
