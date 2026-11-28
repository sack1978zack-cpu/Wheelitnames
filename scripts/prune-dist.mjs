#!/usr/bin/env node
/**
 * Removes artwork from dist/ that no page references.
 *
 * The build publishes the whole of public/, which includes the source PNGs the
 * matte script starts from, the full-size icon sheets and the PNG masters of the
 * illustrations. Those belong in the repository as source, not on the web host.
 * This step reads every built HTML, CSS, JS and manifest file, collects the
 * brand files that are actually referenced, and deletes the rest.
 */
import { readFileSync, readdirSync, rmSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const brand = join(dist, 'brand');

if (!existsSync(brand)) process.exit(0);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const textFiles = walk(dist).filter((f) => /\.(html|css|js|webmanifest|json|xml|txt|sw\.js)$/.test(f));
const referenced = new Set();
for (const file of textFiles) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/\/brand\/([A-Za-z0-9._\-/]+\.(?:png|avif|webp|svg|jpg|jpeg))/g)) {
    referenced.add(m[1]);
  }
}

let removed = 0;
let bytes = 0;
for (const file of walk(brand)) {
  const rel = relative(brand, file).split('\\').join('/');
  if (!referenced.has(rel)) {
    bytes += statSync(file).size;
    rmSync(file);
    removed++;
  }
}

// Drop empty directories left behind.
function pruneEmpty(dir) {
  let kept = 0;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (pruneEmpty(full) === 0) rmSync(full, { recursive: true });
      else kept++;
    } else {
      kept++;
    }
  }
  return kept;
}
pruneEmpty(brand);

console.log(`pruned ${removed} unreferenced brand files, ${(bytes / 1048576).toFixed(1)} MB`);
