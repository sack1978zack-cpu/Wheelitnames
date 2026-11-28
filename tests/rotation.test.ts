import { describe, expect, it } from 'vitest';
import { currentRound, draw, parseRoster, toCSV, type Rotation } from '../src/rotation';

const rotation = (): Rotation => ({ job: 'Bins', names: ['Alex', 'Sam', 'Jo'], history: [] });

describe('Fair Turns', () => {
  it('picks each person once, then starts a fresh round', () => {
    const state = rotation();
    for (let i = 0; i < 3; i++) state.history.push(draw(state, () => 0));
    expect(state.history.map(p => p.name)).toEqual(state.names);
    expect(currentRound(state)).toEqual({ round: 1, eligible: [] });
    expect(draw(state, () => .99)).toMatchObject({ name: 'Jo', round: 2 });
  });
  it('makes the undone pick eligible again', () => {
    const state = rotation();
    state.history.push(draw(state, () => 0));
    state.history.pop();
    expect(currentRound(state).eligible).toEqual(state.names);
  });
  it('trims entries and rejects duplicate names', () => {
    expect(parseRoster(' Alex \r\n\r\n Jo')).toEqual(['Alex', 'Jo']);
    expect(() => parseRoster('Alex\n alex ')).toThrow(/distinct/);
  });
  it('escapes quotes and neutralises spreadsheet formulas', () => {
    const state = { job: 'Bins "A"', names: ['=1+1', 'Jo'], history: [] } as Rotation;
    state.history.push(draw(state, () => 0));
    expect(toCSV(state)).toContain(`"Bins ""A""","1","'=1+1"`);
  });
});
