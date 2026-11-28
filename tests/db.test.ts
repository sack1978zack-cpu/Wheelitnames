import { describe, expect, it, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { addPerson, deleteAllData, getAllPeople, getPerson, initDb, updatePerson } from '../src/lib/db';

beforeEach(async () => {
  await initDb();
  await deleteAllData();
});

describe('data layer', () => {
  it('saves a person with only a name', async () => {
    const p = await addPerson({ name: 'Anita Shah' });
    expect(p.name).toBe('Anita Shah');
    expect(p.id).toMatch(/^[0-9A-HJKMNP-TV-Z]{26}$/);
    const all = await getAllPeople();
    expect(all).toHaveLength(1);
  });

  it('trims and caps the name at 80 characters', async () => {
    const p = await addPerson({ name: '  ' + 'x'.repeat(120) + '  ' });
    expect(p.name.length).toBe(80);
  });

  it('caps the detail at 140 characters', async () => {
    const p = await addPerson({ name: 'Tom', detail: 'y'.repeat(200) });
    expect(p.detail.length).toBe(140);
  });

  it('keeps archived people out of the main list but findable', async () => {
    const p = await addPerson({ name: 'Rachel' });
    await updatePerson(p.id, { archived: true });
    expect(await getAllPeople()).toHaveLength(0);
    expect(await getAllPeople(true)).toHaveLength(1);
    expect(await getPerson(p.id)).toBeDefined();
  });

  it('records notes newest first and updates last met', async () => {
    const p = await addPerson({ name: 'Dan', metAt: '2026-01-01' });
    const { addNote } = await import('../src/lib/db');
    const updated = await addNote(p.id, 'Met again at the quiz night');
    expect(updated?.notes[0].text).toBe('Met again at the quiz night');
    expect(updated?.lastMet).toBe(new Date().toISOString().slice(0, 10));
  });

  it('bumps updatedAt when a record changes', async () => {
    const p = await addPerson({ name: 'Sam' });
    await new Promise((r) => setTimeout(r, 5));
    const next = await updatePerson(p.id, { place: 'The Ship' });
    expect(next!.updatedAt > p.updatedAt).toBe(true);
  });
});
