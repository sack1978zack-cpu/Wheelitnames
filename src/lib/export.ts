import type { Person } from './db';
import { getAllPeople, putPerson, updatePerson } from './db';

async function blobToBase64(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBlob(base64: string, type = 'image/webp'): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type });
}

export async function exportJson(people: Person[]): Promise<string> {
  const out = [];
  for (const p of people) {
    const { photo, ...rest } = p;
    let photoBase64: string | undefined;
    if (photo) photoBase64 = await blobToBase64(photo);
    out.push({ ...rest, photoBase64 });
  }
  return JSON.stringify({ app: 'wheelitnames', version: 1, exportedAt: new Date().toISOString(), people: out }, null, 2);
}

export function exportCsv(people: Person[]): string {
  const headers = ['id', 'name', 'place', 'detail', 'group', 'pronunciation', 'metAt', 'lastMet', 'archived', 'createdAt', 'updatedAt'];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = people.map((p) =>
    headers.map((h) => esc(String((p as unknown as Record<string, unknown>)[h] ?? ''))).join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function download(filename: string, content: string, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importJson(text: string): Promise<{ added: number; updated: number; skipped: number }> {
  const data = JSON.parse(text) as { app?: string; people?: Array<Record<string, unknown>> };
  if (data.app !== 'wheelitnames' || !Array.isArray(data.people)) {
    throw new Error('Not a Wheel It Names backup');
  }
  const existing = await getAllPeople(true);
  const byId = new Map(existing.map((p) => [p.id, p]));
  let added = 0;
  let updated = 0;
  let skipped = 0;
  for (const item of data.people) {
    const { photoBase64, ...rest } = item as { photoBase64?: string } & Record<string, unknown>;
    const person = { ...rest, photo: photoBase64 ? base64ToBlob(photoBase64) : undefined } as unknown as Person;
    // Merge by id: never overwrite a record that is newer on this device.
    const current = byId.get(person.id);
    if (!current) {
      await putPerson(person);
      added++;
    } else if ((current.updatedAt ?? '') < (person.updatedAt ?? '')) {
      await updatePerson(person.id, person);
      updated++;
    } else {
      skipped++;
    }
  }
  return { added, updated, skipped };
}

export function searchPeople(people: Person[], query: string): Person[] {
  const q = query.trim().toLowerCase();
  if (!q) return people;
  return people.filter((p) =>
    [p.name, p.place, p.detail, p.group, p.pronunciation]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );
}

export function sortPeople(people: Person[], mode: 'recent' | 'az' | 'place' | 'group'): Person[] {
  const arr = [...people];
  switch (mode) {
    case 'az':
      return arr.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
    case 'place':
      return arr.sort((a, b) => (a.place || 'zzz').localeCompare(b.place || 'zzz', 'en-GB') || a.name.localeCompare(b.name, 'en-GB'));
    case 'group':
      return arr.sort((a, b) => (a.group || 'zzz').localeCompare(b.group || 'zzz', 'en-GB') || a.name.localeCompare(b.name, 'en-GB'));
    default:
      return arr.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}
