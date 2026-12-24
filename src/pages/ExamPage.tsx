// Prüfung: Auswahl der Mini-Prüfungen und bisherige Ergebnisse
import { useNavigate } from 'react-router';
import { FkIcon } from '@/components/FkIcon';
import { readyFks } from '@/content/catalog';
import { formatDate } from '@/lib/dates';
import { EXAM_MINUTES, EXAM_QUESTIONS } from '@/lib/exam';
import { ihkGrade } from '@/lib/progress';
import { useData } from '@/state/store';

export function ExamPage() {
  const data = useData();
  const navigate = useNavigate();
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
        <div className="tiles">
          {readyFks().map((f) => (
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
          <div className="tile off" aria-disabled="true">
            <b>Gesamtsimulation AP1</b>
            <span>90 Minuten, alle 7 Fragenkomplexe</span>
            <span className="n">Wird freigeschaltet, sobald alle Fragenkomplexe fertig sind</span>
          </div>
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
