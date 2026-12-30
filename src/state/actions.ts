// Alle Änderungen am Lernstand an einem Ort. Komponenten rufen nur diese Funktionen auf.
import { getFk } from '@/content/catalog';
import type { Simulation } from '@/content/types';
import { today } from '@/lib/dates';
import { XP, withAnswer } from '@/lib/progress';
import { review, type Grade } from '@/lib/srs';
import { closeAttempt, resultOf, useAttempt } from './attempt';
import { lessonKey, type Settings } from './selectors';
import { useStore } from './store';
import type { ExamResult, LearnState, ReviewSettings } from './types';

const update = (recipe: (s: LearnState) => void) => useStore.getState().update(recipe);

/** XP gutschreiben und den Tag als Lerntag zählen */
function addXp(s: LearnState, amount: number) {
  const d = today();
  s.xp += amount;
  s.xpDay[d] = (s.xpDay[d] ?? 0) + amount;
  if (!s.days.includes(d)) s.days = [...s.days, d].sort().slice(-400);
  const keys = Object.keys(s.xpDay).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - 120))) delete s.xpDay[k];
}

function countAnswer(s: LearnState, ok: boolean) {
  if (ok) s.stats.correct++;
  else s.stats.wrong++;
}

export function unlockSection(fk: string, lesson: string, sec: number) {
  update((s) => {
    const p = (s.lessons[lessonKey(fk, lesson)] ??= { sec: 0 });
    p.sec = Math.max(p.sec, sec);
  });
}

export function answerSectionCheck(ok: boolean, repeat: boolean) {
  update((s) => {
    addXp(s, repeat ? (ok ? XP.repeatCheck : 0) : ok ? XP.sectionCheckRight : XP.sectionCheckWrong);
    if (!repeat) countAnswer(s, ok);
  });
}

/** Lektion abschließen: XP und die Karteikarten der Lektion kommen in die Wiederholung */
export function completeLesson(fk: string, lesson: string) {
  const data = getFk(fk)?.data;
  update((s) => {
    const p = (s.lessons[lessonKey(fk, lesson)] ??= { sec: 0 });
    p.done = today();
    p.sec = data?.lessons.find((l) => l.id === lesson)?.sections.length ?? p.sec;
    addXp(s, XP.lessonDone);
    for (const id of data?.map[lesson] ?? []) {
      const key = `c:${fk}:${id}`;
      if (id.startsWith('c') && !s.srs[key]) s.srs[key] = { due: today(), reps: 0 };
    }
  });
}

export function answerQuestion(key: string, ok: boolean, level: number, isCalc: boolean): number {
  const xp = ok ? (XP.questionByLevel[level] ?? 10) : XP.wrongAnswer;
  update((s) => {
    s.answers[key] = withAnswer(s.answers[key], ok);
    s.srs[key] = review(s.srs[key], ok ? 3 : 1);
    addXp(s, xp);
    countAnswer(s, ok);
    if (ok && isCalc) s.stats.calcOk++;
  });
  return xp;
}

export function rateFlashcard(key: string, g: Grade): number {
  update((s) => {
    s.srs[key] = review(s.srs[key], g);
    s.stats.reviews++;
    addXp(s, XP.flashcard);
  });
  return XP.flashcard;
}

export function saveExamResult(result: ExamResult, answers: Record<string, boolean>) {
  update((s) => {
    for (const [key, ok] of Object.entries(answers)) {
      s.answers[key] = withAnswer(s.answers[key], ok);
      s.srs[key] = review(s.srs[key], ok ? 3 : 1);
    }
    s.exams = [...s.exams, result].slice(-60);
    addXp(s, Math.round(result.pct / 2));
  });
}

/** Bewertung der Simulation abschließen und das Ergebnis genau einmal speichern */
export function saveSimulation(sim: Simulation) {
  const { attempt } = useAttempt.getState();
  if (attempt?.phase !== 'mark') return;
  closeAttempt();
  saveExamResult(resultOf(sim, attempt), {});
}

export function saveSettings(c: Settings) {
  update((s) => {
    s.exam = { date: c.date ?? undefined, start: c.start, days: c.days, mins: c.mins };
  });
}

export function saveReview(review: Required<ReviewSettings>) {
  update((s) => {
    s.review = review;
  });
}

/** Am Wiederholungstag bearbeitet: Die Lektion gilt für diese Woche als wiederholt */
export function markRevised(key: string) {
  update((s) => {
    s.revised[key] = today();
  });
}

export function saveLanguage(lang: string) {
  update((s) => {
    s.lang = lang;
  });
}

/** Rechenaufgabe aus dem Bereich „Rechnen“ beantwortet. Verlauf je Rechenart unter "calc:<id>". */
export function answerCalc(kind: string, ok: boolean): number {
  const xp = ok ? XP.questionByLevel[2] : XP.wrongAnswer;
  update((s) => {
    const key = `calc:${kind}`;
    s.answers[key] = withAnswer(s.answers[key], ok);
    addXp(s, xp);
    countAnswer(s, ok);
    if (ok) s.stats.calcOk++;
  });
  return xp;
}

/** Auf die Merkliste setzen oder wieder herunternehmen */
export function toggleLater(key: string) {
  update((s) => {
    if (s.later[key]) delete s.later[key];
    else s.later[key] = today();
  });
}
