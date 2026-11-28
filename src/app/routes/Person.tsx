import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { addNote, deletePerson, getPerson, updatePerson, resizePhoto, type Person } from '../../lib/db';
import { Avatar, Dialog } from '../components/ui';

export function PersonSheet({
  id,
  onClose,
  onRefresh,
  onFlash,
  onDeleted,
}: {
  id: string;
  onClose: () => void;
  onRefresh: () => Promise<void>;
  onFlash: (msg: string) => void;
  onDeleted: () => void;
}) {
  const [person, setPerson] = useState<Person | null>(null);
  const [editing, setEditing] = useState(false);
  const [note, setNote] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [form, setForm] = useState({ name: '', place: '', detail: '', group: '', pronunciation: '' });
  const [photoError, setPhotoError] = useState('');

  useEffect(() => {
    (async () => {
      const p = await getPerson(id);
      if (p) {
        setPerson(p);
        setForm({ name: p.name, place: p.place, detail: p.detail, group: p.group, pronunciation: p.pronunciation });
      }
    })();
  }, [id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!person) return null;

  async function saveEdits() {
    if (!form.name.trim()) return;
    const next = await updatePerson(id, {
      name: form.name.trim().slice(0, 80),
      place: form.place.trim().slice(0, 120),
      detail: form.detail.trim().slice(0, 140),
      group: form.group.trim(),
      pronunciation: form.pronunciation.trim().slice(0, 80),
    });
    if (next) setPerson(next);
    setEditing(false);
    await onRefresh();
    onFlash('Changes saved');
  }

  async function submitNote() {
    if (!note.trim()) return;
    const next = await addNote(id, note);
    if (next) setPerson(next);
    setNote('');
    await onRefresh();
    onFlash('Note added, last met updated');
  }

  async function toggleArchive() {
    const next = await updatePerson(id, { archived: !person!.archived });
    if (next) setPerson(next);
    await onRefresh();
    onFlash(next?.archived ? 'Moved to Archive' : 'Restored to your wheel');
  }

  async function handlePhoto(file?: File | null) {
    if (!file) return;
    setPhotoError('');
    try {
      const blob = await resizePhoto(file);
      const next = await updatePerson(id, { photo: blob });
      if (next) setPerson(next);
      await onRefresh();
    } catch {
      setPhotoError('That photo could not be read. Try another file.');
    }
  }

  return (
    <>
      <div class="sheet-backdrop" onClick={onClose} />
      <div class="sheet glass glass-2" role="dialog" aria-modal="true" aria-labelledby="person-title">
        <div class="sheet-grabber" aria-hidden="true" />
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
          <Avatar person={person} size={56} />
          <div style={{ flex: 1 }}>
            {editing ? (
              <div class="field" style={{ margin: 0 }}>
                <label for="edit-name">Name</label>
                <input id="edit-name" class="input" value={form.name} maxLength={80} onInput={(e) => setForm({ ...form, name: (e.target as HTMLInputElement).value })} />
              </div>
            ) : (
              <h2 id="person-title">{person.name}</h2>
            )}
            {person.archived && <span class="chip">Archived</span>}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" onClick={onClose}>Close</button>
        </div>

        {editing ? (
          <>
            <div class="field">
              <label for="edit-place">Where I met them</label>
              <input id="edit-place" class="input" value={form.place} onInput={(e) => setForm({ ...form, place: (e.target as HTMLInputElement).value })} />
            </div>
            <div class="field">
              <label for="edit-detail">One detail</label>
              <input id="edit-detail" class="input" value={form.detail} maxLength={140} onInput={(e) => setForm({ ...form, detail: (e.target as HTMLInputElement).value })} />
            </div>
            <div class="field">
              <label for="edit-group">Group</label>
              <input id="edit-group" class="input" value={form.group} onInput={(e) => setForm({ ...form, group: (e.target as HTMLInputElement).value })} />
            </div>
            <div class="field">
              <label for="edit-pron">How to say their name</label>
              <input id="edit-pron" class="input" value={form.pronunciation} onInput={(e) => setForm({ ...form, pronunciation: (e.target as HTMLInputElement).value })} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button class="btn btn-primary" onClick={saveEdits}>Save changes</button>
              <button class="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <dl style={{ margin: '0 0 16px', display: 'grid', gap: 8 }}>
              <div><dt class="small">Where</dt><dd style={{ margin: 0 }}>{person.place || 'Not noted'}</dd></div>
              <div><dt class="small">Detail</dt><dd style={{ margin: 0 }}>{person.detail || 'Not noted'}</dd></div>
              {person.group && <div><dt class="small">Group</dt><dd style={{ margin: 0 }}>{person.group}</dd></div>}
              {person.pronunciation && <div><dt class="small">Say it</dt><dd style={{ margin: 0 }}>{person.pronunciation}</dd></div>}
              <div><dt class="small">First met</dt><dd style={{ margin: 0 }} class="mono">{formatDate(person.metAt)}</dd></div>
              <div><dt class="small">Last met</dt><dd style={{ margin: 0 }} class="mono">{formatDate(person.lastMet)}</dd></div>
            </dl>

            <div class="field">
              <label for="new-note">Met again? Add a note</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input id="new-note" class="input" value={note} placeholder="Met again at the quiz night" onInput={(e) => setNote((e.target as HTMLInputElement).value)} onKeyDown={(e) => { if (e.key === 'Enter') submitNote(); }} />
                <button class="btn btn-primary" onClick={submitNote} disabled={!note.trim()}>Add</button>
              </div>
            </div>

            {person.notes.length > 0 && (
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6, marginBottom: 16 }}>
                {person.notes.map((n) => (
                  <li key={n.id} class="list-row" style={{ fontSize: 14 }}>
                    <span class="mono small">{formatDate(n.at)}</span>
                    <span>{n.text}</span>
                  </li>
                ))}
              </ul>
            )}

            <div class="field">
              <label for="person-photo">Photo</label>
              <input id="person-photo" class="input" type="file" accept="image/*" capture="environment" onChange={(e) => handlePhoto((e.target as HTMLInputElement).files?.[0])} />
              {photoError && <span class="error">{photoError}</span>}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button class="btn btn-secondary" onClick={() => setEditing(true)}>Edit details</button>
              <button class="btn btn-secondary" onClick={toggleArchive}>{person.archived ? 'Move back to wheel' : 'Mark as saved in my contacts'}</button>
              <button class="btn btn-danger" onClick={() => setConfirmDelete(true)}>Delete</button>
            </div>
          </>
        )}
      </div>

      {confirmDelete && (
        <Dialog title="Delete this person?" onClose={() => setConfirmDelete(false)}>
          <p>{person.name} and all their notes will be removed from this device. This cannot be undone.</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button class="btn btn-secondary" onClick={() => setConfirmDelete(false)}>Keep</button>
            <button
              class="btn btn-danger"
              onClick={async () => {
                await deletePerson(id);
                setConfirmDelete(false);
                await onRefresh();
                onFlash(`${person.name} deleted`);
                onDeleted();
              }}
            >
              Delete for good
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
