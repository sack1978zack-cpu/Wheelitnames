import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { resizePhoto, todayIso } from '../../lib/db';

const DEFAULT_GROUPS = ['Work', 'School', 'Neighbours', 'Family friends', 'Clubs'];

export function AddSheet({
  groups,
  places,
  onSave,
  onClose,
}: {
  groups: string[];
  places: string[];
  onSave: (input: { name: string; place?: string; detail?: string; group?: string; pronunciation?: string; photo?: Blob; metAt?: string }) => Promise<void>;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [detail, setDetail] = useState('');
  const [group, setGroup] = useState('');
  const [pronunciation, setPronunciation] = useState('');
  const [metAt, setMetAt] = useState(todayIso());
  const [photo, setPhoto] = useState<Blob | undefined>();
  const [photoUrl, setPhotoUrl] = useState<string | undefined>();
  const [more, setMore] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const availableGroups = groups.length ? groups : DEFAULT_GROUPS;
  const placeMatches = place.trim()
    ? places.filter((p) => p.toLowerCase().includes(place.trim().toLowerCase())).slice(0, 5)
    : [];

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handlePhoto(file?: File | null) {
    if (!file) return;
    setPhotoError('');
    try {
      const resized = await resizePhoto(file);
      setPhoto(resized);
      setPhotoUrl(URL.createObjectURL(resized));
    } catch {
      setPhotoError('That photo could not be read. Try another file, or skip it.');
    }
  }

  async function save() {
    if (!name.trim()) {
      setError('Please add a name.');
      nameRef.current?.focus();
      return;
    }
    await onSave({
      name,
      place,
      detail,
      group,
      pronunciation,
      photo,
      metAt,
    });
    setSaved(name.trim());
    setName('');
    setPlace('');
    setDetail('');
    setGroup('');
    setPronunciation('');
    setPhoto(undefined);
    setPhotoUrl(undefined);
    setMetAt(todayIso());
    setError('');
    nameRef.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !(e.target as HTMLElement).tagName.match(/TEXTAREA/)) {
      e.preventDefault();
      void save();
    }
  }

  return (
    <div class="sheet-backdrop" onClick={onClose}>
      <div
        class="sheet glass glass-2"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div class="sheet-grabber" aria-hidden="true" />
        <h2 id="add-title" style={{ marginBottom: 16 }}>Add someone</h2>
        {saved && (
          <p class="small" style={{ color: 'var(--success)' }} role="status">
            {saved} saved. Add another, or close when you are done.
          </p>
        )}
        <div class="field">
          <label for="add-name">Name</label>
          <input
            ref={nameRef}
            id="add-name"
            class="input"
            type="text"
            maxLength={80}
            autocomplete="off"
            value={name}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'add-name-error' : undefined}
            onInput={(e) => setName((e.target as HTMLInputElement).value)}
          />
          {error && <span class="error" id="add-name-error">{error}</span>}
        </div>
        <div class="field">
          <label for="add-place">Where I met them</label>
          <input
            id="add-place"
            class="input"
            type="text"
            autocomplete="off"
            maxLength={120}
            value={place}
            onInput={(e) => setPlace((e.target as HTMLInputElement).value)}
            aria-describedby={placeMatches.length ? 'add-place-suggest' : undefined}
          />
          {placeMatches.length > 0 && (
            <div id="add-place-suggest" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
              {placeMatches.map((p) => (
                <button key={p} type="button" class="chip" onClick={() => setPlace(p)}>{p}</button>
              ))}
            </div>
          )}
        </div>
        <div class="field">
          <label for="add-detail">One detail</label>
          <input
            id="add-detail"
            class="input"
            type="text"
            maxLength={140}
            value={detail}
            placeholder="Tall, runs the Thursday quiz"
            onInput={(e) => setDetail((e.target as HTMLInputElement).value)}
          />
        </div>
        <fieldset class="field" style={{ border: 0, padding: 0, margin: '0 0 14px' }}>
          <legend style={{ fontFamily: 'var(--font-display)', fontSize: 14, marginBottom: 6 }}>Group</legend>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {availableGroups.map((g) => (
              <button
                key={g}
                type="button"
                class="chip"
                aria-pressed={group === g}
                onClick={() => setGroup(group === g ? '' : g)}
              >
                {g}
              </button>
            ))}
          </div>
        </fieldset>

        <button type="button" class="btn btn-text" aria-expanded={more} onClick={() => setMore(!more)}>
          {more ? 'Fewer options' : 'More options'}
        </button>
        {more && (
          <div style={{ marginTop: 12 }}>
            <div class="field">
              <label for="add-photo">Photo</label>
              <input
                id="add-photo"
                class="input"
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handlePhoto((e.target as HTMLInputElement).files?.[0])}
              />
              {photoUrl && <img src={photoUrl} alt="Photo preview" width="96" height="96" style={{ borderRadius: 12, marginTop: 8 }} />}
              {photoError && <span class="error">{photoError}</span>}
            </div>
            <div class="field">
              <label for="add-pronunciation">How to say their name</label>
              <input
                id="add-pronunciation"
                class="input"
                type="text"
                maxLength={80}
                value={pronunciation}
                placeholder="Nye-AH-vuh"
                onInput={(e) => setPronunciation((e.target as HTMLInputElement).value)}
              />
            </div>
            <div class="field">
              <label for="add-met">Date met</label>
              <input
                id="add-met"
                class="input"
                type="date"
                value={metAt}
                onInput={(e) => setMetAt((e.target as HTMLInputElement).value)}
              />
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button type="button" class="btn btn-primary" onClick={save} style={{ flex: 1 }}>Save</button>
          <button type="button" class="btn btn-secondary" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}
