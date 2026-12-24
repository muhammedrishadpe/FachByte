// Punkte für Aufgaben, wie in der Prüfung: schwerere Aufgaben bringen mehr Punkte.
// Richtig = volle Punktzahl, falsch = 0 Punkte. Karteikarten zählen 1 Punkt, wenn gewusst.

export const POINTS_BY_LEVEL: Record<number, number> = { 1: 1, 2: 2, 3: 3 };
export const CARD_POINTS = 1;

/** Höchstpunktzahl einer Aufgabe (mit Niveau lv) oder Karteikarte (ohne Niveau) */
export function maxPoints(item: object): number {
  const lv = 'lv' in item ? Number(item.lv) : 0;
  return lv ? (POINTS_BY_LEVEL[lv] ?? 1) : CARD_POINTS;
}

/** Erreichte Punkte für eine Antwort */
export const earnedPoints = (item: object, correct: boolean) => (correct ? maxPoints(item) : 0);

/** Höchstpunktzahl einer ganzen Liste */
export const totalPoints = (items: object[]) => items.reduce((sum, i) => sum + maxPoints(i), 0);
