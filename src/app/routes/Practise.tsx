import { h } from 'preact';
import { useState } from 'preact/hooks';
import type { Person } from '../../lib/db';
import { Avatar, EmptyState } from '../components/ui';

export function PractiseScreen({
  due,
  onGrade,
  onAdd,
}: {
  due: Person[];
  onGrade: (id: string, knew: boolean) => Promise<void>;
  onAdd: () => void;
}) {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(0);
  const round = due.slice(0, 10);

  if (round.length === 0) {
    return (
      <div>
        <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
        <EmptyState
          image="/brand/empty-caught-up.svg"
          title="All caught up"
          body="Nothing is due today. Come back later, or add someone new."
          action={<button class="btn btn-primary" onClick={onAdd}>Add someone</button>}
        />
      </div>
    );
  }

  if (!started) {
    return (
      <div>
        <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
        <div class="glass glass-2" style={{ padding: 24 }}>
          <h2>{round.length} {round.length === 1 ? 'person' : 'people'} to revisit</h2>
          <p>See a detail and the place. Try to remember the name. There is no score and no rush.</p>
          <button class="btn btn-primary" onClick={() => { setStarted(true); setI(0); setRevealed(false); setDone(0); }}>
            Start a short round
          </button>
        </div>
      </div>
    );
  }

  if (i >= round.length) {
    return (
      <div>
        <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
        <EmptyState
          image="/brand/empty-caught-up.svg"
          title="Round finished"
          body={`You looked at ${done} ${done === 1 ? 'name' : 'names'}. They will come back when they are due.`}
          action={<button class="btn btn-primary" onClick={() => { setStarted(false); setI(0); }}>Back to Practise</button>}
        />
      </div>
    );
  }

  const person = round[i];

  return (
    <div>
      <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
      <div class="glass glass-2" style={{ padding: 24, textAlign: 'center' }}>
        <Avatar person={person} size={72} />
        <p class="mono small" style={{ marginTop: 12 }}>{i + 1} of {round.length}</p>
        {person.photo ? (
          <p style={{ fontSize: 18 }}>{person.place || 'No place noted'}</p>
        ) : (
          <h2 style={{ margin: '12px 0' }}>{person.detail || person.place || 'Someone you met'}</h2>
        )}
        <p class="small">{person.place}</p>
        {!revealed ? (
          <button class="btn btn-primary" onClick={() => setRevealed(true)} style={{ marginTop: 12 }}>Reveal the name</button>
        ) : (
          <div style={{ marginTop: 12 }}>
            <h2 aria-live="polite">{person.name}</h2>
            {person.pronunciation && <p class="small">Say it: {person.pronunciation}</p>}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
              <button
                class="btn btn-primary"
                onClick={async () => { await onGrade(person.id, true); setDone(done + 1); setI(i + 1); setRevealed(false); }}
              >
                Knew it
              </button>
              <button
                class="btn btn-secondary"
                onClick={async () => { await onGrade(person.id, false); setDone(done + 1); setI(i + 1); setRevealed(false); }}
              >
                Not yet
              </button>
            </div>
          </div>
        )}
      </div>
      <p class="small" style={{ marginTop: 12, textAlign: 'center' }}>Names return after 1, 3 or 7 days, depending on how it went.</p>
    </div>
  );
}
