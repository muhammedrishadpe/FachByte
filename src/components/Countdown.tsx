// Live-Countdown bis 0:00 Uhr am Prüfungstag (Ortszeit)
import { useEffect, useState } from 'react';
import { parseIso, type IsoDate } from '@/lib/dates';

function left(exam: IsoDate) {
  let ms = Math.max(0, parseIso(exam).getTime() - Date.now());
  const d = Math.floor(ms / 864e5);
  ms -= d * 864e5;
  const h = Math.floor(ms / 36e5);
  ms -= h * 36e5;
  const m = Math.floor(ms / 6e4);
  const s = Math.floor((ms - m * 6e4) / 1e3);
  return { d, h, m, s };
}

export function Countdown({ exam }: { exam: IsoDate }) {
  const [t, setT] = useState(() => left(exam));
  useEffect(() => {
    setT(left(exam));
    const id = setInterval(() => setT(left(exam)), 1000);
    return () => clearInterval(id);
  }, [exam]);
  return (
    <div className="countdown">
      <div className="big" translate="no">
        {t.d}
      </div>
      <div className="cap">Tage bis zu deiner AP1</div>
      <div className="cd" role="timer" aria-label="Restzeit bis zur Prüfung">
        <span>
          <b translate="no">{t.h}</b>Std.
        </span>
        <span>
          <b translate="no">{t.m}</b>Min.
        </span>
        <span>
          <b translate="no">{t.s}</b>Sek.
        </span>
      </div>
    </div>
  );
}
