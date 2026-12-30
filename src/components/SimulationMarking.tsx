// Simulation bewerten: eigene Antworten mit der Musterlösung vergleichen und Punkte vergeben
import { useState } from 'react';
import type { Simulation } from '@/content/types';
import { partsOf, pointsOf, simMax, taskMax } from '@/lib/simulation';
import { saveSimulation } from '@/state/actions';
import { simName, type Attempt } from '@/state/attempt';
import { SimulationReview } from './SimulationReview';

export function SimulationMarking({ sim, attempt }: { sim: Simulation; attempt: Attempt }) {
  const [warn, setWarn] = useState(false);
  const parts = partsOf(sim);
  const open = parts.filter((p) => attempt.marks[p.key].includes(null));
  const total = parts.reduce((s, p) => s + pointsOf(attempt.marks[p.key]), 0);

  const jumpTo = (key: string) => {
    const el = document.getElementById(`part-${key}`);
    el?.scrollIntoView({ block: 'start' });
    el?.focus({ preventScroll: true });
  };
  const finish = () => {
    if (open.length) {
      setWarn(true);
      return jumpTo(open[0].key);
    }
    saveSimulation(sim);
    window.scrollTo(0, 0);
  };

  return (
    <section className="band sess">
      <h1>{simName(sim)} bewerten</h1>
      <div className="sbar sim-bar">
        <b aria-live="polite">
          {total} / {simMax(sim)} Punkte
        </b>
        <button type="button" className="btn sm" onClick={finish}>
          Ergebnis anzeigen
        </button>
        {warn && open.length > 0 && (
          <p className="warn" role="alert">
            Noch {open.length} {open.length === 1 ? 'Teilaufgabe' : 'Teilaufgaben'} ohne vollständige Bewertung.
          </p>
        )}
      </div>
      <p className="lead mt-4">
        Vergleiche deine Antworten mit der Musterlösung und vergib die Punkte. Sei streng: Punkte gibt es nur für das,
        was du wirklich aufgeschrieben hast. Andere richtige Antworten zählen auch.
      </p>
      {sim.tasks.map((task, t) => (
        <div className="stage" key={t}>
          <h2>
            Aufgabe {t + 1}: {task.title}
          </h2>
          <p className="meta">{taskMax(task)} Punkte</p>
          {parts
            .filter((p) => p.task === t)
            .map(({ key, part }) => (
              <div key={key} id={`part-${key}`} tabIndex={-1} className="sim-anchor">
                <SimulationReview id={key} part={part} attempt={attempt} />
              </div>
            ))}
        </div>
      ))}
      <div className="row">
        <button type="button" className="btn" onClick={finish}>
          Ergebnis anzeigen
        </button>
      </div>
    </section>
  );
}
