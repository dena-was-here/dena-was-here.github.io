/**
 * check:links (BRIEF.md section 12.2, "No broken internal links").
 * Serves build/client exactly as production will (clean URLs) and crawls every route in
 * tests/e2e/routes.ts, following internal links. External links are skipped here; a weekly
 * CI job checks those.
 */
import { spawn } from 'node:child_process';
import { LinkChecker } from 'linkinator';
import { routes } from '../tests/e2e/routes';

const PORT = 4175;
const BASE = `http://localhost:${PORT}`;
const external = process.argv.includes('--external');

const server = spawn('npx', ['serve', 'build/client', '--listen', String(PORT), '--no-clipboard'], {
  stdio: 'ignore',
  shell: true,
});

async function waitForServer() {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(BASE)).ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Static server did not start on ${BASE}`);
}

let failed = false;
try {
  await waitForServer();
  const checker = new LinkChecker();
  for (const route of routes) {
    const result = await checker.check({
      path: `${BASE}${route.path}`,
      recurse: true,
      linksToSkip: external ? [] : ['^(?!http://localhost)'],
    });
    const broken = result.links.filter((link) => link.state === 'BROKEN');
    console.log(`${route.path}: ${result.links.length} links, ${broken.length} broken`);
    for (const link of broken) {
      console.error(`  [${link.status}] ${link.url} (from ${link.parent})`);
      failed = true;
    }
  }
} finally {
  server.kill();
}

if (failed) process.exit(1);
