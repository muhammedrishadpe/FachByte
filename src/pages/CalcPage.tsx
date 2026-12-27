// Rechnen: alle Rechenarten der AP1 mit Anleitung von 0 bis Z und Übung mit immer neuen Zahlen.
import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { AskAi } from '@/components/AskAi';
import { Html } from '@/components/Html';
import { LaterButton } from '@/components/LaterButton';
import { CALC, getCalc, type CalcKind, type CalcTask } from '@/content/calc';
import { calcTopic } from '@/lib/askAi';
import { parseNumber, formatNumber } from '@/lib/numbers';
import { weightedScore } from '@/lib/progress';
import { answerCalc } from '@/state/actions';
import { laterCalcKey } from '@/state/selectors';
import { useData } from '@/state/store';

export function CalcListPage() {
  const data = useData();
  return (
    <section className="band">
      <h1>Rechnen</h1>
      <p className="lead">
        Alle Arten von Rechenaufgaben, die in der AP1 vorkommen. Jede mit Anleitung von 0 bis Z und Übungen mit immer
        neuen Zahlen und Lösungsweg.
      </p>
      <div className="calc-list">
        {CALC.map((c, i) => {
          const h = data.answers[`calc:${c.id}`];
          const score = weightedScore(h);
          return (
            <Link key={c.id} className="calc-item" to={`/rechnen/${c.id}`}>
              <span className="nr">{String(i + 1).padStart(2, '0')}</span>
              <span className="ci-main">
                <b>{c.title}</b>
                <span className="muted">{c.short}</span>
              </span>
              <span className="ci-meta">
                <span className="pill">{c.fk}</span>
                <span className={`cst ${score === null ? 'cst-new' : score >= 0.8 ? 'cst-ok' : 'cst-run'}`}>
                  {score === null ? 'neu' : score >= 0.8 ? 'sicher' : 'üben'}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function CalcDetailPage() {
  const { id = '' } = useParams();
  const kind = getCalc(id);
  if (!kind) return <Navigate to="/rechnen" replace />;
  return <CalcDetail key={kind.id} kind={kind} />;
}

function CalcDetail({ kind }: { kind: CalcKind }) {
  const index = CALC.indexOf(kind);
  const next = CALC[index + 1];
  return (
    <section className="band lesson">
      <Link className="back" to="/rechnen">
        ← Alle Rechenarten
      </Link>
      <span className="nr">
        Rechenart {index + 1} von {CALC.length} · {kind.fk}
      </span>
      <h1>{kind.title}</h1>
      <LaterButton id={laterCalcKey(kind.id)} />
      <article className="lsec">
        <h2>So rechnest du</h2>
        <Html as="div" className="body" html={kind.guide} />
        <AskAi topic={calcTopic(kind.title)} />
        {kind.lesson && (
          <p>
            <Link className="inline-link" to={kind.lesson}>
              Zur passenden Lektion
            </Link>
          </p>
        )}
      </article>
      <article className="lsec">
        <h2>Üben mit neuen Zahlen</h2>
        <Trainer kind={kind} />
      </article>
      {next && (
        <div className="row">
          <Link className="btn sec" to={`/rechnen/${next.id}`}>
            Nächste Rechenart: {next.title}
          </Link>
        </div>
      )}
    </section>
  );
}

/** Eine Aufgabe nach der anderen. Bei Fehler einmal neu versuchen, dann Lösungsweg. */
function Trainer({ kind }: { kind: CalcKind }) {
  const [n, setN] = useState(0);
  // n wechselt bei „Neue Aufgabe“ und erzeugt so neue Zahlen
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const task = useMemo<CalcTask>(() => kind.make(), [kind, n]);
  const [text, setText] = useState('');
  const [state, setState] = useState<'open' | 'retry' | 'right' | 'wrong'>('open');
  const [tries, setTries] = useState(0);
  const [warn, setWarn] = useState(false);
  const [streak, setStreak] = useState(0);

  const check = () => {
    const value = parseNumber(text);
    if (value === null) return setWarn(true);
    setWarn(false);
    const ok = Math.abs(value - task.answer) <= Math.max(task.tol, 1e-9);
    if (!ok && tries === 0) {
      setTries(1);
      return setState('retry');
    }
    setState(ok ? 'right' : 'wrong');
    setStreak((s) => (ok ? s + 1 : 0));
    answerCalc(kind.id, ok);
  };
  const newTask = () => {
    setN((x) => x + 1);
    setText('');
    setTries(0);
    setState('open');
    setWarn(false);
  };
  const done = state === 'right' || state === 'wrong';

  return (
    <div className="q calc-q">
      <span className="tag">Aufgabe {n + 1}</span>
      <Html as="div" className="qt" html={task.q} />
      <div className="numrow">
        <input
          className="num"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          aria-label="Deine Antwort"
          value={text}
          disabled={done}
          onChange={(e) => {
            setText(e.target.value);
          }}
          onKeyDown={(e) => e.key === 'Enter' && !done && check()}
        />
        {task.unit && <span className="unit">{task.unit}</span>}
      </div>
      <p className="hint">Komma oder Punkt als Dezimalzeichen ist beides möglich.</p>
      {!done && (
        <div className="row">
          <button type="button" className="btn" onClick={check}>
            Prüfen
          </button>
        </div>
      )}
      <div aria-live="polite">
        {warn && <p className="warn">Bitte eine Zahl eingeben.</p>}
        {state === 'retry' && (
          <div className="res no retry">
            <p>
              <b>Noch nicht richtig.</b> Schau dir die Anleitung oben noch einmal an, prüfe die Einheiten und rechne
              neu.
            </p>
          </div>
        )}
        {done && (
          <div className={`res ${state === 'right' ? 'ok' : 'no'}`}>
            <p>
              <b>{state === 'right' ? 'Richtig.' : 'Nicht ganz.'}</b> Lösung:{' '}
              <b>
                {formatNumber(task.answer, 4)} {task.unit}
              </b>
              {state === 'right' && streak > 1 && <> · {streak} richtig in Folge</>}
            </p>
            <p className="steps-h">Lösungsweg:</p>
            <ol className="calc-steps">
              {task.steps.map((s, i) => (
                <li key={i}>
                  <Html html={s} />
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      {done && <AskAi topic={calcTopic(kind.title, task)} />}
      {done && (
        <div className="row">
          <button type="button" className="btn" onClick={newTask}>
            Neue Aufgabe
          </button>
        </div>
      )}
    </div>
  );
}
