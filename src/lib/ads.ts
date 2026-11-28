import { config } from '../config';
import { getConsent } from './consent';

export function adsEnabled(): boolean {
  return Boolean(config.adsenseClient);
}

export function consentAllowsAds(): boolean {
  const c = getConsent();
  return c?.choice === 'accepted';
}

export function loadAdsense(): void {
  if (!adsEnabled() || !consentAllowsAds()) return;
  if (document.querySelector('script[data-adsense]')) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.adsenseClient}`;
  script.setAttribute('crossorigin', 'anonymous');
  script.dataset.adsense = 'true';
  document.head.appendChild(script);
}

export function renderAdSlot(el: HTMLElement, slotId: string): void {
  if (!slotId || !adsEnabled() || !consentAllowsAds()) {
    el.remove();
    return;
  }
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  ins.setAttribute('data-ad-client', config.adsenseClient);
  ins.setAttribute('data-ad-slot', slotId);
  ins.setAttribute('data-ad-format', 'auto');
  ins.setAttribute('data-full-width-responsive', 'true');
  el.replaceChildren(ins);
  try {
    ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ??= []).push({});
  } catch {
    /* ignore */
  }
}
