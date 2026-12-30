import { describe, expect, it } from 'vitest';
import { SIMULATIONS } from '@/content/simulations';
import { checkResult, partMax, partsOf, pointsOf, scoreByFk, suggestMarks } from '@/lib/simulation';
import { resultOf, sanitizeAttempt } from './attempt';

const sim = SIMULATIONS[0];
const parts = partsOf(sim);
const calc = parts.find((p) => p.part.num)!;
const text = parts.find((p) => !p.part.num)!;
const START = 1_000_000;

describe('Punkte der Simulation', () => {
  it('erkennt richtige Rechenergebnisse in deutscher Schreibweise', () => {
    const energy = parts.find((p) => p.part.num?.answer === 1368.58)!.part;
    expect(checkResult(energy, { text: '', value: '1.368,58 €' })).toBe(true);
    expect(checkResult(energy, { text: '', value: '1.300' })).toBe(false);
    expect(checkResult(energy, { text: '', value: 'abc' })).toBeNull();
  });
  it('schlägt volle Punkte, 0 Punkte oder eigene Bewertung vor', () => {
    const right = { text: '', value: String(calc.part.num!.answer) };
    expect(pointsOf(suggestMarks(calc.part, right))).toBe(partMax(calc.part));
    expect(pointsOf(suggestMarks(calc.part, undefined))).toBe(0);
    expect(suggestMarks(calc.part, undefined)).not.toContain(null);
    expect(suggestMarks(calc.part, { text: '', value: '99999' })).toContain(null);
    expect(suggestMarks(text.part, { text: 'Antwort', value: '' })).toContain(null);
  });
  it('zählt je Fragenkomplex und nennt die Lektion mit dem größten Verlust zuerst', () => {
    const full = Object.fromEntries(parts.map((p) => [p.key, p.part.marks.map((m) => m.p * (m.n ?? 1))]));
    const all = scoreByFk(sim, full);
    expect(all.length).toBe(7);
    expect(all.reduce((s, f) => s + f.ok, 0)).toBe(100);
    expect(all.flatMap((f) => f.weak)).toEqual([]);
    const none = scoreByFk(sim, {});
    expect(none.find((f) => f.fk === 'fk01')!.weak[0]).toBe('fk01:l3');
    const done = { id: sim.id, start: START, stop: START + 1, phase: 'done' as const, answers: {}, marks: full };
    expect(resultOf(sim, done)).toMatchObject({ pts: 100, max: 100, pct: 100, fk: 'sim' });
  });
});

describe('Gespeicherter Versuch', () => {
  const run = { id: sim.id, start: START, phase: 'run', answers: { [text.key]: { text: 'Hallo', value: 5 } } };
  it('behält gültige Antworten und verwirft Unbekanntes', () => {
    const a = sanitizeAttempt({ ...run, answers: { ...run.answers, zz: { text: 'x' } }, extra: 1 }, START + 5)!;
    expect(a.answers).toEqual({ [text.key]: { text: 'Hallo', value: '' } });
    expect(a).not.toHaveProperty('extra');
  });
  it('lehnt unbekannte Simulationen, Phasen und einen Beginn in der Zukunft ab', () => {
    expect(sanitizeAttempt({ ...run, id: 's99' }, START)).toBeNull();
    expect(sanitizeAttempt({ ...run, phase: 'x' }, START)).toBeNull();
    expect(sanitizeAttempt({ ...run, start: START + 1 }, START)).toBeNull();
    expect(sanitizeAttempt('kaputt')).toBeNull();
  });
  it('lässt keine Punkte über der Höchstzahl zu', () => {
    const a = sanitizeAttempt({ ...run, phase: 'mark', marks: { [text.key]: [99] } }, START + 5)!;
    expect(pointsOf(a.marks[text.key])).toBe(0);
    expect(a.marks[text.key].length).toBe(text.part.marks.length);
  });
});
