// Liste von Lektionen mit Stand: erledigt, als Nächstes, begonnen
import { Link } from 'react-router';
import type { Lesson } from '@/content/types';
import { isLater, laterLessonKey, lessonProgress } from '@/state/selectors';
import { useData } from '@/state/store';
import { Check } from './Icons';

interface Props {
  fk: string;
  lessons: Lesson[];
  current?: string;
  /** Namen der Themenkreise, wenn sie in der Liste stehen sollen */
  withTopic?: Record<number, string>;
}

export function LessonList({ fk, lessons, current, withTopic }: Props) {
  const data = useData();
  return (
    <ol className="lessons">
      {lessons.map((l, i) => {
        const p = lessonProgress(data, fk, l.id);
        const cur = current === l.id;
        const state = p.done ? 'done' : cur ? 'cur' : p.sec ? 'part' : '';
        return (
          <li key={l.id} className={state}>
            <Link to={`/lernen/${fk}/${l.id}`}>
              <span className="no">{p.done ? <Check /> : i + 1}</span>
              <span className="tt">
                <b>{l.title}</b>
                <span>
                  Themenkreis {l.tk}
                  {withTopic ? `: ${withTopic[l.tk]}` : ''} · ca. {l.min} min
                  {isLater(data, laterLessonKey(fk, l.id)) && <b className="later-tag"> · vorgemerkt</b>}
                </span>
              </span>
              <span className="st">{p.done ? 'erledigt' : cur ? 'Als Nächstes' : p.sec ? 'begonnen' : ''}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
