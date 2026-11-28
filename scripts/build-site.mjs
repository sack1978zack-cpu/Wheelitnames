#!/usr/bin/env node
/**
 * Builds the content-site assets (CSS and JS) with fixed, non-hashed filenames
 * so the prerendered HTML can reference them directly.
 */
import { build } from 'esbuild';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'dist/assets');
mkdirSync(out, { recursive: true });

await build({
  entryPoints: [join(root, 'src/styles/site.css')],
  bundle: true,
  minify: true,
  outfile: join(out, 'site.css'),
  loader: { '.woff2': 'file' },
  logLevel: 'info',
});

await build({
  entryPoints: [join(root, 'src/content/site.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: join(out, 'site.js'),
  logLevel: 'info',
});
