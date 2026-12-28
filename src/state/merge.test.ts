import { describe, expect, it } from 'vitest';
import { mergeStates } from './merge';
import { blankState } from './types';

describe('Sicherungsdatei zusammenführen', () => {
  it('behält von jedem Eintrag den neueren Stand', () => {
    const backup = blankState();
    const current = blankState();
    backup.exam = { date: '2027-02-24' };
    backup.lessons['fk01:l1'] = { sec: 5, done: '2027-01-02' };
    current.lessons['fk01:l1'] = { sec: 2 };
    current.lessons['fk01:l2'] = { sec: 3 };
    backup.answers['q:fk01:q1'] = { h: [0], t: '2027-01-01' };
    current.answers['q:fk01:q1'] = { h: [0, 1], t: '2027-01-05' };
    backup.xpDay = { '2027-01-01': 40 };
    current.xpDay = { '2027-01-05': 30 };
    backup.xp = 40;
    current.xp = 30;
    backup.days = ['2027-01-01'];
    current.days = ['2027-01-05'];
    const m = mergeStates(current, backup);
    expect(m.lessons['fk01:l1']).toEqual({ sec: 5, done: '2027-01-02' });
    expect(m.lessons['fk01:l2']).toEqual({ sec: 3 });
    expect(m.answers['q:fk01:q1'].h).toEqual([0, 1]);
    expect(m.xp).toBe(70);
    expect(m.days).toEqual(['2027-01-01', '2027-01-05']);
    expect(m.exam.date).toBe('2027-02-24');
    // nochmal laden ändert nichts
    expect(mergeStates(m, backup)).toEqual(m);
    expect(mergeStates(m, current)).toEqual(m);
  });
});
