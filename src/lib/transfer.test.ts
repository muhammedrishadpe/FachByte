import { describe, expect, it } from 'vitest';
import { blankState, sanitize } from '@/state/types';
import { mergeStates } from '@/state/merge';
import { FrameCollector, pack, toFrames, unpack } from './transfer';

/** großer Lernstand wie nach dem ganzen Katalog */
function bigState() {
  const s = blankState();
  for (let fk = 1; fk <= 7; fk++) {
    for (let q = 1; q <= 80; q++) {
      s.answers[`q:fk0${fk}:q${q}`] = { h: [0, 1, 1], t: '2027-01-10' };
      s.srs[`q:fk0${fk}:q${q}`] = { s: 12.4, d: 5.1, reps: 3, lapses: 1, last: '2027-01-10', due: '2027-01-22' };
    }
    for (let c = 1; c <= 50; c++)
      s.srs[`c:fk0${fk}:c${c}`] = { s: 3.2, d: 6, reps: 2, lapses: 0, last: '2027-01-09', due: '2027-01-12' };
    for (let l = 1; l <= 12; l++) s.lessons[`fk0${fk}:l${l}`] = { sec: 5, done: '2027-01-02' };
  }
  return s;
}

describe('Übertragung per QR-Code', () => {
  it('packt und entpackt verlustfrei, auch in Teilen und gemischter Reihenfolge', async () => {
    const s = bigState();
    const frames = toFrames(await pack(s));
    const c = new FrameCollector();
    for (const f of [...frames].reverse()) c.add(f);
    c.add(frames[0]); // doppelt gelesen
    expect(c.done).toBe(true);
    expect(sanitize(await unpack(c.payload()))).toEqual(s);
  });

  it('bleibt auch bei vollem Katalog bei wenigen Dutzend Codes', async () => {
    const frames = toFrames(await pack(bigState()));
    expect(frames.length).toBeLessThan(60);
    expect(frames.every((f) => f.length < 700)).toBe(true);
  });

  it('ignoriert fremde QR-Codes und startet bei neuer Übertragung neu', () => {
    const c = new FrameCollector();
    expect(c.add('https://example.com')).toBe(false);
    expect(c.add('FB1|abcd|3|2|xx')).toBe(false);
    c.add('FB1|abcd|1|2|aa');
    c.add('FB1|wxyz|1|3|bb');
    expect(c.total).toBe(3);
    expect(c.got).toBe(1);
  });
});

describe('Zusammenführen zweier Geräte', () => {
  it('behält von jedem Eintrag den neueren Stand', () => {
    const laptop = blankState();
    const phone = blankState();
    laptop.exam = { date: '2027-02-24' };
    laptop.lessons['fk01:l1'] = { sec: 5, done: '2027-01-02' };
    phone.lessons['fk01:l1'] = { sec: 2 };
    phone.lessons['fk01:l2'] = { sec: 3 };
    laptop.answers['q:fk01:q1'] = { h: [0], t: '2027-01-01' };
    phone.answers['q:fk01:q1'] = { h: [0, 1], t: '2027-01-05' };
    laptop.xpDay = { '2027-01-01': 40 };
    phone.xpDay = { '2027-01-05': 30 };
    laptop.xp = 40;
    phone.xp = 30;
    laptop.days = ['2027-01-01'];
    phone.days = ['2027-01-05'];
    const m = mergeStates(phone, laptop);
    expect(m.lessons['fk01:l1']).toEqual({ sec: 5, done: '2027-01-02' });
    expect(m.lessons['fk01:l2']).toEqual({ sec: 3 });
    expect(m.answers['q:fk01:q1'].h).toEqual([0, 1]);
    expect(m.xp).toBe(70);
    expect(m.days).toEqual(['2027-01-01', '2027-01-05']);
    expect(m.exam.date).toBe('2027-02-24');
    // nochmal übertragen ändert nichts
    expect(mergeStates(m, laptop)).toEqual(m);
    expect(mergeStates(m, phone)).toEqual(m);
  });
});
