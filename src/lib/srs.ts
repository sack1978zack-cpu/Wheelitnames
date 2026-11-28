import type { Person } from './db';

export const BOX_DAYS = [1, 3, 7] as const;

export function duePeople(people: Person[], today: string = new Date().toISOString().slice(0, 10)): Person[] {
  return people
    .filter((p) => !p.archived)
    .filter((p) => {
      if (!p.srs) return true;
      return p.srs.due <= today;
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
}

export function gradePerson(person: Person, knew: boolean, today: string = new Date().toISOString().slice(0, 10)): Person {
  const currentBox = person.srs?.box ?? 1;
  let nextBox: number;
  if (knew) {
    nextBox = Math.min(3, currentBox + 1);
  } else {
    nextBox = 1;
  }
  const days = BOX_DAYS[nextBox - 1];
  const due = addDays(today, days);
  return { ...person, srs: { box: nextBox, due }, updatedAt: new Date().toISOString() };
}

export function addDays(dateIso: string, days: number): string {
  const d = new Date(dateIso + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
