import { h } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Person } from '../../lib/db';
import { Avatar, EmptyState } from '../components/ui';

type SortMode = 'recent' | 'az' | 'place' | 'group';

const CARD_H = 152;
const CARD_GAP_DEG = 15;
// R = (cardHeight / 2) / tan(half the angular gap)
const RADIUS = Math.round(CARD_H / 2 / Math.tan((CARD_GAP_DEG / 2) * (Math.PI / 180)));
const VISIBLE = 6;

export function WheelScreen({
  people,
  onOpen,
  onAdd,
  onTab,
}: {
  people: Person[];
  onOpen: (id: string) => void;
  onAdd: () => void;
  onTab: (t: 'practise' | 'search') => void;
}) {
  const [index, setIndex] = useState(0);
  const [sort, setSort] = useState<SortMode>('recent');
  const [listView, setListView] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const drag = useRef<{ startY: number; startIndex: number; lastY: number; velocity: number; moved: boolean } | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduceMotion(mq.matches || document.documentElement.dataset.reduceMotion === 'true');
    read();
    mq.addEventListener?.('change', read);
    const stored = localStorage.getItem('win-haptics');
    if (stored === 'off') setHaptics(false);
    return () => mq.removeEventListener?.('change', read);
  }, []);

  const sorted = useMemo(() => {
    const arr = [...people];
    switch (sort) {
      case 'az': return arr.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
      case 'place': return arr.sort((a, b) => (a.place || '\uffff').localeCompare(b.place || '\uffff', 'en-GB') || a.name.localeCompare(b.name, 'en-GB'));
      case 'group': return arr.sort((a, b) => (a.group || '\uffff').localeCompare(b.group || '\uffff', 'en-GB') || a.name.localeCompare(b.name, 'en-GB'));
      default: return arr.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
  }, [people, sort]);

  useEffect(() => {
    if (index > sorted.length - 1) setIndex(Math.max(0, sorted.length - 1));
  }, [sorted.length, index]);

  function tick() {
    if (haptics && navigator.vibrate) navigator.vibrate(8);
  }

  function step(delta: number) {
    if (sorted.length === 0) return;
    const next = Math.max(0, Math.min(sorted.length - 1, index + delta));
    if (next !== index) {
      setIndex(next);
      tick();
    }
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) return;
      if (listView) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); step(-1); }
      else if (e.key === 'Home') { e.preventDefault(); setIndex(0); tick(); }
      else if (e.key === 'End') { e.preventDefault(); setIndex(sorted.length - 1); tick(); }
      else if (e.key === 'Enter' && sorted[index]) { onOpen(sorted[index].id); }
      else if (/^[a-zA-Z]$/.test(e.key) && !e.metaKey && !e.ctrlKey) {
        const letter = e.key.toLowerCase();
        const found = sorted.findIndex((p) => p.name.toLowerCase().startsWith(letter));
        if (found >= 0) { setIndex(found); tick(); }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, sorted, listView, onOpen, haptics]);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      step(e.deltaY > 0 ? 1 : -1);
    }
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [index, sorted.length, haptics]);

  function onPointerDown(e: PointerEvent) {
    if (sorted.length < 2) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startIndex: index, lastY: e.clientY, velocity: 0, moved: false };
  }
  function onPointerMove(e: PointerEvent) {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.startY;
    if (Math.abs(dy) > 4) drag.current.moved = true;
    drag.current.velocity = e.clientY - drag.current.lastY;
    drag.current.lastY = e.clientY;
    const moved = Math.round(-dy / 56);
    const target = Math.max(0, Math.min(sorted.length - 1, drag.current.startIndex + moved));
    if (target !== index) { setIndex(target); tick(); }
  }
  function onPointerUp() {
    if (!drag.current) return;
    const { velocity, moved } = drag.current;
    drag.current = null;
    if (moved && !reduceMotion && Math.abs(velocity) > 14) step(velocity < 0 ? 1 : -1);
  }

  function shuffle() {
    if (sorted.length < 2) return;
    setSpinning(true);
    const target = Math.floor(Math.random() * sorted.length);
    if (reduceMotion) {
      setIndex(target);
      setSpinning(false);
      return;
    }
    let count = 0;
    const timer = window.setInterval(() => {
      count++;
      setIndex(Math.floor(Math.random() * sorted.length));
      if (count > 11) {
        window.clearInterval(timer);
        setIndex(target);
        setSpinning(false);
      }
    }, 70);
  }

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const current = sorted[index];

  if (sorted.length === 0) {
    return (
      <div>
        <h1 style={{ margin: '24px 0 8px', fontSize: 28 }}>Your wheel</h1>
        <EmptyState
          image="/brand/empty-no-people.png"
          title="No one here yet"
          body="Add the first person you meet. A name is enough."
          action={<button class="btn btn-primary" onClick={onAdd}>Add someone</button>}
        />
      </div>
    );
  }

  const visible = sorted
    .map((p, i) => ({ p, i }))
    .filter(({ i }) => Math.abs(i - index) <= VISIBLE);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, margin: '20px 0 8px', flexWrap: 'wrap' }}>
        <h1 style={{ fontSize: 26 }}>Your wheel</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <div class="segmented" role="group" aria-label="Sort people">
            {(['recent', 'az', 'place', 'group'] as SortMode[]).map((m) => (
              <button key={m} type="button" aria-pressed={sort === m} onClick={() => { setSort(m); setIndex(0); }}>
                {m === 'recent' ? 'Recent' : m === 'az' ? 'A to Z' : m === 'place' ? 'Place' : 'Group'}
              </button>
            ))}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" aria-pressed={listView} onClick={() => setListView(!listView)}>
            {listView ? 'Wheel view' : 'List view'}
          </button>
          <button type="button" class="btn btn-warm btn-sm" onClick={shuffle} disabled={sorted.length < 2 || spinning}>
            Shuffle
          </button>
        </div>
      </div>

      {listView ? (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8, margin: 0 }} aria-label="All people">
          {sorted.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                class="list-row"
                style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
                onClick={() => onOpen(p.id)}
              >
                <Avatar person={p} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{p.name}</span>
                  <span class="small" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {[p.place, p.detail].filter(Boolean).join(' · ') || 'No details yet'}
                  </span>
                </span>
                <span class="mono small">{i + 1}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div style={{ position: 'relative' }}>
          <div
            ref={sceneRef}
            class="wheel-scene"
            role="listbox"
            aria-label="Wheel of people, use the arrow keys to turn"
            aria-activedescendant={current ? `wheel-opt-${current.id}` : undefined}
            tabindex={0}
            onPointerDown={onPointerDown as unknown as h.JSX.PointerEventHandler<HTMLDivElement>}
            onPointerMove={onPointerMove as unknown as h.JSX.PointerEventHandler<HTMLDivElement>}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ cursor: 'grab', touchAction: 'none' }}
          >
            <div
              class="wheel-cylinder"
              style={{
                transform: `translateZ(${-RADIUS}px) rotateX(${index * CARD_GAP_DEG}deg)`,
                transition: reduceMotion || spinning ? 'none' : 'transform 520ms var(--ease-spring)',
              }}
            >
              {visible.map(({ p, i }) => {
                const offset = i - index;
                const isCentre = offset === 0;
                return (
                  <div
                    key={p.id}
                    class="wheel-card glass glass-2"
                    id={`wheel-opt-${p.id}`}
                    role="option"
                    aria-selected={isCentre}
                    aria-label={`${p.name}${p.place ? ', ' + p.place : ''}, ${i + 1} of ${sorted.length}`}
                    style={{
                      transform: `rotateX(${-offset * CARD_GAP_DEG}deg) translateZ(${RADIUS}px)`,
                      opacity: isCentre ? 1 : Math.max(0.14, 0.86 - Math.abs(offset) * 0.16),
                      filter: isCentre ? 'none' : `blur(${Math.min(1.6, Math.abs(offset) * 0.4)}px)`,
                      pointerEvents: isCentre ? 'auto' : 'none',
                      zIndex: 20 - Math.abs(offset),
                      padding: '16px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      transition: reduceMotion ? 'none' : 'opacity 320ms, filter 320ms',
                    }}
                    onClick={() => isCentre && onOpen(p.id)}
                  >
                    <Avatar person={p} size={52} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 19 }}>{p.name}</div>
                      {p.place && <div class="small">{p.place}</div>}
                      {p.detail && (
                        <div class="small" style={{ opacity: 0.85, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {p.detail}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ position: 'absolute', right: -6, top: '50%', transform: 'translateY(-50%)', zIndex: 25 }} class="az-rail" aria-label="Jump to letter">
            {letters.map((l) => {
              const exists = sorted.some((p) => p.name.toUpperCase().startsWith(l));
              return (
                <button
                  key={l}
                  type="button"
                  disabled={!exists}
                  aria-label={`Jump to ${l}`}
                  onClick={() => {
                    const found = sorted.findIndex((p) => p.name.toUpperCase().startsWith(l));
                    if (found >= 0) { setIndex(found); tick(); }
                  }}
                >{l}</button>
              );
            })}
          </div>

          <p class="mono small" style={{ textAlign: 'center', marginTop: 8 }} aria-live="polite">
            {index + 1} of {sorted.length}{spinning ? ' · spinning' : ''}
          </p>
          {current && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
              <button class="btn btn-primary" onClick={() => onOpen(current.id)}>Open {current.name.split(' ')[0]}</button>
              <button class="btn btn-secondary" onClick={() => onTab('practise')}>Practise</button>
              <button class="btn btn-secondary" onClick={() => onTab('search')}>Search</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
