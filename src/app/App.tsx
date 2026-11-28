import { h } from 'preact';
import { useEffect, useMemo, useState } from 'preact/hooks';
import {
  addPerson, deletePerson, getAllPeople, getSettings, initDb, isIdbAvailable, saveSettings,
  type Person, type Settings,
} from '../lib/db';
import { duePeople, gradePerson } from '../lib/srs';
import { updatePerson } from '../lib/db';
import { Toast } from './components/ui';
import { WheelScreen } from './routes/Wheel';
import { AddSheet } from './routes/Add';
import { SearchScreen } from './routes/Search';
import { PractiseScreen } from './routes/Practise';
import { SettingsScreen } from './routes/Settings';
import { PersonSheet } from './routes/Person';
import { Onboarding } from './routes/Onboarding';
import { KitPage } from './routes/Kit';

type Tab = 'wheel' | 'add' | 'search' | 'practise' | 'settings';

const TAB_LABELS: Array<[Tab, string, string]> = [
  ['wheel', 'Wheel', '/brand/tabs/wheel.png'],
  ['add', 'Add', '/brand/tabs/add.png'],
  ['search', 'Search', '/brand/tabs/search.png'],
  ['practise', 'Practise', '/brand/tabs/practise.png'],
  ['settings', 'Settings', '/brand/tabs/settings.png'],
];

export function App() {
  const [ready, setReady] = useState(false);
  const [people, setPeople] = useState<Person[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [tab, setTab] = useState<Tab>('wheel');
  const [toast, setToast] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [idbWarn, setIdbWarn] = useState(false);
  const [backupPrompt, setBackupPrompt] = useState(false);
  const [installEvent, setInstallEvent] = useState<{ prompt: () => Promise<void> } | null>(null);

  async function refresh() {
    setPeople(await getAllPeople(true));
  }

  useEffect(() => {
    (async () => {
      await initDb();
      const s = await getSettings();
      setSettings(s);
      setIdbWarn(!isIdbAvailable());
      setNeedsOnboarding(!s.onboarded);
      await refresh();
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
    const onInstall = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', onInstall);
    return () => window.removeEventListener('beforeinstallprompt', onInstall);
  }, []);

  useEffect(() => {
    if (!settings) return;
    const root = document.documentElement;
    if (settings.theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-reduce-motion', String(settings.reduceMotion));
    root.setAttribute('data-reduce-transparency', String(settings.reduceTransparency));
    try {
      localStorage.setItem('win-haptics', settings.haptics ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  }, [settings]);

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  }

  async function updateSettings(patch: Partial<Settings>) {
    setSettings(await saveSettings(patch));
  }

  async function handleSavePerson(input: Parameters<typeof addPerson>[0]) {
    await addPerson(input);
    await refresh();
    flash(`${input.name.trim().split(' ')[0]} added`);
  }

  async function handleGrade(id: string, knew: boolean) {
    const person = people.find((p) => p.id === id);
    if (!person) return;
    const graded = gradePerson(person, knew);
    await updatePerson(id, { srs: graded.srs });
    await refresh();
  }

  const active = useMemo(() => people.filter((p) => !p.archived), [people]);
  const archived = useMemo(() => people.filter((p) => p.archived), [people]);
  const due = useMemo(() => duePeople(active), [active]);

  useEffect(() => {
    if (!settings || !ready) return;
    const thirtyDays = 1000 * 60 * 60 * 24 * 30;
    const last = settings.lastBackupAt ? new Date(settings.lastBackupAt).getTime() : 0;
    const dismissed = settings.backupReminderDismissedAt ? new Date(settings.backupReminderDismissedAt).getTime() : 0;
    const stale = Date.now() - Math.max(last, dismissed) > thirtyDays;
    if ((settings.peopleSinceBackup >= 10 && people.length > 0) || (stale && people.length >= 3)) {
      setBackupPrompt(true);
    }
  }, [settings, people.length, ready]);

  if (!ready) {
    return (
      <main style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center' }}>
        <p class="mono">Loading</p>
      </main>
    );
  }

  // Hidden component gallery used for review: /app/_kit. Not linked from anywhere.
  if (window.location.pathname === '/app/_kit') {
    return <KitPage settings={settings!} onSettings={updateSettings} />;
  }

  if (needsOnboarding && settings) {
    return (
      <Onboarding
        onDone={async (addExample: boolean) => {
          if (addExample) {
            await addPerson({
              name: 'Priya Raman',
              place: 'The Ship, Thursday quiz',
              detail: 'Runs the quiz, blue notebook',
              group: 'Clubs',
              pronunciation: 'PREE-ya',
            });
          }
          await updateSettings({ onboarded: true });
          await refresh();
          setNeedsOnboarding(false);
        }}
      />
    );
  }

  return (
    <div>
      <header class="site-header">
        <div class="container">
          <div class="inner glass glass-2">
            <a href="/" class="wordmark" style={{ fontSize: 21, textDecoration: 'none' }}>Wheel It Names</a>
            <span class="mono small" aria-live="polite">
              {active.length} {active.length === 1 ? 'person' : 'people'}
            </span>
          </div>
        </div>
      </header>

      {idbWarn && (
        <div class="container" style={{ marginBottom: 12 }}>
          <div class="glass glass-1" style={{ padding: 14 }} role="alert">
            <p class="small" style={{ margin: 0 }}>
              This browser cannot save data permanently. Anything you add will be lost when the page closes. Try a normal window rather than a private one.
            </p>
          </div>
        </div>
      )}

      {backupPrompt && (
        <div class="container" style={{ marginBottom: 12 }}>
          <div class="glass glass-1" style={{ padding: 16 }} role="region" aria-label="Backup reminder">
            <p style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontWeight: 600 }}>A backup would be sensible</p>
            <p class="small" style={{ margin: '0 0 12px' }}>
              {settings && settings.peopleSinceBackup >= 10
                ? `You have added ${settings.peopleSinceBackup} people since your last backup.`
                : 'It has been a while since your last backup.'} Export saves every person, note and photo to a file you keep.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button class="btn btn-primary btn-sm" onClick={() => { setBackupPrompt(false); setTab('settings'); }}>
                Go to Backup
              </button>
              <button
                class="btn btn-secondary btn-sm"
                onClick={async () => {
                  await updateSettings({ backupReminderDismissedAt: new Date().toISOString() });
                  setBackupPrompt(false);
                }}
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      )}

      <main class="container" style={{ paddingBottom: 150 }} id="main">
        {tab === 'wheel' && (
          <WheelScreen people={active} onOpen={setOpenId} onAdd={() => setAddOpen(true)} onTab={setTab} />
        )}
        {tab === 'search' && <SearchScreen people={active} onOpen={setOpenId} />}
        {tab === 'practise' && (
          <PractiseScreen due={due} onGrade={handleGrade} onAdd={() => setAddOpen(true)} />
        )}
        {tab === 'settings' && settings && (
          <SettingsScreen
            settings={settings}
            people={people}
            archived={archived}
            installEvent={installEvent}
            onSettings={updateSettings}
            onRefresh={refresh}
            onOpen={setOpenId}
            onFlash={flash}
          />
        )}
      </main>

      <footer style={{ paddingBottom: 96 }}>
        <div class="container small">
          <a href="/privacy">Privacy</a> · <a href="/guides/">Guides</a> · <a href="/support">Support</a> · <a href="/about">About</a>
        </div>
      </footer>

      <nav class="tabbar glass glass-3" aria-label="Main">
        {TAB_LABELS.map(([key, label, icon]) => (
          <a
            key={key}
            href={key === 'add' ? '#add' : `#${key}`}
            aria-current={tab === key && key !== 'add' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (key === 'add') setAddOpen(true);
              else setTab(key);
            }}
          >
            <img src={icon} alt="" width="24" height="24" />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <button
        type="button"
        class="btn btn-primary"
        aria-label="Add someone"
        style={{ position: 'fixed', right: 16, bottom: 92, zIndex: 31, width: 56, height: 56, minWidth: 56, padding: 0 }}
        onClick={() => setAddOpen(true)}
      >
        <img src="/brand/tabs/add.png" alt="" width="26" height="26" style={{ filter: 'brightness(0) invert(1)' }} />
      </button>

      {addOpen && (
        <AddSheet
          groups={settings?.groups ?? []}
          places={Array.from(new Set(active.map((p) => p.place).filter(Boolean)))}
          onSave={handleSavePerson}
          onClose={() => setAddOpen(false)}
        />
      )}

      {openId && (
        <PersonSheet
          id={openId}
          onClose={() => {
            setOpenId(null);
            refresh();
          }}
          onRefresh={refresh}
          onFlash={flash}
          onDeleted={() => {
            setOpenId(null);
            refresh();
          }}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}
