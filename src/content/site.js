// Behaviour shared by every content page: consent banner, ad loading and
// service worker registration. No analytics, ever.

const CONSENT_KEY = 'win-consent';
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;

function readConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw);
    if (Date.now() - new Date(rec.at).getTime() > SIX_MONTHS) return null;
    return rec;
  } catch {
    return null;
  }
}

function writeConsent(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
  } catch {
    /* storage blocked; the banner will simply show again */
  }
  window.dispatchEvent(new CustomEvent('win-consent', { detail: { choice } }));
}

function banner() {
  return document.getElementById('consent');
}

function showBanner() {
  const el = banner();
  if (!el) return;
  el.hidden = false;
  const first = el.querySelector('[data-consent]');
  if (first) first.focus({ preventScroll: true });
}

function hideBanner() {
  const el = banner();
  if (el) el.hidden = true;
}

function applyConsent(choice) {
  writeConsent(choice);
  hideBanner();
  if (choice === 'accepted') loadAds();
}

function loadAds() {
  const meta = document.querySelector('meta[name="adsense-client"]');
  const client = meta ? meta.getAttribute('content') : '';
  if (!client) return;
  if (document.querySelector('script[data-adsense]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  s.crossOrigin = 'anonymous';
  s.dataset.adsense = 'true';
  document.head.appendChild(s);
  for (const slot of document.querySelectorAll('[data-ad-slot]')) {
    const id = slot.getAttribute('data-ad-slot');
    if (!id) continue;
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', client);
    ins.setAttribute('data-ad-slot', id);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    slot.replaceChildren(ins);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-consent]');
  if (target) {
    event.preventDefault();
    applyConsent(target.getAttribute('data-consent'));
    return;
  }
  const settings = event.target.closest('[data-cookie-settings]');
  if (settings) {
    event.preventDefault();
    showBanner();
  }
});

if (!readConsent()) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
} else if (readConsent().choice === 'accepted') {
  loadAds();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* offline support is an enhancement; never surface an error */
    });
  });
}
