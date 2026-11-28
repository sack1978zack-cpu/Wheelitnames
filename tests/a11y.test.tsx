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

const settle = (ms = 90) => new Promise((r) => setTimeout(r, ms));

async function start() {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.getElementById('app')!;
  render(<App />, root);
  // Wait for onboarding to mount before dismissing it.
  for (let attempt = 0; attempt < 40; attempt++) {
    const skip = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip'));
    if (skip) break;
    await settle(25);
  }
  (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip')) as HTMLElement)
    .dispatchEvent(new MouseEvent('click', { bubbles: true }));
  for (let attempt = 0; attempt < 40; attempt++) {
    if (root.querySelector('.tabbar')) break;
    await settle(25);
  }
  await settle(80);
  return root;
}

async function seed(names: string[]) {
  const { addPerson } = await import('../src/lib/db');
  for (const name of names) await addPerson({ name, place: 'The Ship', detail: 'Runs the quiz' });
}

describe('accessibility structure', () => {
  it('gives every button an accessible name', async () => {
    await seed(['Anita Shah']);
    const root = await start();
    const buttons = Array.from(root.querySelectorAll('button'));
    expect(buttons.length).toBeGreaterThan(5);
    const unnamed = buttons.filter((b) => {
      const label = (b.getAttribute('aria-label') ?? '') + (b.textContent ?? '').trim() + (b.querySelector('img')?.getAttribute('alt') ?? '');
      return label.trim().length === 0;
    });
    expect(unnamed.map((b) => b.outerHTML.slice(0, 80))).toEqual([]);
  });

  it('labels every form control', async () => {
    const root = await start();
    (Array.from(root.querySelectorAll('.tabbar a')).find((a) => a.textContent?.trim() === 'Add') as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    const controls = Array.from(root.querySelectorAll('input, select, textarea'));
    expect(controls.length).toBeGreaterThan(2);
    for (const control of controls) {
      const id = control.getAttribute('id');
      const hasLabel = id ? Boolean(root.querySelector(`label[for="${id}"]`)) : false;
      const hasAria = Boolean(control.getAttribute('aria-label') || control.getAttribute('aria-labelledby'));
      expect(hasLabel || hasAria, `unlabelled control ${control.outerHTML.slice(0, 90)}`).toBe(true);
    }
  });

  it('marks the add sheet as a labelled modal dialog', async () => {
    const root = await start();
    (Array.from(root.querySelectorAll('.tabbar a')).find((a) => a.textContent?.trim() === 'Add') as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    const dialog = root.querySelector('[role="dialog"]')!;
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    expect(root.querySelector(`#${labelledBy}`)?.textContent).toContain('Add someone');
  });

  it('exposes the wheel as a listbox with activedescendant and option labels', async () => {
    await seed(['Anita Shah', 'Dan Bell']);
    const root = await start();
    const listbox = root.querySelector('[role="listbox"]')!;
    expect(listbox).toBeTruthy();
    const active = listbox.getAttribute('aria-activedescendant');
    expect(active).toBeTruthy();
    const option = root.querySelector(`#${active}`)!;
    expect(option.getAttribute('role')).toBe('option');
    expect(option.getAttribute('aria-label')).toMatch(/, \d+ of 2$/);
  });

  it('keeps a polite live region for counts', async () => {
    const root = await start();
    const live = root.querySelectorAll('[aria-live="polite"]');
    expect(live.length).toBeGreaterThan(0);
  });
});
