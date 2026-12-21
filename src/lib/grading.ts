// Bewertet Antworten. Geprüft wird über Positionen (Indizes), nicht über Text.
// So bleibt die Bewertung richtig, auch wenn die Oberfläche übersetzt ist.
import type { Question } from '@/content/types';
import { formatNumber, parseNumber } from './numbers';

/** Antwort der lernenden Person, je nach Aufgabentyp */
export type Answer =
  | { type: 'mc'; choice: number | null }
  | { type: 'multi'; choices: number[] }
  | { type: 'num'; text: string }
  /** match: für jede linke Seite der Index des gewählten Paares (rechte Seite), oder null */
  | { type: 'match'; picks: (number | null)[] }
  /** order: Reihenfolge als Indizes in `items` */
  | { type: 'order'; order: number[] };

export type GradeResult = 'empty' | 'right' | 'wrong';

export function grade(q: Question, a: Answer): GradeResult {
  switch (q.type) {
    case 'mc': {
      if (a.type !== 'mc' || a.choice === null) return 'empty';
      return a.choice === q.answer ? 'right' : 'wrong';
    }
    case 'multi': {
      if (a.type !== 'multi' || !a.choices.length) return 'empty';
      const given = [...a.choices].sort((x, y) => x - y).join();
      const right = [...q.answer].sort((x, y) => x - y).join();
      return given === right ? 'right' : 'wrong';
    }
    case 'num': {
      const value = a.type === 'num' ? parseNumber(a.text) : null;
      if (value === null) return 'empty';
      return Math.abs(value - q.answer) <= Math.max(q.tol ?? 0, 1e-9) ? 'right' : 'wrong';
    }
    case 'match': {
      if (a.type !== 'match' || a.picks.some((p) => p === null)) return 'empty';
      // gleich lautende rechte Seiten gelten als gleich richtig
      return a.picks.every((p, i) => q.pairs[p!][1] === q.pairs[i][1]) ? 'right' : 'wrong';
    }
    case 'order': {
      if (a.type !== 'order') return 'empty';
      return a.order.map((i) => q.items[i]).join('|') === q.items.join('|') ? 'right' : 'wrong';
    }
  }
}

/** Die richtige Lösung als Text, für Rückmeldung und Auswertung */
export function solutionText(q: Question): string {
  switch (q.type) {
    case 'mc':
      return q.options[q.answer];
    case 'multi':
      return q.answer.map((i) => q.options[i]).join(', ');
    case 'num':
      return `${formatNumber(q.answer, 4)} ${q.unit ?? ''}`.trim();
    case 'match':
      return q.pairs.map(([l, r]) => `${l} → ${r}`).join('; ');
    case 'order':
      return q.items.join(' → ');
  }
}
