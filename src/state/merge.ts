// Zwei Lernstände zusammenführen (z. B. Laptop und Handy).
// Von jedem Eintrag gewinnt der neuere Stand. So geht auf keinem Gerät Fortschritt verloren,
// und mehrfaches Übertragen in beide Richtungen ändert nichts mehr.
import type { SrsEntry } from '@/lib/srs';
import type { AnswerHistory } from '@/lib/progress';
import type { LearnState, LessonProgress } from './types';

type Rec<T> = Record<string, T>;

function mergeRec<T>(a: Rec<T>, b: Rec<T>, pick: (x: T, y: T) => T): Rec<T> {
  const out: Rec<T> = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? pick(out[k], v) : v;
  return out;
}

const lesson = (x: LessonProgress, y: LessonProgress): LessonProgress => {
  const done = [x.done, y.done].filter(Boolean).sort()[0];
  return { sec: Math.max(x.sec, y.sec), ...(done ? { done } : {}) };
};

const answer = (x: AnswerHistory, y: AnswerHistory) => (y.t > x.t || (y.t === x.t && y.h.length > x.h.length) ? y : x);

const srs = (x: SrsEntry, y: SrsEntry) => {
  const lx = 'last' in x ? x.last : '';
  const ly = 'last' in y ? y.last : '';
  return ly > lx || (ly === lx && y.reps > x.reps) ? y : x;
};

const newer = (x: string, y: string) => (x > y ? x : y);

/** Führt `other` in `mine` zusammen. Einstellungen (Prüfungsdatum, Sprache) von `mine` bleiben erhalten. */
export function mergeStates(mine: LearnState, other: LearnState): LearnState {
  const xpDay = mergeRec(mine.xpDay, other.xpDay, Math.max);
  const daySum = Object.values(xpDay).reduce((s, v) => s + v, 0);
  const examKey = (e: LearnState['exams'][number]) => `${e.d}|${e.name}|${e.pts}|${e.max}`;
  const exams = new Map([...mine.exams, ...other.exams].map((e) => [examKey(e), e]));
  return {
    v: 1,
    xp: Math.max(mine.xp, other.xp, daySum),
    xpDay,
    days: [...new Set([...mine.days, ...other.days])].sort(),
    lessons: mergeRec(mine.lessons, other.lessons, lesson),
    answers: mergeRec(mine.answers, other.answers, answer),
    srs: mergeRec(mine.srs, other.srs, srs),
    later: mergeRec(mine.later, other.later, newer),
    exams: [...exams.values()].sort((x, y) => (x.d < y.d ? -1 : x.d > y.d ? 1 : 0)).slice(-60),
    badges: mergeRec(mine.badges, other.badges, (x, y) => (x < y ? x : y)),
    exam: mine.exam.date ? mine.exam : other.exam,
    lang: mine.lang || other.lang,
    stats: {
      calcOk: Math.max(mine.stats.calcOk, other.stats.calcOk),
      reviews: Math.max(mine.stats.reviews, other.stats.reviews),
      correct: Math.max(mine.stats.correct, other.stats.correct),
      wrong: Math.max(mine.stats.wrong, other.stats.wrong),
    },
  };
}

// ---- Abgleich mit gemeinsamem Ausgangsstand (Live-Sync) ----
// `base` ist der Stand, den beide Geräte zuletzt gemeinsam hatten. Damit ist klar, wer was geändert hat:
// Nur ein Gerät hat geändert → dessen Wert gilt (auch Löschen und geänderte Einstellungen).
// Beide haben geändert → Punkte werden addiert, sonst gilt der neuere Eintrag.

/** Vergleich unabhängig von der Reihenfolge der Schlüssel */
export function sameData(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const x = a as Rec<unknown>;
  const y = b as Rec<unknown>;
  // fehlend und undefined sind gleich, denn JSON kennt kein undefined
  return [...new Set([...Object.keys(x), ...Object.keys(y)])].every((k) => sameData(x[k], y[k]));
}

const pick3 = <T>(base: T, mine: T, other: T, both: (x: T, y: T) => T): T =>
  sameData(mine, base) ? other : sameData(other, base) || sameData(mine, other) ? mine : both(mine, other);

const count3 = (base = 0, mine = 0, other = 0) => Math.max(0, mine + other - base);

function rec3<T>(base: Rec<T>, mine: Rec<T>, other: Rec<T>, both: (x: T, y: T) => T): Rec<T> {
  const out: Rec<T> = {};
  for (const k of new Set([...Object.keys(mine), ...Object.keys(other)])) {
    // Hat ein Gerät gelöscht und das andere weitergelernt, bleibt der Eintrag
    const v = pick3<T | undefined>(base[k], mine[k], other[k], (x, y) => (x && y ? both(x, y) : (x ?? y)));
    if (v !== undefined) out[k] = v;
  }
  return out;
}

function countRec3(base: Rec<number>, mine: Rec<number>, other: Rec<number>): Rec<number> {
  const out: Rec<number> = {};
  for (const k of new Set([...Object.keys(mine), ...Object.keys(other)])) {
    const v = count3(base[k], mine[k], other[k]);
    if (v > 0) out[k] = v;
  }
  return out;
}

/** Liste als Menge: behalten, was neu ist oder auf beiden Geräten noch steht */
function set3<T>(base: T[], mine: T[], other: T[], key: (v: T) => string): T[] {
  const [b, m, o] = [base, mine, other].map((l) => new Set(l.map(key)));
  const all = new Map([...mine, ...other].map((v) => [key(v), v]));
  return [...all].filter(([k]) => (m.has(k) && o.has(k)) || !b.has(k)).map(([, v]) => v);
}

export function mergeFromBase(base: LearnState, mine: LearnState, other: LearnState): LearnState {
  const byDay = (x: { d: string }, y: { d: string }) => (x.d < y.d ? -1 : x.d > y.d ? 1 : 0);
  const keepMine = <T>(x: T) => x;
  return {
    v: 1,
    xp: count3(base.xp, mine.xp, other.xp),
    xpDay: countRec3(base.xpDay, mine.xpDay, other.xpDay),
    days: set3(base.days, mine.days, other.days, (d) => d).sort(),
    lessons: rec3(base.lessons, mine.lessons, other.lessons, lesson),
    answers: rec3(base.answers, mine.answers, other.answers, answer),
    srs: rec3(base.srs, mine.srs, other.srs, srs),
    later: rec3(base.later, mine.later, other.later, newer),
    exams: set3(base.exams, mine.exams, other.exams, (e) => JSON.stringify([e.d, e.name, e.pts, e.max]))
      .sort(byDay)
      .slice(-60),
    badges: rec3(base.badges, mine.badges, other.badges, (x, y) => (x < y ? x : y)),
    exam: pick3(base.exam, mine.exam, other.exam, keepMine),
    lang: pick3(base.lang, mine.lang, other.lang, keepMine),
    stats: {
      calcOk: count3(base.stats.calcOk, mine.stats.calcOk, other.stats.calcOk),
      reviews: count3(base.stats.reviews, mine.stats.reviews, other.stats.reviews),
      correct: count3(base.stats.correct, mine.stats.correct, other.stats.correct),
      wrong: count3(base.stats.wrong, mine.stats.wrong, other.stats.wrong),
    },
  };
}
