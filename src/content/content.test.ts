// Prüft alle Lerninhalte auf Fehler: Lösungen gültig, jede Aufgabe einer Lektion zugeordnet, nichts doppelt.
import { describe, expect, it } from 'vitest';
import { FRAGENKOMPLEXE } from './catalog';
import { recapOf } from './recap';
import type { Question } from './types';

function validQuestion(q: Question): string | null {
  if (!q.q || !q.explain) return 'Text oder Erklärung fehlt';
  switch (q.type) {
    case 'mc':
      return q.answer >= 0 && q.answer < q.options.length ? null : 'Lösung außerhalb der Optionen';
    case 'multi':
      return q.answer.length && q.answer.every((i) => i >= 0 && i < q.options.length)
        ? null
        : 'Lösung außerhalb der Optionen';
    case 'num':
      return Number.isFinite(q.answer) ? null : 'Lösung ist keine Zahl';
    case 'match':
      return q.pairs.length >= 2 ? null : 'zu wenige Paare';
    case 'order':
      return q.items.length >= 2 && new Set(q.items).size === q.items.length ? null : 'Reihenfolge ungültig';
  }
}

for (const f of FRAGENKOMPLEXE) {
  describe(`Inhalte ${f.id}`, () => {
    const d = f.data;
    it('Aufgaben und Kontrollfragen sind gültig', () => {
      for (const q of d.questions) expect(validQuestion(q), q.id).toBeNull();
      for (const l of d.lessons)
        for (const s of l.sections) if (s.check) expect(validQuestion(s.check), `${l.id} ${s.h}`).toBeNull();
    });
    it('Jede Aufgabe und Karte gehört zu genau einer Lektion', () => {
      const ids = [...d.questions.map((q) => q.id), ...d.cards.map((c) => c.id)];
      const mapped = Object.values(d.map).flat();
      expect(new Set(ids).size).toBe(ids.length);
      expect(mapped.filter((x, i) => mapped.indexOf(x) !== i)).toEqual([]);
      expect(ids.filter((id) => !mapped.includes(id))).toEqual([]);
      expect(mapped.filter((id) => !ids.includes(id))).toEqual([]);
      for (const l of Object.keys(d.map))
        expect(
          d.lessons.some((x) => x.id === l),
          l,
        ).toBe(true);
    });
    it('Themenkreise existieren und Lektionen haben Ziele', () => {
      for (const q of d.questions) expect(d.tks[q.tk], q.id).toBeTruthy();
      for (const l of d.lessons) {
        expect(d.tks[l.tk]).toBeTruthy();
        expect(l.goal.length).toBeGreaterThan(20);
        expect(l.sections.length).toBeGreaterThan(0);
      }
    });
    it('Der Schnelldurchgang enthält jedes Thema jeder Lektion', () => {
      for (const l of d.lessons) {
        const recap = recapOf(`${f.id}:${l.id}`);
        expect(recap.length, l.id).toBe(l.sections.length);
        for (const points of recap) expect(points.length, l.id).toBeGreaterThan(0);
      }
    });
    it('Inhalte enthalten kein ausführbares HTML', () => {
      const html = d.lessons
        .flatMap((l) => [...l.sections.map((s) => s.body), ...recapOf(`${f.id}:${l.id}`).flat()])
        .join('\n');
      expect(html).not.toMatch(/<script|<iframe|javascript:|\son[a-z]+=/i);
    });
  });
}

describe('Inhalte aller Fragenkomplexe', () => {
  it('Jeder Aufgabentext kommt nur einmal vor (sonst sind Aufgaben nicht unterscheidbar)', () => {
    const texts = FRAGENKOMPLEXE.flatMap((f) => [
      ...f.data.questions.map((q) => q.q),
      ...f.data.lessons.flatMap((l) => l.sections.flatMap((s) => (s.check ? [s.check.q] : []))),
    ]);
    expect(texts.filter((t, i) => texts.indexOf(t) !== i)).toEqual([]);
  });
});
