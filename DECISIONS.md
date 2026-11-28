# Decisions

A record of the choices made while building Wheel It Names, in the order they
were made. Where the brief left room, the decision is here rather than in a
conversation.

## Product and scope

1. **British English throughout.** Spelling, dates (`28 Nov 2026`) and tone follow
   UK usage. `lang="en-GB"` is set on every page, including the app shell.
2. **No accounts, ever.** There is no sign-in, no email capture and no server
   database. The app is a static bundle and IndexedDB. This is enforced rather
   than promised: the app makes no cross-origin requests at all.
3. **One example person at first run.** Onboarding creates a single card (Priya
   Raman, the Thursday quiz) so the wheel is not empty on first use, and tells
   the person it can be deleted. Skipping onboarding creates nothing.
4. **Groups ship with five defaults** (Work, School, Neighbours, Family friends,
   Clubs) and a free-text field for others. There is no separate groups editor
   in version 1: the field accepts any new name, and the list of groups is
   derived from the people you have.
5. **Archive, not delete.** "Mark as saved in my contacts" sets `archived: true`.
   Archived people drop out of the wheel, search and practise but keep their
   notes and photos, and can be restored.
6. **The practise schedule is fixed at 1, 3 and 7 days** in a three-box Leitner
   system. A right answer moves up a box, a wrong answer returns to box one.
   There are no streaks, scores or notifications.
7. **The app version is 1.0.0** and shown in Settings.

## Technical

8. **Vite, TypeScript and Preact.** Preact keeps the app bundle at about 21 KB
   gzipped for the wheel, add sheet, search, practise and settings screens, well
   under the 120 KB budget.
9. **Content pages are generated at build time by a small Node script**
   (`scripts/prerender.mjs`) from `src/content`. They are plain semantic HTML
   with no framework at runtime, which keeps the advertising and search-engine
   review surface simple and fast. Each page is written twice: as
   `/guides/name/index.html` (canonical) and `/guides/name.html` (alias).
10. **The app lives at `/app/` in its own HTML entry.** Vite emits it to
    `dist/app/index.html`; the `.htaccess` serves that file for any unmatched
    path under `/app/`, giving clean client-side routes.
11. **Build order is fixed:** `tsc` type check, `vite build`, then
    `scripts/post-build.mjs` (content pages, CSS and JS for content pages,
    favicons, sitemap, manifest), then `scripts/audit.mjs`. The post-build step
    runs after Vite because `emptyOutDir` would otherwise sweep the prerendered
    pages away.
12. **Two storage layers.** People in IndexedDB via `idb`; settings in a separate
    `settings` object store. Both are versioned with a schema version from day
    one. If IndexedDB is unavailable the app falls back to in-memory storage and
    shows a clear warning that data will be lost.
13. **Photos are resized to 640 px on the long edge and stored as WebP at 0.8
    quality** on the device. No photo ever leaves the browser.
14. **Backups are JSON (with photos as base64) plus CSV (no photos).** Import
    merges by id and never overwrites a record that is newer on the device.
15. **Service worker.** Cache-first for the app shell, stale-while-revalidate for
    content pages. Offline support is an enhancement, so registration failure is
    silent.

## Design

16. **The glass recipe from the brief is used as written**, with the tinted base
    layer kept because it is what makes 4.5:1 text contrast possible over the
    brightest part of the gradient. Measured: 6.08:1 in dark, 15.65:1 in light.
17. **Corner radius is capped at 14 px** (`--r-lg`). Avatars are 12 px rounded
    squares, never circles. There are no pill buttons, no round cards and no
    999 px radii anywhere; `scripts/audit.mjs` fails the build if one appears.
18. **One accent is reserved.** The warm gradient (amber to coral) is used only
    for Shuffle and the gratitude card, so it means "something playful" rather
    than decorating everything.
19. **The wheel renders 13 cards.** Cards within six positions of the centre are
    drawn, the rest are virtualised. Only the centred card is interactive and
    above the glass layers; the others are dimmed and blurred by distance.
20. **Keyboard and screen reader support is not an add-on.** The wheel is a
    `listbox` with `aria-activedescendant`, Up and Down, Page Up and Page Down,
    Home, End, first-letter jumps and Enter to open. A List view toggle is
    always available and is fully equivalent.
21. **Reduce motion, reduce transparency, forced colours and 200 percent zoom**
    are handled with media queries plus Settings toggles stored per device.
22. **Fonts are self-hosted** from Fontsource's Latin subsets: Fredoka 500, 600,
    700; Manrope 400 to 700; DM Mono 400 and 500. Only Fredoka 600 is preloaded.

## Imagery

23. **The logo mark is the style reference for every other asset.** It is a
    magenta-keyed render matted to transparency with `scripts/matte.py`, then
    used as the image reference for the app icon, tab icons, action icons and
    illustrations.
24. **Icons were moved from a magenta key to a black key.** The glass palette
    contains orchid magentas that sit too close to the key, so keying on
    luminance on a flat black field separates cleanly. `scripts/matte.py`
    supports both and each asset records which was used.
25. **Action icons ship as sliced PNGs** in `public/brand/actions/`, sized 384 px
    and displayed at 24 to 28 px, rather than as a sprite sheet, so each can be
    cached, described and swapped individually later.
26. **The wordmark is type, not artwork.** Fredoka 600 with the brand gradient
    clipped to the text. The image model is never asked to draw letters.
27. **The Open Graph card is assembled from artwork in the build** rather than
    generated, so it stays in step with the brand.

## Money

28. **Advertising is off by default.** `adsenseClient` and every ad slot id are
    empty strings in `src/config.ts`. When empty, no ad markup is rendered, no
    placeholder is shown and no script is requested. `public/ads.txt` ships as a
    commented template for the same reason.
29. **Consent comes before anything else.** Nothing advertising-related loads
    before a choice. Accept, Reject and Manage are the same size and prominence.
    The choice is stored in `localStorage` with a timestamp and expires after six
    months. Reject is honoured by never loading the ad script.
30. **The consent banner appears on content pages only**, because the app itself
    loads nothing third-party. The app links to the privacy and cookie pages.
31. **Donations never gate a feature.** `donateUrl` is empty until the payment
    provider is connected; the Support page and the gratitude card explain the
    position honestly and the card appears at most once every 30 days.

## Deployment

32. **GitHub Actions builds and tests, then deploys `dist/` to Hostinger**, by
    two routes that do not conflict: an FTPS upload with
    `SamKirkland/FTP-Deploy-Action` (secrets `FTP_HOST`, `FTP_USERNAME`,
    `FTP_PASSWORD`, nothing committed) and the generated `deploy` branch
    described below.
33. **`.htaccess` carries the redirects, SPA fallback, compression, caching,
    security headers and a strict CSP** for HTML. The CSP allows own files only;
    the ad and consent origins are commented as the single place to widen it.
34. **`sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated at
    build time** from the page and guide lists, so they cannot drift.
35. **A post-deploy check script fetches every key URL and reports status
    codes.** It can also run locally against `dist/` with `--local`, which is how
    it is tested in CI before deploying.
36. **Static audits gate the build.** `scripts/audit.mjs` checks the metadata,
    heading structure, emoji, radius cap, contrast and local assets without
    needing a browser, so the deploy cannot ship a page that fails those rules
    even if the browser tests are skipped.
37. **The workflow publishes the built site to a `deploy` branch** as well as
    uploading over FTPS. Hostinger's own Git deployment copies a branch into
    `public_html` and runs no build, so a branch holding source code serves
    nothing. `deploy` is generated output, rebuilt from empty on every push so
    removed pages actually leave the server, and never edited by hand.
38. **The FTP upload is optional.** If its three secrets are absent the upload
    step reports that and skips, while the `deploy` branch still publishes. One
    route failing does not stop the other.
39. **Browser checks run in their own job**, after the build and before the
    publish. A Chromium download problem is reported on its own rather than
    leaving the site half deployed.
40. **`scripts/publish-site.mjs` writes the copy outside the repository by
    default** and refuses to finish without `index.html`, `.htaccess` and
    `app/index.html`, the three files whose absence takes the whole site down.

41. **Resizing and re-encoding uses sharp, not ImageMagick.** The first CI run
    failed at `spawnSync convert ENOENT`: the build depended on a system package
    the runner did not have. sharp is a normal npm dependency with prebuilt
    binaries, so `npm ci` is all the build needs. Verified by putting a failing
    stub named `convert` first on the PATH and rebuilding clean.
42. **`scripts/build-ci.mjs` runs the build and turns any failure into
    annotations**, because the job log and artefacts were not retrievable in
    this environment. The reason is now on the run itself.

43. **`site.css` imports the design system rather than restating it.** The
    content pages are plain HTML, so their stylesheet has to carry the tokens,
    fonts, glass and components as well as the page-level rules. It once did
    not, and every page shipped as unstyled text while the app, with its own
    bundle, looked fine. The audit now fails the build if site.css loses the
    tokens, fonts, glass or key layout rules, or falls below 8 KB.
44. **Font URLs stay root-relative** by marking `/fonts` and `/brand` as
    external in the esbuild step, so the already-published files are not
    re-hashed into `assets/`.

## Content and imagery, as built

45. **The twelve guides run 917 to 1,071 words each**, inside the 900 to 1,400
    range, with a table of contents over 1,000 words, a source line, two or
    three internal links and a "Try it in the app" panel.
46. **Every illustration is either a model render matted to transparency or a
    plate drawn by `scripts/plates.py`.** The split is recorded in
    `ASSET_LOG.md`, along with which are model renders and which are drawn, so
    the distinction is never blurred.
47. **The plates use a real glass recipe in code**: a tinted body, two crossing
    refraction sweeps, a top sheen, a specular rim with an outer glow and a soft
    contact shadow, over a layered gradient field with film grain. Each is about
    20 to 25 KB as AVIF at 1600 px wide.
48. **Empty states are transparent PNGs**, so the same artwork works on the dark
    and light app backgrounds without a halo.
49. **The social card carries the wordmark in real Fredoka 600**, set with
    ImageMagick in the build rather than drawn by the image model.

## Shipping weight

50. **The build prunes artwork the pages do not reference.** `public/` holds the
    source renders, the icon sheets and the PNG masters; `scripts/prune-dist.mjs`
    deletes anything unreferenced from `dist/` before the audit runs. This took
    the deploy from 37 MB to 2.8 MB without losing a single referenced file.
51. **Raster art is right-sized for its slot at build time**: tab icons at 96 px
    for a 24 px button, a 512 px touch icon, onboarding plates at 768 px wide,
    a 128 px header mark.
52. **The service worker learns the hashed bundle names during the build**, so a
    first visit really can be served offline. A static shell list would have
    broken on every deploy.

## Testing

53. **Vitest covers the data layer, search, sort, export, import and the spaced
    repetition logic**, including a full JSON round-trip with a photo.
54. **A jsdom test renders the real Preact app**, walks onboarding, adds a person
    with only a name, and asserts the tab bar and the no-emoji rule.
55. **Playwright covers the user journeys in a real browser** (add, search, wheel
    keyboard control, list view, export and import, offline shell) and runs axe
    against every page and the app shell at WCAG 2.2 AA.
56. **Verify in the sandbox where possible.** Chromium cannot be
    downloaded in the build environment used here, so the Playwright and axe
    suites are wired for CI and the equivalent checks are performed statically
    and in jsdom locally. This is called out in the completion summary rather
    than glossed over.
57. **The wheel draws at most thirteen cards** around the selected one, so the
    cost of a frame does not grow with the library. With 500 people only the
    cards near the centre exist in the DOM, and the list view carries all 500
    for anyone who prefers a plain list.
58. **Thirty-one tests run in CI and locally**: the data layer, search and sort,
    export and import with a photo, the spaced repetition schedule, the app
    shell, four full journeys (practise, list view, archive, notes) and five
    accessibility structure checks (button names, form labels, dialog semantics,
    listbox semantics, live regions) and the 500-person wheel against the full
    list view.
