import { h } from 'preact';
import { useState } from 'preact/hooks';
import type { Person } from '../../lib/db';
import { Avatar, EmptyState } from '../components/ui';

/**
 * A short round of up to ten names. The round is snapshotted when it starts, so
 * grading a person (which updates their due date and refreshes the list) cannot
 * shift the deck underneath the person using it.
 */
export function PractiseScreen({
  due,
  onGrade,
  onAdd,
}: {
  due: Person[];
  onGrade: (id: string, knew: boolean) => Promise<void>;
  onAdd: () => void;
}) {
  const [round, setRound] = useState<Person[] | null>(null);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (due.length === 0 && !round) {
    return (
      <div>
        <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
        <EmptyState
          image="/brand/empty-caught-up.png"
          title="All caught up"
          body="Nothing is due today. Come back later, or add someone new."
          action={<button class="btn btn-primary" onClick={onAdd}>Add someone</button>}
        />
      </div>
    );
  }

  if (!round) {
    return (
      <div>
        <h1 style={{ margin: '20px 0 16px', fontSize: 26 }}>Practise</h1>
        <div class="glass glass-2" style={{ padding: 24 }}>
          <h2 style={{ marginBottom: 8 }}>{Math.min(due.length, 10)} {due.length === 1 ? 'person' : 'people'} to revisit</h2>
          <p>You will see a detail and the place. Try to remember the name, then reveal it. There is no score and no rush.</p>
          <button
            class="btn btn-primary"
            onClick={() => { setRound(due.slice(0, 10)); setI(0); setRevealed(false); }}
          >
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
          image="/brand/empty-caught-up.png"
          title="Round finished"
          body={`You looked at ${round.length} ${round.length === 1 ? 'name' : 'names'}. Each will come back when it is due.`}
          action={<button class="btn btn-primary" onClick={() => { setRound(null); setI(0); }}>Back to Practise</button>}
        />
      </div>
    );
  }

  const person = round[i];

  async function next(knew: boolean) {
    await onGrade(person.id, knew);
    setI(i + 1);
    setRevealed(false);
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '20px 0 12px' }}>
        <h1 style={{ fontSize: 26 }}>Practise</h1>
        <p class="mono small" style={{ margin: 0 }} aria-live="polite">{i + 1} of {round.length}</p>
      </div>

      <div class="glass glass-2" style={{ padding: 24, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Avatar person={person} size={72} />
        </div>
        <p class="small" style={{ margin: '12px 0 4px' }}>{person.place || 'No place noted'}</p>
        <h2 style={{ margin: '0 0 4px', fontSize: 24 }}>
          {person.detail || 'Who is this?'}
        </h2>

        {!revealed ? (
          <button class="btn btn-primary" style={{ marginTop: 20 }} onClick={() => setRevealed(true)}>
            Reveal the name
          </button>
        ) : (
          <div style={{ marginTop: 16 }}>
            <p class="eyebrow" style={{ margin: 0 }}>The name</p>
            <h2 aria-live="polite" style={{ margin: '4px 0 0', fontSize: 30 }}>{person.name}</h2>
            {person.pronunciation && <p class="small" style={{ margin: '6px 0 0' }}>Say it: {person.pronunciation}</p>}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
              <button class="btn btn-primary" onClick={() => next(true)}>Knew it</button>
              <button class="btn btn-secondary" onClick={() => next(false)}>Not yet</button>
            </div>
          </div>
        )}
      </div>

      <p class="small" style={{ marginTop: 12, textAlign: 'center' }}>
        Names return after 1, 3 or 7 days. Nothing is scored and nothing is shared.
      </p>
    </div>
  );
}
