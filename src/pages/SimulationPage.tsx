// Prüfungssimulation: Startseite, danach je nach Phase Schreiben, Bewerten oder Auswertung
import { Link, Navigate, useParams } from 'react-router';
import { SimulationExam } from '@/components/SimulationExam';
import { SimulationMarking } from '@/components/SimulationMarking';
import { SimulationResult } from '@/components/SimulationResult';
import { getSimulation } from '@/content/simulations';
import type { Simulation } from '@/content/types';
import { SIM_MINUTES, simMax, taskMax } from '@/lib/simulation';
import { simName, startAttempt, useAttempt } from '@/state/attempt';

export function SimulationPage() {
  const { id = '' } = useParams();
  const sim = getSimulation(id);
  const attempt = useAttempt((s) => s.attempt);
  if (!sim) return <Navigate to="/pruefung" replace />;
  if (attempt?.id !== id) return <SimulationStart sim={sim} other={attempt?.phase === 'done' ? null : attempt?.id} />;
  if (attempt.phase === 'run') return <SimulationExam sim={sim} attempt={attempt} />;
  if (attempt.phase === 'mark') return <SimulationMarking sim={sim} attempt={attempt} />;
  return <SimulationResult sim={sim} attempt={attempt} />;
}

/** `other`: Kennung einer anderen Simulation, die noch nicht fertig ist */
function SimulationStart({ sim, other }: { sim: Simulation; other?: string | null }) {
  const open = other ? getSimulation(other) : undefined;
  const start = () => {
    startAttempt(sim.id);
    window.scrollTo(0, 0);
  };
  return (
    <section className="band sess">
      <h1>{simName(sim)}</h1>
      <p className="lead">{sim.title}</p>
      <ul className="sim-rules">
        <li>
          <b>{SIM_MINUTES} Minuten</b> für {sim.tasks.length} Aufgaben mit je {taskMax(sim.tasks[0])} Punkten, zusammen{' '}
          {simMax(sim)} Punkte. Plane rund {Math.floor(SIM_MINUTES / sim.tasks.length)} Minuten je Aufgabe ein.
        </li>
        <li>
          <b>Lege bereit:</b> Papier, Stift und einen nicht programmierbaren Taschenrechner. Lerninhalte und Internet
          bleiben zu.
        </li>
        <li>
          <b>Die Uhr hält nicht an,</b> auch nicht, wenn du die Seite schließt. Deine Antworten bleiben gespeichert.
          Nach {SIM_MINUTES} Minuten wird automatisch abgegeben.
        </li>
        <li>
          <b>„Nenne“</b> verlangt nur Stichworte, <b>„Erkläre“</b> und <b>„Beschreibe“</b> ganze Sätze. Schreibe bei
          Rechnungen den Rechenweg auf, denn auch dafür gibt es Punkte.
        </li>
        <li>
          <b>Nach der Abgabe</b> vergleichst du deine Antworten mit der Musterlösung und vergibst die Punkte selbst.
          Richtige Rechenergebnisse erkennt die App.
        </li>
      </ul>
      <p className="muted">
        Alle Aufgaben und Unternehmen sind selbst ausgedacht, es sind keine Original-Prüfungsaufgaben. Umfang und
        Punkteverteilung der echten Prüfung können abweichen.
      </p>
      {open && (
        <div className="confirm">
          <span>
            {simName(open)} ist noch nicht fertig. Wenn du hier startest, werden die Antworten daraus gelöscht.
          </span>
          <Link className="btn sec sm" to={`/pruefung/simulation/${open.id}`}>
            {simName(open)} öffnen
          </Link>
        </div>
      )}
      <div className="row">
        <button type="button" className="btn" onClick={start}>
          Jetzt starten
        </button>
        <Link className="btn sec" to="/pruefung">
          Zurück
        </Link>
      </div>
    </section>
  );
}
