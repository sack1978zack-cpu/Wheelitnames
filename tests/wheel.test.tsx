// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import 'fake-indexeddb/auto';
import { render } from 'preact';
import { App } from '../src/app/App';

beforeEach(async () => {
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase('wheelitnames');
    req.onsuccess = () => resolve();
    req.onerror = () => resolve();
    req.onblocked = () => resolve();
  });
  const { resetDbForTests, initDb } = await import('../src/lib/db');
  resetDbForTests();
  await initDb();
  localStorage.clear();
});

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));

describe('the wheel with 500 people', () => {
  it('renders only the 13 cards nearest the centre', async () => {
    const { addPerson } = await import('../src/lib/db');
    for (let i = 0; i < 500; i++) {
      await addPerson({ name: `Person ${String(i).padStart(3, '0')}`, place: 'The Ship' });
    }
    document.body.innerHTML = '<div id="app"></div>';
    const root = document.getElementById('app')!;
    render(<App />, root);
    for (let attempt = 0; attempt < 60; attempt++) {
      if (Array.from(root.querySelectorAll('button')).some((b) => b.textContent?.includes('Skip'))) break;
      await settle(25);
    }
    (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip')) as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    for (let attempt = 0; attempt < 60; attempt++) {
      if (root.querySelector('[role="listbox"]')) break;
      await settle(25);
    }
    // At the first card there is nothing above it, so only the centre and the six
    // cards below are drawn. Virtualisation caps the set at 13.
    const options = root.querySelectorAll('[role="option"]');
    expect(options.length).toBeLessThanOrEqual(13);
    expect(options.length).toBeGreaterThanOrEqual(7);
    const listbox = root.querySelector('[role="listbox"]')!;
    expect(listbox.getAttribute('aria-activedescendant')).toBeTruthy();
    const label = root.querySelector(`#${listbox.getAttribute('aria-activedescendant')}`)!.getAttribute('aria-label');
    expect(label).toMatch(/1 of 500$/);
    // The list view is the accessible equivalent and holds all 500.
    (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('List view')) as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);
    expect(root.querySelectorAll('ul[aria-label="All people"] li').length).toBe(500);
  });
});
