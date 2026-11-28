// Copies the built site into a folder and checks the three files whose absence
// takes the whole site down. Hostinger's Git deployment serves a branch without
// building it, so the branch has to carry a complete, ready site.
//
// Usage: node scripts/publish-site.mjs [target]
// The default target is ../site-deploy, outside the repository, so the generated
// copy never ends up committed to the source tree.

import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'dist');
const target = resolve(process.argv[2] ?? join(root, '..', 'site-deploy'));

const required = ['index.html', '.htaccess', join('app', 'index.html')];

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(source))) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

// Rebuild from empty so a page deleted from the site also leaves the folder.
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });

const missing = [];
for (const file of required) {
  if (!(await exists(join(target, file)))) missing.push(file);
}

if (missing.length) {
  console.error(`The copy is incomplete, missing: ${missing.join(', ')}`);
  console.error('Refusing to publish a site that would not load.');
  process.exit(1);
}

const { readdir } = await import('node:fs/promises');
async function count(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? await count(join(dir, entry.name)) : 1;
  }
  return total;
}

console.log(`Published ${await count(target)} files to ${target}`);
console.log('Commit that folder to the deploy branch, or let the workflow do it.');
