// Gesamter Punktestand, immer sichtbar in der Seitenleiste (auf dem Handy über der unteren Navigation).
// Zeigt XP gesamt, das Tagesziel und die Lernserie. Neue Punkte erscheinen kurz als „+N“.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { today } from '@/lib/dates';
import { streak, XP } from '@/lib/progress';
import { useData } from '@/state/store';
import { Bar } from './Bar';

/** Wie lange „+N“ nach neuen Punkten sichtbar bleibt */
const GAIN_MS = 1800;

export function ScoreBadge() {
  const data = useData();
  const xpToday = data.xpDay[today()] ?? 0;
  const days = streak(data.days);
  const gain = useGain(data.xp);

  return (
    <Link className="score-badge" to="/profil" aria-label={`Punktestand: ${data.xp} XP. Zum Profil`}>
      <span className="sb-main">
        <span className="sb-label">Punkte</span>
        <b className="sb-num" aria-live="polite">
          {data.xp.toLocaleString('de-DE')} <span>XP</span>
        </b>
        {gain > 0 && (
          <span className="sb-gain" key={data.xp} aria-hidden="true">
            +{gain}
          </span>
        )}
      </span>
      <span className="sb-goal">
        <span className="sb-row">
          <span>Heute</span>
          <span>
            {xpToday} / {XP.dailyGoal}
          </span>
        </span>
        <Bar value={xpToday / XP.dailyGoal} label="Tagesziel" />
      </span>
      <span className="sb-row sb-streak">
        <span>Lernserie</span>
        <span>
          {days} {days === 1 ? 'Tag' : 'Tage'}
        </span>
      </span>
    </Link>
  );
}

/** Merkt sich, um wie viel die Punkte zuletzt gestiegen sind, für kurze Zeit */
function useGain(xp: number) {
  const last = useRef(xp);
  const [gain, setGain] = useState(0);
  useEffect(() => {
    const diff = xp - last.current;
    last.current = xp;
    if (diff <= 0) return;
    setGain(diff);
    const timer = setTimeout(() => setGain(0), GAIN_MS);
    return () => clearTimeout(timer);
  }, [xp]);
  return gain;
}
