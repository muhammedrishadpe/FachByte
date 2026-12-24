// Punktestand neben der Aufgabe (auf dem Handy als Leiste oben).
// Aktualisiert sich nach jeder bewerteten Antwort, ohne die Seite neu zu laden.
import { Bar } from './Bar';

interface Props {
  /** erreichte Punkte; null = erst nach der Abgabe bekannt (Prüfung) */
  earned: number | null;
  /** Höchstpunktzahl aller Aufgaben */
  max: number;
  answered: number;
  /** Höchstpunktzahl der bisher beantworteten Aufgaben (für die Quote) */
  answeredMax?: number;
  total: number;
  note?: string;
}

export function ScorePanel({ earned, max, answered, answeredMax = 0, total, note }: Props) {
  return (
    <aside className="score-panel" aria-label="Punktestand">
      <div className="sp-main" aria-live="polite" aria-atomic="true">
        <span className="sp-label">Punkte</span>
        <b className="sp-num">
          {earned ?? '–'} <span>/ {max}</span>
        </b>
      </div>
      <Bar value={earned === null ? 0 : max ? earned / max : 0} label="erreichte Punkte" />
      <dl className="sp-facts">
        <div>
          <dt>Beantwortet</dt>
          <dd>
            {answered} / {total}
          </dd>
        </div>
        {earned !== null && answeredMax > 0 && (
          <div>
            <dt>Quote</dt>
            <dd>{Math.round((earned / answeredMax) * 100)} %</dd>
          </div>
        )}
      </dl>
      {note && <p className="sp-note">{note}</p>}
    </aside>
  );
}
