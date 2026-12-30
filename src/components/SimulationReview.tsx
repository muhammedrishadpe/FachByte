// Eine Teilaufgabe nach der Abgabe: eigene Antwort, Musterlösung und Punkteraster (zum Bewerten oder nur zum Lesen)
import { Link } from 'react-router';
import type { Criterion, SimPart } from '@/content/types';
import { checkResult, isAnswered, partMax, pointsOf } from '@/lib/simulation';
import { setMark, type Attempt } from '@/state/attempt';
import { Html } from './Html';

interface Props {
  id: string;
  part: SimPart;
  attempt: Attempt;
}

export function SimulationReview({ id, part, attempt }: Props) {
  const answer = attempt.answers[id];
  const marks = attempt.marks[id];
  const editable = attempt.phase === 'mark';
  const right = checkResult(part, answer);
  return (
    <div className="sim-part">
      <div className="sim-q">
        <b>{id})</b>
        <Html as="div" html={part.q} />
        <span className="sim-pts">
          {pointsOf(marks)} / {partMax(part)} P.
        </span>
      </div>
      <div className="sim-own">
        <b>Deine Antwort</b>
        {isAnswered(answer) ? (
          <>
            {answer.text.trim() && (
              <p className="sim-text" translate="no">
                {answer.text}
              </p>
            )}
            {answer.value.trim() && (
              <p>
                Ergebnis: {answer.value} {part.num?.unit}{' '}
                {right !== null && <b className={right ? 'sim-ok' : 'sim-no'}>{right ? 'richtig' : 'stimmt nicht'}</b>}
              </p>
            )}
          </>
        ) : (
          <p className="muted">
            Keine Eingabe.{editable && ' Hast du auf Papier geschrieben? Dann vergib unten deine Punkte.'}
          </p>
        )}
      </div>
      <div className="model">
        <b>Musterlösung</b>
        <Html as="div" className="body" html={part.solution} />
      </div>
      <ul className="sim-marks">
        {part.marks.map((c, i) => (
          <li key={i}>
            <span id={`m-${id}-${i}`}>{c.t}</span>
            {editable ? (
              <MarkButtons id={id} index={i} criterion={c} value={marks[i]} />
            ) : (
              <span className="sim-pts">
                {marks[i] ?? 0} / {c.p * (c.n ?? 1)}
              </span>
            )}
          </li>
        ))}
      </ul>
      {!editable && pointsOf(marks) < partMax(part) && (
        <p>
          <Link to={`/lernen/${part.lesson.replace(':', '/')}`}>Thema wiederholen</Link>
        </p>
      )}
    </div>
  );
}

interface MarkProps {
  id: string;
  index: number;
  criterion: Criterion;
  value: number | null;
}

/** Punkte für eine Zeile: 0 bis zur Höchstzahl. Eigene Radio-Felder, damit Tastatur und Screenreader funktionieren. */
function MarkButtons({ id, index, criterion: c, value }: MarkProps) {
  return (
    <span className="sim-seg" role="radiogroup" aria-labelledby={`m-${id}-${index}`}>
      {Array.from({ length: (c.n ?? 1) + 1 }, (_, k) => k * c.p).map((points) => (
        <label key={points}>
          <input
            type="radio"
            name={`${id}-${index}`}
            checked={value === points}
            onChange={() => setMark(id, index, points)}
          />
          <span>
            {points}
            <span className="sr-only"> Punkte</span>
          </span>
        </label>
      ))}
    </span>
  );
}
