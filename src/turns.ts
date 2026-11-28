import './styles/turns.css';
import { currentRound, draw, parseRoster, toCSV, type Rotation } from './rotation';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const job = el<HTMLInputElement>('job');
const names = el<HTMLTextAreaElement>('names');
const message = el('message');
const spin = el<HTMLButtonElement>('spin');
const undo = el<HTMLButtonElement>('undo');
const download = el<HTMLButtonElement>('export');
const wheel = document.querySelector<SVGSVGElement>('#wheel')!;
const key = 'wheel-it-names.fair-turns.v1';
const example = (): Rotation => ({ job: 'Weekly meeting host', names: ['Alex', 'Sam', 'Morgan', 'Jamie'], history: [] });
let state = example();
let angle = 0;
let spinning = false;
const warn = () => { el('storage').textContent = 'Browser storage unavailable · Download history to keep a copy'; };
try {
  const raw = localStorage.getItem(key);
  if (raw) {
    const saved = JSON.parse(raw) as Rotation;
    const roster = parseRoster(saved.names.join('\n'));
    if (typeof saved.job !== 'string' || !Array.isArray(saved.history) || !saved.history.every(p => roster.includes(p.name) && Number.isInteger(p.round) && typeof p.at === 'string')) throw new Error('Invalid saved rotation');
    state = { ...saved, names: roster };
  }
} catch { warn(); }

const save = () => {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { warn(); }
};
const syncForm = () => { job.value = state.job; names.value = state.names.join('\n'); };
const colours = ['#c6b3ff', '#ffd2a9', '#c6eed1', '#f8c4e1', '#d9d8ff', '#ffdf86'];
const svg = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) => {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, String(value));
  return element;
};
function paint() {
  const { round, eligible } = currentRound(state);
  const last = state.history[state.history.length - 1];
  const count = state.names.length;
  const step = 360 / count;
  el('round').textContent = `ROUND ${String(round).padStart(2, '0')}`;
  el('progress').textContent = `${count - eligible.length} of ${count} picked`;
  const meter = el<HTMLProgressElement>('meter');
  meter.max = count;
  meter.value = count - eligible.length;
  el('result').textContent = last ? `${last.name} · ${state.job}` : 'Ready for the first turn';
  spin.firstChild!.textContent = eligible.length ? 'Spin for a turn ' : 'Spin to start next round ';
  undo.disabled = download.disabled = !last;
  wheel.replaceChildren(svg('circle', { cx: 150, cy: 150, r: 148, fill: '#fff' }));
  const point = (deg: number, r: number) => [150 + r * Math.sin(deg * Math.PI / 180), 150 - r * Math.cos(deg * Math.PI / 180)];
  state.names.forEach((name, i) => {
    const mid = i * step;
    const selected = last?.name === name;
    const used = !eligible.includes(name);
    wheel.append(svg('path', { d: `M150 150 L${point(mid - step / 2, 138).join(' ')} A138 138 0 0 1 ${point(mid + step / 2, 138).join(' ')} Z`, fill: used && !selected ? '#e2dcef' : colours[i % colours.length], stroke: '#fff', 'stroke-width': 2 }));
    const [x,y] = point(mid, count > 12 ? 112 : 97);
    const text = svg('text', { x, y, transform: count > 8 ? `rotate(${mid},${x},${y})` : '', 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': count > 12 ? 11 : 14, 'font-weight': 750, fill: '#281d42' });
    const letters = Array.from(name);
    text.textContent = count > 12 ? String(i + 1) : letters.length > 9 ? letters.slice(0, 8).join('') + '…' : name;
    wheel.append(text);
  });
  wheel.append(svg('circle', { cx: 150, cy: 150, r: 30, fill: '#251a41', stroke: '#fff', 'stroke-width': 5 }), svg('path', { d: 'M150 136L156 144L164 150L156 156L150 164L144 156L136 150L144 144Z', fill: '#fff' }));
  el('history').replaceChildren(...state.history.slice(-5).reverse().map(pick => {
    const li = document.createElement('li');
    const detail = document.createElement('small');
    detail.textContent = `Round ${pick.round}`;
    li.append(document.createTextNode(pick.name), detail);
    return li;
  }));
  el('empty').hidden = Boolean(last);
}
function resetAngle() {
  const last = state.history[state.history.length - 1];
  angle = last ? (360 - state.names.indexOf(last.name) * 360 / state.names.length) % 360 : 0;
  wheel.style.transform = `rotate(${angle}deg)`;
}
spin.addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  spin.setAttribute('aria-disabled', 'true');
  el('result').textContent = 'Picking the next turn…';
  const pick = draw(state);
  const target = (360 - state.names.indexOf(pick.name) * 360 / state.names.length) % 360;
  const end = angle + 720 + (target - angle % 360 + 360) % 360;
  const finish = () => {
    angle = end % 360;
    wheel.style.transform = `rotate(${angle}deg)`;
    state.history.push(pick);
    save(); paint();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el('result').animate?.([{ transform: 'scale(.94)', opacity: .55 }, { transform: 'scale(1.04)', opacity: 1, offset: .62 }, { transform: 'scale(1)', opacity: 1 }], { duration: 360, easing: 'ease-out' });
    }
    spinning = false;
    spin.removeAttribute('aria-disabled');
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !wheel.animate) finish();
  else void wheel.animate([{ transform: `rotate(${angle}deg)` }, { transform: `rotate(${end}deg)` }], { duration: 900, easing: 'cubic-bezier(.18,.72,.25,1)' }).finished.then(finish, finish);
});
undo.addEventListener('click', () => { if (!spinning) { state.history.pop(); resetAngle(); save(); paint(); } });
el('roster').addEventListener('submit', event => {
  event.preventDefault();
  if (spinning) return;
  try {
    const roster = parseRoster(names.value);
    const title = job.value.trim();
    if (!title) throw new Error('Give this rotation a job name.');
    if (state.history.length && !window.confirm('Replace this rotation and its pick history? Download the history first if you want to keep it.')) return;
    state = { job: title, names: roster, history: [] };
    syncForm(); resetAngle(); save(); paint();
    message.textContent = `Rotation started for ${roster.length} people.`;
  } catch (error) { message.textContent = (error as Error).message; }
});
el('clear').addEventListener('click', () => {
  if (spinning || !window.confirm('Delete this rotation and pick history from this browser?')) return;
  try { localStorage.removeItem(key); } catch { warn(); return; }
  state = example(); syncForm(); resetAngle(); paint();
  message.textContent = 'Saved rotation cleared. The example is ready to try.';
});
download.addEventListener('click', () => {
  const a = document.createElement('a');
  const url = URL.createObjectURL(new Blob(['\uFEFF', toCSV(state)], { type: 'text/csv;charset=utf-8' }));
  a.href = url; a.download = 'fair-turns-history.csv'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
syncForm(); resetAngle(); paint();
