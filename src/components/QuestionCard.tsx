// Eine Aufgabe beantworten: Single Choice, Multiple Choice, Rechenaufgabe, Zuordnung oder Reihenfolge.
// Im Übungsmodus gibt es sofort Rückmeldung mit Erklärung, im Prüfungsmodus erst bei der Auswertung.
// Mit `retry` (Kontrollfragen in Lektionen) gibt es nach einer falschen Antwort einen zweiten Versuch:
// erst nochmal lesen und neu antworten, die Lösung erscheint erst nach dem zweiten Fehlversuch.
import { useMemo, useState } from 'react';
import type { Question } from '@/content/types';
import { questionTopic } from '@/lib/askAi';
import { grade, solutionText, type Answer } from '@/lib/grading';
import { shuffle } from '@/lib/random';
import { AskAi } from './AskAi';
import { Html } from './Html';

const LEVELS: Record<number, string> = { 1: 'Grundlagen', 2: 'Anwendung', 3: 'Prüfungsniveau' };

interface Props {
  question: Question;
  level?: number;
  exam?: boolean;
  /** zweiter Versuch nach einer falschen Antwort, bevor die Lösung gezeigt wird */
  retry?: boolean;
  onDone(ok: boolean): void;
}

function emptyAnswer(q: Question): Answer {
  switch (q.type) {
    case 'mc':
      return { type: 'mc', choice: null };
    case 'multi':
      return { type: 'multi', choices: [] };
    case 'num':
      return { type: 'num', text: '' };
    case 'match':
      return { type: 'match', picks: q.pairs.map(() => null) };
    case 'order': {
      const ids = q.items.map((_, i) => i);
      let order = shuffle(ids);
      // nie schon richtig sortiert anzeigen
      if (order.every((v, i) => v === i)) order = [...ids].reverse();
      return { type: 'order', order };
    }
  }
}

export function QuestionCard({ question: q, level, exam, retry, onDone }: Props) {
  const [answer, setAnswer] = useState<Answer>(() => emptyAnswer(q));
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [warn, setWarn] = useState(false);
  /** erster Versuch war falsch, zweiter Versuch steht noch aus */
  const [secondTry, setSecondTry] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const locked = result !== null || secondTry;
  // Reihenfolge der Antworten pro Versuch neu mischen
  const optionOrder = useMemo(
    () => ('options' in q ? shuffle(q.options.map((_, i) => i)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, attempt],
  );
  const rightOrder = useMemo(
    () => (q.type === 'match' ? shuffle(q.pairs.map((_, i) => i)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, attempt],
  );

  const check = () => {
    const r = grade(q, answer);
    if (r === 'empty') return setWarn(true);
    setWarn(false);
    if (r === 'wrong' && retry && attempt === 0) return setSecondTry(true);
    setResult(r);
    onDone(r === 'right');
  };

  const tryAgain = () => {
    setSecondTry(false);
    setAttempt((a) => a + 1);
    setAnswer(emptyAnswer(q));
  };

  const optionClass = (i: number, on: boolean) => {
    if (secondTry) return on ? 'opt wrong' : 'opt';
    if (!locked || exam || (q.type !== 'mc' && q.type !== 'multi')) return 'opt';
    const right = q.type === 'mc' ? [q.answer] : q.answer;
    return right.includes(i) ? 'opt right' : on ? 'opt wrong' : 'opt';
  };

  return (
    <div className="q">
      {level && <span className="tag">{LEVELS[level]}</span>}
      <Html as="div" className="qt" html={q.q} />

      {(q.type === 'mc' || q.type === 'multi') && (
        <div className="opts" role={q.type === 'mc' ? 'radiogroup' : 'group'}>
          {optionOrder.map((i) => {
            const on =
              answer.type === 'mc' ? answer.choice === i : answer.type === 'multi' && answer.choices.includes(i);
            return (
              <button
                key={i}
                type="button"
                className={optionClass(i, on)}
                role={q.type === 'mc' ? 'radio' : 'checkbox'}
                aria-checked={on}
                disabled={locked}
                onClick={() =>
                  setAnswer((a) =>
                    a.type === 'mc'
                      ? { ...a, choice: i }
                      : a.type === 'multi'
                        ? { ...a, choices: on ? a.choices.filter((x) => x !== i) : [...a.choices, i] }
                        : a,
                  )
                }
              >
                <span className="box" />
                <Html html={q.options[i]} />
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'num' && answer.type === 'num' && (
        <>
          <div className="numrow">
            <input
              className="num"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              aria-label="Deine Antwort"
              value={answer.text}
              disabled={locked}
              onChange={(e) => setAnswer({ type: 'num', text: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && !locked && check()}
            />
            {q.unit && <span className="unit">{q.unit}</span>}
          </div>
          <p className="hint">Komma oder Punkt als Dezimalzeichen ist beides möglich.</p>
        </>
      )}

      {q.type === 'match' && answer.type === 'match' && (
        <div className="match">
          {q.pairs.map(([left], i) => (
            <label className="mrow" key={i}>
              <Html html={left} />
              <select
                value={answer.picks[i] ?? ''}
                disabled={locked}
                onChange={(e) => {
                  const picks = [...answer.picks];
                  picks[i] = e.target.value === '' ? null : Number(e.target.value);
                  setAnswer({ type: 'match', picks });
                }}
              >
                <option value="">bitte wählen</option>
                {rightOrder.map((k) => (
                  <option key={k} value={k}>
                    {q.pairs[k][1]}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}

      {q.type === 'order' && answer.type === 'order' && (
        <ol className="order">
          {answer.order.map((k, pos) => (
            <li key={k} data-k={k}>
              <Html html={q.items[k]} />
              <span className="mv">
                <button
                  type="button"
                  className="ib"
                  aria-label="nach oben"
                  disabled={locked || pos === 0}
                  onClick={() => setAnswer(move(answer.order, pos, -1))}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="ib"
                  aria-label="nach unten"
                  disabled={locked || pos === answer.order.length - 1}
                  onClick={() => setAnswer(move(answer.order, pos, 1))}
                >
                  ↓
                </button>
              </span>
            </li>
          ))}
        </ol>
      )}

      {!locked && (
        <div className="row">
          <button type="button" className="btn" onClick={check}>
            {exam ? 'Antwort speichern' : 'Prüfen'}
          </button>
        </div>
      )}
      <div aria-live="polite">
        {warn && <p className="warn">Bitte zuerst eine Antwort geben.</p>}
        {secondTry && (
          <div className="res no retry">
            <p>
              <b>Noch nicht richtig.</b> Lies den Abschnitt oben noch einmal in Ruhe und versuche es dann erneut.
            </p>
            <div className="row">
              <button type="button" className="btn" onClick={tryAgain}>
                Nochmal versuchen
              </button>
            </div>
          </div>
        )}
        {result !== null && !exam && (
          <div className={`res ${result === 'right' ? 'ok' : 'no'}`}>
            {result === 'right' ? (
              <>
                <b>Richtig.</b> <Html html={q.explain} />
              </>
            ) : (
              <>
                <b>Nicht ganz.</b> Richtige Antwort: <Html html={solutionText(q)} />
                <br />
                <Html html={q.explain} />
              </>
            )}
          </div>
        )}
      </div>
      {result !== null && !exam && <AskAi topic={questionTopic(q)} />}
    </div>
  );
}

function move(order: number[], pos: number, dir: -1 | 1): Answer {
  const next = [...order];
  [next[pos], next[pos + dir]] = [next[pos + dir], next[pos]];
  return { type: 'order', order: next };
}
