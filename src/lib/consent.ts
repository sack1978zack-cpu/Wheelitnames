const KEY = 'win-consent';
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;

export type ConsentChoice = 'accepted' | 'rejected' | 'custom';

export interface ConsentRecord {
  choice: ConsentChoice;
  at: string;
  prefs?: Record<string, boolean>;
}

export function getConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw) as ConsentRecord;
    if (Date.now() - new Date(rec.at).getTime() > SIX_MONTHS) return null;
    return rec;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice, prefs?: Record<string, boolean>) {
  const rec: ConsentRecord = { choice, at: new Date().toISOString(), prefs };
  try {
    localStorage.setItem(KEY, JSON.stringify(rec));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('win-consent', { detail: rec }));
}

export function needsConsent(): boolean {
  return getConsent() === null;
}
