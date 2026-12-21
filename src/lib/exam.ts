// Zusammenstellung einer Mini-Prüfung: anteilig aus allen Themenkreisen, mit Rechenaufgaben.
import { shuffle } from './random';

export const EXAM_QUESTIONS = 15;
export const EXAM_MINUTES = 30;
const MIN_CALC = 4;

export function pickExamQuestions<T extends { tk: number; type: string }>(
  all: T[],
  count = EXAM_QUESTIONS,
  random = Math.random,
): T[] {
  const pick: T[] = shuffle(
    all.filter((q) => q.type === 'num'),
    random,
  ).slice(0, MIN_CALC);
  const topics = [...new Set(all.map((q) => q.tk))];
  // reihum je Themenkreis eine Aufgabe, bis genug da sind
  while (pick.length < count && pick.length < all.length) {
    for (const tk of topics) {
      if (pick.length >= count) break;
      const candidate = shuffle(
        all.filter((q) => q.tk === tk && !pick.includes(q)),
        random,
      )[0];
      if (candidate) pick.push(candidate);
    }
  }
  return shuffle(pick, random);
}
