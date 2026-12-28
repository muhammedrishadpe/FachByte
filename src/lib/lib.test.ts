import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, formatLong, isoWeekKey, mondayOf } from './dates';
import { pickExamQuestions } from './exam';
import { grade, solutionText } from './grading';
import { parseNumber } from './numbers';
import { makePlan } from './plan';
import { ihkGrade, streak, weightedScore, withAnswer } from './progress';
import { review } from './srs';

describe('Datum', () => {
  it('rechnet Tage über Monats- und Jahresgrenzen', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(daysBetween('2026-12-20', '2027-02-24')).toBe(66);
    expect(mondayOf('2026-12-20')).toBe('2026-12-14');
    expect(formatLong('2027-02-24')).toBe('Mittwoch, 24.02.2027');
    expect(isoWeekKey('2027-01-04')).toBe('2027-1');
  });
});

describe('Zahlen eingeben', () => {
  it.each([
    ['1.500', 1500],
    ['1,5', 1.5],
    ['7,5 %', 7.5],
    ['1.040 €', 1040],
    ['-1060', -1060],
    ['0.25', 0.25],
    ['', null],
    ['abc', null],
    ['12abc', null],
    ['0.125', 0.125],
    ['0.001', 0.001],
    ['1.2.3', null],
    ['1,2,3', null],
    ['12.500', 12500],
  ])('%s → %s', (input, expected) => expect(parseNumber(input)).toBe(expected));
});

describe('Bewertung', () => {
  const base = { q: 'Frage', explain: '' };
  it('Single Choice', () => {
    const q = { ...base, type: 'mc' as const, options: ['a', 'b'], answer: 1 };
    expect(grade(q, { type: 'mc', choice: 1 })).toBe('right');
    expect(grade(q, { type: 'mc', choice: 0 })).toBe('wrong');
    expect(grade(q, { type: 'mc', choice: null })).toBe('empty');
  });
  it('Multiple Choice unabhängig von der Reihenfolge', () => {
    const q = { ...base, type: 'multi' as const, options: ['a', 'b', 'c'], answer: [0, 2] };
    expect(grade(q, { type: 'multi', choices: [2, 0] })).toBe('right');
    expect(grade(q, { type: 'multi', choices: [0] })).toBe('wrong');
  });
  it('Rechenaufgabe mit Toleranz', () => {
    const q = { ...base, type: 'num' as const, answer: 7.5, tol: 0.01 };
    expect(grade(q, { type: 'num', text: '7,5' })).toBe('right');
    expect(grade(q, { type: 'num', text: '7,6' })).toBe('wrong');
    expect(grade(q, { type: 'num', text: '' })).toBe('empty');
  });
  it('Zuordnung und Reihenfolge über Indizes', () => {
    const m = {
      ...base,
      type: 'match' as const,
      pairs: [
        ['A', 'x'],
        ['B', 'y'],
      ] as [string, string][],
    };
    expect(grade(m, { type: 'match', picks: [0, 1] })).toBe('right');
    expect(grade(m, { type: 'match', picks: [1, 0] })).toBe('wrong');
    expect(grade(m, { type: 'match', picks: [0, null] })).toBe('empty');
    const o = { ...base, type: 'order' as const, items: ['1', '2', '3'] };
    expect(grade(o, { type: 'order', order: [0, 1, 2] })).toBe('right');
    expect(grade(o, { type: 'order', order: [1, 0, 2] })).toBe('wrong');
    expect(solutionText(o)).toBe('1 → 2 → 3');
  });
});

describe('Wiederholung (FSRS)', () => {
  it('plant gute Antworten später und falsche sofort', () => {
    const first = review(undefined, 3, '2026-12-21');
    expect(first.due).toBe('2026-12-25');
    const second = review(first, 3, first.due);
    expect(daysBetween(second.last, second.due)).toBeGreaterThan(4);
    expect(daysBetween(second.last, second.due)).toBeLessThanOrEqual(21);
    const again = review(second, 1, second.due);
    expect(again.due).toBe(again.last);
    expect(again.lapses).toBe(1);
  });
});

describe('Fortschritt', () => {
  it('gewichtet neuere Antworten stärker', () => {
    let h = withAnswer(undefined, false);
    h = withAnswer(h, true);
    expect(weightedScore(h)).toBeCloseTo(2 / 3);
    expect(weightedScore(undefined)).toBeNull();
  });
  it('Lernserie mit einem Joker pro Woche', () => {
    expect(streak(['2026-12-19', '2026-12-20', '2026-12-21'], '2026-12-21')).toBe(3);
    expect(streak(['2026-12-18', '2026-12-20', '2026-12-21'], '2026-12-21')).toBe(3);
    expect(streak(['2026-12-15', '2026-12-21'], '2026-12-21')).toBe(1);
  });
  it('IHK-Notenschlüssel', () => {
    expect(ihkGrade(92)).toBe('sehr gut (1)');
    expect(ihkGrade(81)).toBe('gut (2)');
    expect(ihkGrade(50)).toBe('ausreichend (4)');
    expect(ihkGrade(29)).toBe('ungenügend (6)');
  });
});

describe('Lernplan', () => {
  const open = { fk01: 200, fk02: 150, fk03: 315, fk04: 320, fk05: 130, fk06: 200, fk07: 160 };
  const input = {
    exam: '2027-02-24',
    start: '2026-12-21',
    today: '2026-12-21',
    daysPerWeek: 5,
    minutesPerDay: 0,
    openMinutes: open,
  };
  it('berechnet Minuten pro Tag automatisch und wird rechtzeitig fertig', () => {
    const p = makePlan(input);
    expect(p.status).toBe('ok');
    expect(p.finish <= p.target).toBe(true);
    expect(p.spans.fk01.from).toBe('2026-12-21');
    expect(Object.keys(p.spans)).toEqual(['fk01', 'fk02', 'fk03', 'fk04', 'fk05', 'fk06', 'fk07']);
  });
  it('warnt, wenn die Zeit nicht reicht', () => {
    expect(makePlan({ ...input, minutesPerDay: 15 }).status).toBe('late');
  });
  it('ist fertig, wenn nichts mehr offen ist', () => {
    const done = Object.fromEntries(Object.keys(open).map((k) => [k, 0]));
    expect(makePlan({ ...input, openMinutes: done }).status).toBe('done');
  });
  it('beginnt erst am Lernstart', () => {
    const p = makePlan({ ...input, exam: '2028-03-01', start: '2027-09-01' });
    expect(p.from).toBe('2027-09-01');
    expect(p.weeks[0].fks).toEqual(['fk01']);
  });
});

describe('Mini-Prüfung', () => {
  it('nimmt 15 verschiedene Aufgaben mit mindestens 4 Rechenaufgaben', () => {
    const all = Array.from({ length: 40 }, (_, i) => ({ id: i, tk: (i % 3) + 1, type: i % 4 === 0 ? 'num' : 'mc' }));
    const pick = pickExamQuestions(all);
    expect(pick).toHaveLength(15);
    expect(new Set(pick).size).toBe(15);
    expect(pick.filter((q) => q.type === 'num').length).toBeGreaterThanOrEqual(4);
  });
});
