// Laufende Übung: eine Aufgabe oder Karteikarte nach der anderen, am Ende die Auswertung
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { Bar } from '@/components/Bar';
import { Html } from '@/components/Html';
import { LaterButton } from '@/components/LaterButton';
import { QuestionCard } from '@/components/QuestionCard';
import { RecapPoints } from '@/components/RecapPoints';
import { ScorePanel } from '@/components/ScorePanel';
import { getFk, readyFks } from '@/content/catalog';
import { recapOf } from '@/content/recap';
import { earnedPoints, totalPoints } from '@/lib/points';
import type { Grade } from '@/lib/srs';
import { answerQuestion, markRevised, rateFlashcard } from '@/state/actions';
import { isLater, lessonKeyOf, lessonOfItem, type StudyItem } from '@/state/selectors';
import { startRetry, useSession } from '@/state/session';
import { useData } from '@/state/store';

const RATINGS: { g: Grade; label: string }[] = [
  { g: 1, label: 'Nochmal' },
  { g: 2, label: 'Schwer' },
  { g: 3, label: 'Gut' },
  { g: 4, label: 'Leicht' },
];

// immer den aktuellen Stand lesen, damit schnelle Klicks nichts verlieren
const current = () => useSession.getState().session!;
const finish = () => useSession.setState({ session: { ...current(), finished: true } });
const advance = () => {
  const s = current();
  const next = s.index + 1;
  if (s.mode === 'weekly')
    useSession.setState({ session: { ...s, index: next, recap: lessonKeyOf(s.items[s.index]) } });
  else if (next < s.items.length) useSession.setState({ session: { ...s, index: next } });
  else finish();
};
const closeRecap = () => {
  const s = current();
  useSession.setState({ session: { ...s, recap: null, finished: s.index >= s.items.length } });
};

export function SessionPage() {
  const session = useSession((s) => s.session);
  const data = useData();
  const stage = useRef<HTMLDivElement>(null);
  // Zurück auf der Seite: eine schon beantwortete Aufgabe nicht noch einmal stellen
  useEffect(() => {
    const s = useSession.getState().session;
    if (s && !s.finished && !s.recap && s.answeredKey && s.items[s.index]?.key === s.answeredKey) advance();
  }, []);
  if (!session) return <Navigate to="/ueben" replace />;
  const { mode, title, items, index, answered, correct, xp, points, missed, lessons, recap, finished, answeredKey } =
    session;
  const max = totalPoints(items);

  const record = (item: StudyItem, ok: boolean, gained: number) => {
    const s = current();
    useSession.setState({
      session: {
        ...s,
        answeredKey: item.key,
        answered: s.answered + 1,
        correct: s.correct + (ok ? 1 : 0),
        xp: s.xp + gained,
        points: s.points + earnedPoints(item, ok),
        missed: ok ? s.missed : [...s.missed, item],
      },
    });
  };
  /** Vorgemerkte Aufgabe ohne Antwort auslassen. Sie zählt in dieser Übung nicht mit. */
  const skip = () => {
    const s = current();
    const rest = s.items.filter((_, i) => i !== s.index);
    // am Wiederholungstag kommt der Schnelldurchgang der Lektion trotzdem
    const next = s.mode === 'weekly' ? lessonKeyOf(s.items[s.index]) : null;
    useSession.setState({
      session: { ...s, items: rest, recap: next, finished: !next && s.index >= rest.length },
    });
    stage.current?.focus({ preventScroll: true });
  };

  if (finished)
    return (
      <section className="band sess">
        {/* Am Wiederholungstag kann man jederzeit pausieren, „fertig“ wäre dann falsch */}
        <h1>{mode === 'weekly' || mode === 'retry' ? 'Auswertung' : `${title}: fertig`}</h1>
        <div className="score">
          <div className="big">
            {correct} / {answered}
          </div>
          <div className="cap">
            {items[0]?.kind === 'c' ? 'gewusst' : 'richtig'} · {points} von {max} Punkten · +{xp} XP
          </div>
        </div>
        {mode === 'weekly' && <MissedLessons items={missed} />}
        <div className="row">
          {mode === 'weekly' && missed.length > 0 && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                startRetry(missed);
              }}
            >
              {missed.length === 1 ? 'Den Fehler noch einmal üben' : `${missed.length} Fehler noch einmal üben`}
            </button>
          )}
          <Link
            className={`btn ${mode === 'weekly' && missed.length ? 'sec' : ''}`}
            to={mode === 'weekly' ? '/wiederholungstag' : '/ueben'}
          >
            {mode === 'weekly' ? 'Zum Wiederholungstag' : 'Weiter üben'}
          </Link>
          <Link className="btn sec" to="/">
            Zur Startseite
          </Link>
        </div>
      </section>
    );

  const item = items[index];
  const lessonNr = lessons.indexOf(recap ?? (item ? lessonKeyOf(item) : '')) + 1;
  return (
    <section className="band sess">
      <div className="sbar">
        <b>{title}</b>
        <span>{lessons.length ? `Lektion ${lessonNr} von ${lessons.length}` : `${index + 1} von ${items.length}`}</span>
        <button type="button" className="btn sec sm" onClick={finish}>
          Beenden
        </button>
      </div>
      <Bar
        value={lessons.length ? (lessonNr - (recap ? 0.5 : 1)) / lessons.length : index / items.length}
        label="Fortschritt der Übung"
      />
      <div className={`sess-grid ${recap ? 'solo' : ''}`}>
        <div className="stage" ref={stage} tabIndex={-1}>
          {recap ? (
            <Recap key={recap} lessonKey={recap} last={index >= items.length} onNext={closeRecap} />
          ) : (
            <>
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
                  nextLabel={
                    mode === 'weekly' ? 'Zum Schnelldurchgang' : index + 1 === items.length ? 'Auswertung' : 'Nächste'
                  }
                  onAnswer={(ok, gained) => record(item, ok, gained)}
                  onNext={advance}
                />
              )}
            </>
          )}
        </div>
        {!recap && (
          <ScorePanel
            earned={points}
            max={max}
            answered={answered}
            answeredMax={totalPoints(items.slice(0, answered))}
            total={items.length}
          />
        )}
      </div>
    </section>
  );
}

/**
 * Schnelldurchgang durch alle Themen einer Lektion: erst selbst überlegen, dann aufdecken.
 * Als wiederholt zählt die Lektion, sobald alle Themen aufgedeckt sind.
 */
function Recap({ lessonKey, last, onNext }: { lessonKey: string; last: boolean; onNext(): void }) {
  const [fkId, lessonId] = lessonKey.split(':');
  const fk = getFk(fkId)!;
  const lesson = fk.data!.lessons.find((l) => l.id === lessonId)!;
  const recap = recapOf(lessonKey);
  const [open, setOpen] = useState(0);
  const done = open >= lesson.sections.length;
  const heading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = (open ? next : heading).current;
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: 'nearest' });
  }, [open]);
  const reveal = (n: number) => {
    setOpen(n);
    if (n >= lesson.sections.length) markRevised(lessonKey);
  };
  return (
    <div className="recap">
      <p className="meta">
        {fk.nr} {fk.title}
      </p>
      <h2 ref={heading} tabIndex={-1}>
        {lesson.title}
      </h2>
      <p className="muted">Schnelldurchgang: Überlege kurz, was du zum Thema noch weißt. Dann decke es auf.</p>
      <ol className="topics" aria-live="polite">
        {lesson.sections.map((s, i) => (
          <li key={s.h} className={i < open ? 'open' : i === open ? 'next' : ''}>
            <h3>
              {i + 1}. {s.h}
            </h3>
            {i < open && <RecapPoints points={recap[i]} />}
            {i === open && (
              <button ref={next} type="button" className="btn sm" onClick={() => reveal(i + 1)}>
                Aufdecken
              </button>
            )}
          </li>
        ))}
      </ol>
      <div className="row">
        {done ? (
          <button ref={next} type="button" className="btn" onClick={onNext}>
            {last ? 'Auswertung' : 'Nächste Lektion'}
          </button>
        ) : (
          <button type="button" className="btn sec" onClick={() => reveal(lesson.sections.length)}>
            Alle Themen aufdecken
          </button>
        )}
      </div>
    </div>
  );
}

/** Nach dem Wiederholungstag: Welche Lektionen sitzen noch nicht? */
function MissedLessons({ items }: { items: StudyItem[] }) {
  const lessons = readyFks().flatMap((fk) =>
    fk.data.lessons
      .filter((l) => items.some((i) => i.fk === fk.id && lessonOfItem(fk.id, i.id) === l.id))
      .map((lesson) => ({ fk, lesson })),
  );
  if (!lessons.length) return null;
  return (
    <div className="missed">
      <h2>Diese Lektionen noch einmal ansehen</h2>
      <ul>
        {lessons.map(({ fk, lesson }) => (
          <li key={`${fk.id}:${lesson.id}`}>
            <Link className="inline-link" to={`/lernen/${fk.id}/${lesson.id}`}>
              {fk.nr} {lesson.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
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
  nextLabel,
  onAnswer,
  onNext,
}: {
  item: Extract<StudyItem, { kind: 'q' }>;
  nextLabel: string;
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
            {nextLabel}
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
