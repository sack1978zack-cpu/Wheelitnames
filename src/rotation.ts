export interface Pick { name: string; round: number; at: string }
export interface Rotation { job: string; names: string[]; history: Pick[] }

export function parseRoster(raw: string): string[] {
  const names = raw.split(/\r?\n/).map(name => name.trim()).filter(Boolean);
  if (names.length < 2 || names.length > 24 || names.some(name => name.length > 40)) {
    throw new Error('Enter 2–24 names, each no longer than 40 characters.');
  }
  if (new Set(names.map(name => name.toLowerCase())).size !== names.length) {
    throw new Error('Names must be distinct. Try adding an initial.');
  }
  return names;
}

export function currentRound(state: Rotation) {
  const round = state.history[state.history.length - 1]?.round ?? 1;
  const used = new Set(state.history.filter(pick => pick.round === round).map(pick => pick.name));
  return { round, eligible: state.names.filter(name => !used.has(name)) };
}

export function draw(state: Rotation, random = Math.random): Pick {
  const { round, eligible } = currentRound(state);
  const pool = eligible.length ? eligible : state.names;
  return { name: pool[Math.floor(random() * pool.length)], round: round + Number(!eligible.length), at: new Date().toISOString() };
}

export function toCSV(state: Rotation): string {
  const cell = (value: string) => `"${(/^\s*[=+\-@]|^[\t\r\n]/.test(value) ? "'" + value : value).replace(/"/g, '""')}"`;
  return ['Job,Round,Name,Time (UTC)', ...state.history.map(pick => [state.job, String(pick.round), pick.name, pick.at].map(cell).join(','))].join('\r\n');
}
