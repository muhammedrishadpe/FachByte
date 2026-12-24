import { describe, expect, it } from 'vitest';
import { blankState, sanitize } from './types';

describe('Gespeicherte Daten prüfen', () => {
  it('leere oder kaputte Daten ergeben einen leeren Lernstand', () => {
    expect(sanitize(null)).toEqual(blankState());
    expect(sanitize('abc')).toEqual(blankState());
    expect(sanitize([1, 2])).toEqual(blankState());
  });
  it('gültige Daten bleiben erhalten', () => {
    const s = {
      ...blankState(),
      xp: 120,
      days: ['2026-12-20', '2026-12-21'],
      lessons: { 'fk01:l1': { sec: 4, done: '2026-12-21' } },
      answers: { 'q:fk01:q1': { h: [0, 1] as (0 | 1)[], t: '2026-12-21' } },
      srs: { 'c:fk01:c1': { due: '2026-12-21', reps: 0 as const } },
      exams: [
        { d: '2026-12-21', name: 'Mini-Prüfung 01', fk: 'fk01', pts: 14, max: 15, pct: 93, tk: { 1: { ok: 3, n: 3 } } },
      ],
      badges: { first: '2026-12-21' },
      exam: { date: '2027-02-24', start: '2026-12-21', days: 5, mins: 0 },
      lang: 'de',
    };
    expect(sanitize(JSON.parse(JSON.stringify(s)))).toEqual(JSON.parse(JSON.stringify(s)));
  });
  it('manipulierte Werte werden verworfen', () => {
    const s = sanitize({
      xp: '<img src=x onerror=alert(1)>',
      lessons: 5,
      days: ['2026-12-21', '<script>', 7],
      badges: { first: { evil: true }, s3: '2026-12-21' },
      exams: [{ d: 'x' }, 'y'],
      exam: { date: '<script>' },
      srs: { a: { due: '2026-12-21', reps: 2 } },
      __proto__: { polluted: true },
      stats: { correct: -5, wrong: 'x' },
    });
    expect(s.xp).toBe(0);
    expect(s.lessons).toEqual({});
    expect(s.days).toEqual(['2026-12-21']);
    expect(s.badges).toEqual({ s3: '2026-12-21' });
    expect(s.exams).toEqual([]);
    expect(s.exam).toEqual({});
    expect(s.srs).toEqual({});
    expect(s.stats).toEqual({ calcOk: 0, reviews: 0, correct: 0, wrong: 0 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
  it('ein Datum in ferner Zukunft wird verworfen, weil der Lernplan sonst endlos rechnet', () => {
    expect(sanitize({ exam: { date: '9999-12-31', start: '0000-01-01' } }).exam).toEqual({});
  });
});
