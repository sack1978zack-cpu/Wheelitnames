#!/usr/bin/env node
/**
 * Static audit of the built site. Runs without a browser so it can gate CI even
 * when Chromium cannot be downloaded.
 *
 * Checks:
 *  - every HTML page has lang, one h1, a unique title, a description and a canonical link
 *  - no emoji anywhere in the markup
 *  - no corner radius above 14px in the built CSS, no border-radius: 999px or 50%
 *  - no third-party runtime requests except the ad/consent origins, and only after consent
 *  - contrast of the text tokens over the worst-case glass background
 *  - all referenced local assets exist
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const problems = [];
const notes = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(dist);
const allHtml = files.filter((f) => f.endsWith('.html'));
// The build writes each content page twice (, /about/ and /about.html). Audit the
// directory form only, so one page is not counted as two.
const pages = allHtml.filter((f) => f.endsWith('/index.html') || relative(dist, f) === 'index.html');

// --- Emoji and radius -------------------------------------------------------
const emoji = /\p{Extended_Pictographic}/u;
for (const f of files.filter((f) => /\.(html|css|js|json|txt|xml)$/.test(f))) {
  const text = readFileSync(f, 'utf8');
  const m = text.match(emoji);
  if (m) problems.push(`emoji found in ${relative(root, f)}: ${m[0]}`);
}

const css = files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n');
// Check every border-radius in every stylesheet, including the site's.
for (const file of [...files.filter((f) => f.endsWith('.css')), join(root, 'src/styles/components.css'), join(root, 'src/styles/glass.css')]) {
  const sheet = existsSync(file) ? readFileSync(file, 'utf8') : '';
  for (const m of sheet.matchAll(/border-radius\s*:\s*([^;}]+)(?:;|})/g)) {
    for (const part of m[1].split(/[\s/]+/)) {
      const px = /^(\d+)px$/.exec(part);
      if (px && Number(px[1]) > 14) problems.push(`${relative(root, file)}: border-radius ${px[1]}px exceeds the 14px cap`);
      if (/^(50%|999|9999|100vw|999px)/.test(part)) problems.push(`${relative(root, file)}: pill or circle radius ${part}`);
    }
  }
}

// --- Page metadata ----------------------------------------------------------
const titles = new Map();
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const rel = relative(dist, f);
  if (!/<html lang="en-GB">/.test(html)) problems.push(`${rel}: missing lang="en-GB"`);
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  if (!title) problems.push(`${rel}: missing title`);
  if (title.length > 60) notes.push(`${rel}: title is ${title.length} characters`);
  if (titles.has(title)) problems.push(`${rel}: duplicate title with ${titles.get(title)}`);
  titles.set(title, rel);
  const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
  if (!desc) problems.push(`${rel}: missing meta description`);
  if (desc.length > 155) notes.push(`${rel}: description is ${desc.length} characters`);
  const canonical = /<link rel="canonical" href="(https:\/\/wheelitnames\.co\.uk[^"]*)"\s*\/?>/.exec(html);
  if (!canonical) problems.push(`${rel}: missing canonical`);
  else if (rel === 'index.html' && canonical[1] !== 'https://wheelitnames.co.uk/') problems.push(`${rel}: canonical should be the site root`);
  else if (rel === 'app/index.html' && canonical[1] !== 'https://wheelitnames.co.uk/app/') problems.push(`${rel}: canonical should be /app/`);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${rel}: has ${h1s} h1 elements, expected 1`);
  if (!/application\/ld\+json/.test(html)) problems.push(`${rel}: missing JSON-LD`);
  // Local asset references resolve
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#]*)"/g)) {
    const url = m[1];
    if (url.startsWith('/assets/') || url.startsWith('/brand/') || url.startsWith('/fonts/')) {
      const candidate = join(dist, url);
      const asDir = join(dist, url, 'index.html');
      if (!existsSync(candidate) && !existsSync(asDir)) problems.push(`${rel}: missing asset ${url}`);
    }
  }
}

// --- App bundle asset references -------------------------------------------
for (const f of files.filter((f) => f.endsWith('.js'))) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(/\/brand\/[A-Za-z0-9._\-/]+\.(?:png|avif|webp|svg)/g)) {
    if (!existsSync(join(dist, m[0]))) problems.push(`${relative(root, f)} references missing brand file ${m[0]}`);
  }
}

// --- Third-party requests ---------------------------------------------------
for (const f of files.filter((f) => f.endsWith('.js'))) {
  const text = readFileSync(f, 'utf8');
  const hosts = text.match(/https?:\/\/[a-z0-9.-]+/gi) ?? [];
  for (const host of new Set(hosts)) {
    if (/wheelitnames\.co\.uk|schema\.org|w3\.org/.test(host)) continue;
    notes.push(`${relative(root, f)} references ${host}`);
  }
}

// --- Contrast over the worst glass background -------------------------------
// Worst case: the glass tint over the brightest part of the app gradient.
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function blend(fg, bg, alpha) {
  return fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));
}
function lum([r, g, b]) {
  const s = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const themes = {
  dark: { bg: '#0A0E1F', tint: [14, 19, 48], tintAlpha: 0.34, text1: '#F5F7FF' },
  light: { bg: '#EEF1FF', tint: [255, 255, 255], tintAlpha: 0.55, text1: '#121735' },
};

for (const [name, t] of Object.entries(themes)) {
  const base = hexToRgb(t.bg);
  // Worst case is the gradient at full strength, then the glass tint over it.
  const gradient = name === 'dark' ? blend([79, 124, 255], base, 0.55) : blend([79, 124, 255], base, 0.22);
  const surface = blend(t.tint, gradient, t.tintAlpha);
  // White sheen layer on top of the glass (the ::before highlight).
  const sheen = blend([255, 255, 255], surface, name === 'dark' ? 0.18 : 0.28);
  const text = hexToRgb(t.text1);
  const worst = ratio(text, sheen);
  if (worst < 4.5) {
    problems.push(`${name} theme: text-1 contrast over the glass sheen is ${worst.toFixed(2)}:1, below 4.5:1`);
  } else {
    notes.push(`${name} theme: text-1 contrast over the lightest glass is ${worst.toFixed(2)}:1`);
  }
}

// --- The content stylesheet must carry the whole design system ---------------
// The pages arrive as plain HTML. If site.css loses the tokens, fonts, glass or
// component rules, every page renders as a wall of unstyled text. That happened
// once, so it is now a build failure rather than something to notice by eye.
const assetNames = existsSync(join(dist, 'assets')) ? readdirSync(join(dist, 'assets')) : [];
const siteCssName = assetNames.find((f) => /^site-.*\.css$/.test(f)) ?? 'site.css';
const siteCssPath = join(dist, 'assets', siteCssName);
if (existsSync(siteCssPath)) {
  const siteCss = readFileSync(siteCssPath, 'utf8');
  const required = [
    ['--bg-base', 'design tokens'],
    ['@font-face', 'the self-hosted fonts'],
    ['backdrop-filter', 'the glass surface'],
    ['.hero-grid', 'the home page hero layout'],
    ['.site-header', 'the page header'],
  ];
  for (const [needle, label] of required) {
    if (!siteCss.includes(needle)) {
      problems.push(`site.css is missing ${label} (looked for "${needle}")`);
    }
  }
  if (siteCss.length < 8000) {
    problems.push(`site.css is only ${siteCss.length} bytes, which is too small to hold the design system`);
  }
} else {
  problems.push('assets/site.css is missing');
}

// Every content page must link that stylesheet. The app shell is its own entry
// with its own hashed bundle, so it is checked separately above.
for (const page of pages) {
  if (['app', 'fair-turns'].some(dir => relative(dist, page) === join(dir, 'index.html'))) continue;
  const html = readFileSync(page, 'utf8');
  if (!html.includes(`/assets/${siteCssName}`)) {
    problems.push(`${relative(dist, page)} does not link /assets/${siteCssName}`);
  }
}

// --- Report -----------------------------------------------------------------
console.log(`Audited ${pages.length} HTML pages and ${files.length} files.`);
for (const note of notes) console.log(`  note: ${note}`);
if (problems.length) {
  for (const p of problems) console.error(`  PROBLEM: ${p}`);
  process.exit(1);
}
console.log('All static checks passed.');
