// Restzeit einer Prüfung. Gerechnet wird mit der Uhrzeit, damit die Zeit auch im Hintergrund richtig weiterläuft.
import { useEffect, useRef, useState } from 'react';

/** Verbleibende Millisekunden bis `end`. Ruft bei 0 einmal `onEnd` auf. */
export function useTimeLeft(end: number, onEnd: () => void, active = true) {
  const [now, setNow] = useState(Date.now);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;
  useEffect(() => {
    if (!active) return;
    const tick = () => {
      setNow(Date.now());
      if (Date.now() < end) return;
      clearInterval(id);
      onEndRef.current();
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, [end, active]);
  return Math.max(0, end - now);
}

export function Clock({ left }: { left: number }) {
  return (
    <span className={`clock ${left < 5 * 60_000 ? 'late' : ''}`} role="timer" aria-label="verbleibende Zeit">
      {Math.floor(left / 60_000)}:{String(Math.floor((left % 60_000) / 1000)).padStart(2, '0')}
    </span>
  );
}
