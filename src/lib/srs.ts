// Verteilte Wiederholung nach FSRS-4.5 (Free Spaced Repetition Scheduler, Open Source).
// Bewertung: 1 = nochmal, 2 = schwer, 3 = gut, 4 = leicht.
import { addDays, daysBetween, today, type IsoDate } from './dates';

export type Grade = 1 | 2 | 3 | 4;

export interface CardState {
  /** Stabilität in Tagen */
  s: number;
  /** Schwierigkeit 1 bis 10 */
  d: number;
  reps: number;
  lapses: number;
  last: IsoDate;
  due: IsoDate;
}
/** Neu aufgenommen, noch nie wiederholt */
export interface NewCard {
  due: IsoDate;
  reps: 0;
}
export type SrsEntry = CardState | NewCard;

// Standardgewichte aus FSRS-4.5
const W = [
  0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587,
  0.2272, 2.8755,
];
const DECAY = -0.5;
const FACTOR = 19 / 81;
const RETENTION = 0.9;
/** Länger als 3 Wochen soll nichts liegen bleiben, die Prüfung ist nah. */
const MAX_INTERVAL_DAYS = 21;

const clampDifficulty = (d: number) => Math.min(10, Math.max(1, d));
const initialDifficulty = (g: Grade) => clampDifficulty(W[4] - (g - 3) * W[5]);
const retrievability = (days: number, s: number) => Math.pow(1 + (FACTOR * days) / s, DECAY);
const intervalFor = (s: number) =>
  Math.max(1, Math.min(MAX_INTERVAL_DAYS, Math.round((s / FACTOR) * (Math.pow(RETENTION, 1 / DECAY) - 1))));

const isReviewed = (c: SrsEntry | undefined): c is CardState => !!c && c.reps > 0;

/** Berechnet den neuen Zustand einer Karte nach einer Bewertung. */
export function review(card: SrsEntry | undefined, g: Grade, now: IsoDate = today()): CardState {
  if (!isReviewed(card)) {
    const s = W[g - 1];
    return {
      s,
      d: initialDifficulty(g),
      reps: 1,
      lapses: g === 1 ? 1 : 0,
      last: now,
      due: g === 1 ? now : addDays(now, intervalFor(s)),
    };
  }
  const r = retrievability(Math.max(0, daysBetween(card.last, now)), card.s);
  const d = clampDifficulty(W[7] * initialDifficulty(3) + (1 - W[7]) * (card.d - W[6] * (g - 3)));
  let s: number;
  if (g === 1) {
    s = W[11] * Math.pow(card.d, -W[12]) * (Math.pow(card.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
  } else {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    s =
      card.s *
      (Math.exp(W[8]) * (11 - card.d) * Math.pow(card.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
  }
  s = Math.max(0.1, s);
  return {
    s,
    d,
    reps: card.reps + 1,
    lapses: card.lapses + (g === 1 ? 1 : 0),
    last: now,
    due: g === 1 ? now : addDays(now, intervalFor(s)),
  };
}

export const isDue = (c: SrsEntry | undefined, now: IsoDate = today()) => !!c && c.due <= now;
