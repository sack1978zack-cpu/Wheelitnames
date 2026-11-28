#!/usr/bin/env node
/**
 * Builds the content-site CSS and JS with content-hashed filenames, then writes
 * the HTML pages pointing at them.
 *
 * The pages used fixed names for a long time. Because the hosting rules cache
 * CSS and JS for a year as immutable, a fixed name meant a corrected stylesheet
 * could not reach anyone who had already visited. The hash changes when the
 * content changes, so a fix always arrives and old files can stay cached.
 */
import { build } from 'esbuild';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'dist/assets');
mkdirSync(out, { recursive: true });

// Font URLs in base.css are root-relative and already copied to dist/fonts, so
// they must stay as they are rather than being re-hashed into assets.
await build({
  entryPoints: [join(root, 'src/styles/site.css')],
  bundle: true,
  minify: true,
  outdir: out,
  entryNames: 'site-[hash]',
  external: ['/fonts/*', '/brand/*'],
  logLevel: 'info',
});

await build({
  entryPoints: [join(root, 'src/content/site.js')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outdir: out,
  entryNames: 'site-[hash]',
  logLevel: 'info',
});

const css = readdirSync(out).find((f) => /^site-.*\.css$/.test(f));
const js = readdirSync(out).find((f) => /^site-.*\.js$/.test(f));
if (!css || !js) {
  console.error('Could not find the built site stylesheet or script.');
  process.exit(1);
}

// The pages need the real names, so they are written after the assets exist.
execFileSync('node', [join(root, 'scripts/prerender.mjs')], {
  stdio: 'inherit',
  env: { ...process.env, SITE_CSS: css, SITE_JS: js },
});

console.log(`content pages reference ${css} and ${js}`);
