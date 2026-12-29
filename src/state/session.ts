// Übungssitzungen: Welche Aufgaben und Karten in welcher Reihenfolge geübt werden.
import { create } from 'zustand';
import { getFk } from '@/content/catalog';
import { pickWeighted, shuffle } from '@/lib/random';
import { allItems, dueItems, isLearned, laterList, lessonKeysOf, scoreOf, type StudyItem } from './selectors';
import { useStore } from './store';
import { weeklyItems } from './weekly';

export type PracticeMode = 'due' | 'mix' | 'cards' | 'calc' | 'weak' | 'lesson' | 'later' | 'weekly' | 'retry';

export interface PracticeSession {
  mode: PracticeMode;
  title: string;
  items: StudyItem[];
  index: number;
  /** beantwortet (bei vorzeitigem Beenden weniger als items.length) */
  answered: number;
  correct: number;
  xp: number;
  /** erreichte Punkte (richtig = volle Punktzahl der Aufgabe) */
  points: number;
  /** falsch beantwortet oder nicht gewusst */
  missed: StudyItem[];
  /** Wiederholungstag: alle Lektionen dieser Übung */
  lessons: string[];
  /** Wiederholungstag: Lektion, die gerade im Schnelldurchgang ist (z. B. "fk01:l3") */
  recap: string | null;
  /** Auswertung wird gezeigt */
  finished: boolean;
  /** zuletzt beantwortete Aufgabe: nicht mehr überspringen und nicht noch einmal werten */
  answeredKey?: string;
}

export const PRACTICE_TITLES: Record<PracticeMode, string> = {
  due: 'Wiederholung',
  mix: 'Aufgabenmix',
  cards: 'Karteikarten',
  calc: 'Rechentrainer',
  weak: 'Schwächen trainieren',
  lesson: 'Aufgaben zur Lektion',
  later: 'Merkliste',
  weekly: 'Wiederholungstag',
  retry: 'Fehler noch einmal',
};

/** Schwache und noch nie geübte Aufgaben kommen häufiger dran */
const weight = (item: StudyItem) => {
  const v = scoreOf(useStore.getState().data, item.key);
  return v === null ? 2 : 0.4 + (1 - v) * 2.6;
};

export function buildSession(mode: PracticeMode, fk?: string, lesson?: string): PracticeSession | null {
  const s = useStore.getState().data;
  const pool = allItems().filter((i) => !fk || i.fk === fk);
  const questions = pool.filter((i) => i.kind === 'q' && isLearned(s, i));
  let items: StudyItem[];
  switch (mode) {
    case 'due':
      // die am längsten fälligen zuerst, nicht die ersten aus dem Katalog
      items = shuffle(
        dueItems(s)
          .sort((a, b) => s.srs[a.key]!.due.localeCompare(s.srs[b.key]!.due))
          .slice(0, 30),
      );
      break;
    case 'later':
      items = laterList(s).items;
      break;
    case 'weekly':
      items = weeklyItems(s);
      break;
    case 'cards':
      items = pool
        .filter((i) => i.kind === 'c' && isLearned(s, i))
        .sort((a, b) => (s.srs[a.key]?.due ?? '0').localeCompare(s.srs[b.key]?.due ?? '0'))
        .slice(0, 20);
      break;
    case 'calc':
      items = pickWeighted(
        questions.filter((q) => q.kind === 'q' && q.type === 'num'),
        8,
        weight,
      );
      break;
    case 'weak':
      items = pickWeighted(
        questions.filter((q) => (scoreOf(s, q.key) ?? 1) < 0.8),
        10,
        weight,
      );
      break;
    case 'lesson': {
      const ids = (fk && lesson && getFk(fk)?.data?.map[lesson]) || [];
      items = shuffle(pool.filter((i) => i.kind === 'q' && ids.includes(i.id))).sort((a, b) => lv(a) - lv(b));
      break;
    }
    default:
      items = pickWeighted(questions, 10, weight).sort((a, b) => lv(a) - lv(b));
  }
  return items.length ? newSession(mode, items) : null;
}

const newSession = (mode: PracticeMode, items: StudyItem[]): PracticeSession => ({
  mode,
  title: PRACTICE_TITLES[mode],
  items,
  index: 0,
  answered: 0,
  correct: 0,
  xp: 0,
  points: 0,
  missed: [],
  lessons: mode === 'weekly' ? lessonKeysOf(items) : [],
  recap: null,
  finished: false,
});

/** Was falsch war, gleich noch einmal üben: So lange abrufen, bis es einmal klappt, hält länger. */
export const startRetry = (missed: StudyItem[]) => useSession.setState({ session: newSession('retry', missed) });

const lv = (i: StudyItem) => (i.kind === 'q' ? i.lv : 0);

export const useSession = create<{ session: PracticeSession | null }>(() => ({ session: null }));
