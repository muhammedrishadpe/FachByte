import { describe, expect, it } from 'vitest';
import { FRAGENKOMPLEXE } from '@/content/catalog';
import { weeklyIcs } from '@/lib/calendar';
import { lessonKey, lessonKeysOf, lessonOfItem } from './selectors';
import { blankState, sanitize, type LearnState } from './types';
import { weeklyItems, weeklyReview } from './weekly';

const SUNDAY = '2027-01-03';
const all = FRAGENKOMPLEXE.flatMap((f) => f.data!.lessons.map((l) => lessonKey(f.id, l.id)));
const learned = (keys: string[], done = '2026-12-30'): LearnState => ({
  ...blankState(),
  lessons: Object.fromEntries(keys.map((k) => [k, { sec: 1, done }])),
});
const lessonsOf = (s: LearnState, now: string) =>
  new Set(weeklyItems(s, now).map((i) => lessonKey(i.fk, lessonOfItem(i.fk, i.id)!)));

describe('Wiederholungstag', () => {
  it('jede abgeschlossene Lektion kommt dran, auch wenn alle fertig sind', () => {
    const s = learned(all);
    expect([...lessonsOf(s, SUNDAY)].sort()).toEqual([...all].sort());
    expect(weeklyItems(s, SUNDAY)).toHaveLength(all.length);
    // Lektion für Lektion in Katalog-Reihenfolge
    expect(lessonKeysOf(weeklyItems(s, SUNDAY))).toEqual(all);
    // bei wenigen Lektionen mehr Aufgaben je Lektion
    expect(weeklyItems(learned(all.slice(0, 3)), SUNDAY)).toHaveLength(9);
  });
  it('ist am gewählten Tag fällig und lässt sich danach nachholen', () => {
    const s = learned(all.slice(0, 2));
    expect(weeklyReview(s, SUNDAY)).toMatchObject({ isToday: true, since: SUNDAY, next: '2027-01-10' });
    const tuesday = weeklyReview(s, '2027-01-05');
    expect([tuesday.isToday, tuesday.since, tuesday.open.length]).toEqual([false, SUNDAY, 2]);
    expect(weeklyReview({ ...s, review: { day: 2 } }, '2027-01-05').isToday).toBe(true);
  });
  it('heute gelernte Lektionen gehören erst zur nächsten Runde', () => {
    expect(weeklyReview(learned(all.slice(0, 2), SUNDAY), SUNDAY).open).toEqual([]);
    expect(weeklyReview(learned(all.slice(0, 2), SUNDAY), '2027-01-10').open).toHaveLength(2);
  });
  it('wiederholte Lektionen sind für diese Woche erledigt, für die nächste nicht', () => {
    const s = learned(all.slice(0, 2));
    const item = weeklyItems(s, SUNDAY)[0];
    // normales Üben zählt nicht als Wiederholung
    s.answers[item.key] = { h: [1], t: SUNDAY };
    s.srs[item.key] = { s: 4, d: 5, reps: 1, lapses: 0, last: SUNDAY, due: '2027-01-07' };
    expect(weeklyReview(s, SUNDAY).open).toHaveLength(2);
    s.revised[lessonKey(item.fk, lessonOfItem(item.fk, item.id)!)] = SUNDAY;
    expect(weeklyReview(s, SUNDAY).open).toHaveLength(1);
    expect(weeklyReview(s, '2027-01-10').open).toHaveLength(2);
  });
  it('was zuletzt falsch war, kommt zuerst', () => {
    const s = learned([all[0]]);
    const q = FRAGENKOMPLEXE[0].data!.map[all[0].split(':')[1]].filter((id) => id.startsWith('q'));
    for (const id of q) s.answers[`q:fk01:${id}`] = { h: [1], t: '2026-12-01' };
    s.answers[`q:fk01:${q[0]}`] = { h: [0], t: '2026-12-31' };
    expect(weeklyItems(s, SUNDAY)[0].id).toBe(q[0]);
  });
  it('ausgeschaltet ist nichts fällig, ungültige Einstellungen werden verworfen', () => {
    expect(weeklyReview({ ...learned(all), review: { day: -1 } }, SUNDAY).open).toEqual([]);
    expect(sanitize({ review: { day: 9, time: '25:00\r\nX' } }).review).toEqual({});
    expect(sanitize({ revised: { 'fk01:l1': SUNDAY, '<b>': SUNDAY, 'fk01:l2': 'x' } }).revised).toEqual({
      'fk01:l1': SUNDAY,
    });
    expect(sanitize({ review: { day: 6, time: '09:30' } }).review).toEqual({ day: 6, time: '09:30' });
  });
});

describe('Kalendereintrag', () => {
  it('wiederholt sich wöchentlich mit Erinnerung bis vor die Prüfung', () => {
    const ics = weeklyIcs({
      first: SUNDAY,
      time: '10:00',
      exam: '2027-02-24',
      title: 'FachByte: Übung, Teil 1',
      text: 'ä'.repeat(100),
      url: 'https://example.org/#/wiederholungstag',
      now: new Date('2026-12-29T08:00:00Z'),
    });
    expect(ics).toContain('DTSTART:20270103T100000\r\n');
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=SU;UNTIL=20270223T235959\r\n');
    expect(ics).toContain('DTSTAMP:20261229T080000Z\r\n');
    expect(ics).toContain('SUMMARY:FachByte: Übung\\, Teil 1\r\n');
    expect(ics).toContain('BEGIN:VALARM');
    for (const line of ics.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
  });
});
