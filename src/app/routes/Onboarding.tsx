import { h } from 'preact';
import { useState } from 'preact/hooks';

const SCREENS = [
  {
    image: '/brand/onboarding-1.avif',
    title: 'Meet someone',
    body: 'A name, a place and one small detail. That is all it takes to remember them later.',
  },
  {
    image: '/brand/onboarding-2.avif',
    title: 'Note it in seconds',
    body: 'Press Add, type the name, tap Save. You can add the rest whenever you like.',
  },
  {
    image: '/brand/onboarding-3.avif',
    title: 'Find them later',
    body: 'Spin the wheel, search by anything you remember, or practise names for a minute.',
  },
];

export function Onboarding({ onDone }: { onDone: (addExample: boolean) => Promise<void> }) {
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const last = i === SCREENS.length - 1;
  const screen = SCREENS[i];

  async function finish() {
    setBusy(true);
    await onDone(true);
  }

  async function skip() {
    setBusy(true);
    await onDone(false);
  }

  return (
    <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: 16 }}>
      <div class="glass glass-2" style={{ padding: 24, maxWidth: 520, width: '100%', textAlign: 'center' }}>
        <p class="mono small">Welcome</p>
        <img src={screen.image} alt="" width="320" height="240" style={{ margin: '12px auto' }} />
        <h1 style={{ fontSize: 30, marginBottom: 8 }}>{screen.title}</h1>
        <p style={{ margin: '0 auto 20px' }}>{screen.body}</p>
        <div aria-live="polite" class="small" style={{ marginBottom: 12 }}>
          {i + 1} of {SCREENS.length}
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {i > 0 && <button class="btn btn-secondary" onClick={() => setI(i - 1)} disabled={busy}>Back</button>}
          {!last ? (
            <button class="btn btn-primary" onClick={() => setI(i + 1)} disabled={busy}>Next</button>
          ) : (
            <button class="btn btn-primary" onClick={finish} disabled={busy}>
              {busy ? 'Setting up' : 'Start using Wheel It Names'}
            </button>
          )}
          <button class="btn btn-text" onClick={skip} disabled={busy}>Skip for now</button>
        </div>
        <p class="small" style={{ marginTop: 20 }}>
          Free, no account. Everything stays on this device. You can delete the example person straight away.
        </p>
      </div>
    </main>
  );
}
