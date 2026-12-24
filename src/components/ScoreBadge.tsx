// Punktestand, immer sichtbar in der Seitenleiste (auf dem Handy über der unteren Navigation).
// Oben die Katalog-Punkte mit festem Maximum (jede Lektion und Aufgabe zählt einmal),
// darunter die XP von heute mit Tagesziel und die Lernserie. Neue Punkte erscheinen kurz als „+N“.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { today } from '@/lib/dates';
import { streak, XP } from '@/lib/progress';
import { catalogScore } from '@/state/selectors';
import { useData } from '@/state/store';
import { Bar } from './Bar';

/** Wie lange „+N“ nach neuen Punkten sichtbar bleibt */
const GAIN_MS = 1800;

export function ScoreBadge() {
  const data = useData();
  const xpToday = data.xpDay[today()] ?? 0;
  const days = streak(data.days);
  const score = catalogScore(data);
  const gain = useGain(score.earned);
  const goalReached = xpToday >= XP.dailyGoal;
  const fmt = (n: number) => n.toLocaleString('de-DE');

  return (
    <Link
      className="score-badge"
      to="/profil"
      aria-label={`Gesamtpunkte: ${score.earned} von ${score.max}. Heute ${xpToday} XP. Zum Profil`}
    >
      <span className="sb-main">
        <span className="sb-label">Gesamtpunkte</span>
        <b className="sb-num" aria-live="polite">
          {fmt(score.earned)} <span>/ {fmt(score.max)}</span>
        </b>
        {gain > 0 && (
          <span className="sb-gain" key={score.earned} aria-hidden="true">
            +{gain}
          </span>
        )}
      </span>
      <Bar className="sb-total" value={score.max ? score.earned / score.max : 0} label="Gesamtpunkte" />
      {score.fksReady < score.fksTotal && (
        <span className="sb-note">
          aus {score.fksReady} von {score.fksTotal} Fragenkomplexen, wächst mit neuen Inhalten
        </span>
      )}
      <span className="sb-goal">
        <span className="sb-row">
          <span>Heute</span>
          <span className={goalReached ? 'sb-done' : ''}>
            {xpToday} / {XP.dailyGoal} XP{goalReached ? ' ✓' : ''}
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
