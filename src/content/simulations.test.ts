// Prüft die Prüfungssimulationen: Punkte, Abdeckung aller Fragenkomplexe und gültige Verweise auf Lektionen
import { describe, expect, it } from 'vitest';
import { partsOf, simMax, taskMax } from '@/lib/simulation';
import { FRAGENKOMPLEXE, getFk } from './catalog';
import { SIMULATIONS } from './simulations';

for (const sim of SIMULATIONS) {
  describe(`Simulation ${sim.id}`, () => {
    it('hat 4 Aufgaben mit je 25 Punkten', () => {
      expect(sim.tasks.map(taskMax)).toEqual([25, 25, 25, 25]);
      expect(simMax(sim)).toBe(100);
    });
    it('enthält alle Fragenkomplexe und Rechenaufgaben', () => {
      const fks = new Set(partsOf(sim).map((p) => p.part.lesson.split(':')[0]));
      expect([...fks].sort()).toEqual(FRAGENKOMPLEXE.map((f) => f.id));
      expect(partsOf(sim).filter((p) => p.part.num).length).toBeGreaterThanOrEqual(5);
    });
    it('verweist nur auf vorhandene Lektionen', () => {
      for (const { key, part } of partsOf(sim)) {
        const [fk, lesson] = part.lesson.split(':');
        expect(
          getFk(fk)?.data.lessons.some((l) => l.id === lesson),
          key,
        ).toBe(true);
      }
    });
    it('enthält kein ausführbares HTML', () => {
      expect(JSON.stringify(sim)).not.toMatch(/<script|<iframe|javascript:|\son[a-z]+=/i);
    });
  });
}

it('Keine Aufgabe kommt in zwei Simulationen vor', () => {
  const texts = SIMULATIONS.flatMap((s) => partsOf(s).map((p) => p.part.q));
  expect(new Set(texts).size).toBe(texts.length);
});
