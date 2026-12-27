// Laufende Mini-Prüfung mit Timer. Rückmeldung erst nach der Abgabe, wie in der echten Prüfung.
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { Bar } from '@/components/Bar';
import { LaterButton } from '@/components/LaterButton';
import { Html } from '@/components/Html';
import { QuestionCard } from '@/components/QuestionCard';
import { ScorePanel } from '@/components/ScorePanel';
import { getFk, type Fragenkomplex } from '@/content/catalog';
import type { FkContent } from '@/content/types';
import { today } from '@/lib/dates';
import { EXAM_MINUTES, pickExamQuestions } from '@/lib/exam';
import { solutionText } from '@/lib/grading';
import { earnedPoints, maxPoints, totalPoints } from '@/lib/points';
import { ihkGrade, strengthOf } from '@/lib/progress';
import { saveExamResult } from '@/state/actions';
import { itemsOf } from '@/state/selectors';
import type { ExamResult } from '@/state/types';

type ReadyFk = Fragenkomplex & { data: FkContent };

export function ExamRun() {
  const { fk = '' } = useParams();
  const f = getFk(fk);
  if (!f?.data) return <Navigate to="/pruefung" replace />;
  return <Exam key={fk} f={f as ReadyFk} />;
}

function Exam({ f }: { f: ReadyFk }) {
  const [items] = useState(() => pickExamQuestions(itemsOf(f.id).questions));
  const [end] = useState(() => Date.now() + EXAM_MINUTES * 60_000);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [justAnswered, setJustAnswered] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [now, setNow] = useState(Date.now());
  const saved = useRef(false);
  const name = `Mini-Prüfung ${f.nr}`;

  const finish = () => {
    if (saved.current) return;
    saved.current = true;
    // Punkte nach Schwierigkeit: richtig = volle Punktzahl der Aufgabe
    const pts = items.reduce((sum, q) => sum + earnedPoints(q, !!answers[q.key]), 0);
    const max = totalPoints(items);
    const tk: ExamResult['tk'] = {};
    for (const q of items) {
      const b = (tk[q.tk] ??= { ok: 0, n: 0 });
      b.n++;
      if (answers[q.key]) b.ok++;
    }
    const r: ExamResult = {
      d: today(),
      name,
      fk: f.id,
      pts,
      max,
      pct: Math.round((pts / max) * 100),
      tk,
    };
    saveExamResult(r, answers);
    setResult(r);
    window.scrollTo(0, 0);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Uhr: jede Sekunde, bei 0 automatisch abgeben
  useEffect(() => {
    if (result) return;
    const id = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= end) finishRef.current();
    }, 1000);
    return () => clearInterval(id);
  }, [end, result]);

  if (result) return <ExamResultView f={f} name={name} result={result} items={items} answers={answers} />;

  const item = items[index];
  const left = Math.max(0, end - now);
  const open = items.length - Object.keys(answers).length;
  const goNext = () => {
    setJustAnswered(false);
    const later = items.findIndex((q, i) => i > index && !(q.key in answers));
    const first = items.findIndex((q) => !(q.key in answers));
    if (later >= 0) setIndex(later);
    else if (first >= 0) setIndex(first);
    else finish();
  };

  return (
    <section className="band sess">
      <div className="sbar">
        <b>{name}</b>
        <span>
          Aufgabe {index + 1} von {items.length}
        </span>
        <span className={`clock ${left < 5 * 60_000 ? 'late' : ''}`} role="timer" aria-label="verbleibende Zeit">
          {Math.floor(left / 60_000)}:{String(Math.floor((left % 60_000) / 1000)).padStart(2, '0')}
        </span>
        <button type="button" className="btn sec sm" onClick={() => setConfirm(true)}>
          Abgeben
        </button>
      </div>
      {confirm && (
        <div className="confirm" role="alertdialog" aria-label="Abgabe bestätigen">
          <span>{open ? `${open} Aufgaben sind noch offen. ` : ''}Wirklich abgeben?</span>
          <button type="button" className="btn sm" onClick={finish}>
            Abgeben
          </button>
          <button type="button" className="btn sec sm" onClick={() => setConfirm(false)}>
            Weiter bearbeiten
          </button>
        </div>
      )}
      <Bar value={(items.length - open) / items.length} label="beantwortet" />
      <div className="sess-grid">
        <div className="stage">
          {item.key in answers && !justAnswered ? (
            <>
              <div className="q">
                <Html as="p" className="qt" html={item.q} />
                <p className="muted">Antwort gespeichert. Ergebnis siehst du nach der Abgabe.</p>
              </div>
              <div className="row">
                <button type="button" className="btn" onClick={goNext}>
                  {open ? 'Nächste offene Aufgabe' : 'Abgeben'}
                </button>
              </div>
            </>
          ) : (
            <>
              <QuestionCard
                key={item.key}
                question={item}
                exam
                onDone={(ok) => {
                  setAnswers((a) => ({ ...a, [item.key]: ok }));
                  setJustAnswered(true);
                }}
              />
              {justAnswered && (
                <div className="row">
                  <button type="button" className="btn" onClick={goNext} autoFocus>
                    Weiter
                  </button>
                </div>
              )}
            </>
          )}
        </div>
        <ScorePanel
          earned={null}
          max={totalPoints(items)}
          answered={items.length - open}
          total={items.length}
          note="Deine Punkte siehst du nach der Abgabe, wie in der echten Prüfung."
        />
      </div>
      <div className="jump">
        {items.map((q, i) => (
          <button
            key={q.key}
            type="button"
            className={`${i === index ? 'on' : ''} ${q.key in answers ? 'done' : ''}`}
            aria-label={`Aufgabe ${i + 1}`}
            aria-current={i === index}
            onClick={() => {
              setJustAnswered(false);
              setIndex(i);
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

interface ResultProps {
  f: ReadyFk;
  name: string;
  result: ExamResult;
  items: ReturnType<typeof itemsOf>['questions'];
  answers: Record<string, boolean>;
}

function ExamResultView({ f, name, result, items, answers }: ResultProps) {
  const d = f.data;
  const weak = Object.entries(result.tk)
    .map(([tk, b]) => ({ tk: Number(tk), r: b.ok / b.n }))
    .sort((a, b) => a.r - b.r)
    .filter((x) => x.r < 0.8);
  const barClass = { offen: '', schwach: 'w', mittel: 'm', stark: 'g' } as const;
  return (
    <section className="band sess">
      <h1>{name}: Auswertung</h1>
      <div className="score">
        <div className="big">{result.pct} %</div>
        <div className="cap">
          {result.pts} von {result.max} Punkten · Note nach IHK-Schlüssel: {ihkGrade(result.pct)}
        </div>
      </div>
      <h2>Nach Themenkreis</h2>
      <ul className="tkbars">
        {Object.entries(result.tk).map(([tk, b]) => (
          <li key={tk}>
            <span>
              {f.nr}.{tk} {d.tks[Number(tk)]}
            </span>
            <Bar value={b.ok / b.n} className={barClass[strengthOf(b.ok / b.n)]} label={`Themenkreis ${tk}`} />
            <span>
              {b.ok}/{b.n}
            </span>
          </li>
        ))}
      </ul>
      <h2>Empfehlung</h2>
      {weak.length ? (
        <ul className="recs">
          {weak.map((x) => {
            const lessons = d.lessons.filter((l) => l.tk === x.tk);
            return (
              <li key={x.tk}>
                <b>
                  {f.nr}.{x.tk} {d.tks[x.tk]}
                </b>{' '}
                ({Math.round(x.r * 100)} %): Lektion{lessons.length > 1 ? 'en' : ''}{' '}
                {lessons.map((l, i) => (
                  <span key={l.id}>
                    {i > 0 && ', '}
                    <Link to={`/lernen/${f.id}/${l.id}`}>{l.title}</Link>
                  </span>
                ))}{' '}
                wiederholen, dann „Schwächen trainieren“.
              </li>
            );
          })}
        </ul>
      ) : (
        <p>Alle Themenkreise mindestens 80 %. Halte das Niveau mit den täglichen Wiederholungen.</p>
      )}
      <h2>Alle Aufgaben mit Lösung</h2>
      <ol className="review">
        {items.map((q) => (
          <li key={q.key} className={answers[q.key] ? 'ok' : 'no'}>
            <Html as="p" className="qt" html={q.q} />
            <p>
              <b>{answers[q.key] ? 'Richtig' : q.key in answers ? 'Falsch' : 'Nicht beantwortet'}.</b>{' '}
              {earnedPoints(q, !!answers[q.key])} von {maxPoints(q)} {maxPoints(q) === 1 ? 'Punkt' : 'Punkten'}. Lösung:{' '}
              <Html html={solutionText(q)} />
            </p>
            <Html as="p" className="muted" html={q.explain} />
            <LaterButton id={q.key} />
          </li>
        ))}
      </ol>
      <div className="row">
        <Link className="btn" to="/pruefung">
          Zurück
        </Link>
      </div>
    </section>
  );
}
