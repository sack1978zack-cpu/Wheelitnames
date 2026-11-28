// @vitest-environment jsdom
import { describe, expect, it, beforeAll, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { render } from 'preact';
import { App } from '../src/app/App';

beforeEach(async () => {
  // Each test starts from a clean install so onboarding runs again.
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase('wheelitnames');
    req.onsuccess = () => resolve();
    req.onerror = () => resolve();
    req.onblocked = () => resolve();
  });
  const { resetDbForTests } = await import('../src/lib/db');
  resetDbForTests();
  const { initDb } = await import('../src/lib/db');
  await initDb();
  localStorage.clear();
});

beforeAll(() => {
  // jsdom lacks a few APIs the app touches on mount.
  if (!('matchMedia' in window)) {
    // @ts-expect-error test shim
    window.matchMedia = (query: string) => ({
      matches: false, media: query, onchange: null,
      addEventListener: () => undefined, removeEventListener: () => undefined,
      addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false,
    });
  }
  if (!('vibrate' in navigator)) {
    // @ts-expect-error test shim
    navigator.vibrate = () => true;
  }
  // @ts-expect-error test shim
  window.scrollTo = () => undefined;
});

function mount() {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.getElementById('app')!;
  render(<App />, root);
  return root;
}

async function settle(ms = 40) {
  await new Promise((r) => setTimeout(r, ms));
}

describe('app shell', () => {
  it('renders the first-run onboarding before anything else', async () => {
    const root = mount();
    await settle(80);
    expect(root.textContent).toContain('Meet someone');
    expect(root.textContent).toContain('Everything stays on this device');
  });

  it('moves to the app after onboarding and shows the five tabs', async () => {
    const root = mount();
    await settle(80);
    const skip = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip'));
    expect(skip).toBeTruthy();
    skip!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);
    const labels = Array.from(root.querySelectorAll('.tabbar a')).map((a) => a.textContent?.trim());
    expect(labels).toEqual(['Wheel', 'Add', 'Search', 'Practise', 'Settings']);
    expect(root.textContent).toContain('No one here yet');
  });

  it('opens the add sheet and saves a person with only a name', async () => {
    const root = mount();
    await settle(80);
    const skip = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip'));
    skip!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);

    const addTab = Array.from(root.querySelectorAll('.tabbar a')).find((a) => a.textContent?.trim() === 'Add') as HTMLElement;
    addTab.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(40);

    const nameInput = root.querySelector('#add-name') as HTMLInputElement;
    expect(nameInput).toBeTruthy();
    nameInput.value = 'Anita Shah';
    nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    await settle(20);

    const save = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Save');
    save!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);

    expect(root.textContent).toContain('Anita Shah saved');

    const done = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Done');
    done!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);
    expect(root.textContent).toContain('Anita Shah');
  });

  it('has no emoji anywhere in the rendered shell', async () => {
    const root = mount();
    await settle(100);
    const text = root.textContent ?? '';
    expect(/\p{Extended_Pictographic}/u.test(text)).toBe(false);
  });
});
