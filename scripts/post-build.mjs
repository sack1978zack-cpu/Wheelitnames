#!/usr/bin/env node
/**
 * Post-build step, run after `vite build` has written the app bundle into dist/.
 *
 *  - regenerates the content pages so the same folder can be uploaded to Hostinger
 *  - builds the content CSS and JS with stable filenames the prerendered HTML uses
 *  - derives favicons, manifest icons and the Open Graph card from the brand art
 *  - writes sitemap.xml, robots.txt and a build report
 */
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, guides } from '../src/content/index.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const brand = join(root, 'public/brand');

function sh(cmd, args) {
  execFileSync(cmd, args, { stdio: 'inherit' });
}

// Resizing and re-encoding goes through sharp, which runs on any machine the
// build runs on. ImageMagick was an extra system package that CI did not have.
async function resize(input, output, width, options = {}) {
  let image = sharp(input).resize({ width, withoutEnlargement: true });
  if (options.strip) image = image.withMetadata({});
  if (options.webp) {
    await image.webp({ quality: options.quality ?? 90 }).toFile(output);
  } else if (options.avif) {
    await image.avif({ quality: options.quality ?? 78 }).toFile(output);
  } else {
    await image.png({ compressionLevel: 9, palette: false }).toFile(output);
  }
}

// 1. Content assets, then the pages that reference them (after Vite, so
// emptyOutDir cannot sweep them away). The order matters: the pages need the
// hashed asset filenames, which only exist once the assets are built.
sh('node', [join(root, 'scripts/build-site.mjs')]);

// 2. Brand derivatives.
mkdirSync(join(dist, 'brand'), { recursive: true });
const icon = join(brand, 'app-icon-1024.png');
const mark = join(brand, 'logo-mark-small.png');
if (existsSync(mark)) {
  await resize(mark, join(dist, 'brand/favicon-32.png'), 32);
  await resize(mark, join(dist, 'brand/favicon-48.png'), 48);
  await resize(mark, join(dist, 'brand/icon-192.png'), 192);
  await resize(mark, join(dist, 'brand/icon-512.png'), 512);
  // The header uses the mark at 28px, so ship a small raster rather than a 1 MP file.
  await resize(mark, join(dist, 'brand/logo-mark-128.png'), 128);
}
if (existsSync(icon)) {
  await resize(icon, join(dist, 'brand/app-icon-512.png'), 512);
  cpSync(icon, join(dist, 'brand/app-icon-1024.png'));
  cpSync(join(brand, 'app-icon-maskable-512.png'), join(dist, 'brand/app-icon-maskable-512.png'));
  await resize(icon, join(dist, 'brand/apple-touch-icon.png'), 512);
}

// 2b. Right-size raster art for the slot it is actually shown in. A 512px tab
// icon in a 24px button and a 1 MB app icon behind a 180px touch link are both
// wasted bytes on a phone.
const tabDir = join(dist, 'brand/tabs');
if (existsSync(tabDir)) {
  for (const name of readdirSync(tabDir)) {
    if (!name.endsWith('.png')) continue;
    const file = join(tabDir, name);
    const buffer = await sharp(file).resize({ width: 96 }).png({ compressionLevel: 9 }).toBuffer();
    writeFileSync(file, buffer);
  }
}
for (const name of ['empty-no-people', 'empty-no-results', 'empty-no-places', 'empty-caught-up']) {
  const file = join(dist, `brand/${name}.png`);
  if (existsSync(file)) {
    const buffer = await sharp(file).resize({ width: 520 }).png({ compressionLevel: 9 }).toBuffer();
    writeFileSync(file, buffer);
  }
}
for (const name of ['onboarding-1', 'onboarding-2', 'onboarding-3']) {
  const file = join(dist, `brand/${name}.avif`);
  if (existsSync(file)) {
    // Keep the AVIF source: the app requests it by name.
    const buffer = await sharp(file).resize({ width: 768 }).avif({ quality: 78 }).toBuffer();
    writeFileSync(file, buffer);
  }
}

// 2c. Teach the service worker the exact hashed bundle and stylesheet this
// build produced, so a first visit can be served offline later. The filenames
// change on every build, so this has to be done here rather than in public/.
const appHtml = join(dist, 'app/index.html');
const swFile = join(dist, 'sw.js');
if (existsSync(appHtml) && existsSync(swFile)) {
  const html = readFileSync(appHtml, 'utf8');
  const bundle = /src="(\/assets\/main-[^"]+\.js)"/.exec(html)?.[1];
  const styles = /href="(\/assets\/main-[^"]+\.css)"/.exec(html)?.[1];
  if (bundle && styles) {
    const sw = readFileSync(swFile, 'utf8');
    const extra = `  '${styles}',\n  '${bundle}',\n`;
    writeFileSync(swFile, sw.replace("const SHELL = [\n", `const SHELL = [\n${extra}`));
  }
}

// 3. sitemap, robots and manifest.
const urls = [
  ['/', '1.0', 'weekly'],
  ['/app/', '0.9', 'weekly'],
  ['/fair-turns/', '0.9', 'weekly'],
  ['/guides/', '0.9', 'weekly'],
  ...guides.map((g) => [`/guides/${g.slug}/`, '0.8', 'monthly']),
  ['/about', '0.4', 'yearly'],
  ['/contact', '0.3', 'yearly'],
  ['/support', '0.4', 'yearly'],
  ['/privacy', '0.3', 'yearly'],
  ['/cookies', '0.3', 'yearly'],
  ['/terms', '0.3', 'yearly'],
];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, p, c]) => `  <url><loc>${site.siteUrl}${u}</loc><lastmod>${today}</lastmod><changefreq>${c}</changefreq><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /app/_kit

Sitemap: ${site.siteUrl}/sitemap.xml
`);
writeFileSync(join(dist, 'manifest.webmanifest'), JSON.stringify({
  name: 'Wheel It Names',
  short_name: 'Wheel It Names',
  description: 'A free, private notebook for the people you meet.',
  start_url: '/app/',
  scope: '/',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#0A0E1F',
  theme_color: '#0A0E1F',
  lang: 'en-GB',
  categories: ['productivity', 'utilities'],
  icons: [
    { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/brand/app-icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2));

// 4. A short build report for the post-deploy check.
writeFileSync(join(dist, 'build-report.json'), JSON.stringify({
  builtAt: new Date().toISOString(),
  pages: urls.length,
  guides: guides.length,
}, null, 2));

console.log(`post-build complete: ${urls.length} URLs, ${guides.length} guides`);
