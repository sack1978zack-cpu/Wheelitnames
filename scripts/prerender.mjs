#!/usr/bin/env node
/**
 * Builds the static content pages from src/content.
 *
 * Every page is written twice into dist/:
 *   /guides/guide-01/index.html  (canonical, pretty URL)
 *   /guides/guide-01.html        (the same file, for links that include .html)
 *
 * The marketing pages are plain semantic HTML with the shared glass header and
 * footer, a unique title, meta description, canonical link and JSON-LD.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, guides, faq } from '../src/content/index.mjs';
import { pages } from '../src/content/pages.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function header(active) {
  const links = [
    ['/app/', 'Open the app'],
    ['/guides/', 'Guides'],
    ['/about', 'About'],
    ['/support', 'Support'],
  ];
  return `<header class="site-header">
  <div class="container">
    <div class="inner glass glass-2">
      <a href="/" class="wordmark" style="font-size:22px;text-decoration:none" aria-label="Wheel It Names home">
        <img src="/brand/logo-mark-128.png" alt="" width="28" height="28" decoding="async" style="display:inline-block;vertical-align:-7px;margin-right:6px">Wheel It Names
      </a>
      <nav aria-label="Main">
        ${links.map(([href, label]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ')}
      </nav>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="inner glass glass-1">
      <div class="cols">
        <div>
          <p class="wordmark" style="font-size:20px;margin:0 0 6px">Wheel It Names</p>
          <p class="small" style="margin:0">A free, private notebook for the people you meet. Nothing leaves your device.</p>
        </div>
        <div>
          <h3>Wheel It Names</h3>
          <ul>
            <li><a href="/app/">Open the app</a></li>
            <li><a href="/guides/">Guides</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/support">Support this project</a></li>
          </ul>
        </div>
        <div>
          <h3>Small print</h3>
          <ul>
            <li><a href="/privacy">Privacy policy</a></li>
            <li><a href="/cookies">Cookies and consent</a></li>
            <li><a href="/terms">Terms of use</a></li>
            <li><a href="#" data-cookie-settings>Cookie settings</a></li>
          </ul>
        </div>
      </div>
      <p class="small" style="margin:16px 0 0">Made in the United Kingdom. &copy; 2026 Wheel It Names. Built in British English.</p>
    </div>
  </div>
</footer>`;
}

function consentBanner() {
  return `<div class="consent-banner glass glass-3" id="consent" hidden role="region" aria-label="Cookie choices">
  <p style="margin:0 0 4px;font-family:var(--font-display);font-weight:600">A choice about cookies</p>
  <p class="small" style="margin:0">Wheel It Names stores nothing on your device for advertising unless you agree. The app itself never uses analytics or advertising cookies. Read the <a href="/cookies">cookie policy</a>.</p>
  <div class="actions">
    <button class="btn btn-primary btn-sm" data-consent="accepted">Accept ads</button>
    <button class="btn btn-secondary btn-sm" data-consent="rejected">Reject</button>
    <a class="btn btn-text btn-sm" href="/cookies">Manage choices</a>
  </div>
</div>`;
}

export function page({ slug, title, description, h1, body, active, jsonLd, image }) {
  const url = `${site.siteUrl}${slug}`;
  const ogImage = image ? `${site.siteUrl}${image}` : `${site.siteUrl}/brand/og-image.png`;
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0A0E1F">
<link rel="icon" href="/brand/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/fredoka-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/${process.env.SITE_CSS ?? 'site.css'}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Wheel It Names">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${ogImage}">
<script type="application/ld+json">${JSON.stringify(jsonLd ?? { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Wheel It Names', url: site.siteUrl })}</script>
</head>
<body>
<a href="#main" class="skip-link">Skip to content</a>
${header(active)}
<main id="main" class="container">
${body}
</main>
${footer()}
${consentBanner()}
<script type="module" src="/assets/${process.env.SITE_JS ?? 'site.js'}"></script>
</body>
</html>`;
}

function write(urlPath, html, aliases = []) {
  const clean = urlPath.replace(/\/$/, '');
  const dir = join(dist, clean, 'index.html');
  mkdirSync(dirname(dir), { recursive: true });
  writeFileSync(dir, html);
  for (const alias of aliases) {
    const file = join(dist, alias);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
}

function guideBody(g) {
  const toc = g.sections.length > 4
    ? `<nav class="toc glass glass-1" aria-label="On this page"><p style="margin:0;font-family:var(--font-display);font-weight:600">On this page</p><ol>${g.sections.map((s) => `<li><a href="#${s.id}">${esc(s.heading)}</a></li>`).join('')}</ol></nav>`
    : '';
  const adSlot = (slot) => site.adsenseClient && slot
    ? `<div class="ad-slot" data-ad-slot="${slot}"><p class="ad-label">Advertisement</p><div class="ad-box">Ad space</div></div>`
    : '';
  let inserted = 0;
  const paragraphs = [];
  if (toc) paragraphs.push(toc);
  g.sections.forEach((s, si) => {
    paragraphs.push(`<h2 id="${s.id}">${esc(s.heading)}</h2>`);
    s.paragraphs.forEach((p, pi) => {
      paragraphs.push(`<p>${p}</p>`);
      inserted++;
      if (inserted === 3 || (inserted === 6 && g.sections.length > 4)) {
        paragraphs.push(adSlot(inserted === 3 ? site.adSlots.inArticle1 : site.adSlots.inArticle2));
      }
    });
  });
  return `<article class="article-header">
  <div class="article glass glass-1" style="padding:20px">
    <p class="eyebrow">Guides</p>
    <h1 style="margin:8px 0 12px">${esc(g.title)}</h1>
    <div class="byline"><span>By ${esc(site.author)}</span><span>Last updated <time datetime="${g.updatedIso}">${g.updated}</time></span><span>${g.minutes} minute read</span></div>
    <img src="${g.image}" alt="${esc(g.imageAlt)}" width="1600" height="900" loading="eager">
    <div class="prose">
      <p style="font-size:19px">${g.standfirst}</p>
      ${paragraphs.join('\n      ')}
    </div>
    <div class="try-panel glass glass-2">
      <div>
        <p style="margin:0;font-family:var(--font-display);font-weight:600">Try it in the app</p>
        <p class="small" style="margin:4px 0 0">${esc(g.tryIt)}</p>
      </div>
      <a class="btn btn-primary" href="/app/">Open Wheel It Names</a>
    </div>
    <nav aria-label="More guides" class="glass glass-1" style="padding:20px">
      <p style="margin:0 0 8px;font-family:var(--font-display);font-weight:600">Keep reading</p>
      <ul style="margin:0;padding-left:18px">
        ${g.related.map((slug) => {
          const r = guides.find((x) => x.slug === slug);
          return r ? `<li><a href="/guides/${r.slug}">${esc(r.title)}</a></li>` : '';
        }).join('')}
      </ul>
    </nav>
    <p class="small" style="margin-top:24px">${esc(g.sources)}</p>
  </div>
</article>`;
}

export function buildContent() {
  // Home
  const homeLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Wheel It Names',
        url: `${site.siteUrl}/app/`,
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Any modern browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
        description: 'A free, private notebook for remembering the names of people you meet.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
  write('/', page(Object.assign(pages.home, { active: '/', jsonLd: homeLd })), []);
  // write() for '/' lands in dist/index.html

  // Guides index
  write('/guides', page(Object.assign(pages.guidesIndex, {
    active: '/guides/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Guides to remembering names',
      url: `${site.siteUrl}/guides/`,
      hasPart: guides.map((g) => ({ '@type': 'Article', headline: g.title, url: `${site.siteUrl}/guides/${g.slug}` })),
    },
  })), ['guides.html']);

  // Guides
  for (const g of guides) {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.title,
      description: g.description,
      image: `${site.siteUrl}${g.image}`,
      datePublished: g.publishedIso,
      dateModified: g.updatedIso,
      author: { '@type': 'Person', name: site.author },
      publisher: { '@type': 'Organization', name: 'Wheel It Names', url: site.siteUrl },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.siteUrl}/guides/${g.slug}` },
      inLanguage: 'en-GB',
    };
    write(`/guides/${g.slug}`, page({
      slug: `/guides/${g.slug}/`,
      title: g.metaTitle,
      description: g.description,
      h1: g.title,
      body: guideBody(g),
      active: '/guides/',
      jsonLd: ld,
      image: g.image,
    }), [`guides/${g.slug}.html`]);
  }

  for (const [key, p] of Object.entries(pages)) {
    if (key === 'home' || key === 'guidesIndex') continue;
    const alias = key === 'p404' ? '404.html' : `${key}.html`;
    write(`/${p.slug}`, page({ ...p, active: p.active ?? `/${p.slug}`, jsonLd: p.jsonLd }), [alias]);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildContent();
  console.log('content pages written');
}
