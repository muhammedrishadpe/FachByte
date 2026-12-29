// Was über eine lernende Person gespeichert wird. Nur der Lernstand: kein Name, keine E-Mail, keine Gerätedaten.
import type { IsoDate } from '@/lib/dates';
import type { AnswerHistory } from '@/lib/progress';
import type { SrsEntry } from '@/lib/srs';

export interface LessonProgress {
  /** Anzahl freigeschalteter Abschnitte */
  sec: number;
  /** Tag des Abschlusses */
  done?: IsoDate;
}

export interface ExamResult {
  d: IsoDate;
  name: string;
  fk: string;
  pts: number;
  max: number;
  pct: number;
  /** Ergebnis je Themenkreis */
  tk: Record<string, { ok: number; n: number }>;
}

export interface StudySettings {
  date?: IsoDate;
  start?: IsoDate;
  days?: number;
  /** 0 = automatisch berechnen */
  mins?: number;
}

/** Wert für `ReviewSettings.day`, wenn der Wiederholungstag ausgeschaltet ist */
export const REVIEW_OFF = -1;

export interface ReviewSettings {
  /** 0 = Sonntag bis 6 = Samstag oder REVIEW_OFF */
  day?: number;
  /** Uhrzeit der Erinnerung, z. B. "10:00" */
  time?: string;
}

export interface LearnState {
  v: 1;
  xp: number;
  xpDay: Record<IsoDate, number>;
  days: IsoDate[];
  /** Lektionsfortschritt, Schlüssel "fk01:l3" */
  lessons: Record<string, LessonProgress>;
  /** Antwortverlauf, Schlüssel "q:fk01:q12" */
  answers: Record<string, AnswerHistory>;
  /** Wiederholungsplan, Schlüssel "q:fk01:q12" oder "c:fk01:c4" */
  srs: Record<string, SrsEntry>;
  /** Merkliste: Schlüssel "l:fk01:l3" (Lektion), "q:…", "c:…" oder "calc:…", Wert = Tag des Merkens */
  later: Record<string, IsoDate>;
  exams: ExamResult[];
  badges: Record<string, IsoDate>;
  exam: StudySettings;
  /** Wiederholungstag, leer = Voreinstellung */
  review: ReviewSettings;
  /** Tag der letzten Wiederholung am Wiederholungstag, Schlüssel "fk01:l3" */
  revised: Record<string, IsoDate>;
  lang: string;
  stats: { calcOk: number; reviews: number; correct: number; wrong: number };
}

export const blankState = (): LearnState => ({
  v: 1,
  xp: 0,
  xpDay: {},
  days: [],
  lessons: {},
  answers: {},
  srs: {},
  later: {},
  exams: [],
  badges: {},
  exam: {},
  review: {},
  revised: {},
  lang: '',
  stats: { calcOk: 0, reviews: 0, correct: 0, wrong: 0 },
});

// ---- Gespeicherte Daten prüfen ----
// Gespeicherte Daten können alt, beschädigt oder von Hand verändert sein.
// Alles, was nicht dem erwarteten Format entspricht, wird verworfen. So kann nichts die App stören.

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
// Nur Jahre 2000 bis 2199: Mit einem Datum wie 9999-12-31 würde der Lernplan endlos rechnen und die App hängen
const isDay = (v: unknown): v is IsoDate => typeof v === 'string' && /^2[01]\d{2}-\d{2}-\d{2}$/.test(v);
const isLaterKey = (k: string) => /^([lqc]:fk\d\d:\w{1,10}|calc:\w{1,30})$/.test(k);
const isTime = (v: unknown): v is string => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const isLessonKey = (k: string) => /^fk\d\d:\w{1,10}$/.test(k);
const num = (v: unknown) => (isNum(v) && v >= 0 ? v : 0);

/** Nur Einträge behalten, deren Schlüssel und Wert gültig sind */
function record<T>(
  v: unknown,
  keep: (value: unknown, key: string) => T | null,
  keyOk: (k: string) => boolean = () => true,
): Record<string, T> {
  const out: Record<string, T> = {};
  if (!isObj(v)) return out;
  for (const [k, value] of Object.entries(v)) {
    if (!keyOk(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    const kept = keep(value, k);
    if (kept !== null) out[k] = kept;
  }
  return out;
}

function srsEntry(v: unknown): SrsEntry | null {
  if (!isObj(v) || !isDay(v.due) || !isNum(v.reps)) return null;
  if (v.reps === 0) return { due: v.due, reps: 0 };
  if (!isNum(v.s) || !isNum(v.d) || !isDay(v.last)) return null;
  return { s: v.s, d: v.d, reps: v.reps, lapses: num(v.lapses), last: v.last, due: v.due };
}

function examResult(v: unknown): ExamResult | null {
  if (!isObj(v) || !isDay(v.d) || typeof v.name !== 'string' || typeof v.fk !== 'string' || !isNum(v.pct)) return null;
  const tk = record(v.tk, (b) => (isObj(b) && isNum(b.ok) && isNum(b.n) && b.n > 0 ? { ok: b.ok, n: b.n } : null));
  return {
    d: v.d,
    name: v.name.slice(0, 80),
    fk: v.fk.slice(0, 10),
    pts: num(v.pts),
    max: num(v.max),
    pct: Math.min(100, num(v.pct)),
    tk,
  };
}

export function sanitize(raw: unknown): LearnState {
  const base = blankState();
  if (!isObj(raw)) return base;
  const e = isObj(raw.exam) ? raw.exam : {};
  const r = isObj(raw.review) ? raw.review : {};
  const stats = isObj(raw.stats) ? raw.stats : {};
  return {
    v: 1,
    xp: num(raw.xp),
    xpDay: record(raw.xpDay, (v) => (isNum(v) ? v : null), isDay),
    days: Array.isArray(raw.days) ? [...new Set(raw.days.filter(isDay))].sort() : [],
    lessons: record(raw.lessons, (v) =>
      isObj(v) ? { sec: num(v.sec), ...(isDay(v.done) ? { done: v.done } : {}) } : null,
    ),
    answers: record(raw.answers, (v) =>
      isObj(v) && Array.isArray(v.h)
        ? { h: v.h.filter((x): x is 0 | 1 => x === 0 || x === 1).slice(-6), t: isDay(v.t) ? v.t : '' }
        : null,
    ),
    srs: record(raw.srs, srsEntry),
    later: record(raw.later, (v) => (isDay(v) ? v : null), isLaterKey),
    exams: Array.isArray(raw.exams)
      ? raw.exams
          .map(examResult)
          .filter((x): x is ExamResult => !!x)
          .slice(-60)
      : [],
    badges: record(raw.badges, (v) => (isDay(v) ? v : null)),
    exam: {
      ...(isDay(e.date) ? { date: e.date } : {}),
      ...(isDay(e.start) ? { start: e.start } : {}),
      ...(isNum(e.days) ? { days: e.days } : {}),
      ...(isNum(e.mins) ? { mins: e.mins } : {}),
    },
    review: {
      ...(isNum(r.day) && Number.isInteger(r.day) && r.day >= REVIEW_OFF && r.day <= 6 ? { day: r.day } : {}),
      ...(isTime(r.time) ? { time: r.time } : {}),
    },
    revised: record(raw.revised, (v) => (isDay(v) ? v : null), isLessonKey),
    lang: typeof raw.lang === 'string' ? raw.lang.slice(0, 10) : '',
    stats: {
      calcOk: num(stats.calcOk),
      reviews: num(stats.reviews),
      correct: num(stats.correct),
      wrong: num(stats.wrong),
    },
  };
}
