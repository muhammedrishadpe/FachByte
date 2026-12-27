// Eine Lektion: Abschnitte nacheinander. Jeder Abschnitt endet mit einer Kontrollfrage,
// danach wird der nächste freigeschaltet (aktives Abrufen statt nur Lesen).
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { AskAi } from '@/components/AskAi';
import { Bits } from '@/components/Bits';
import { Html } from '@/components/Html';
import { LaterButton } from '@/components/LaterButton';
import { LessonBody } from '@/components/LessonBody';
import { QuestionCard } from '@/components/QuestionCard';
import { getFk, type Fragenkomplex } from '@/content/catalog';
import type { FkContent, Lesson } from '@/content/types';
import { sectionId } from '@/chat/sections';
import { sectionTopic } from '@/lib/askAi';
import { plainText } from '@/lib/text';
import { answerSectionCheck, completeLesson, unlockSection } from '@/state/actions';
import { laterLessonKey, lessonProgress } from '@/state/selectors';
import { useData, useStore } from '@/state/store';
import { useStartPractice } from './HomePage';

export function LessonPage() {
  const { fk = '', lesson = '' } = useParams();
  const f = getFk(fk);
  const l = f?.data?.lessons.find((x) => x.id === lesson);
  if (!f?.data || !l) return <Navigate to={f?.data ? `/lernen/${fk}` : '/lernen'} replace />;
  return <LessonView key={`${fk}/${lesson}`} f={f as Fragenkomplex & { data: FkContent }} l={l} />;
}

function LessonView({ f, l }: { f: Fragenkomplex & { data: FkContent }; l: Lesson }) {
  const data = useData();
  const progress = lessonProgress(data, f.id, l.id);
  const n = l.sections.length;
  // Abschnitte ohne Kontrollfrage werden direkt mit freigeschaltet
  let open = progress.done ? n : Math.min(progress.sec, n);
  while (open < n && !l.sections[open].check) open++;
  const [answered, setAnswered] = useState<Record<number, boolean>>({});
  const scrollTo = useRef<number | null>(null);
  const index = f.data.lessons.indexOf(l);
  const next = f.data.lessons[index + 1];
  const showFinish = open >= n || answered[n - 1];

  useEffect(() => {
    if (scrollTo.current === null) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(`sec${scrollTo.current}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    scrollTo.current = null;
  }, [open]);

  const onCheck = (i: number, ok: boolean) => {
    const repeat = i < open && !answered[i] ? true : false;
    answerSectionCheck(ok, repeat);
    if (!repeat) setAnswered((a) => ({ ...a, [i]: true }));
  };
  const goNext = (i: number) => {
    scrollTo.current = i + 1;
    unlockSection(f.id, l.id, i + 1);
  };

  return (
    <section className="band lesson" style={{ '--h': f.hue } as React.CSSProperties}>
      <Link className="back" to={`/lernen/${f.id}`}>
        ← {f.nr} {f.title}
      </Link>
      <span className="nr">
        Lektion {index + 1} von {f.data.lessons.length} · Themenkreis {l.tk}
      </span>
      <h1>{l.title}</h1>
      <Html as="p" className="lead" html={l.goal} />
      <LaterButton id={laterLessonKey(f.id, l.id)} />
      <div className="lgrid">
        <nav className="toc" aria-label="Abschnitte">
          {l.sections.map((s, i) => (
            <a
              key={i}
              href={`#sec${i}`}
              className={i <= open ? '' : 'lock'}
              aria-disabled={i > open}
              onClick={(e) => {
                e.preventDefault();
                if (i <= open) document.getElementById(`sec${i}`)?.scrollIntoView();
              }}
            >
              {i + 1}. {s.h}
            </a>
          ))}
        </nav>
        <div className="secs">
          {l.sections.slice(0, Math.min(open + 1, n)).map((s, i) => {
            const live = i === open || answered[i];
            return (
              <article key={i} className="lsec" id={`sec${i}`}>
                <h2>
                  {i + 1}. {s.h}
                </h2>
                <LessonBody html={s.body} />
                <AskAi topic={sectionTopic(l.title, plainText(s.h), sectionId(f.id, l.id, i))} />
                {s.check &&
                  (live ? (
                    <div className="check">
                      <h3>Kontrollfrage</h3>
                      <QuestionCard question={s.check} retry onDone={(ok) => onCheck(i, ok)} />
                      {answered[i] && i === open && i + 1 < n && (
                        <div className="row">
                          <button type="button" className="btn" onClick={() => goNext(i)}>
                            Weiter zum nächsten Abschnitt
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <details className="check">
                      <summary>Kontrollfrage nochmal beantworten</summary>
                      <QuestionCard question={s.check} onDone={(ok) => onCheck(i, ok)} />
                    </details>
                  ))}
              </article>
            );
          })}
          {showFinish && <Finish f={f} l={l} done={!!progress.done} next={next} />}
        </div>
      </div>
    </section>
  );
}

function Finish({ f, l, done, next }: { f: Fragenkomplex; l: Lesson; done: boolean; next?: Lesson }) {
  const data = useData();
  // Nur wenn die Lektion gerade eben abgeschlossen wurde, füllt sich ihr Feld sichtbar
  const [wasDone] = useState(done);
  const [model, setModel] = useState(false);
  const startPractice = useStartPractice();
  if (done)
    return (
      <div className="finish">
        <Bits data={data} fk={f} next={next?.id} fresh={wasDone ? undefined : l.id} />
        <p>
          <b>Lektion erledigt.</b> Die Karteikarten dazu sind in deiner Wiederholung.
        </p>
        <div className="row">
          {next ? (
            <Link className="btn" to={`/lernen/${f.id}/${next.id}`}>
              Nächste Lektion: {next.title}
            </Link>
          ) : (
            <Link className="btn" to={`/lernen/${f.id}`}>
              Zur Übersicht
            </Link>
          )}
          <button type="button" className="btn sec" onClick={() => startPractice('lesson', f.id, l.id)}>
            Aufgaben zu dieser Lektion
          </button>
        </div>
        <p className="later-ask">
          Noch unsicher? <LaterButton id={laterLessonKey(f.id, l.id)} />
        </p>
      </div>
    );
  return (
    <div className="finish">
      {l.sum && (
        <div className="sum">
          <h3>Das Wichtigste in Kürze</h3>
          <ul>
            {l.sum.map((x, i) => (
              <Html key={i} as="li" html={x} />
            ))}
          </ul>
        </div>
      )}
      {l.feyn && (
        <div className="feyn">
          <h3>Erkläre es in eigenen Worten</h3>
          <Html as="p" html={l.feyn.q} />
          <textarea
            rows={5}
            aria-label="Deine Erklärung"
            placeholder="Schreibe deine Erklärung so, als würdest du sie einem Kunden oder Mitschüler erklären."
          />
          <p className="hint">
            Wird nicht gespeichert. Es geht ums Formulieren: Was du erklären kannst, hast du verstanden.
          </p>
          {model ? (
            <div className="model">
              <p>
                <b>Musterlösung:</b> <Html html={l.feyn.a} />
              </p>
              <p className="muted">Vergleiche: Hast du die Kernpunkte genannt? Was fehlt dir noch?</p>
            </div>
          ) : (
            <div className="row">
              <button type="button" className="btn sec" onClick={() => setModel(true)}>
                Musterlösung zeigen
              </button>
            </div>
          )}
        </div>
      )}
      <p>Du hast alle Abschnitte bearbeitet.</p>
      <div className="row">
        <button
          type="button"
          className="btn"
          onClick={() => {
            completeLesson(f.id, l.id);
            useStore.getState().toast('Lektion abgeschlossen. Karteikarten sind jetzt in deiner Wiederholung.');
          }}
        >
          Lektion abschließen (+40 XP)
        </button>
      </div>
    </div>
  );
}
