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

async function settle(ms = 60) {
  await new Promise((r) => setTimeout(r, ms));
}

async function boot() {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.getElementById('app')!;
  render(<App />, root);
  for (let attempt = 0; attempt < 40; attempt++) {
    if (Array.from(root.querySelectorAll('button')).some((b) => b.textContent?.includes('Skip'))) break;
    await settle(25);
  }
  const skip = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Skip'));
  skip?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  for (let attempt = 0; attempt < 40; attempt++) {
    if (root.querySelector('.tabbar')) break;
    await settle(25);
  }
  await settle(100);
  return root;
}

function tab(root: HTMLElement, label: string) {
  return Array.from(root.querySelectorAll('.tabbar a')).find((a) => a.textContent?.trim() === label) as HTMLElement;
}

async function add(root: HTMLElement, name: string, detail?: string) {
  (Array.from(root.querySelectorAll('.tabbar a')).find((a) => a.textContent?.trim() === 'Add') as HTMLElement)
    .dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await settle(50);
  const input = root.querySelector('#add-name') as HTMLInputElement;
  input.value = name;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  if (detail) {
    const d = root.querySelector('#add-detail') as HTMLInputElement;
    d.value = detail;
    d.dispatchEvent(new Event('input', { bubbles: true }));
  }
  await settle(20);
  (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Save') as HTMLElement)
    .dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await settle(120);
  (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Done') as HTMLElement)
    .dispatchEvent(new MouseEvent('click', { bubbles: true }));
  await settle(120);
}

describe('user journeys', () => {
  it('practises a due name through reveal and grade', async () => {
    const root = await boot();
    await add(root, 'Anita Shah', 'Runs the quiz');
    tab(root, 'Practise').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    expect(root.textContent).toContain('1 person to revisit');
    const start = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Start a short round')) as HTMLElement;
    start.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    expect(root.textContent).toContain('Runs the quiz');
    expect(root.textContent).not.toContain('Anita Shah');
    (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Reveal')) as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(60);
    expect(root.textContent).toContain('Anita Shah');
    (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Knew it')) as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(140);
    expect(root.textContent).toContain('Round finished');
  });

  it('switches to list view and shows the same people', async () => {
    const root = await boot();
    await add(root, 'Dan Bell');
    const toggle = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('List view')) as HTMLElement;
    toggle.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    const list = root.querySelector('ul[aria-label="All people"]') as HTMLElement;
    expect(list).toBeTruthy();
    expect(list.textContent).toContain('Dan Bell');
  });

  it('archives a person out of the wheel but keeps them in the archive', async () => {
    const root = await boot();
    await add(root, 'Rachel Stone');
    const open = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Open Rachel')) as HTMLElement;
    open.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    const archive = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Mark as saved')) as HTMLElement;
    archive.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(120);
    const { getAllPeople } = await import('../src/lib/db');
    expect((await getAllPeople()).length).toBe(0);
    expect((await getAllPeople(true)).length).toBe(1);
  });

  it('saves a note and updates last met', async () => {
    const root = await boot();
    await add(root, 'Tom Hale');
    const open = Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.includes('Open Tom')) as HTMLElement;
    open.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(80);
    const note = root.querySelector('#new-note') as HTMLInputElement;
    note.value = 'Met again at the quiz night';
    note.dispatchEvent(new Event('input', { bubbles: true }));
    await settle(20);
    (Array.from(root.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Add') as HTMLElement)
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await settle(140);
    expect(root.textContent).toContain('Met again at the quiz night');
  });
});
