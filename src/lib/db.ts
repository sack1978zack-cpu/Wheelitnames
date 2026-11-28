import { openDB, type IDBPDatabase } from 'idb';
import { ulid } from 'ulid';

export interface Note {
  id: string;
  text: string;
  at: string;
}

export interface SrsState {
  box: number;
  due: string;
}

export interface Person {
  id: string;
  name: string;
  place: string;
  detail: string;
  group: string;
  pronunciation: string;
  photo?: Blob;
  metAt: string;
  lastMet: string;
  notes: Note[];
  archived: boolean;
  srs?: SrsState;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  theme: 'system' | 'dark' | 'light';
  reduceMotion: boolean;
  reduceTransparency: boolean;
  haptics: boolean;
  defaultSort: 'recent' | 'az' | 'place' | 'group';
  onboarded: boolean;
  backupReminderDismissedAt?: string;
  peopleSinceBackup: number;
  lastBackupAt?: string;
  lastGratitudeAt?: string;
  groups: string[];
}

const DB_NAME = 'wheelitnames';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase> | null = null;
let dbHandle: IDBPDatabase | null = null;
let memoryStore: Map<string, Person> | null = null;
let memorySettings: Settings | null = null;
let idbAvailable = true;

/** Drop the cached connection. Used by tests between fresh installs. */
export function resetDbForTests(): void {
  try {
    dbHandle?.close();
  } catch {
    /* ignore */
  }
  dbHandle = null;
  dbPromise = null;
  memoryStore = null;
  memorySettings = null;
  idbAvailable = true;
}

export function isIdbAvailable(): boolean {
  return idbAvailable;
}

function defaultSettings(): Settings {
  return {
    theme: 'system',
    reduceMotion: false,
    reduceTransparency: false,
    haptics: true,
    defaultSort: 'recent',
    onboarded: false,
    peopleSinceBackup: 0,
    groups: ['Work', 'School', 'Neighbours', 'Family friends', 'Clubs'],
  };
}

async function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('people')) {
          const store = db.createObjectStore('people', { keyPath: 'id' });
          store.createIndex('place', 'place', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
          store.createIndex('name', 'name', { unique: false });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      },
    }).then((db) => {
      dbHandle = db;
      return db;
    });
  }
  return dbPromise;
}

export async function initDb(): Promise<void> {
  try {
    if (typeof indexedDB === 'undefined') throw new Error('no indexeddb');
    const db = await getDb();
    const existing = await db.get('settings', 'app');
    if (!existing) {
      await db.put('settings', { key: 'app', value: defaultSettings() });
    }
    try {
      await navigator.storage?.persist();
    } catch {
      /* ignore */
    }
  } catch {
    idbAvailable = false;
    memoryStore = new Map();
    memorySettings = defaultSettings();
  }
}

export async function getSettings(): Promise<Settings> {
  if (!idbAvailable) return memorySettings ?? defaultSettings();
  const db = await getDb();
  const rec = await db.get('settings', 'app');
  return (rec?.value as Settings) ?? defaultSettings();
}

export async function saveSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = await getSettings();
  const next = { ...current, ...patch };
  if (!idbAvailable) {
    memorySettings = next;
    return next;
  }
  const db = await getDb();
  await db.put('settings', { key: 'app', value: next });
  return next;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function nowIso(): string {
  return new Date().toISOString();
}

/** Insert or replace a complete record. Used by import so ids survive a merge. */
export async function putPerson(person: Person): Promise<void> {
  if (!idbAvailable) {
    memoryStore!.set(person.id, person);
    return;
  }
  const db = await getDb();
  await db.put('people', person);
}

export async function addPerson(input: {
  name: string;
  place?: string;
  detail?: string;
  group?: string;
  pronunciation?: string;
  photo?: Blob;
  metAt?: string;
}): Promise<Person> {
  const now = nowIso();
  const person: Person = {
    id: ulid(),
    name: input.name.trim().slice(0, 80),
    place: (input.place ?? '').trim().slice(0, 120),
    detail: (input.detail ?? '').trim().slice(0, 140),
    group: (input.group ?? '').trim(),
    pronunciation: (input.pronunciation ?? '').trim().slice(0, 80),
    photo: input.photo,
    metAt: input.metAt ?? todayIso(),
    lastMet: input.metAt ?? todayIso(),
    notes: [],
    archived: false,
    createdAt: now,
    updatedAt: now,
  };
  if (!idbAvailable) {
    memoryStore!.set(person.id, person);
  } else {
    const db = await getDb();
    await db.put('people', person);
  }
  const s = await getSettings();
  await saveSettings({ peopleSinceBackup: (s.peopleSinceBackup ?? 0) + 1 });
  return person;
}

export async function getAllPeople(includeArchived = false): Promise<Person[]> {
  let all: Person[];
  if (!idbAvailable) {
    all = Array.from(memoryStore!.values());
  } else {
    const db = await getDb();
    all = (await db.getAll('people')) as Person[];
  }
  if (!includeArchived) all = all.filter((p) => !p.archived);
  return all;
}

export async function getPerson(id: string): Promise<Person | undefined> {
  if (!idbAvailable) return memoryStore!.get(id);
  const db = await getDb();
  return (await db.get('people', id)) as Person | undefined;
}

export async function updatePerson(id: string, patch: Partial<Person>): Promise<Person | undefined> {
  const existing = await getPerson(id);
  if (!existing) return undefined;
  const next: Person = { ...existing, ...patch, updatedAt: nowIso() };
  if (!idbAvailable) {
    memoryStore!.set(id, next);
  } else {
    const db = await getDb();
    await db.put('people', next);
  }
  return next;
}

export async function deletePerson(id: string): Promise<void> {
  if (!idbAvailable) {
    memoryStore!.delete(id);
    return;
  }
  const db = await getDb();
  await db.delete('people', id);
}

export async function addNote(personId: string, text: string): Promise<Person | undefined> {
  const person = await getPerson(personId);
  if (!person) return undefined;
  const note: Note = { id: ulid(), text: text.trim(), at: todayIso() };
  const notes = [note, ...person.notes];
  return updatePerson(personId, { notes, lastMet: todayIso() });
}

export async function deleteAllData(): Promise<void> {
  if (!idbAvailable) {
    memoryStore!.clear();
    memorySettings = defaultSettings();
    return;
  }
  const db = await getDb();
  await db.clear('people');
  await db.put('settings', { key: 'app', value: defaultSettings() });
}

export async function resizePhoto(file: File | Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const maxEdge = 640;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0, w, h);
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not process photo'))), 'image/webp', 0.8);
  });
}

export function avatarGradient(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  const hues = [222, 258, 318, 28, 160, 190];
  const h1 = hues[hash % hues.length];
  const h2 = hues[(hash + 2) % hues.length];
  return `linear-gradient(135deg, hsl(${h1} 85% 62%), hsl(${h2} 85% 58%))`;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
