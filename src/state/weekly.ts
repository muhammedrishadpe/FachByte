// Wiederholungstag: einmal pro Woche alle abgeschlossenen Lektionen auffrischen.
// Als wiederholt zählt nur, was in dieser Übung dran war, nicht das normale Lernen und Üben.
// Der Stand wird je Lektion gespeichert. So kann man jederzeit unterbrechen.
import { FRAGENKOMPLEXE, type Fragenkomplex } from '@/content/catalog';
import { recapOf } from '@/content/recap';
import type { Lesson } from '@/content/types';
import { addDays, parseIso, today, type IsoDate } from '@/lib/dates';
import { shuffle } from '@/lib/random';
import { isDue } from '@/lib/srs';
import { itemsOf, lessonKey, lessonKeysOf, lessonProgress, scoreOf, type StudyItem } from './selectors';
import { REVIEW_OFF, type LearnState } from './types';

const DEFAULT_DAY = 0; // Sonntag
const DEFAULT_TIME = '10:00';
const MINUTES_PER_ITEM = 1;
const MINUTES_PER_TOPIC = 1 / 3;

export interface WeeklyLesson {
  fk: Fragenkomplex;
  lesson: Lesson;
  /** in dieser Runde am Wiederholungstag (oder beim Nachholen) dran gewesen */
  revised: boolean;
  /** vor dem letzten Wiederholungstag abgeschlossen, gehört also zu dieser Runde */
  inRound: boolean;
}

export interface WeeklyReview {
  /** 0 = Sonntag bis 6 = Samstag, REVIEW_OFF = ausgeschaltet */
  day: number;
  time: string;
  /** Beginn der aktuellen Runde: der letzte Wiederholungstag, auch heute */
  since: IsoDate;
  next: IsoDate;
  isToday: boolean;
  /** alle abgeschlossenen Lektionen in Katalog-Reihenfolge */
  learned: WeeklyLesson[];
  round: WeeklyLesson[];
  open: WeeklyLesson[];
}

const lastSeen = (s: LearnState, i: StudyItem): IsoDate | '' => {
  const card = s.srs[i.key];
  const reviewed = card && 'last' in card ? card.last : '';
  const answered = s.answers[i.key]?.t ?? '';
  return reviewed > answered ? reviewed : answered;
};

function itemsOfLesson(fk: Fragenkomplex, lesson: Lesson): StudyItem[] {
  const ids = fk.data.map[lesson.id] ?? [];
  const { questions, cards } = itemsOf(fk.id);
  return [...questions, ...cards].filter((i) => ids.includes(i.id));
}

export function weeklyReview(s: LearnState, now: IsoDate = today()): WeeklyReview {
  const day = s.review.day ?? DEFAULT_DAY;
  const off = day === REVIEW_OFF;
  const since = off ? now : addDays(now, -((parseIso(now).getDay() - day + 7) % 7));
  const learned = FRAGENKOMPLEXE.flatMap((fk) =>
    fk.data.lessons.flatMap((lesson) => {
      const done = lessonProgress(s, fk.id, lesson.id).done;
      if (!done) return [];
      const revised = !off && (s.revised[lessonKey(fk.id, lesson.id)] ?? '') >= since;
      return [{ fk, lesson, revised, inRound: !off && done < since }];
    }),
  );
  const round = learned.filter((l) => l.inRound);
  return {
    day,
    time: s.review.time ?? DEFAULT_TIME,
    since,
    next: addDays(since, 7),
    isToday: !off && since === now,
    learned,
    round,
    open: round.filter((l) => !l.revised),
  };
}

/**
 * Eine Aufgabe oder Karte je Lektion, in Katalog-Reihenfolge.
 * Zuerst, was noch nicht sitzt, sonst, was am längsten nicht dran war.
 * Erst abrufen, dann nachlesen: Danach zeigt die Übung den Schnelldurchgang durch alle Themen der Lektion.
 * Ist die Runde schon geschafft, kommen alle abgeschlossenen Lektionen noch einmal.
 */
export function weeklyItems(s: LearnState, now: IsoDate = today()): StudyItem[] {
  const { learned, open } = weeklyReview(s, now);
  const lessons = open.length ? open : learned;
  const shaky = (i: StudyItem) => {
    if (i.kind === 'q') return (scoreOf(s, i.key) ?? 1) < 0.6;
    const card = s.srs[i.key];
    return !!card && card.reps > 0 && isDue(card, now);
  };
  return lessons.flatMap(({ fk, lesson }) =>
    shuffle(itemsOfLesson(fk, lesson))
      .sort((a, b) => Number(shaky(b)) - Number(shaky(a)) || lastSeen(s, a).localeCompare(lastSeen(s, b)))
      .slice(0, 1),
  );
}

/** Geschätzte Dauer: eine Aufgabe und alle Themen je Lektion, auf 5 Minuten gerundet */
export function weeklyMinutes(items: StudyItem[]): number {
  const topics = lessonKeysOf(items).reduce((n, key) => n + recapOf(key).length, 0);
  const minutes = items.length * MINUTES_PER_ITEM + topics * MINUTES_PER_TOPIC;
  return Math.max(5, Math.ceil(minutes / 5) * 5);
}
