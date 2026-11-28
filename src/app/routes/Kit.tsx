import { h } from 'preact';
import type { Settings } from '../../lib/db';
import { Avatar, Switch } from '../components/ui';

export function KitPage({ settings, onSettings }: { settings: Settings; onSettings: (p: Partial<Settings>) => Promise<void> }) {
  const demo = {
    id: 'kit',
    name: 'Priya Raman',
    place: 'Thursday quiz, The Ship',
    detail: 'Runs the quiz, blue notebook',
    group: 'Clubs',
    pronunciation: 'PREE-ya',
    metAt: '2026-11-20',
    lastMet: '2026-11-27',
    notes: [],
    archived: false,
    createdAt: '2026-11-20T10:00:00Z',
    updatedAt: '2026-11-20T10:00:00Z',
  };
  return (
    <main class="container" style={{ padding: '32px 0 120px' }}>
      <p class="mono small">Component kit, hidden page</p>
      <h1 style={{ marginBottom: 24 }}>Everything in every state</h1>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Buttons</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <button class="btn btn-primary">Primary</button>
          <button class="btn btn-primary" disabled>Primary disabled</button>
          <button class="btn btn-secondary">Secondary</button>
          <button class="btn btn-secondary" disabled>Secondary disabled</button>
          <button class="btn btn-text">Text button</button>
          <button class="btn btn-warm">Shuffle</button>
          <button class="btn btn-danger">Delete</button>
        </div>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Inputs and chips</h2>
        <div class="field"><label for="kit-input">Name</label><input id="kit-input" class="input" value="Priya Raman" /></div>
        <div class="field"><label for="kit-err">Name with error</label><input id="kit-err" class="input" aria-invalid="true" value="" /><span class="error">Please add a name.</span></div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          <button class="chip">Chip</button>
          <button class="chip" aria-pressed="true">Chip selected</button>
        </div>
        <div class="segmented" role="group" aria-label="Kit segmented">
          <button aria-pressed="true">One</button>
          <button aria-pressed="false">Two</button>
        </div>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>People and switches</h2>
        <div class="list-row" style={{ marginBottom: 8 }}>
          <Avatar person={demo as never} />
          <span><strong>{demo.name}</strong><br /><span class="small">{demo.place}</span></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Switch checked={settings.haptics} onChange={(v) => onSettings({ haptics: v })} label="Haptics example" />
          <span>Switch</span>
        </div>
        <p class="mono small" style={{ marginTop: 12, color: 'var(--text-2)' }}>28 Nov 2026 · 3 of 42</p>
      </section>

      <section class="glass glass-1" style={{ padding: 20, marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>A to Z rail</h2>
        <div class="az-rail" aria-label="Kit rail">
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l) => <button key={l}>{l}</button>)}
        </div>
      </section>
    </main>
  );
}
