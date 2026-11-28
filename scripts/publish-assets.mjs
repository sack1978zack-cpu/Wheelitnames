#!/usr/bin/env node
/**
 * Turns the generated brand artwork into the exact filenames the pages use.
 *
 * Source artwork lives in public/brand/ as PNG with a black key that
 * scripts/matte.py removes. Large photographic pieces are exported as AVIF with
 * a WebP fallback, and every image gets explicit dimensions in the HTML.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const brand = join(root, 'public/brand');

function convert(args) {
  execFileSync('convert', args, { stdio: 'inherit' });
}

function pngToRaster(src, base, width) {
  convert([src, '-resize', `${width}x`, '-background', '#0A0E1F', '-alpha', 'remove', '-alpha', 'off',
    '-quality', '88', join(brand, `${base}.avif`)]);
  convert([src, '-resize', `${width}x`, '-background', '#0A0E1F', '-alpha', 'remove', '-alpha', 'off',
    '-quality', '82', join(brand, `${base}.webp`)]);
}

// Onboarding illustrations: transparent PNG over the CSS gradient becomes a
// flat AVIF on the app background, which compresses far better.
const onboarding = [
  ['onboarding-1.png', 'onboarding-1'],
  ['onboarding-2.png', 'onboarding-2'],
  ['onboarding-3.png', 'onboarding-3'],
];
for (const [src, base] of onboarding) {
  const file = join(brand, src);
  if (existsSync(file)) pngToRaster(file, base, 1600);
}

// Guide and hero artwork, one still life per article.
const guides = readdirSync(brand).filter((f) => /^guide-\d\d\.png$/.test(f));
for (const file of guides) {
  const base = file.replace(/\.png$/, '');
  pngToRaster(join(brand, file), base, 1600);
}

const hero = join(brand, 'hero.png');
if (existsSync(hero)) pngToRaster(hero, 'hero', 2400);
const heroSquare = join(brand, 'hero-1x1.png');
if (existsSync(heroSquare)) pngToRaster(heroSquare, 'hero-1x1', 1600);

// Background plates.
for (const [src, base] of [['bg-dark.png', 'bg-dark'], ['bg-light.png', 'bg-light']]) {
  const file = join(brand, src);
  if (existsSync(file)) pngToRaster(file, base, 2400);
}

// A seamless film-grain tile.
if (existsSync(join(brand, 'noise.png'))) {
  convert([join(brand, 'noise.png'), '-resize', '256x256!', '-colorspace', 'Gray',
    join(brand, 'noise.png')]);
} else {
  convert(['-size', '256x256', 'xc:gray50', '+noise', 'Random', '-attenuate', '22', '-colorspace', 'Gray',
    join(brand, 'noise.png')]);
}

// The Open Graph card is assembled in code: brand plate, logo mark and text.
if (existsSync(join(brand, 'hero.png'))) {
  convert([join(brand, 'hero.png'), '-resize', '1200x630^', '-gravity', 'center', '-extent', '1200x630',
    join(brand, 'og-image.png')]);
}

console.log('brand derivatives written');
