// Lernstand aus einer Sicherungsdatei mit dem aktuellen Stand zusammenführen.
// Von jedem Eintrag gewinnt der neuere Stand. So geht kein Fortschritt verloren,
// und mehrfaches Laden derselben Datei ändert nichts mehr.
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
    review: { ...other.review, ...mine.review },
    revised: mergeRec(mine.revised, other.revised, newer),
    lang: mine.lang || other.lang,
    stats: {
      calcOk: Math.max(mine.stats.calcOk, other.stats.calcOk),
      reviews: Math.max(mine.stats.reviews, other.stats.reviews),
      correct: Math.max(mine.stats.correct, other.stats.correct),
      wrong: Math.max(mine.stats.wrong, other.stats.wrong),
    },
  };
}
