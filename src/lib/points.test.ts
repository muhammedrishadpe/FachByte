import { describe, expect, it } from 'vitest';
import { earnedPoints, maxPoints, totalPoints } from './points';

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
});
