// Lernfortschritt: XP, Lernserie, Antwortverlauf. Reine Funktionen auf dem gespeicherten Zustand.
import { addDays, isoWeekKey, today, type IsoDate } from './dates';

export interface AnswerHistory {
  /** letzte Ergebnisse, 1 = richtig, 0 = falsch (höchstens 6) */
  h: (0 | 1)[];
  t: IsoDate;
}

/** Aus den letzten Antworten eine Quote 0..1; neuere Versuche zählen stärker. null = noch nie geübt */
export function weightedScore(history: AnswerHistory | undefined): number | null {
  if (!history?.h.length) return null;
  let weights = 0;
  let total = 0;
  history.h.forEach((v, i) => {
    weights += i + 1;
    total += v * (i + 1);
  });
  return total / weights;
}

export function withAnswer(history: AnswerHistory | undefined, ok: boolean, day: IsoDate = today()): AnswerHistory {
  return { h: [...(history?.h ?? []), ok ? 1 : 0].slice(-6) as AnswerHistory['h'], t: day };
}

/**
 * Lernserie: aufeinanderfolgende Tage mit Lernen.
 * Pro Kalenderwoche darf ein Tag ausfallen (Joker), ohne dass die Serie reißt.
 */
export function streak(days: IsoDate[], now: IsoDate = today()): number {
  const set = new Set(days);
  let d = set.has(now) ? now : addDays(now, -1);
  let n = 0;
  const jokerWeeks = new Set<string>();
  for (let i = 0; i < 400; i++) {
    if (set.has(d)) {
      n++;
      d = addDays(d, -1);
      continue;
    }
    const week = isoWeekKey(d);
    if (n > 0 && !jokerWeeks.has(week) && set.has(addDays(d, -1))) {
      jokerWeeks.add(week);
      d = addDays(d, -1);
      continue;
    }
    break;
  }
  return n;
}

export type StrengthLabel = 'offen' | 'schwach' | 'mittel' | 'stark';
export const strengthOf = (v: number | null): StrengthLabel =>
  v === null ? 'offen' : v >= 0.8 ? 'stark' : v >= 0.6 ? 'mittel' : 'schwach';

/** Note nach dem IHK-Notenschlüssel (Punkte in Prozent) */
export const ihkGrade = (pct: number) =>
  pct >= 92
    ? 'sehr gut (1)'
    : pct >= 81
      ? 'gut (2)'
      : pct >= 67
        ? 'befriedigend (3)'
        : pct >= 50
          ? 'ausreichend (4)'
          : pct >= 30
            ? 'mangelhaft (5)'
            : 'ungenügend (6)';

/** XP-Regeln an einer Stelle */
export const XP = {
  questionByLevel: { 1: 10, 2: 15, 3: 20 } as Record<number, number>,
  wrongAnswer: 2,
  sectionCheckRight: 5,
  sectionCheckWrong: 1,
  repeatCheck: 2,
  lessonDone: 40,
  flashcard: 3,
  dailyGoal: 60,
};
