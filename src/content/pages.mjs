import { site, guides, faq } from './index.mjs';

const UPDATED = '28 Nov 2026';
const UPDATED_ISO = '2026-11-28';

const appButton = (label = 'Open the app') =>
  `<a class="btn btn-primary" href="/app/">${label}</a>`;

const homeBody = `
<section class="hero">
  <div class="hero-grid">
    <div>
      <p class="eyebrow">Free · No account · Works offline</p>
      <h1 style="font-size:clamp(34px,7vw,52px);margin:8px 0 16px">Never blank on a name again.</h1>
      <p style="font-size:19px;max-width:44ch">A free, private notebook for the people you meet. Nothing leaves your phone.</p>
      <p>New: <strong>Fair Turns</strong>, a rotation wheel for recurring jobs. Everyone gets a turn before anyone repeats.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
        <a class="btn btn-primary" href="/fair-turns/">Try Fair Turns</a>
        ${appButton()}
        <a class="btn btn-secondary" href="/guides/how-to-remember-names">Read the name guide</a>
      </div>
      <p class="small" style="margin-top:16px">Adds to your home screen. On iPhone: Share, then Add to Home Screen. On Android: menu, then Install app.</p>
    </div>
    <div class="hero-art glass glass-2" style="padding:12px">
      <img src="/brand/hero.avif" alt="A wheel of translucent glass name cards floating above a soft gradient horizon" width="2400" height="1500" fetchpriority="high">
    </div>
  </div>
</section>

<section aria-label="What it does" class="benefit-grid">
  <article class="glass glass-1 benefit-card">
    <img src="/brand/tabs/add.png" alt="" width="48" height="48">
    <h3 style="margin:12px 0 6px">Five seconds to add</h3>
    <p class="small" style="margin:0">A name is enough. Place, detail and photo are there when you want them, folded away when you do not.</p>
  </article>
  <article class="glass glass-1 benefit-card">
    <img src="/brand/tabs/search.png" alt="" width="48" height="48">
    <h3 style="margin:12px 0 6px">Find anyone by anything</h3>
    <p class="small" style="margin:0">Search by name, place, group or the detail you remember. "Who did I meet at the quiz?" works.</p>
  </article>
  <article class="glass glass-1 benefit-card">
    <img src="/brand/tabs/practise.png" alt="" width="48" height="48">
    <h3 style="margin:12px 0 6px">Practise without pressure</h3>
    <p class="small" style="margin:0">Short rounds of ten names, scheduled at one, three and seven days. No streaks, no scores.</p>
  </article>
</section>

<section aria-labelledby="how" style="margin-top:48px">
  <h2 id="how">How it works</h2>
  <div class="step-grid">
    <article class="glass glass-1 step-card">
      <img src="/brand/onboarding-1.avif" alt="Two glass spheres meeting, with a name card between them" width="1600" height="1200" loading="lazy">
      <h3>Meet someone</h3>
      <p class="small">You say hello. You will want their name next week.</p>
    </article>
    <article class="glass glass-1 step-card">
      <img src="/brand/onboarding-2.avif" alt="A glass card with a plus sign and a stopwatch ring" width="1600" height="1200" loading="lazy">
      <h3>Note it in seconds</h3>
      <p class="small">Name, place, one detail. Save with the Return key.</p>
    </article>
    <article class="glass glass-1 step-card">
      <img src="/brand/onboarding-3.avif" alt="A rotating wheel of glass cards, one lit at the front" width="1600" height="1200" loading="lazy">
      <h3>Find them later</h3>
      <p class="small">Spin the wheel, search, or practise for two minutes.</p>
    </article>
  </div>
</section>

<section class="glass glass-2" style="padding:28px;margin-top:40px" aria-labelledby="privacy-promise">
  <p class="eyebrow">The promise</p>
  <h2 id="privacy-promise" style="margin:8px 0 12px">Everything stays on this device</h2>
  <p style="max-width:60ch">There is no account and no sign-up. Names, notes and photos are stored in your own browser using IndexedDB. Nothing is uploaded, there is no analytics inside the app, and you can export everything as a file at any time.</p>
  <p class="small" style="margin-bottom:0">Free to use. Guide pages carry a small number of display adverts, and there is an optional way to support the hosting. Neither appears inside the app.</p>
</section>

<section aria-labelledby="faq" style="margin-top:48px">
  <h2 id="faq" style="margin-bottom:16px">Questions people ask</h2>
  ${faq.map((f, i) => `<details class="faq-item glass glass-1"${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p class="small" style="margin:8px 0 0">${f.a}</p></details>`).join('\n  ')}
</section>

<section aria-labelledby="reading" style="margin-top:48px">
  <h2 id="reading" style="margin-bottom:16px">Read before you meet someone new</h2>
  <div class="guide-grid">
    ${guides.slice(0, 4).map((g) => `<article class="glass glass-1 guide-card">
      <img src="${g.image}" alt="${g.imageAlt}" width="1600" height="900" loading="lazy">
      <div class="body">
        <h3 style="font-size:19px;margin-bottom:6px"><a href="/guides/${g.slug}" style="color:inherit;text-decoration:none">${g.title}</a></h3>
        <p class="small" style="margin:0">${g.standfirst}</p>
      </div>
    </article>`).join('\n    ')}
  </div>
  <p style="margin-top:16px"><a href="/guides/">All twelve guides</a></p>
</section>

<section class="glass glass-1" style="padding:24px;margin-top:40px" aria-labelledby="support-home">
  <h2 id="support-home" style="font-size:22px;margin-bottom:8px">Support this project</h2>
  <p class="small" style="margin-bottom:12px">Wheel It Names is free and always will be. Donations pay for hosting, the domain and the maker's time. Nothing is ever locked behind them.</p>
  <a class="btn btn-secondary" href="/support">How support works</a>
</section>
`;

const guidesIndexBody = `
<div style="padding:32px 0 8px">
  <p class="eyebrow">Guides</p>
  <h1 style="font-size:clamp(28px,5vw,40px);margin:8px 0 12px">Remembering names, properly</h1>
  <p style="max-width:60ch">Twelve practical guides on names: techniques that work, what to say when one goes missing, and how to keep a whole class or family straight.</p>
</div>
<div class="guide-grid">
${guides.map((g) => `<article class="glass glass-1 guide-card">
  <img src="${g.image}" alt="${g.imageAlt}" width="1600" height="900" loading="lazy">
  <div class="body">
    <p class="eyebrow">${g.minutes} minute read</p>
    <h3 style="font-size:19px;margin:6px 0"><a href="/guides/${g.slug}" style="color:inherit;text-decoration:none">${g.title}</a></h3>
    <p class="small" style="margin:0">${g.standfirst}</p>
  </div>
</article>`).join('\n')}
</div>
<div class="try-panel glass glass-2" style="margin-top:32px">
  <div><p style="margin:0;font-family:var(--font-display);font-weight:600">Reading is good. Notes are better.</p><p class="small" style="margin:4px 0 0">Add the person you met today and see how it feels.</p></div>
  ${appButton()}
</div>
`;

const aboutBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">About</p>
  <h1 style="margin:8px 0 16px">Why this exists</h1>
  <div class="prose">
    <p>Wheel It Names started with a small, common failure. I had lived in the same street for a year and still could not reliably name the man two doors down. I had met him at least fifteen times. I always meant to write his name down, and I never did, because phone notes are a mess and contacts apps are for people you already know well.</p>
    <p>So I built the smallest thing that solves it: a pocket notebook for people you have met but not yet saved as contacts. A name, a place, one detail. Five seconds. Then a way to find them again when your memory does the thing it always does.</p>
    <h3>What it is not</h3>
    <p>It is not a social network and it is not a contact manager. There is no sharing, no feed, no profile and no score. There is no account, because an account would mean a server, and a server would mean your notes leaving the device. They do not.</p>
    <h3>How it is paid for</h3>
    <p>Guide pages carry a small number of display adverts, and there is an optional donation link. The app itself has no adverts and never will. Ads on a page you choose to read are a fair trade; an advert over a name you are trying to recall is not.</p>
    <h3>Who made it</h3>
    <p>Built in the United Kingdom. Written in British English. If something is wrong, unclear or could be kinder, the contact address below reaches a person.</p>
    <p class="small">Version 1.0.0, last updated <time datetime="${UPDATED_ISO}">${UPDATED}</time>.</p>
  </div>
</article>
`;

const contactBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">Contact</p>
  <h1 style="margin:8px 0 16px">Get in touch</h1>
  <div class="prose">
    <p>Email <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>. There is no form to fill in and no ticket number. Messages are read by one person, usually within a few days.</p>
    <p>Useful things to tell me: a bug with the phone and browser you were using, a guide that was unclear, a name that a screen reader pronounced badly, or a suggestion for a guide.</p>
    <p>Please do not send personal names or notes from your own app. I do not need them and cannot see them in any case.</p>
  </div>
</article>
`;

const privacyBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">Privacy policy</p>
  <h1 style="margin:8px 0 16px">Your data, plainly explained</h1>
  <div class="prose">
    <p class="small">Last updated <time datetime="${UPDATED_ISO}">${UPDATED}</time>.</p>
    <h3>The short version</h3>
    <p>Everything you put into Wheel It Names stays in your own browser on your own device. There is no account, no server database and no upload. I cannot see your notes, and neither can anyone else unless they have access to your device.</p>
    <h3>What is stored, and where</h3>
    <p>Names, places, details, groups, pronunciation notes, notes, dates and optional photos are stored in IndexedDB in your browser. Settings such as theme and whether haptics are on are stored separately, also in the browser. A small local preference records your cookie choice for this site.</p>
    <p>Fair Turns stores your rotation name, participant list and pick history in localStorage on this browser. It does not upload them or load advertising. Use Clear saved rotation on the tool page to remove the saved data.</p>
    <p>Nothing in the app is sent over the network other than the files needed to load the app itself.</p>
    <h3>Photos</h3>
    <p>If you add a photo, it is resized to 640 pixels on the long edge and stored on your device as part of the person's record. It is never uploaded.</p>
    <h3>Cookies and advertising</h3>
    <p>The app uses no analytics and no advertising. Content pages such as the home page and guides may show display adverts, and any advertising script only loads after you accept through the consent banner. You can change your choice at any time using Cookie settings in the footer, and no advertising is shown to anyone who rejects.</p>
    <h3>Retention and deletion</h3>
    <p>Your data stays until you delete it. You can delete one person, or delete all data, from inside the app. Clearing your browser's site data also removes everything, which is why the app offers a backup export and will gently remind you after ten new people or thirty days.</p>
    <h3>Export and portability</h3>
    <p>Export gives you a JSON file containing every record, including photos, and a CSV for spreadsheets. You own that file.</p>
    <h3>Your rights</h3>
    <p>Under UK GDPR you have rights of access, correction, erasure, restriction and portability. Because your data is held only on your device and I never receive it, these rights are exercised directly in the app. If you have a question about the site itself, email <a href="mailto:${site.contactEmail}">${site.contactEmail}</a>.</p>
    <h3>Children</h3>
    <p>Wheel It Names is a general-purpose notebook and does not knowingly collect information from anyone, because it collects nothing at all.</p>
    <h3>Changes</h3>
    <p>If this policy changes, the date at the top changes with it. The app's own storage behaviour will only ever become more private, never less.</p>
  </div>
</article>
`;

const cookiesBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">Cookies and consent</p>
  <h1 style="margin:8px 0 16px">Cookies, plainly</h1>
  <div class="prose">
    <p class="small">Last updated <time datetime="${UPDATED_ISO}">${UPDATED}</time>.</p>
    <h3>What the app stores</h3>
    <p>The app stores your people and settings in IndexedDB and a cookie choice in localStorage. Neither is a tracking cookie, and neither leaves your device.</p>
    <p>Fair Turns uses localStorage to remember your current rotation and pick history. You can clear it from the tool at any time.</p>
    <h3>Advertising cookies on content pages</h3>
    <p>If advertising is enabled on guide pages, Google AdSense may set cookies or use local storage to serve and measure adverts. Those scripts load only after you press Accept in the banner. When adverts are not configured, no advertising script loads at all.</p>
    <h3>Your choices</h3>
    <p>Accept, Reject and Manage are equally prominent in the banner. Reject means no advertising script loads and no advertising identifier is stored. Requests for non-personalised adverts are made when you reject.</p>
    <p>Your choice is remembered for six months, after which the banner appears once more. You can change it any time with the Cookie settings link in the footer.</p>
    <h3>Consent basis</h3>
    <p>This site operates under UK GDPR and PECR. Non-essential storage is only used after consent, and analytics is not used at all.</p>
    <div class="try-panel glass glass-2">
      <p style="margin:0" class="small">Need to change your choice?</p>
      <a class="btn btn-secondary" href="#" data-cookie-settings>Open cookie settings</a>
    </div>
  </div>
</article>
`;

const termsBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">Terms of use</p>
  <h1 style="margin:8px 0 16px">The short terms</h1>
  <div class="prose">
    <p class="small">Last updated <time datetime="${UPDATED_ISO}">${UPDATED}</time>.</p>
    <h3>Using the app</h3>
    <p>Wheel It Names is free to use for personal purposes. You keep ownership of everything you write and store. The app is provided as it is, without a warranty that it will suit a particular purpose.</p>
    <h3>Your responsibilities</h3>
    <p>You are responsible for keeping backups and for what you record about other people. Please use it kindly: note what helps you remember someone, not anything you would not want them to read over your shoulder.</p>
    <h3>No guarantee against data loss</h3>
    <p>Because your data lives in your browser, clearing site data, using private browsing or losing a device will remove it. The app offers export for exactly this reason, and I strongly encourage you to use it.</p>
    <h3>Content and guides</h3>
    <p>The guides are general information, written with care but not professional advice. Sources are cited where a claim rests on research.</p>
    <h3>Changes</h3>
    <p>The app and these terms may change. Material changes will be noted on this page with a new date.</p>
  </div>
</article>
`;

const supportBody = `
<article class="glass glass-1" style="padding:28px;margin:24px 0">
  <p class="eyebrow">Support</p>
  <h1 style="margin:8px 0 16px">Keeping it free</h1>
  <div class="prose">
    <p>Wheel It Names is free, has no account and no paid tier. Nothing in the app is behind a donation.</p>
    <p>There are two small sources of money, and both are visible where they appear:</p>
    <ul>
      <li>A small number of display adverts on guide pages. Never inside the app.</li>
      <li>Optional donations from people who find it useful.</li>
    </ul>
    <h3>What donations pay for</h3>
    <ul>
      <li>Hosting, which costs a modest amount each month.</li>
      <li>The domain name, renewed every year.</li>
      <li>The maker's time writing guides, answering email and fixing bugs.</li>
    </ul>
    <p>There is no goal bar, no counter and no nagging. If you donate, thank you; if you do not, the app is identical.</p>
    <div class="try-panel glass glass-2">
      <p style="margin:0" class="small">A donation link will appear here once the payment provider is connected.</p>
      <a class="btn btn-secondary" href="mailto:${site.contactEmail}">Ask about support</a>
    </div>
    <h3>Other ways to help</h3>
    <p>Tell one person who keeps forgetting names. Send a correction to a guide. Report a bug with your browser and phone model. Those are worth as much as money.</p>
  </div>
</article>
`;

const notFoundBody = `
<div class="glass glass-1" style="padding:32px;margin:32px 0;text-align:center">
  <img src="/brand/empty-no-results.png" alt="" width="180" height="180" style="margin:0 auto 16px">
  <h1 style="margin-bottom:8px;font-size:30px">That page is not here</h1>
  <p style="margin:0 auto 20px;max-width:52ch">The link may be old, or the page may have moved. The app is still where you left it.</p>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    ${appButton()}
    <a class="btn btn-secondary" href="/">Back to the home page</a>
  </div>
</div>
`;

export const pages = {
  home: {
    slug: '/',
    title: 'Wheel It Names: remember every name',
    description: 'A free, private notebook for the people you meet. Add a name in five seconds, find them later, and practise names in short rounds. No account.',
    h1: 'Wheel It Names, a private notebook for names',
    body: homeBody,
    active: '/',
  },
  guidesIndex: {
    slug: '/guides',
    title: 'Guides to remembering names',
    description: 'Twelve practical guides on remembering names: techniques, what to say when you forget, pronunciation, memory palaces and spaced repetition.',
    h1: 'Guides to remembering names',
    body: guidesIndexBody,
    active: '/guides/',
  },
  about: {
    slug: '/about',
    title: 'About Wheel It Names',
    description: 'Why a small, private name notebook exists, what it is not, how it is paid for, and who built it.',
    h1: 'About Wheel It Names',
    body: aboutBody,
    active: '/about',
  },
  contact: {
    slug: '/contact',
    title: 'Contact Wheel It Names',
    description: 'A single email address, read by one person. No form, no ticket number.',
    h1: 'Contact',
    body: contactBody,
  },
  privacy: {
    slug: '/privacy',
    title: 'Privacy policy | Wheel It Names',
    description: 'Everything you add stays in your browser. No account, no upload, no analytics inside the app. A plain-English privacy policy.',
    h1: 'Privacy policy',
    body: privacyBody,
  },
  cookies: {
    slug: '/cookies',
    title: 'Cookies and consent | Wheel It Names',
    description: 'What the app stores locally, when advertising scripts load, and how to change your consent choice.',
    h1: 'Cookies and consent',
    body: cookiesBody,
  },
  terms: {
    slug: '/terms',
    title: 'Terms of use | Wheel It Names',
    description: 'The short terms for using Wheel It Names, including backups, data loss and content.',
    h1: 'Terms of use',
    body: termsBody,
  },
  support: {
    slug: '/support',
    title: 'Support Wheel It Names',
    description: 'What donations pay for, why the app stays free, and other ways to help.',
    h1: 'Support Wheel It Names',
    body: supportBody,
  },
  p404: {
    slug: '/404',
    title: 'Page not found | Wheel It Names',
    description: 'That page is not here. Open the app or return to the home page.',
    h1: 'Page not found',
    body: notFoundBody,
  },
};
