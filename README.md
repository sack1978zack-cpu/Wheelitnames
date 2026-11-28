# Wheel It Names

A free, private notebook for remembering the names of people you meet.

Add a name in about five seconds, along with where you met and one detail that
will jog your memory. Find people later by anything you remember, flip through
a 3D wheel of glass cards, or practise names in short rounds.

- No account, no sign-up, no analytics.
- Everything is stored in the browser on the person's own device.
- Works offline and installs to the home screen.
- Export everything as JSON or CSV at any time.

## Running it locally

```bash
npm ci
npm run dev        # http://localhost:5173/app/ for the app
npm run build      # static site into dist/
npm run preview    # serves dist/ at http://localhost:4173
```

`npm run build` runs, in order: the TypeScript check, the Vite build of the app,
`scripts/post-build.mjs` (content pages, site CSS and JS, favicons, sitemap,
manifest), and `scripts/audit.mjs` (static accessibility, metadata and contrast
checks that fail the build on a problem).

## Project layout

```
app/index.html            Vite entry for the app, emitted to /app/
src/app/                  Preact app, routes and shared components
src/content/              All page and guide copy, plus the content-page script
src/lib/                  db.ts, srs.ts, export.ts, consent.ts, ads.ts
src/styles/               tokens.css, glass.css, base.css, components.css, site.css
public/brand/             Generated artwork, icons and illustrations
public/fonts/             Self-hosted woff2 files (Fredoka, Manrope, DM Mono)
public/.htaccess          Hosting rules for Hostinger
scripts/                  Build, matte, audit and post-deploy tools
e2e/                      Playwright smoke tests and axe checks
tests/                    Vitest unit tests (data, search, export, srs, app render)
```

## Adding or changing content

The guides live in `src/content/index.mjs` as structured data: sections with a
heading id and paragraphs. Edit the copy there, run `npm run build`, and the
page, its table of contents, its JSON-LD and the sitemap all update together.
Page-level copy for About, Privacy and the rest lives in `src/content/pages.mjs`.

Guides use British English, cite a source for any scientific claim, and link to
the app at the end.

## Configuration

`src/config.ts` holds `siteUrl`, `donateUrl`, `adsenseClient`, `adSlots`,
`contactEmail` and `appVersion`. Empty values switch the feature off cleanly:
no markup, no placeholder and no script.

To turn on advertising:

1. Set `adsenseClient` and the slot ids in `src/config.ts` and in
   `src/content/index.mjs` (which drives the server-rendered ad slots).
2. Uncomment the `ads.txt` record and add the real publisher id.
3. Widen the `Content-Security-Policy` block in `public/.htaccess` for the ad and
   consent origins, and use a certified consent management platform.
4. Never add an ad inside `/app/`.

To turn on donations: set `donateUrl` in `src/config.ts`. The Support page and
the export gratitude card come to life on their own.

## Deployment: GitHub to Hostinger

Built by GitHub Actions on every push to `main`:

1. `npm ci`
2. `npm run lint` (TypeScript)
3. `npm test` (Vitest)
4. `npm run build`
5. Playwright smoke tests and axe checks
6. `node scripts/post-deploy-check.mjs --local` against `dist/`
7. Upload `dist/` to `public_html/` over FTPS with
   `SamKirkland/FTP-Deploy-Action`
8. `node scripts/post-deploy-check.mjs` against the live site

### Repository secrets

| Secret | Where to find it |
| --- | --- |
| `FTP_HOST` | hPanel, Files, FTP Accounts: usually `ftp.yourdomain.co.uk` or the server hostname |
| `FTP_USERNAME` | The FTP account user name |
| `FTP_PASSWORD` | That account's password |

Add them under Settings, Secrets and variables, Actions, New repository secret.
Never commit them.

### First-time Hostinger setup

1. In hPanel, open Websites, Manage, then Advanced, FTP Accounts and note or
   create an FTP account with access to `public_html`.
2. Confirm that the domain's document root is `public_html` (the default on
   Hostinger shared hosting).
3. Make sure SSL is active for the domain: hPanel, Security, SSL. The
   `.htaccess` forces HTTPS, so an inactive certificate would break the site.
4. Run the workflow once with the "Actions" tab, then Run workflow, to check the
   secrets before relying on a push.
5. The first deploy uploads everything; later deploys are incremental.

`public/.htaccess` is copied into `dist/` by the build and uploads with it. It
handles the redirects, the `/app/` single-page fallback, compression, caching,
security headers and the 404 page.

## Checks you can run

```bash
npm run lint                     # TypeScript
npm test                         # 21 unit and render tests
npm run e2e                      # Playwright + axe (needs a browser)
node scripts/post-deploy-check.mjs --local
node scripts/audit.mjs           # after a build
```

## Accessibility

The target is WCAG 2.2 AA. The wheel is an enhancement over a fully equivalent
list view, with keyboard control and `aria-activedescendant` announcements.
`prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-color-scheme`
and forced colours are all honoured, and text remains usable at 200 percent zoom
and 320 px width. `scripts/audit.mjs` computes text contrast against the
lightest part of the glass surface on every build.

## Licence and credits

The copy, the guides and the code are original work. Fonts are Fredoka, Manrope
and DM Mono, self-hosted under the SIL Open Font License. See `ASSET_LOG.md` for
the image prompts and `DECISIONS.md` for the decisions behind the build.
