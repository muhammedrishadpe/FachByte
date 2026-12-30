// Auswertung der Simulation: Note, Punkte je Aufgabe und Fragenkomplex, passende Lektionen zum Wiederholen
import { Link } from 'react-router';
import { getFk } from '@/content/catalog';
import type { Simulation } from '@/content/types';
import { ihkGrade, strengthOf } from '@/lib/progress';
import { partsOf, pointsOf, scoreByFk, taskMax, type FkScore } from '@/lib/simulation';
import { clearAttempt, resultOf, simName, type Attempt } from '@/state/attempt';
import { Bar } from './Bar';
import { SimulationReview } from './SimulationReview';

const BAR = { offen: '', schwach: 'w', mittel: 'm', stark: 'g' } as const;

export function SimulationResult({ sim, attempt }: { sim: Simulation; attempt: Attempt }) {
  const result = resultOf(sim, attempt);
  const parts = partsOf(sim);
  const byFk = scoreByFk(sim, attempt.marks);
  const weak = byFk.filter((f) => f.ok / f.n < 0.8).sort((a, b) => a.ok / a.n - b.ok / b.n);
  const minutes = Math.max(1, Math.round(((attempt.stop ?? attempt.start) - attempt.start) / 60_000));
  const rows = [
    ...sim.tasks.map((task, t) => ({
      key: `a${t}`,
      group: 'task',
      label: `Aufgabe ${t + 1}: ${task.title}`,
      ok: parts.filter((p) => p.task === t).reduce((s, p) => s + pointsOf(attempt.marks[p.key]), 0),
      n: taskMax(task),
    })),
    ...byFk.map((f) => ({ key: f.fk, group: 'fk', label: fkLabel(f.fk), ok: f.ok, n: f.n })),
  ];
  const bars = (group: string) => (
    <ul className="tkbars">
      {rows
        .filter((r) => r.group === group)
        .map((r) => (
          <li key={r.key}>
            <span>{r.label}</span>
            <Bar value={r.ok / r.n} className={BAR[strengthOf(r.ok / r.n)]} label={r.label} />
            <span>
              {r.ok}/{r.n}
            </span>
          </li>
        ))}
    </ul>
  );

  return (
    <section className="band sess">
      <h1>{simName(sim)}: Auswertung</h1>
      <div className="score">
        <div className="big">{result.pct} %</div>
        <div className="cap">
          {result.pts} von {result.max} Punkten · Note nach IHK-Schlüssel: {ihkGrade(result.pct)} · {minutes}{' '}
          {minutes === 1 ? 'Minute' : 'Minuten'} geschrieben
        </div>
      </div>
      <h2>Nach Aufgabe</h2>
      {bars('task')}
      <h2>Nach Fragenkomplex</h2>
      {bars('fk')}
      <h2>Das solltest du wiederholen</h2>
      {weak.length ? (
        <ul className="recs">
          {weak.map((f) => (
            <Recommendation key={f.fk} score={f} />
          ))}
        </ul>
      ) : (
        <p>Alle Fragenkomplexe mindestens 80 %. Halte das Niveau mit den täglichen Wiederholungen.</p>
      )}
      <h2>Alle Aufgaben mit Musterlösung</h2>
      {sim.tasks.map((task, t) => (
        <details className="stage" key={t}>
          <summary>
            Aufgabe {t + 1}: {task.title}
          </summary>
          {parts
            .filter((p) => p.task === t)
            .map(({ key, part }) => (
              <SimulationReview key={key} id={key} part={part} attempt={attempt} />
            ))}
        </details>
      ))}
      <div className="row">
        <Link className="btn" to="/pruefung">
          Zurück
        </Link>
        <button
          type="button"
          className="btn sec"
          onClick={() => {
            clearAttempt();
            window.scrollTo(0, 0);
          }}
        >
          Noch einmal schreiben
        </button>
      </div>
    </section>
  );
}

const fkLabel = (id: string) => {
  const f = getFk(id);
  return f ? `${f.nr} ${f.title}` : id;
};

function Recommendation({ score: f }: { score: FkScore }) {
  return (
    <li>
      <b>{fkLabel(f.fk)}</b> ({Math.round((f.ok / f.n) * 100)} %):{' '}
      {f.weak.map((key, i) => {
        const [fk, lesson] = key.split(':');
        return (
          <span key={key}>
            {i > 0 && ', '}
            <Link to={`/lernen/${fk}/${lesson}`}>{getFk(fk)?.data.lessons.find((l) => l.id === lesson)?.title}</Link>
          </span>
        );
      })}
    </li>
  );
}
