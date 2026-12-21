// Persönlicher Lernplan.
// Aus Prüfungsdatum, Lernstart, Lerntagen pro Woche und Lernzeit pro Tag wird Tag für Tag geplant,
// wann welcher Fragenkomplex dran ist. Gerechnet wird nur mit dem, was noch offen ist:
// Mit jeder erledigten Lektion passt sich der Plan an.
import { addDays, daysBetween, mondayOf, parseIso, type IsoDate } from './dates';
import { FRAGENKOMPLEXE } from '@/content/catalog';

/** Lektion + Übungsaufgaben + Wiederholungen: etwa das 1,5-Fache der reinen Lesezeit */
export const STUDY_FACTOR = 1.5;

/** Welche Wochentage Lerntage sind (0 = Sonntag) */
const LEARN_WEEKDAYS: Record<number, number[]> = {
  7: [0, 1, 2, 3, 4, 5, 6],
  6: [1, 2, 3, 4, 5, 6],
  5: [1, 2, 3, 4, 5],
  4: [1, 2, 4, 5],
  3: [1, 3, 5],
  2: [2, 4],
};
export const DAYS_PER_WEEK_OPTIONS = [2, 3, 4, 5, 6, 7] as const;

export const isLearnDay = (iso: IsoDate, daysPerWeek: number) =>
  (LEARN_WEEKDAYS[daysPerWeek] ?? LEARN_WEEKDAYS[5]).includes(parseIso(iso).getDay());

export interface PlanInput {
  exam: IsoDate;
  start: IsoDate;
  today: IsoDate;
  daysPerWeek: number;
  /** Minuten pro Lerntag, 0 = automatisch berechnen */
  minutesPerDay: number;
  /** offene Lernminuten je Fragenkomplex (ohne Faktor) */
  openMinutes: Record<string, number>;
}

export type PlanStatus = 'done' | 'ok' | 'tight' | 'late';

export interface PlanWeek {
  from: IsoDate;
  to: IsoDate;
  fks: string[];
  text: string;
}

export interface Plan {
  from: IsoDate;
  /** Bis hier sollten alle Themen einmal gelernt sein, danach Wiederholung */
  target: IsoDate;
  reviewDays: number;
  finish: IsoDate;
  /** gesamte offene Lernzeit in Minuten (mit Faktor) */
  totalMinutes: number;
  /** empfohlene Minuten pro Lerntag, damit es bis `target` reicht */
  neededMinutes: number | null;
  /** tatsächlich verplante Minuten pro Lerntag */
  minutesPerDay: number;
  auto: boolean;
  learnDays: number;
  status: PlanStatus;
  spans: Record<string, { from: IsoDate; to: IsoDate }>;
  weeks: PlanWeek[];
}

export function makePlan(input: PlanInput): Plan {
  const from = input.start > input.today ? input.start : input.today;
  const totalDays = Math.max(1, daysBetween(from, input.exam));
  // Bei viel Zeit 3 Wochen Wiederholung, sonst etwa ein Drittel der Zeit
  const reviewDays = totalDays >= 70 ? 21 : Math.max(Math.min(totalDays - 1, 3), Math.round(totalDays * 0.3));
  const target = addDays(input.exam, -reviewDays);

  const work = FRAGENKOMPLEXE.map((f) => ({
    id: f.id,
    minutes: Math.round((input.openMinutes[f.id] ?? 0) * STUDY_FACTOR),
  }));
  const totalMinutes = work.reduce((sum, w) => sum + w.minutes, 0);

  let learnDays = 0;
  for (let d = from; d <= target; d = addDays(d, 1)) if (isLearnDay(d, input.daysPerWeek)) learnDays++;
  const neededMinutes = learnDays ? Math.max(15, Math.ceil(totalMinutes / learnDays / 5) * 5) : null;
  const auto = !(input.minutesPerDay > 0);
  const minutesPerDay = auto ? (neededMinutes ?? 60) : input.minutesPerDay;

  // Tag für Tag die offenen Fragenkomplexe in Katalog-Reihenfolge abarbeiten
  const spans: Plan['spans'] = {};
  let k = 0;
  let rest = work[0]?.minutes ?? 0;
  let day = from;
  let finish = from;
  for (let guard = 0; k < work.length && guard < 1500; guard++, day = addDays(day, 1)) {
    if (!isLearnDay(day, input.daysPerWeek)) continue;
    let capacity = minutesPerDay;
    while (capacity > 0 && k < work.length) {
      if (rest <= 0) {
        k++;
        rest = work[k]?.minutes ?? 0;
        continue;
      }
      const id = work[k].id;
      spans[id] = { from: spans[id]?.from ?? day, to: day };
      const used = Math.min(capacity, rest);
      capacity -= used;
      rest -= used;
      finish = day;
    }
  }

  const status: PlanStatus =
    totalMinutes === 0 ? 'done' : finish <= target ? 'ok' : finish < input.exam ? 'tight' : 'late';

  const firstStart = Object.values(spans)
    .map((s) => s.from)
    .sort()[0];
  const weeks: PlanWeek[] = [];
  for (let monday = mondayOf(from); monday < input.exam; monday = addDays(monday, 7)) {
    const a = monday < from ? from : monday;
    const sunday = addDays(monday, 6);
    const b = sunday >= input.exam ? addDays(input.exam, -1) : sunday;
    const fks = FRAGENKOMPLEXE.filter((f) => spans[f.id] && spans[f.id].from <= b && spans[f.id].to >= a).map(
      (f) => f.id,
    );
    let text = fks
      .map((id) => {
        const f = FRAGENKOMPLEXE.find((x) => x.id === id)!;
        return `${f.nr} ${f.title}`;
      })
      .join(', ');
    if (!fks.length) {
      text =
        firstStart && b < firstStart
          ? `Noch frei. Dein Lernplan startet am ${firstStart.slice(8)}.${firstStart.slice(5, 7)}.`
          : 'Wiederholung nach Schwächen und Prüfungssimulationen';
    } else if (totalMinutes && finish < b) {
      text += ', danach Wiederholung';
    }
    weeks.push({ from: a, to: b, fks, text });
  }

  return {
    from,
    target,
    reviewDays,
    finish,
    totalMinutes,
    neededMinutes,
    minutesPerDay,
    auto,
    learnDays,
    status,
    spans,
    weeks,
  };
}
