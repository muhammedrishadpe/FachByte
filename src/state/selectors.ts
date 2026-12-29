// Abgeleitete Werte aus dem Lernstand: Fortschritt, fällige Aufgaben, Stärken, Lernplan.
import { FRAGENKOMPLEXE, fkMinutes, getFk, readyFks, type Fragenkomplex } from '@/content/catalog';
import { CALC, type CalcKind } from '@/content/calc';
import type { Flashcard, Lesson, PoolQuestion } from '@/content/types';
import { addDays, isIsoDate, today } from '@/lib/dates';
import { makePlan } from '@/lib/plan';
import { catalogPoints } from '@/lib/points';
import { weightedScore } from '@/lib/progress';
import { isDue } from '@/lib/srs';
import type { LearnState } from './types';

export const lessonKey = (fk: string, lesson: string) => `${fk}:${lesson}`;
export const lessonProgress = (s: LearnState, fk: string, lesson: string) =>
  s.lessons[lessonKey(fk, lesson)] ?? { sec: 0 };
export const isLessonDone = (s: LearnState, fk: string, lesson: string) => !!s.lessons[lessonKey(fk, lesson)]?.done;

export function fkProgress(s: LearnState, fkId: string): number {
  const d = getFk(fkId)?.data;
  if (!d) return 0;
  return d.lessons.filter((l) => isLessonDone(s, fkId, l.id)).length / d.lessons.length;
}

/** Aufgabe oder Karte mit eindeutigem Schlüssel und Fragenkomplex */
export type StudyItem =
  (PoolQuestion & { kind: 'q'; key: string; fk: string }) | (Flashcard & { kind: 'c'; key: string; fk: string });

export function itemsOf(fkId: string): {
  questions: Extract<StudyItem, { kind: 'q' }>[];
  cards: Extract<StudyItem, { kind: 'c' }>[];
} {
  const d = getFk(fkId)?.data;
  if (!d) return { questions: [], cards: [] };
  return {
    questions: d.questions.map((q) => ({ ...q, kind: 'q' as const, key: `q:${fkId}:${q.id}`, fk: fkId })),
    cards: d.cards.map((c) => ({ ...c, kind: 'c' as const, key: `c:${fkId}:${c.id}`, fk: fkId })),
  };
}

export const allItems = (): StudyItem[] =>
  readyFks().flatMap((f) => {
    const { questions, cards } = itemsOf(f.id);
    return [...questions, ...cards];
  });

/** Lektion, zu der eine Aufgabe oder Karte gehört */
export function lessonOfItem(fkId: string, itemId: string): string | null {
  const map = getFk(fkId)?.data?.map ?? {};
  return Object.keys(map).find((l) => map[l].includes(itemId)) ?? null;
}

/** Schlüssel der Lektion einer Aufgabe, z. B. "fk01:l3" */
export const lessonKeyOf = (item: StudyItem) => lessonKey(item.fk, lessonOfItem(item.fk, item.id) ?? '');
export const lessonKeysOf = (items: StudyItem[]) => [...new Set(items.map(lessonKeyOf))];

/** Geübt wird nur, was in einer abgeschlossenen Lektion gelernt wurde */
export function isLearned(s: LearnState, item: StudyItem): boolean {
  const lesson = lessonOfItem(item.fk, item.id);
  return lesson ? isLessonDone(s, item.fk, lesson) : false;
}

/** Fester Gesamtpunktestand über alle vorhandenen Lektionen und Aufgaben */
export function catalogScore(s: LearnState) {
  const fks = readyFks();
  const lessons = fks.flatMap((f) => f.data.lessons.map((l) => ({ done: isLessonDone(s, f.id, l.id) })));
  const tasks = fks.flatMap((f) =>
    itemsOf(f.id).questions.map((q) => ({ lv: q.lv, solved: !!s.answers[q.key]?.h.includes(1) })),
  );
  return { ...catalogPoints(lessons, tasks), fksReady: fks.length, fksTotal: FRAGENKOMPLEXE.length };
}

export const dueItems = (s: LearnState) => allItems().filter((i) => isDue(s.srs[i.key]));
export const scoreOf = (s: LearnState, key: string) => weightedScore(s.answers[key]);

export interface TopicStats {
  fk: string;
  nr: string;
  tk: number;
  name: string;
  /** Quote 0..1 oder null, wenn noch nichts geübt */
  value: number | null;
}

export function topicStats(s: LearnState): TopicStats[] {
  return readyFks().flatMap((f) =>
    Object.entries(f.data.tks).map(([tk, name]) => {
      const scores = itemsOf(f.id)
        .questions.filter((q) => q.tk === +tk)
        .map((q) => scoreOf(s, q.key))
        .filter((v): v is number => v !== null);
      return {
        fk: f.id,
        nr: f.nr,
        tk: +tk,
        name,
        value: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null,
      };
    }),
  );
}

// ---- Merkliste: für später vorgemerkte Lektionen, Rechenarten, Aufgaben und Karten ----

export const laterLessonKey = (fk: string, lesson: string) => `l:${fk}:${lesson}`;
export const laterCalcKey = (id: string) => `calc:${id}`;
export const isLater = (s: LearnState, key: string) => !!s.later[key];

export interface LaterList {
  lessons: { key: string; fk: Fragenkomplex; lesson: Lesson }[];
  calcs: { key: string; calc: CalcKind }[];
  items: StudyItem[];
  count: number;
}

/** Alles Vorgemerkte in Katalog-Reihenfolge. Einträge ohne passenden Inhalt werden übergangen. */
export function laterList(s: LearnState): LaterList {
  const lessons = readyFks().flatMap((f) =>
    f.data.lessons
      .map((lesson) => ({ key: laterLessonKey(f.id, lesson.id), fk: f, lesson }))
      .filter((x) => isLater(s, x.key)),
  );
  const calcs = CALC.map((calc) => ({ key: laterCalcKey(calc.id), calc })).filter((x) => isLater(s, x.key));
  const items = allItems().filter((i) => isLater(s, i.key));
  return { lessons, calcs, items, count: lessons.length + calcs.length + items.length };
}

/**
 * Die nächste offene Lektion in Katalog-Reihenfolge. Vorgemerkte Lektionen kommen erst dran,
 * wenn sonst nichts mehr offen ist. So geht es weiter, ohne dass eine Lektion verloren geht.
 */
export function nextLesson(s: LearnState, fks: Fragenkomplex[] = FRAGENKOMPLEXE) {
  const open = fks.flatMap((fk) =>
    (fk.data?.lessons ?? []).filter((l) => !isLessonDone(s, fk.id, l.id)).map((lesson) => ({ fk, lesson })),
  );
  return open.find((x) => !isLater(s, laterLessonKey(x.fk.id, x.lesson.id))) ?? open[0] ?? null;
}

// ---- Einstellungen und Lernplan ----

export interface Settings {
  date: string | null;
  start: string;
  days: number;
  mins: number;
}

export function settingsOf(s: LearnState): Settings {
  const e = s.exam ?? {};
  return {
    date: isIsoDate(e.date) ? e.date : null,
    start: isIsoDate(e.start) ? e.start : today(),
    days: [2, 3, 4, 5, 6, 7].includes(Number(e.days)) ? Number(e.days) : 5,
    mins: Number(e.mins) >= 0 ? Number(e.mins) : 0,
  };
}

export function openMinutes(s: LearnState): Record<string, number> {
  return Object.fromEntries(
    FRAGENKOMPLEXE.map((f) => [
      f.id,
      f.data
        ? f.data.lessons.filter((l) => !isLessonDone(s, f.id, l.id)).reduce((sum, l) => sum + l.min, 0)
        : fkMinutes(f),
    ]),
  );
}

export function planFor(s: LearnState, settings: Settings = settingsOf(s)) {
  return makePlan({
    exam: settings.date ?? addDays(today(), 90),
    start: settings.start,
    today: today(),
    daysPerWeek: settings.days,
    minutesPerDay: settings.mins,
    openMinutes: openMinutes(s),
  });
}

/** Fehler in den Einstellungen als Text, oder leer */
export function settingsError(c: Settings): string {
  if (!c.date) return 'Bitte trage dein Prüfungsdatum ein.';
  if (c.date <= today()) return 'Das Prüfungsdatum muss in der Zukunft liegen.';
  if (c.date > addDays(today(), 1100)) return 'Bitte prüfe das Jahr des Prüfungsdatums.';
  if (c.start >= c.date) return 'Der Lernstart muss vor der Prüfung liegen.';
  return '';
}
