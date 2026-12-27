// Laufende Übung: eine Aufgabe oder Karteikarte nach der anderen, am Ende die Auswertung
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { AskAi } from '@/components/AskAi';
import { Bar } from '@/components/Bar';
import { Html } from '@/components/Html';
import { LaterButton } from '@/components/LaterButton';
import { QuestionCard } from '@/components/QuestionCard';
import { ScorePanel } from '@/components/ScorePanel';
import { getFk } from '@/content/catalog';
import { cardTopic } from '@/lib/askAi';
import { earnedPoints, totalPoints } from '@/lib/points';
import type { Grade } from '@/lib/srs';
import { answerQuestion, rateFlashcard } from '@/state/actions';
import { isLater, type StudyItem } from '@/state/selectors';
import { useSession } from '@/state/session';
import { useData } from '@/state/store';

const RATINGS: { g: Grade; label: string }[] = [
  { g: 1, label: 'Nochmal' },
  { g: 2, label: 'Schwer' },
  { g: 3, label: 'Gut' },
  { g: 4, label: 'Leicht' },
];

export function SessionPage() {
  const session = useSession((s) => s.session);
  const [finished, setFinished] = useState(false);
  /** zuletzt beantwortete Aufgabe: Sie lässt sich nicht mehr überspringen */
  const [answeredKey, setAnsweredKey] = useState('');
  const data = useData();
  const stage = useRef<HTMLDivElement>(null);
  if (!session) return <Navigate to="/ueben" replace />;
  const { title, items, index, answered, correct, xp, points } = session;
  const max = totalPoints(items);

  // immer den aktuellen Stand lesen, damit schnelle Klicks nichts verlieren
  const current = () => useSession.getState().session!;
  const record = (item: StudyItem, ok: boolean, gained: number) => {
    const s = current();
    setAnsweredKey(item.key);
    useSession.setState({
      session: {
        ...s,
        answered: s.answered + 1,
        correct: s.correct + (ok ? 1 : 0),
        xp: s.xp + gained,
        points: s.points + earnedPoints(item, ok),
      },
    });
  };
  const advance = () => {
    const s = current();
    if (s.index + 1 < s.items.length) useSession.setState({ session: { ...s, index: s.index + 1 } });
    else setFinished(true);
  };

  /** Vorgemerkte Aufgabe ohne Antwort auslassen. Sie zählt in dieser Übung nicht mit. */
  const skip = () => {
    const s = current();
    const rest = s.items.filter((_, i) => i !== s.index);
    if (s.index >= rest.length) setFinished(true);
    useSession.setState({ session: { ...s, items: rest } });
    stage.current?.focus({ preventScroll: true });
  };

  if (finished)
    return (
      <section className="band sess">
        <h1>{title}: fertig</h1>
        <div className="score">
          <div className="big">
            {correct} / {answered}
          </div>
          <div className="cap">
            {items[0]?.kind === 'c' ? 'gewusst' : 'richtig'} · {points} von {max} Punkten · +{xp} XP
          </div>
        </div>
        <div className="row">
          <Link className="btn" to="/ueben" onClick={() => useSession.setState({ session: null })}>
            Weiter üben
          </Link>
          <Link className="btn sec" to="/" onClick={() => useSession.setState({ session: null })}>
            Zur Startseite
          </Link>
        </div>
      </section>
    );

  const item = items[index];
  return (
    <section className="band sess">
      <div className="sbar">
        <b>{title}</b>
        <span>
          {index + 1} von {items.length}
        </span>
        <button type="button" className="btn sec sm" onClick={() => setFinished(true)}>
          Beenden
        </button>
      </div>
      <Bar value={index / items.length} label="Fortschritt der Übung" />
      <div className="sess-grid">
        <div className="stage" ref={stage} tabIndex={-1}>
          <div className="stage-head">
            <Meta item={item} />
            <LaterButton id={item.key} />
            {isLater(data, item.key) && answeredKey !== item.key && (
              <button type="button" className="later-btn" onClick={skip}>
                Überspringen
              </button>
            )}
          </div>
          {item.kind === 'c' ? (
            <Flashcard
              key={item.key}
              item={item}
              onRate={(g) => {
                record(item, g > 1, rateFlashcard(item.key, g));
                advance();
              }}
            />
          ) : (
            <QuestionStep
              key={item.key}
              item={item}
              last={index + 1 === items.length}
              onAnswer={(ok, gained) => record(item, ok, gained)}
              onNext={advance}
            />
          )}
        </div>
        <ScorePanel
          earned={points}
          max={max}
          answered={answered}
          answeredMax={totalPoints(items.slice(0, answered))}
          total={items.length}
        />
      </div>
    </section>
  );
}

function Meta({ item }: { item: StudyItem }) {
  const f = getFk(item.fk)!;
  return (
    <p className="meta">
      {f.nr}.{item.tk} · {f.data?.tks[item.tk]}
    </p>
  );
}

function QuestionStep({
  item,
  last,
  onAnswer,
  onNext,
}: {
  item: Extract<StudyItem, { kind: 'q' }>;
  last: boolean;
  onAnswer(ok: boolean, xp: number): void;
  onNext(): void;
}) {
  const [done, setDone] = useState(false);
  const nextBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (done) nextBtn.current?.focus();
  }, [done]);
  return (
    <>
      <QuestionCard
        question={item}
        level={item.lv}
        onDone={(ok) => {
          onAnswer(ok, answerQuestion(item.key, ok, item.lv, item.type === 'num'));
          setDone(true);
        }}
      />
      {done && (
        <div className="row">
          <button ref={nextBtn} type="button" className="btn" onClick={onNext}>
            {last ? 'Auswertung' : 'Nächste'}
          </button>
        </div>
      )}
    </>
  );
}

function Flashcard({ item, onRate }: { item: Extract<StudyItem, { kind: 'c' }>; onRate(g: Grade): void }) {
  const [shown, setShown] = useState(false);
  const good = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (shown) good.current?.focus();
  }, [shown]);
  return (
    <>
      <div className="card">
        <Html as="p" className="front" html={item.f} />
        {shown && (
          <div className="back">
            <Html as="p" html={item.b} />
          </div>
        )}
      </div>
      {shown && <AskAi topic={cardTopic(item.f, item.b)} />}
      {!shown ? (
        <div className="row">
          <button type="button" className="btn" onClick={() => setShown(true)}>
            Antwort zeigen
          </button>
        </div>
      ) : (
        <div className="rate">
          <p className="muted">Wie gut wusstest du es?</p>
          <div className="row">
            {RATINGS.map((r) => (
              <button
                key={r.g}
                ref={r.g === 3 ? good : undefined}
                type="button"
                className={`btn ${r.g === 1 ? 'warnb' : 'sec'}`}
                onClick={() => onRate(r.g)}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
