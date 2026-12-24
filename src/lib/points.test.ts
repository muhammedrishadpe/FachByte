import { describe, expect, it } from 'vitest';
import { LESSON_POINTS, catalogPoints, earnedPoints, maxPoints, totalPoints } from './points';

describe('Punkte', () => {
  it('richten sich nach dem Niveau der Aufgabe', () => {
    expect(maxPoints({ lv: 1 })).toBe(1);
    expect(maxPoints({ lv: 2 })).toBe(2);
    expect(maxPoints({ lv: 3 })).toBe(3);
    expect(maxPoints({})).toBe(1); // Karteikarte
  });
  it('richtig gibt volle Punkte, falsch 0', () => {
    expect(earnedPoints({ lv: 3 }, true)).toBe(3);
    expect(earnedPoints({ lv: 3 }, false)).toBe(0);
  });
  it('Höchstpunktzahl einer Sitzung', () => {
    expect(totalPoints([{ lv: 1 }, { lv: 3 }, {}])).toBe(5);
    expect(totalPoints([])).toBe(0);
  });
  it('Katalog-Punkte: jede Lektion und Aufgabe zählt einmal, mit festem Maximum', () => {
    const lessons = [{ done: true }, { done: false }];
    const tasks = [
      { lv: 1, solved: true },
      { lv: 3, solved: false },
      { lv: 2, solved: true },
    ];
    expect(catalogPoints(lessons, tasks)).toEqual({ earned: LESSON_POINTS + 3, max: 2 * LESSON_POINTS + 6 });
    expect(catalogPoints([], [])).toEqual({ earned: 0, max: 0 });
  });
});
