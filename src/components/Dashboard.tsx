// Bausteine der Startseite: Wochen-Diagramm, Fortschrittsring und eigene Illustration.
// Alles als eigenes SVG, ohne fremde Bilder oder Bibliotheken.
import { addDays, parseIso, today } from '@/lib/dates';
import { XP } from '@/lib/progress';
import type { LearnState } from '@/state/types';

const DAY = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/** XP der letzten 7 Tage als Balken, Tagesziel als gestrichelte Linie */
export function WeekChart({ data }: { data: LearnState }) {
  const t = today();
  const days = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const values = days.map((d) => data.xpDay[d] ?? 0);
  const max = Math.max(XP.dailyGoal * 1.25, ...values);
  const total = values.reduce((a, b) => a + b, 0);
  const goalY = 100 - (XP.dailyGoal / max) * 100;
  return (
    <div className="dash-card">
      <div className="dash-head">
        <h2>Diese Woche</h2>
        <span className="pill">{total} XP</span>
      </div>
      <div
        className="week-chart"
        role="img"
        aria-label={`XP der letzten 7 Tage: ${days.map((d, i) => `${DAY[parseIso(d).getDay()]} ${values[i]}`).join(', ')}`}
      >
        <span className="goal-line" style={{ top: `${goalY}%` }} aria-hidden="true">
          <span>Ziel {XP.dailyGoal}</span>
        </span>
        {days.map((d, i) => (
          <div key={d} className={`wc-col ${d === t ? 'today' : ''}`} aria-hidden="true">
            <div className="wc-track">
              <i className={values[i] >= XP.dailyGoal ? 'hit' : ''} style={{ height: `${(values[i] / max) * 100}%` }} />
            </div>
            <span>{DAY[parseIso(d).getDay()]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Ring für einen Anteil 0..1 */
export function Ring({ value, label, sub }: { value: number; label: string; sub: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="dash-card ring-card">
      <div className="dash-head">
        <h2>{label}</h2>
      </div>
      <div className="ring-wrap">
        <svg className="donut" viewBox="0 0 128 128" role="img" aria-label={`${label}: ${Math.round(v * 100)} %`}>
          <circle cx="64" cy="64" r={r} />
          <circle
            cx="64"
            cy="64"
            r={r}
            className="donut-fg"
            strokeDasharray={`${c * v} ${c}`}
            transform="rotate(-90 64 64)"
          />
          <text x="64" y="70" textAnchor="middle" className="donut-num">
            {Math.round(v * 100)} %
          </text>
        </svg>
        <p className="muted">{sub}</p>
      </div>
    </div>
  );
}

/** Breite der acht Lichtstreifen auf dem Wasser, von oben nach unten */
const REFLECTION = [64, 88, 70, 96];

/** Eigene, dekorative Zeichnung: Morgensonne über ruhigem Wasser, die Spiegelung besteht aus acht Bits */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 400 130" aria-hidden="true" focusable="false">
      <circle className="art-sun" cx="270" cy="62" r="34" />
      <path className="art-hill" d="M0 66C50 40 96 36 140 52s74 14 112 6 96-26 148 0v14H0z" />
      <path className="art-water" d="M0 72h400v58H0z" />
      {REFLECTION.map((w, i) => (
        <g key={i} className="art-sun" opacity={0.85 - i * 0.18}>
          <rect x={268 - w / 2} y={80 + i * 11} width={w / 2 - 2} height="5" rx="2.5" />
          <rect x={272} y={80 + i * 11} width={w / 2 - 2} height="5" rx="2.5" />
        </g>
      ))}
    </svg>
  );
}
