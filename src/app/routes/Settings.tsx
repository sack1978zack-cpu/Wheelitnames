import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { config } from '../../config';
import { deleteAllData, getAllPeople, type Person, type Settings } from '../../lib/db';
import { exportCsv, exportJson, download, importJson } from '../../lib/export';
import { Dialog, Switch } from '../components/ui';

export function SettingsScreen({
  settings,
  people,
  archived,
  installEvent,
  onSettings,
  onRefresh,
  onOpen,
  onFlash,
}: {
  settings: Settings;
  people: Person[];
  archived: Person[];
  installEvent: { prompt: () => Promise<void> } | null;
  onSettings: (patch: Partial<Settings>) => Promise<void>;
  onRefresh: () => Promise<void>;
  onOpen: (id: string) => void;
  onFlash: (msg: string) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmDelete2, setConfirmDelete2] = useState(false);
  const [importError, setImportError] = useState('');
  const [gratitude, setGratitude] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [storage, setStorage] = useState({ people: 0, notes: 0, photos: 0, persisted: false });

  useEffect(() => {
    (async () => {
      const list = await getAllPeople(true);
      let persisted = false;
      try {
        persisted = (await navigator.storage?.persisted?.()) ?? false;
      } catch {
        persisted = false;
      }
      setStorage({
        people: list.length,
        notes: list.reduce((total, p) => total + p.notes.length, 0),
        photos: list.filter((p) => p.photo).length,
        persisted,
      });
    })();
  }, [people.length]);

  async function doExportJson() {
    const list = await getAllPeople(true);
    const text = await exportJson(list);
    download(`wheelitnames-backup-${new Date().toISOString().slice(0, 10)}.json`, text);
    await onSettings({ peopleSinceBackup: 0, lastBackupAt: new Date().toISOString() });
    onFlash('Backup downloaded');
    const last = settings.lastGratitudeAt ? new Date(settings.lastGratitudeAt).getTime() : 0;
    if (config.donateUrl && Date.now() - last > 1000 * 60 * 60 * 24 * 30) {
      setGratitude(true);
    }
  }

  async function doExportCsv() {
    const list = await getAllPeople(true);
    download(`wheelitnames-${new Date().toISOString().slice(0, 10)}.csv`, exportCsv(list), 'text/csv');
    onFlash('CSV downloaded');
  }

  async function handleImport(file?: File | null) {
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const res = await importJson(text);
      await onRefresh();
      onFlash(`Imported: ${res.added} new, ${res.updated} updated, ${res.skipped} unchanged`);
    } catch {
      setImportError('That file could not be read. Choose a Wheel It Names JSON backup.');
    }
  }

  return (
    <div>
      <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Settings</h1>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-look">
        <h2 id="set-look" style={{ fontSize: 20, marginBottom: 12 }}>Look and feel</h2>
        <div class="field">
          <label id="theme-label">Theme</label>
          <div class="segmented" role="group" aria-labelledby="theme-label">
            {(['system', 'dark', 'light'] as const).map((t) => (
              <button key={t} type="button" aria-pressed={settings.theme === t} onClick={() => onSettings({ theme: t })}>
                {t === 'system' ? 'System' : t === 'dark' ? 'Dark' : 'Light'}
              </button>
            ))}
          </div>
        </div>
        <Row label="Reduce motion" checked={settings.reduceMotion} onChange={(v) => onSettings({ reduceMotion: v })} />
        <Row label="Reduce transparency" checked={settings.reduceTransparency} onChange={(v) => onSettings({ reduceTransparency: v })} />
        <Row label="Haptics" checked={settings.haptics} onChange={(v) => onSettings({ haptics: v })} />
        <div class="field" style={{ marginTop: 12 }}>
          <label for="default-sort">Default sort</label>
          <select
            id="default-sort"
            class="select"
            value={settings.defaultSort}
            onChange={(e) => onSettings({ defaultSort: (e.target as HTMLSelectElement).value as Settings['defaultSort'] })}
          >
            <option value="recent">Most recent</option>
            <option value="az">A to Z</option>
            <option value="place">Place</option>
            <option value="group">Group</option>
          </select>
        </div>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-groups">
        <h2 id="set-groups" style={{ fontSize: 20, marginBottom: 8 }}>Groups</h2>
        <p class="small">Groups help you find people later. Removing a group leaves the people in it untouched.</p>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 6, flexWrap: 'wrap', margin: '0 0 12px' }}>
          {settings.groups.map((g) => (
            <li key={g} className="chip" style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
              {g}
              <button
                type="button"
                aria-label={`Remove the ${g} group`}
                onClick={() => onSettings({ groups: settings.groups.filter((x) => x !== g) })}
                style={{ border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer', minWidth: 24, minHeight: 24, padding: 0 }}
              >
                <img src="/brand/actions/close.png" alt="" width="14" height="14" />
              </button>
            </li>
          ))}
        </ul>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const input = (e.target as HTMLFormElement).elements.namedItem('newgroup') as HTMLInputElement;
            const value = input.value.trim().slice(0, 40);
            if (value && !settings.groups.includes(value)) onSettings({ groups: [...settings.groups, value] });
            input.value = '';
          }}
          style={{ display: 'flex', gap: 8 }}
        >
          <label for="newgroup" class="sr-only">New group name</label>
          <input id="newgroup" name="newgroup" class="input" placeholder="Add a group" maxLength={40} />
          <button class="btn btn-secondary" type="submit">Add</button>
        </form>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-backup">
        <h2 id="set-backup" style={{ fontSize: 20, marginBottom: 8 }}>Backup</h2>
        <p class="small">{people.length} {people.length === 1 ? 'person' : 'people'} on this device. {settings.lastBackupAt ? `Last backup ${new Date(settings.lastBackupAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}.` : 'You have not backed up yet.'}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <button class="btn btn-primary" onClick={doExportJson}>Export backup</button>
          <button class="btn btn-secondary" onClick={doExportCsv}>Export CSV</button>
        </div>
        <div class="field">
          <label for="import-file">Import a backup</label>
          <input id="import-file" class="input" type="file" accept="application/json,.json" onChange={(e) => handleImport((e.target as HTMLInputElement).files?.[0])} />
          {importError && <span class="error">{importError}</span>}
          <span class="hint">Newer versions on this device are kept. Nothing is overwritten with older data.</span>
        </div>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-install">
        <h2 id="set-install" style={{ fontSize: 20, marginBottom: 8 }}>Install the app</h2>
        {installEvent && (
          <p style={{ marginTop: 0 }}>
            <button class="btn btn-primary btn-sm" onClick={async () => { await installEvent.prompt(); }}>Install now</button>
          </p>
        )}
        <p class="small">On iPhone or iPad: tap Share, then Add to Home Screen. On Android: open the browser menu, then Install app or Add to Home screen. On a computer: look for the install icon in the address bar.</p>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-usage">
        <h2 id="set-usage" style={{ fontSize: 20, marginBottom: 8 }}>This device</h2>
        <p class="small">{storage.people} {storage.people === 1 ? 'person' : 'people'}, {storage.notes} {storage.notes === 1 ? 'note' : 'notes'} and {storage.photos} {storage.photos === 1 ? 'photo' : 'photos'} stored here.</p>
        <p class="small">
          {storage.persisted
            ? 'The browser has agreed to keep this data unless you delete it.'
            : 'The browser has not confirmed permanent storage. Export a backup now and then, and avoid clearing site data.'}
        </p>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-privacy">
        <h2 id="set-privacy" style={{ fontSize: 20, marginBottom: 8 }}>Privacy</h2>
        <p class="small">Everything you add stays in this browser on this device. There is no account and nothing is uploaded. Export a backup now and then so you never lose your notes.</p>
        <p class="small"><a href="/privacy">Read the full privacy policy</a></p>
      </section>

      {archived.length > 0 && (
        <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-archive">
          <h2 id="set-archive" style={{ fontSize: 20, marginBottom: 8 }}>Archive</h2>
          <p class="small">{archived.length} people saved in your real contacts.</p>
          <button class="btn btn-secondary" aria-expanded={showArchived} onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? 'Hide archive' : 'Show archive'}
          </button>
          {showArchived && (
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 12, display: 'grid', gap: 6 }}>
              {archived.map((p) => (
                <li key={p.id}>
                  <button class="btn btn-text" onClick={() => onOpen(p.id)}>{p.name}</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 16 }} aria-labelledby="set-about">
        <h2 id="set-about" style={{ fontSize: 20, marginBottom: 8 }}>About</h2>
        <p class="small">Wheel It Names, version {config.appVersion}. Free, no account, made for anyone who meets people.</p>
        <p class="small"><a href="/about">About this project</a> · <a href="/guides/">Guides</a> · <a href="/support">Support</a></p>
      </section>

      <section class="glass glass-1" style={{ padding: 20 }}>
        <h2 style={{ fontSize: 20, marginBottom: 8 }}>Delete all data</h2>
        <p class="small">This removes every person, note and photo from this device. A backup can restore them later.</p>
        <button class="btn btn-danger" onClick={() => setConfirmDelete(true)}>Delete all data</button>
      </section>

      {gratitude && (
        <Dialog title="Thank you for backing up" onClose={() => setGratitude(false)}>
          <p>Your notes are now in a file you own. If Wheel It Names has helped, you can support the hosting and the maker.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <a class="btn btn-primary" href={config.donateUrl}>Support this project</a>
            <button class="btn btn-secondary" onClick={() => { setGratitude(false); onSettings({ lastGratitudeAt: new Date().toISOString() }); }}>Not now</button>
          </div>
        </Dialog>
      )}

      {confirmDelete && (
        <Dialog title="Delete everything?" onClose={() => setConfirmDelete(false)}>
          <p>Every person, note and photo will be removed from this device. Consider exporting a backup first.</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button class="btn btn-secondary" onClick={() => setConfirmDelete(false)}>Keep my data</button>
            <button class="btn btn-danger" onClick={() => { setConfirmDelete(false); setConfirmDelete2(true); }}>Continue</button>
          </div>
        </Dialog>
      )}
      {confirmDelete2 && (
        <Dialog title="Last check" onClose={() => setConfirmDelete2(false)}>
          <p>This cannot be undone. Delete all data now?</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button class="btn btn-secondary" onClick={() => setConfirmDelete2(false)}>Cancel</button>
            <button
              class="btn btn-danger"
              onClick={async () => {
                await deleteAllData();
                setConfirmDelete2(false);
                await onRefresh();
                onFlash('All data deleted');
              }}
            >
              Delete all data
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}

function Row({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 44, marginTop: 8 }}>
      <span>{label}</span>
      <Switch checked={checked} onChange={onChange} label={label} />
    </div>
  );
}
