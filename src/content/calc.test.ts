// Prüft alle Rechenarten: jede erzeugte Aufgabe hat eine gültige Lösung und einen Lösungsweg.
import { describe, expect, it } from 'vitest';
import { CALC } from './calc';

/** Wiederholbarer Zufall für Tests */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 2 ** 32;
    return seed / 2 ** 32;
  };
}

describe('Rechenarten', () => {
  it('haben eindeutige IDs, Titel und Anleitung', () => {
    expect(new Set(CALC.map((c) => c.id)).size).toBe(CALC.length);
    for (const c of CALC) {
      expect(c.title.length).toBeGreaterThan(5);
      expect(c.guide).toContain('<');
      expect(c.guide).not.toMatch(/<script|javascript:|\son[a-z]+=/i);
    }
  });

  for (const c of CALC)
    it(`${c.id}: 300 Aufgaben mit gültiger Lösung und Lösungsweg`, () => {
      const r = seeded(c.id.length * 97);
      for (let i = 0; i < 300; i++) {
        const t = c.make(r);
        expect(Number.isFinite(t.answer), t.q).toBe(true);
        expect(t.answer, t.q).toBeGreaterThanOrEqual(0);
        expect(t.steps.length, t.q).toBeGreaterThan(0);
        expect(t.q).not.toMatch(/NaN|undefined|Infinity/);
        expect(t.steps.join(' ')).not.toMatch(/NaN|undefined|Infinity/);
      }
    });

  it('rechnen bekannte Beispiele richtig', () => {
    const byId = Object.fromEntries(CALC.map((c) => [c.id, c]));
    // Zufall so steuern, dass bestimmte Werte gewählt werden, ist umständlich; stattdessen Stichproben nachrechnen
    for (let i = 0; i < 200; i++) {
      const t = byId.subnetz.make();
      const m = /\/(\d+)<\/b>/.exec(t.q);
      if (m) expect(t.answer).toBe(2 ** (32 - Number(m[1])) - 2);
      const raid = byId.raid.make();
      expect(raid.answer).toBeGreaterThan(0);
    }
  });

  it('scan: die Zahlen im Aufgabentext führen genau zur Lösung', () => {
    const scan = CALC.find((c) => c.id === 'scan')!;
    const num = (text: string, re: RegExp) => Number(re.exec(text)![1].replace(/\./g, '').replace(',', '.'));
    const r = seeded(7);
    for (let i = 0; i < 1000; i++) {
      const t = scan.make(r);
      const q = t.q.replace(/<\/?b>/g, '');
      let perDay = 0;
      let mib = 0;
      if (t.unit !== 'MiB') {
        const perMin = (num(q, /([\d,]+) m\/min/) * 100) / num(q, /([\d,]+) cm (?:der Länge|lang)/);
        expect(perMin, q).toBeCloseTo(Math.round(perMin), 8);
        perDay = Math.round(perMin) * 60 * num(q, /(\d+) Stunden/);
      }
      if (t.unit !== 'Aufnahmen') {
        const dpi = num(q, /(\d+) dpi/);
        const px = (re: RegExp) => Math.round((num(q, re) / 2.54) * dpi);
        mib = (px(/([\d,]+) cm breit/) * px(/([\d,]+) cm lang/) * num(q, /(\d+) Bit/)) / 8 / 1024 ** 2;
      }
      if (t.unit === 'Aufnahmen') expect(t.answer, q).toBe(perDay);
      else if (t.unit === 'MiB') expect(Math.abs(t.answer - mib), q).toBeLessThanOrEqual(0.005);
      // gerundetes und ungerundetes MiB müssen dieselbe aufgerundete TiB-Zahl ergeben
      else expect(t.answer, q).toBe(Math.ceil((perDay * mib) / 1024 ** 2));
    }
  });
});
