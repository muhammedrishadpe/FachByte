// Übersicht eines Fragenkomplexes: Lektionen, Übungen, Themenkreise
import { Link, Navigate, useParams } from 'react-router';
import { Bits } from '@/components/Bits';
import { FkIcon } from '@/components/FkIcon';
import { LessonList } from '@/components/LessonList';
import { TopicList } from '@/components/TopicList';
import { useStartPractice } from '@/components/useStartPractice';
import { getFk } from '@/content/catalog';
import { isLessonDone, nextLesson, topicStats } from '@/state/selectors';
import { useData } from '@/state/store';

export function FkPage() {
  const { fk = '' } = useParams();
  const data = useData();
  const startPractice = useStartPractice();
  const f = getFk(fk);
  if (!f) return <Navigate to="/lernen" replace />;
  const d = f.data;
  const open = d.lessons.filter((l) => !isLessonDone(data, fk, l.id));
  const nextOpen = nextLesson(data, [f])?.lesson.id;
  return (
    <>
      <section className="band fkhead" style={{ '--h': f.hue } as React.CSSProperties}>
        <Link className="back" to="/lernen">
          ← Alle Fragenkomplexe
        </Link>
        <div className="fk-title">
          <FkIcon fk={f.id} hue={f.hue} size="large" />
          <div>
            <span className="nr">
              Fragenkomplex {f.nr} · {f.lf}
            </span>
            <h1>{f.full}</h1>
          </div>
        </div>
        <div className="fk-state">
          <Bits data={data} fk={f} next={nextOpen} />
          <span>
            {d.lessons.length - open.length} von {d.lessons.length} Lektionen erledigt
          </span>
        </div>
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
        <LessonList fk={fk} lessons={d.lessons} withTopic={d.tks} />
      </section>
      <section className="band">
        <h2>Themenkreise</h2>
        <TopicList topics={topicStats(data).filter((t) => t.fk === fk)} />
      </section>
    </>
  );
}
