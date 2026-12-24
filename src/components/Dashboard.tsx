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
          <circle cx="64" cy="64" r={r} className="donut-bg" />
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

/** Eigene, dekorative Illustration: Bildschirm mit Code, Bücherstapel, Abschlusshut, Funken */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 220 170" aria-hidden="true" focusable="false">
      <circle cx="120" cy="88" r="74" fill="#ffffff" opacity="0.1" />
      <circle cx="176" cy="34" r="20" fill="#ffb27a" opacity="0.9" />
      <rect x="58" y="42" width="120" height="78" rx="10" fill="#ffffff" />
      <rect x="66" y="50" width="104" height="62" rx="5" fill="#2b1f52" />
      <rect x="74" y="60" width="40" height="5" rx="2.5" fill="#ff9a55" />
      <rect x="74" y="71" width="62" height="5" rx="2.5" fill="#b99cff" />
      <rect x="82" y="82" width="48" height="5" rx="2.5" fill="#8fe3c0" />
      <rect x="74" y="93" width="30" height="5" rx="2.5" fill="#b99cff" />
      <path d="M100 120h36l6 14h-48z" fill="#ffffff" opacity="0.85" />
      <rect x="24" y="118" width="64" height="12" rx="3" fill="#ff8a3d" />
      <rect x="30" y="106" width="56" height="12" rx="3" fill="#b99cff" />
      <rect x="20" y="130" width="70" height="12" rx="3" fill="#ffffff" />
      <path d="M150 118l34-12 34 12-34 12z" fill="#2b1f52" />
      <path d="M164 123v12c0 5 40 5 40 0v-12l-20 7z" fill="#2b1f52" />
      <path d="M212 120v18" stroke="#ff8a3d" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 46l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM196 70l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd36e" />
    </svg>
  );
}
