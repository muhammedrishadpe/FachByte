// Netzplan Schritt für Schritt: Vorwärtsrechnung, Rückwärtsrechnung, Puffer, kritischer Weg
import { useState } from 'react';
import { EXAMPLE, schedule, type Scheduled } from './network';

const { r, end } = schedule(EXAMPLE);
const COLUMNS = [['A'], ['B', 'C', 'D'], ['E', 'F'], ['G']];
type Show = 'faz' | 'fez' | 'saz' | 'sez' | 'gp' | 'crit';
const STEPS: { t: string; show: Show[] }[] = [
  { t: 'Ausgangslage: Dauer und Vorgänger sind bekannt.', show: [] },
  {
    t: `Schritt 1, Vorwärtsrechnung: FAZ = größter FEZ der Vorgänger, FEZ = FAZ + Dauer. Projektende: Tag ${end}.`,
    show: ['faz', 'fez'],
  },
  {
    t: 'Schritt 2, Rückwärtsrechnung: SEZ = kleinster SAZ der Nachfolger, SAZ = SEZ − Dauer.',
    show: ['faz', 'fez', 'saz', 'sez'],
  },
  {
    t: 'Schritt 3, Puffer: GP = SAZ − FAZ, FP = kleinster FAZ der Nachfolger − FEZ.',
    show: ['faz', 'fez', 'saz', 'sez', 'gp'],
  },
  {
    t: `Schritt 4, kritischer Weg: alle Vorgänge mit GP = 0, hier A → B → E → G (${end} Tage).`,
    show: ['faz', 'fez', 'saz', 'sez', 'gp', 'crit'],
  },
];

function Node({ o, show }: { o: Scheduled; show: Show[] }) {
  const v = (k: Show & keyof Scheduled) => (show.includes(k) ? o[k] : '');
  return (
    <div className={`nk ${show.includes('crit') && o.gp === 0 ? 'crit' : ''}`}>
      <div className="nk3">
        <span>{v('faz')}</span>
        <span />
        <span>{v('fez')}</span>
      </div>
      <div className="nkm">
        <b>{o.id}</b> {o.t}
        <br />
        <small>
          D = {o.d} · Vorg.: {o.p.join(', ') || '–'}
        </small>
      </div>
      <div className="nk3">
        <span>{v('saz')}</span>
        <span>{show.includes('gp') ? `GP ${o.gp} | FP ${o.fp}` : ''}</span>
        <span>{v('sez')}</span>
      </div>
    </div>
  );
}

export function Netzplan() {
  const [k, setK] = useState(0);
  const step = STEPS[k];
  return (
    <div className="calc">
      <div className="np" role="img" aria-label="Netzplan des Beispielprojekts">
        <p className="legend">Knoten: oben FAZ und FEZ, unten SAZ, Puffer und SEZ. Orange umrandet: kritischer Weg.</p>
        <div className="np-cols">
          {COLUMNS.map((col, i) => (
            <div key={i} style={{ display: 'contents' }}>
              {i > 0 && (
                <div className="np-arr" aria-hidden="true">
                  →
                </div>
              )}
              <div className="np-col">
                {col.map((id) => (
                  <Node key={id} o={r[id]} show={step.show} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="np-t" aria-live="polite">
        {k + 1}/{STEPS.length}: {step.t}
      </p>
      <div className="row">
        <button type="button" className="btn sec" disabled={k === 0} onClick={() => setK(k - 1)}>
          Zurück
        </button>
        <button type="button" className="btn" disabled={k === STEPS.length - 1} onClick={() => setK(k + 1)}>
          Nächster Schritt
        </button>
      </div>
    </div>
  );
}
