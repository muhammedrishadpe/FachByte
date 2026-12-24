// Lernpfad: alle 7 Fragenkomplexe in der Reihenfolge des Prüfungskatalogs
import { Link } from 'react-router';
import { FkIcon } from '@/components/FkIcon';
import { FRAGENKOMPLEXE } from '@/content/catalog';
import { formatShort, today } from '@/lib/dates';
import { fkProgress, lessonProgress, nextLesson, planFor } from '@/state/selectors';
import { useData } from '@/state/store';
import { LessonList } from './FkPage';

export function LearnPage() {
  const data = useData();
  const next = nextLesson(data);
  const plan = planFor(data);
  return (
    <section className="band">
      <h1>Lernpfad</h1>
      <p className="lead">
        Die 7 Fragenkomplexe in der Reihenfolge des IHK-Prüfungskatalogs. Gehe Schritt für Schritt vor: Die nächste
        Lektion ist markiert.
      </p>
      <ol className="path">
        {FRAGENKOMPLEXE.map((f) => {
          const p = fkProgress(data, f.id);
          return (
            <li
              key={f.id}
              className={`pfk ${!f.data ? 'soon' : p === 1 ? 'full' : ''}`}
              style={{ '--h': f.hue } as React.CSSProperties}
            >
              <div className="ph">
                <FkIcon fk={f.id} hue={f.hue} />
                <div>
                  <b>{f.full}</b>
                  <span>
                    Fragenkomplex {f.nr} · {f.lf}
                    {f.data && ` · ${f.data.lessons.length} Lektionen · ${Math.round(p * 100)} % erledigt`}
                  </span>
                </div>
              </div>
              {f.data ? (
                <>
                  <LessonList
                    fk={f.id}
                    lessons={f.data.lessons}
                    current={next?.fk.id === f.id ? next.lesson.id : undefined}
                    progress={(l) => lessonProgress(data, f.id, l)}
                  />
                  <div className="row">
                    <Link className="btn sec sm" to={`/lernen/${f.id}`}>
                      Übersicht, Üben, Prüfung
                    </Link>
                  </div>
                </>
              ) : (
                <p className="muted">
                  Inhalte werden gerade erstellt. In deinem Lernplan ab {formatShort(plan.spans[f.id]?.from ?? today())}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
