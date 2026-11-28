import { describe, expect, it } from 'vitest';
import { addDays, duePeople, gradePerson } from '../src/lib/srs';
import type { Person } from '../src/lib/db';

const make = (over: Partial<Person> = {}): Person => ({
  id: 'x1',
  name: 'Anita Shah',
  place: 'The Ship',
  detail: 'Runs the quiz',
  group: 'Clubs',
  pronunciation: '',
  metAt: '2026-01-01',
  lastMet: '2026-01-01',
  notes: [],
  archived: false,
  createdAt: '2026-01-01T10:00:00.000Z',
  updatedAt: '2026-01-01T10:00:00.000Z',
  ...over,
});

describe('spaced repetition', () => {
  it('starts a new person at box one, due tomorrow', () => {
    const g = gradePerson(make(), true, '2026-11-28');
    expect(g.srs).toEqual({ box: 2, due: '2026-12-01' });
  });

  it('moves up one box for each remembered name', () => {
    let p = make();
    p = { ...p, srs: { box: 1, due: '2026-11-28' } };
    const first = gradePerson(p, true, '2026-11-28');
    expect(first.srs!.box).toBe(2);
    expect(first.srs!.due).toBe(addDays('2026-11-28', 3));
    const second = gradePerson(first, true, '2026-12-01');
    expect(second.srs!.box).toBe(3);
    expect(second.srs!.due).toBe(addDays('2026-12-01', 7));
    const third = gradePerson(second, true, '2026-12-08');
    expect(third.srs!.box).toBe(3);
  });

  it('drops back to box one when not yet', () => {
    const p = { ...make(), srs: { box: 3, due: '2026-11-28' } };
    const g = gradePerson(p, false, '2026-11-28');
    expect(g.srs).toEqual({ box: 1, due: '2026-11-29' });
  });

  it('lists people who are due, and those never practised', () => {
    const due = duePeople([
      make({ id: 'a' }),
      make({ id: 'b', srs: { box: 1, due: '2026-11-20' } }),
      make({ id: 'c', srs: { box: 2, due: '2026-12-30' } }),
      make({ id: 'd', archived: true }),
    ], '2026-11-28');
    expect(due.map((p) => p.id)).toEqual(['a', 'b']);
  });

  it('handles month boundaries in addDays', () => {
    expect(addDays('2026-01-30', 3)).toBe('2026-02-02');
    expect(addDays('2026-02-27', 3)).toBe('2026-03-02');
  });
});
