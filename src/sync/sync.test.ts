import { describe, expect, it } from 'vitest';
import { mergeFromBase, sameData } from '@/state/merge';
import { blankState, type LearnState } from '@/state/types';
import { deriveKeys, formatCode, newCode, open, parseCode, seal } from './crypto';

const state = (part: Partial<LearnState>): LearnState => ({ ...blankState(), ...part });

describe('Verschlüsselung', () => {
  it('nur der richtige Code öffnet die Daten, und im Text steht nichts Lesbares', async () => {
    const a = await deriveKeys(newCode());
    const b = await deriveKeys(newCode());
    const s = state({ xp: 42, lang: 'de' });
    const sealed = await seal(a, s);
    expect(await open(a, sealed)).toEqual(s);
    expect(sealed).not.toBe(await seal(a, s)); // jedes Mal anders
    await expect(open(b, sealed)).rejects.toThrow();
    await expect(open({ ...a, id: b.id }, sealed)).rejects.toThrow();
    const changed = sealed.slice(0, 40) + (sealed[40] === 'A' ? 'B' : 'A') + sealed.slice(41);
    await expect(open(a, changed)).rejects.toThrow();
  });
  it('gleicher Code ergibt auf jedem Gerät dieselbe Kennung', async () => {
    const code = newCode();
    const { id } = await deriveKeys(code);
    expect((await deriveKeys(code)).id).toBe(id);
    expect(id).toMatch(/^[0-9a-f]{32}$/);
    expect(id).not.toContain(code);
  });
  it('Code lässt sich ablesen und tolerant eintippen', () => {
    const code = newCode();
    expect(parseCode(formatCode(code).toLowerCase())).toBe(code);
    expect(parseCode('o' + 'l'.repeat(25))).toBe('0' + '1'.repeat(25));
    expect(parseCode('zu kurz')).toBeNull();
    expect(parseCode('<script>alert(1)</script>!')).toBeNull();
  });
});

describe('Zusammenführen mit gemeinsamem Ausgangsstand', () => {
  const D = '2027-01-10';
  const base = state({
    xp: 100,
    xpDay: { [D]: 100 },
    days: [D],
    answers: { q: { h: [0, 0, 0, 0, 0, 0], t: D } },
    exam: { date: '2027-02-24' },
  });

  it('eine neue Antwort am selben Tag kommt an, auch wenn der Verlauf gleich lang bleibt', () => {
    const other = { ...base, answers: { q: { h: [0, 0, 0, 0, 0, 1] as (0 | 1)[], t: D } } };
    expect(mergeFromBase(base, base, other)).toEqual(other);
    expect(mergeFromBase(base, other, base)).toEqual(other);
  });
  it('Punkte von beiden Geräten werden addiert', () => {
    const m = mergeFromBase(base, { ...base, xp: 110, xpDay: { [D]: 110 } }, { ...base, xp: 125, xpDay: { [D]: 125 } });
    expect(m.xp).toBe(135);
    expect(m.xpDay[D]).toBe(135);
  });
  it('geänderte Einstellungen und Zurücksetzen gelten auf dem anderen Gerät', () => {
    const moved = { ...base, exam: { date: '2027-09-20' } };
    expect(mergeFromBase(base, base, moved).exam.date).toBe('2027-09-20');
    expect(sameData(mergeFromBase(base, base, blankState()), blankState())).toBe(true);
  });
  it('Fortschritt auf beiden Geräten bleibt erhalten', () => {
    const m = mergeFromBase(
      base,
      { ...base, lessons: { a: { sec: 5, done: D }, c: { sec: 1 } } },
      { ...base, lessons: { b: { sec: 2 }, c: { sec: 3 } } },
    );
    expect(m.lessons).toEqual({ a: { sec: 5, done: D }, b: { sec: 2 }, c: { sec: 3 } });
  });
});

describe('Merkliste zwischen zwei Geräten', () => {
  const D = '2027-01-10';
  it('Merken und Entfernen kommt auf dem anderen Gerät an', () => {
    const base = state({ later: { 'l:fk01:l1': D, 'q:fk01:q1': D } });
    const laptop = state({ later: { 'q:fk01:q1': D, 'calc:raid': D } });
    const phone = state({ later: { ...base.later, 'l:fk02:l1': D } });
    const expected = { 'q:fk01:q1': D, 'calc:raid': D, 'l:fk02:l1': D };
    expect(mergeFromBase(base, laptop, phone).later).toEqual(expected);
    expect(mergeFromBase(base, phone, laptop).later).toEqual(expected);
  });
});
