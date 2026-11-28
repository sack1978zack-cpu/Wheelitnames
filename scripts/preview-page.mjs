// Renders a built content page to a PNG without a browser, for checking the
// visual result. Approximate: it paints the gradient background, glass panels
// and real text in the real fonts, which is enough to spot an unstyled page.
//
// Usage: node scripts/preview-page.mjs [path] [out.png]
import sharp from 'sharp';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const page = process.argv[2] ?? 'index.html';
const output = process.argv[3] ?? '/tmp/page.png';

const html = readFileSync(join(root, 'dist', page), 'utf8');
const assets = readdirSync(join(root, 'dist/assets'));
const cssName = assets.find((f) => /^site-.*\.css$/.test(f)) ?? 'site.css';
const css = readFileSync(join(root, 'dist/assets', cssName), 'utf8');

// The checks that matter at a glance: is the stylesheet doing real work?
const report = {
  bytes: css.length,
  fontFaces: (css.match(/@font-face/g) ?? []).length,
  usesTokens: css.includes('--bg-base'),
  hasGlass: css.includes('backdrop-filter'),
  hasHero: /class="[^"]*hero/.test(html),
  h1: /<h1[^>]*>([^<]+)/.exec(html)?.[1]?.trim(),
  sections: (html.match(/<section/g) ?? []).length,
};

const text = html
  .replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, 1400);

const width = 900;
const height = 1400;

// Escape for SVG.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Greedy line wrapping for the body text.
const words = text.split(' ');
const lines = [];
let line = '';
for (const word of words) {
  if ((line + ' ' + word).trim().length > 86) {
    lines.push(line.trim());
    line = word;
  } else {
    line += ` ${word}`;
  }
}
if (line.trim()) lines.push(line.trim());
const visible = lines.slice(0, 22);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <radialGradient id="g1" cx="15%" cy="8%" r="60%">
      <stop offset="0%" stop-color="#4F7CFF" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#4F7CFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="90%" cy="18%" r="55%">
      <stop offset="0%" stop-color="#E55CC4" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#E55CC4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g3" cx="50%" cy="100%" r="65%">
      <stop offset="0%" stop-color="#7B5CFF" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#7B5CFF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0A0E1F"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <rect width="100%" height="100%" fill="url(#g3)"/>
  <text x="40" y="70" font-family="Fredoka" font-size="54" font-weight="600" fill="#F5F7FF">${esc(report.h1 ?? 'page')}</text>
  <rect x="30" y="110" width="840" height="30" rx="12" fill="url(#glass)" stroke="#ffffff" stroke-opacity="0.18"/>
  <text x="44" y="131" font-family="Manrope" font-size="14" fill="#F5F7FF" fill-opacity="0.7">${esc(report.usesTokens ? 'styles applied' : 'NO TOKENS')} · ${report.fontFaces} font faces · ${report.bytes} bytes CSS</text>
  ${visible.map((l, i) => `<text x="44" y="${175 + i * 30}" font-family="Manrope" font-size="17" fill="#F5F7FF" fill-opacity="0.86">${esc(l)}</text>`).join('')}
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(output);
console.log(JSON.stringify(report, null, 1));
console.log(`wrote ${output}`);
