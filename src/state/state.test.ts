import { describe, expect, it } from 'vitest';
import { FRAGENKOMPLEXE } from '@/content/catalog';
import { laterLessonKey, laterList, lessonKey, nextLesson } from './selectors';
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
      later: { 'l:fk01:l3': '2026-12-21', 'calc:raid': '2026-12-21' },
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
      later: { 'l:fk01:l3': 'x', '<img>': '2026-12-21', 'q:fk01:q1': '2026-12-21' },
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
    expect(s.later).toEqual({ 'q:fk01:q1': '2026-12-21' });
    expect(s.stats).toEqual({ calcOk: 0, reviews: 0, correct: 0, wrong: 0 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
  it('ein Datum in ferner Zukunft wird verworfen, weil der Lernplan sonst endlos rechnet', () => {
    expect(sanitize({ exam: { date: '9999-12-31', start: '0000-01-01' } }).exam).toEqual({});
  });
});

describe('Merkliste', () => {
  const D = '2026-12-27';
  const fk = FRAGENKOMPLEXE[0];
  const [l1, l2] = fk.data!.lessons;

  it('zeigt Lektionen, Rechenarten und Aufgaben, unbekannte Einträge stören nicht', () => {
    const later = { [laterLessonKey(fk.id, l1.id)]: D, 'calc:raid': D, 'q:fk01:q1': D, 'c:fk01:c1': D, 'q:fk99:q1': D };
    const list = laterList({ ...blankState(), later });
    expect([list.lessons.length, list.calcs.length, list.items.length, list.count]).toEqual([1, 1, 2, 4]);
  });
  it('„Weiterlernen“ überspringt vorgemerkte Lektionen, bis nur noch sie offen sind', () => {
    const later = { [laterLessonKey(fk.id, l1.id)]: D };
    expect(nextLesson({ ...blankState(), later })?.lesson.id).toBe(l2.id);
    const lessons = Object.fromEntries(
      FRAGENKOMPLEXE.flatMap((f) => f.data!.lessons.map((l) => [lessonKey(f.id, l.id), { sec: 1, done: D }])),
    );
    delete lessons[lessonKey(fk.id, l1.id)];
    expect(nextLesson({ ...blankState(), later, lessons })?.lesson.id).toBe(l1.id);
  });
});
