// Punkte der Prüfungssimulation: Rechenergebnisse prüft die App, offene Antworten bewertet die lernende Person
// selbst mit dem Punkteraster. Hier wird alles zusammengezählt.
import type { SimPart, SimTask, Simulation } from '@/content/types';
import { parseNumber } from './numbers';

export const SIM_MINUTES = 90;

/** Vergebene Punkte je Zeile im Punkteraster, null = noch nicht bewertet */
export type Marks = (number | null)[];
/** Eingaben zu einer Teilaufgabe: Text oder Rechenweg und bei Rechenaufgaben das Endergebnis */
export interface SimAnswer {
  text: string;
  value: string;
}

export const NO_ANSWER: SimAnswer = { text: '', value: '' };
export const isAnswered = (a: SimAnswer | undefined) => !!(a?.text.trim() || a?.value.trim());

/** Schlüssel einer Teilaufgabe, z. B. "1b" */
export const partKey = (task: number, part: number) => `${task + 1}${String.fromCharCode(97 + part)}`;

/** Alle Teilaufgaben mit Schlüssel, in Reihenfolge */
export const partsOf = (sim: Simulation) =>
  sim.tasks.flatMap((task, t) => task.parts.map((part, p) => ({ key: partKey(t, p), task: t, part })));

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const partMax = (p: SimPart) => sum(p.marks.map((m) => m.p * (m.n ?? 1)));
export const taskMax = (t: SimTask) => sum(t.parts.map(partMax));
export const simMax = (s: Simulation) => sum(s.tasks.map(taskMax));
export const pointsOf = (marks: Marks | undefined) => sum((marks ?? []).map((m) => m ?? 0));

/** Endergebnis einer Rechenaufgabe: null, wenn nichts Lesbares eingegeben wurde */
export function checkResult(part: SimPart, answer: SimAnswer | undefined): boolean | null {
  const value = part.num ? parseNumber(answer?.value ?? '') : null;
  if (!part.num || value === null) return null;
  return Math.abs(value - part.num.answer) <= Math.max(part.num.tol ?? 0, 1e-9);
}

/**
 * Vorschlag nach der Abgabe: richtiges Endergebnis = volle Punkte, keine Eingabe = 0 Punkte.
 * Alles andere bewertet die lernende Person selbst.
 */
export function suggestMarks(part: SimPart, answer: SimAnswer | undefined): Marks {
  if (checkResult(part, answer)) return part.marks.map((m) => m.p * (m.n ?? 1));
  return part.marks.map(() => (isAnswered(answer) ? null : 0));
}

export interface FkScore {
  fk: string;
  ok: number;
  n: number;
  /** Lektionen, bei denen Punkte verloren gingen, größter Verlust zuerst */
  weak: string[];
}

/** Punkte je Fragenkomplex. Der Fragenkomplex steht im Lektionsschlüssel ("fk03:l7"). */
export function scoreByFk(sim: Simulation, marks: Record<string, Marks>): FkScore[] {
  const scores = new Map<string, { ok: number; n: number; lost: Map<string, number> }>();
  for (const { key, part } of partsOf(sim)) {
    const fk = part.lesson.split(':')[0];
    const s = scores.get(fk) ?? { ok: 0, n: 0, lost: new Map<string, number>() };
    const got = pointsOf(marks[key]);
    const max = partMax(part);
    s.ok += got;
    s.n += max;
    if (got < max) s.lost.set(part.lesson, (s.lost.get(part.lesson) ?? 0) + max - got);
    scores.set(fk, s);
  }
  return [...scores]
    .map(([fk, s]) => ({
      fk,
      ok: s.ok,
      n: s.n,
      weak: [...s.lost].sort((a, b) => b[1] - a[1]).map(([lesson]) => lesson),
    }))
    .sort((a, b) => a.fk.localeCompare(b.fk));
}
