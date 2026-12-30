// Prüfung: Auswahl der Simulationen und Mini-Prüfungen und bisherige Ergebnisse
import { Link, useNavigate } from 'react-router';
import { FkIcon } from '@/components/FkIcon';
import { FRAGENKOMPLEXE } from '@/content/catalog';
import { SIMULATIONS } from '@/content/simulations';
import { formatDate } from '@/lib/dates';
import { EXAM_MINUTES, EXAM_QUESTIONS } from '@/lib/exam';
import { ihkGrade } from '@/lib/progress';
import { SIM_MINUTES, simMax } from '@/lib/simulation';
import { simName, useAttempt } from '@/state/attempt';
import { useData } from '@/state/store';

export function ExamPage() {
  const data = useData();
  const navigate = useNavigate();
  const attempt = useAttempt((s) => s.attempt);
  const results = [...data.exams].reverse();
  const head = ['Datum', 'Prüfung', 'Ergebnis', 'Note (IHK-Schlüssel)'];
  return (
    <>
      <section className="band">
        <h1>Prüfung</h1>
        <p className="lead">
          Simuliere die Prüfung unter Zeitdruck. Rückmeldung gibt es erst am Ende, wie in der echten AP1. Alle Aufgaben
          sind eigene Übungsaufgaben im IHK-Stil.
        </p>
        <h2>Gesamte AP1 simulieren</h2>
        <p>
          {SIM_MINUTES} Minuten, vier Aufgaben, alle sieben Fragenkomplexe. Du schreibst deine Antworten selbst, wie in
          der echten Prüfung.
        </p>
        <div className="tiles">
          {SIMULATIONS.map((s) => {
            const phase = attempt?.id === s.id ? attempt.phase : null;
            const best = data.exams.filter((e) => e.name === simName(s)).map((e) => e.pct);
            return (
              <Link key={s.id} className="tile" to={`/pruefung/simulation/${s.id}`}>
                <b>{simName(s)}</b>
                <span>{s.title}</span>
                <span>
                  {simMax(s)} Punkte · {SIM_MINUTES} Minuten
                </span>
                <span className="n">
                  {phase === 'run'
                    ? 'Läuft gerade, weiter schreiben'
                    : phase === 'mark'
                      ? 'Abgegeben, jetzt bewerten'
                      : best.length
                        ? `Bestes Ergebnis: ${Math.max(...best)} %`
                        : 'Noch nicht geschrieben'}
                </span>
              </Link>
            );
          })}
        </div>
        <h2 className="mt-9">Einen Fragenkomplex prüfen</h2>
        <div className="tiles">
          {FRAGENKOMPLEXE.map((f) => (
            <button key={f.id} type="button" className="tile" onClick={() => navigate(`/pruefung/${f.id}`)}>
              <FkIcon fk={f.id} hue={f.hue} />
              <b>
                Mini-Prüfung {f.nr}: {f.title}
              </b>
              <span>
                {EXAM_QUESTIONS} Aufgaben aus allen Themenkreisen · {EXAM_MINUTES} Minuten
              </span>
              <span className="n">Bestanden ab 50 %</span>
            </button>
          ))}
        </div>
      </section>
      {results.length > 0 && (
        <section className="band">
          <h2>Bisherige Ergebnisse</h2>
          <div className="scroll">
            <table className="t stack">
              <thead>
                <tr>
                  {head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((e, i) => (
                  <tr key={i}>
                    <td data-l={head[0]}>{formatDate(e.d)}</td>
                    <td data-l={head[1]}>{e.name}</td>
                    <td data-l={head[2]}>
                      {e.pts} / {e.max} · {e.pct} %
                    </td>
                    <td data-l={head[3]}>{ihkGrade(e.pct)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
