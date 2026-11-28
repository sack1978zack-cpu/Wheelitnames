import { h } from 'preact';
import { useMemo, useState } from 'preact/hooks';
import type { Person } from '../../lib/db';
import { searchPeople } from '../../lib/export';
import { Avatar, EmptyState } from '../components/ui';

export function SearchScreen({ people, onOpen }: { people: Person[]; onOpen: (id: string) => void }) {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const [place, setPlace] = useState('');
  const [view, setView] = useState<'people' | 'places'>('people');

  const groups = useMemo(() => Array.from(new Set(people.map((p) => p.group).filter(Boolean))).sort(), [people]);
  const places = useMemo(() => Array.from(new Set(people.map((p) => p.place).filter(Boolean))).sort(), [people]);

  const results = useMemo(() => {
    let list = searchPeople(people, q);
    if (group) list = list.filter((p) => p.group === group);
    if (place) list = list.filter((p) => p.place === place);
    return list.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
  }, [people, q, group, place]);

  const placeCounts = useMemo(() => {
    const map = new Map<string, Person[]>();
    for (const p of people) {
      if (!p.place) continue;
      const arr = map.get(p.place) ?? [];
      arr.push(p);
      map.set(p.place, arr);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [people]);

  return (
    <div>
      <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Who was that?</h1>
      <div class="field">
        <label for="search-q">Search names, places and details</label>
        <input
          id="search-q"
          class="input"
          type="search"
          value={q}
          placeholder="Type anything you remember"
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <select class="select" aria-label="Filter by group" value={group} onChange={(e) => setGroup((e.target as HTMLSelectElement).value)} style={{ width: 'auto', flex: 1, minWidth: 140 }}>
          <option value="">All groups</option>
          {groups.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select class="select" aria-label="Filter by place" value={place} onChange={(e) => setPlace((e.target as HTMLSelectElement).value)} style={{ width: 'auto', flex: 1, minWidth: 140 }}>
          <option value="">All places</option>
          {places.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <div class="segmented" role="group" aria-label="Search view">
          <button type="button" aria-pressed={view === 'people'} onClick={() => setView('people')}>People</button>
          <button type="button" aria-pressed={view === 'places'} onClick={() => setView('places')}>Places</button>
        </div>
      </div>

      {view === 'people' ? (
        results.length === 0 ? (
          <EmptyState
            image="/brand/empty-no-results.svg"
            title="Nothing matches yet"
            body="Try fewer words, or a different place."
          />
        ) : (
          <>
            <p class="small" aria-live="polite">{results.length} {results.length === 1 ? 'person' : 'people'}</p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
              {results.map((p) => (
                <li key={p.id}>
                  <button type="button" class="list-row" style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }} onClick={() => onOpen(p.id)}>
                    <Avatar person={p} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{p.name}</span>
                      <span class="small" style={{ display: 'block' }}>{[p.place, p.detail].filter(Boolean).join(' · ')}</span>
                    </span>
                    {p.group && <span class="chip">{p.group}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )
      ) : placeCounts.length === 0 ? (
        <EmptyState
          image="/brand/empty-no-places.svg"
          title="No places yet"
          body="When you add someone, note where you met them. They will gather here."
        />
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
          {placeCounts.map(([pl, list]) => (
            <li key={pl}>
              <details class="glass glass-1" style={{ padding: 12 }}>
                <summary style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                  <span>{pl}</span>
                  <span class="mono small">{list.length}</span>
                </summary>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 8, display: 'grid', gap: 6 }}>
                  {list.map((p) => (
                    <li key={p.id}>
                      <button type="button" class="btn btn-text" onClick={() => onOpen(p.id)} style={{ minHeight: 44 }}>{p.name}</button>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
