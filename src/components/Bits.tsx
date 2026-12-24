// Lernstand in Bits: jede Lektion ist ein Feld. Gefüllt = erledigt, orange = als Nächstes, halb = begonnen.
import type { Fragenkomplex } from '@/content/catalog';
import { lessonProgress } from '@/state/selectors';
import type { LearnState } from '@/state/types';

interface Props {
  data: LearnState;
  fk: Fragenkomplex;
  /** Lektion, die als Nächstes dran ist */
  next?: string;
  /** Lektion, die gerade abgeschlossen wurde (Feld füllt sich sichtbar) */
  fresh?: string;
}

export function Bits({ data, fk, next, fresh }: Props) {
  const lessons = fk.data?.lessons ?? [];
  const done = lessons.filter((l) => lessonProgress(data, fk.id, l.id).done).length;
  return (
    <span className="bits" role="img" aria-label={`${done} von ${lessons.length} Lektionen erledigt`}>
      {lessons.map((l) => {
        const p = lessonProgress(data, fk.id, l.id);
        const state = p.done ? 'done' : l.id === next ? 'next' : p.sec ? 'part' : '';
        return <i key={l.id} className={`${state} ${l.id === fresh ? 'fresh' : ''}`} title={l.title} />;
      })}
    </span>
  );
}
