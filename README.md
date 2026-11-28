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

## Deploying to Hostinger

There are two routes. Use either; they do not conflict.

### Route A: Hostinger's own Git deployment (no FTP secrets)

Hostinger's Git deployment copies a branch into `public_html` and runs no build,
so the branch it points at must contain the **built site**, not the source code.
The workflow therefore publishes `dist/` to a `deploy` branch on every push.
`deploy` is generated output: never edit it by hand.

1. Push to `main` (or run the workflow from the Actions tab) and wait for the
   green tick. The `publish` job creates or updates the `deploy` branch.
2. In hPanel open Websites, Manage, Advanced, Git.
3. Repository: `https://github.com/sack1978zack-cpu/Wheelitnames.git`
   Branch: `deploy`
   Directory: leave empty, so it deploys into `public_html`.
4. Click Deploy. `public_html` must be empty for the first Git deployment, so
   clear any leftover files from earlier uploads first.
5. Optional: copy the webhook URL from Auto Deployment into the GitHub
   repository settings under Webhooks, content type `application/json`, so a
   push redeploys without pressing Deploy.

Only `main` publishes. A working branch runs the build and the checks without
touching the `deploy` branch, so an unreviewed branch cannot replace the live
site.

If the site loads but is unstyled or 404s on `/app/`, the `.htaccess` file did
not arrive. File Manager hides dotfiles by default: use Show hidden files and
confirm `.htaccess` sits directly in `public_html`. A `htaccess.txt` copy is
published alongside it in the deploy branch for reference.

The build needs no system packages. Resizing runs through `sharp`, an ordinary
npm dependency, so `npm ci` is enough on any machine and in CI.

### Route B: GitHub Actions over FTPS

Built by GitHub Actions on every push to `main`:

1. `npm ci`
2. `npm run lint` (TypeScript)
3. `npm test` (Vitest)
4. `npm run build`
5. `node scripts/post-deploy-check.mjs --local` against `dist/`
6. Upload `dist/` to `public_html/` over FTPS with
   `SamKirkland/FTP-Deploy-Action`
7. `node scripts/post-deploy-check.mjs` against the live site

The browser checks run in a separate `browser` job so a Chromium problem is
reported on its own and never blocks publishing.

If the `FTP_HOST`, `FTP_USERNAME` and `FTP_PASSWORD` secrets are absent, this
route is skipped with a message and the `deploy` branch is still published.

### Repository secrets for Route B

| Secret | Where to find it |
| --- | --- |
| `FTP_HOST` | hPanel, Files, FTP Accounts: usually `ftp.yourdomain.co.uk` or the server hostname |
| `FTP_USERNAME` | The FTP account user name |
| `FTP_PASSWORD` | That account's password |

Add them under Settings, Secrets and variables, Actions, New repository secret.
Never commit them.

### Before the first deploy, either route

1. Confirm that the domain's document root is `public_html` (the default on
   Hostinger shared hosting).
2. Make sure SSL is active for the domain: hPanel, Security, SSL. The
   `.htaccess` forces HTTPS, so an inactive certificate would break the site.
3. Run the workflow once with the Actions tab, then Run workflow, to check
   everything before relying on a push.

`public/.htaccess` is copied into `dist/` by the build. It handles the
redirects, the `/app/` single-page fallback, compression, caching, security
headers and the 404 page.

## Checks you can run

```bash
npm run lint                     # TypeScript
npm test                         # 31 unit and render tests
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

## Fair Turns: the recurring-job wheel

Open `/fair-turns/` (or choose **Try Fair Turns** on the homepage). Fair Turns
is for groups rotating a recurring job, not picking a one-off winner. Add a job
and 2–24 names, then spin once per turn. Each round uses every name once; the
next round may start with the person who ended the last one. Undo an accidental
pick or download the full history as CSV. One rotation is saved per browser;
replacing it replaces the history, so download anything you want to keep first.
No account, permissions, server storage or advertising scripts on the tool page.

For the Hostinger Git route above, merge the feature PR into `main` first. Once
GitHub Actions publishes `deploy`, connect that branch (not the source branch)
to the domain’s empty `public_html` in hPanel and enable automatic deployment
if desired. Confirm that `/fair-turns/`, `/app/` and `/guides/` load over HTTPS.
The default canonical domain is `wheelitnames.co.uk`.

For AdSense, use public guide pages, not the wheel or notebook. Keep the ad
settings disabled until Google approves the domain, the real publisher ID is
in `ads.txt`, and the required certified consent platform and privacy updates
are in place. This repository does not include an approved publisher account
or a production consent platform.
