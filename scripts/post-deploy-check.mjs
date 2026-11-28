#!/usr/bin/env node
/**
 * Checks that the deployed site is returning what it should.
 *
 *   node scripts/post-deploy-check.mjs           checks https://wheelitnames.co.uk
 *   node scripts/post-deploy-check.mjs --local   serves dist/ and checks that
 *   SITE_URL=https://example.com node ...        checks another host
 */
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides } from '../src/content/index.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const local = process.argv.includes('--local');
const base = process.env.SITE_URL ?? 'https://wheelitnames.co.uk';

const checks = [
  ['/', 200],
  ['/app/', 200],
  ['/fair-turns/', 200],
  ['/turns/mark.webp', 200],
  ['/turns/ribbon.webp', 200],
  ['/guides/', 200],
  ...guides.map((g) => [`/guides/${g.slug}/`, 200]),
  ['/about', 200],
  ['/privacy', 200],
  ['/cookies', 200],
  ['/terms', 200],
  ['/support', 200],
  ['/contact', 200],
  ['/sitemap.xml', 200],
  ['/robots.txt', 200],
  ['/manifest.webmanifest', 200],
  ['/brand/favicon-32.png', 200],
  ['/brand/icon-192.png', 200],
  ['/brand/icon-512.png', 200],
  ['/fonts/fredoka-600.woff2', 200],
  ['/app/some/deep/route', 200],
  ['/this-page-does-not-exist', 404],
];

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};

function serveDist(port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url, `http://localhost:${port}`);
      let path = join(root, 'dist', decodeURIComponent(url.pathname));
      if (url.pathname.startsWith('/app') && !existsSync(path)) path = join(root, 'dist/app/index.html');
      if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
      if (existsSync(path) && !statSync(path).isDirectory()) {
        res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
        res.end(readFileSync(path));
        return;
      }
      const notFound = join(root, 'dist/404.html');
      res.writeHead(404, { 'content-type': types['.html'] });
      res.end(existsSync(notFound) ? readFileSync(notFound) : 'Not found');
    });
    server.listen(port, '0.0.0.0', () => resolve(server));
  });
}

let failures = 0;
const port = 4321;
const server = local ? await serveDist(port) : null;
const target = local ? `http://127.0.0.1:${port}` : base;

console.log(`Checking ${target}`);
for (const [path, expected] of checks) {
  try {
    const response = await fetch(target + path, { redirect: 'follow' });
    const ok = response.status === expected;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${response.status} ${path}`);
  } catch (error) {
    failures++;
    console.log(`FAIL ${path} ${error.message}`);
  }
}

if (server) server.close();
if (failures) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log('All checks passed.');
