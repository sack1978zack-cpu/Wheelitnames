import { describe, expect, it, beforeEach } from 'vitest';
import 'fake-indexeddb/auto';
import { addPerson, deleteAllData, getAllPeople, initDb, searchPeople, sortPeople, updatePerson } from '../src/lib/db';
import { exportCsv, exportJson, importJson, searchPeople, sortPeople } from '../src/lib/export';

beforeEach(async () => {
  await initDb();
  await deleteAllData();
});

describe('backup and import', () => {
  it('round-trips people, notes and photos through JSON', async () => {
    const blob = new Blob([new Uint8Array([1, 2, 3, 4, 250])], { type: 'image/webp' });
    const p = await addPerson({ name: 'Priya Raman', place: 'The Ship', detail: 'Quiz', photo: blob });
    const { addNote } = await import('../src/lib/db');
    await addNote(p.id, 'Met again at the quiz');

    const original = await getAllPeople(true);
    const json = await exportJson(original);
    await deleteAllData();
    expect(await getAllPeople(true)).toHaveLength(0);

    const result = await importJson(json);
    expect(result.added).toBe(1);
    const restored = await getAllPeople(true);
    expect(restored).toHaveLength(1);
    expect(restored[0].notes[0].text).toBe('Met again at the quiz');
    expect(restored[0].photo).toBeDefined();
    const bytes = new Uint8Array(await restored[0].photo!.arrayBuffer());
    expect(Array.from(bytes)).toEqual([1, 2, 3, 4, 250]);
  });

  it('never overwrites a newer record on this device', async () => {
    const p = await addPerson({ name: 'Dan' });
    const older = await exportJson(await getAllPeople(true));
    await new Promise((r) => setTimeout(r, 10));
    await updatePerson(p.id, { place: 'Newer place' });
    const result = await importJson(older);
    expect(result.skipped).toBe(1);
    const now = await getAllPeople(true);
    expect(now[0].place).toBe('Newer place');
  });

  it('rejects a file that is not a backup', async () => {
    await expect(importJson('{"hello":true}')).rejects.toThrow();
  });

  it('exports CSV without photos', async () => {
    await addPerson({ name: 'Anita, the elder', place: 'Leeds' });
    const csv = exportCsv(await getAllPeople(true));
    expect(csv.split('\n')[0]).toContain('name');
    expect(csv).toContain('"Anita, the elder"');
    expect(csv).not.toContain('photo');
  });
});

describe('search and sort', () => {
  it('matches on name, place, detail, group and pronunciation', async () => {
    await addPerson({ name: 'Niamh', place: 'Book club', detail: 'Red boots', group: 'Clubs', pronunciation: 'NEEV' });
    const all = await getAllPeople();
    expect(searchPeople(all, 'niamh')).toHaveLength(1);
    expect(searchPeople(all, 'boots')).toHaveLength(1);
    expect(searchPeople(all, 'book')).toHaveLength(1);
    expect(searchPeople(all, 'neev')).toHaveLength(1);
    expect(searchPeople(all, 'zzz')).toHaveLength(0);
  });

  it('sorts A to Z using British collation', () => {
    const people = [
      { name: 'Zoe' }, { name: 'Adam' }, { name: 'anita' },
    ] as never[];
    expect(sortPeople(people, 'az').map((p: { name: string }) => p.name)).toEqual(['Adam', 'anita', 'Zoe']);
  });
});
