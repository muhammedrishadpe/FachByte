// Übersicht eines Fragenkomplexes: Lektionen, Übungen, Themenkreise
import { Link, Navigate, useParams } from 'react-router';
import { TopicList } from '@/components/TopicList';
import { getFk } from '@/content/catalog';
import type { Lesson } from '@/content/types';
import { lessonProgress, topicStats } from '@/state/selectors';
import type { LessonProgress } from '@/state/types';
import { useData } from '@/state/store';
import { useStartPractice } from './HomePage';

interface ListProps {
  fk: string;
  lessons: Lesson[];
  current?: string;
  progress(lesson: string): LessonProgress;
  withTopic?: Record<number, string>;
}

export function LessonList({ fk, lessons, current, progress, withTopic }: ListProps) {
  return (
    <ol className="lessons">
      {lessons.map((l, i) => {
        const p = progress(l.id);
        const cur = current === l.id;
        const state = p.done ? 'done' : cur ? 'cur' : p.sec ? 'part' : '';
        return (
          <li key={l.id} className={state}>
            <Link to={`/lernen/${fk}/${l.id}`}>
              <span className="no">{i + 1}</span>
              <span className="tt">
                <b>{l.title}</b>
                <span>
                  Themenkreis {l.tk}
                  {withTopic ? `: ${withTopic[l.tk]}` : ''} · ca. {l.min} min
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

export function FkPage() {
  const { fk = '' } = useParams();
  const data = useData();
  const startPractice = useStartPractice();
  const f = getFk(fk);
  if (!f?.data) return <Navigate to="/lernen" replace />;
  const d = f.data;
  return (
    <>
      <section className="band fkhead" style={{ '--h': f.hue } as React.CSSProperties}>
        <Link className="back" to="/lernen">
          ← Alle Fragenkomplexe
        </Link>
        <span className="nr">
          Fragenkomplex {f.nr} · {f.lf}
        </span>
        <h1>{f.full}</h1>
        <div className="row">
          <button type="button" className="btn" onClick={() => startPractice('mix', fk)}>
            Aufgaben üben
          </button>
          <button type="button" className="btn sec" onClick={() => startPractice('cards', fk)}>
            Karteikarten
          </button>
          <button type="button" className="btn sec" onClick={() => startPractice('calc', fk)}>
            Rechentrainer
          </button>
          <Link className="btn sec" to="/pruefung">
            Mini-Prüfung
          </Link>
        </div>
      </section>
      <section className="band">
        <h2>Lektionen</h2>
        <LessonList fk={fk} lessons={d.lessons} progress={(l) => lessonProgress(data, fk, l)} withTopic={d.tks} />
      </section>
      <section className="band">
        <h2>Themenkreise</h2>
        <TopicList topics={topicStats(data).filter((t) => t.fk === fk)} />
      </section>
    </>
  );
}
