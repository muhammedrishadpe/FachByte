// Symbole der Hauptnavigation (einfache Linien, gut erkennbar auch klein)
import type { PracticeMode } from '@/state/session';

const paths: Record<string, React.ReactNode> = {
  heute: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
  lernen: <path d="M4 5h7a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-5a2 2 0 00-2 2v13a2 2 0 012-2h5z" />,
  ueben: <path d="M5 12l4 4 10-10" />,
  pruefung: (
    <>
      <circle cx="12" cy="13" r="7" />
      <path d="M12 9v4l3 2M10 3h4" />
    </>
  ),
  rechnen: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8.5 12h1M12 12h1M15 12h1M8.5 16h1M12 16h1M15 16h1" />
    </>
  ),
  plan: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  profil: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </>
  ),
};

const bookmark = <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4.5L6 20V5a1 1 0 0 1 1-1z" />;

/** Symbole der Übungsarten */
const practice: Record<PracticeMode, React.ReactNode> = {
  due: <path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4M12 8v4l3 2" />,
  mix: <path d="M4 7h3l9 10h4M4 17h3l2.5-3M13.5 9.5L16 7h4M18 5l2 2-2 2M18 15l2 2-2 2" />,
  cards: (
    <>
      <rect x="4" y="8" width="13" height="12" rx="2" />
      <path d="M8 5h10a2 2 0 0 1 2 2v9" />
    </>
  ),
  calc: paths.rechnen,
  weak: <path d="M4 20V15M9.5 20V11M15 20V8M20.5 20V4" />,
  lesson: paths.lernen,
  later: bookmark,
};

export function PracticeIcon({ mode }: { mode: PracticeMode }) {
  return (
    <span className="tile-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{practice[mode]}</svg>
    </span>
  );
}

export function NavIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** Logo: ein Byte aus acht Bits. Fünf sind gelernt, das orange ist als Nächstes dran. */
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 28" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={1 + (i % 4) * 10}
          y={i < 4 ? 1 : 15}
          width="8"
          height="12"
          rx="2.5"
          fill={i === 5 ? '#ff9a55' : '#ffffff'}
          opacity={i > 5 ? 0.28 : 1}
        />
      ))}
    </svg>
  );
}

/** Sprechblase mit Fragezeichen für alles rund um die KI */
export function AskIcon() {
  return (
    <svg className="ask-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M9.8 9.2a2.2 2.2 0 1 1 3.2 2c-.7.3-1 .7-1 1.3M12 14.6v.1" />
    </svg>
  );
}

/** Lesezeichen für die Merkliste, gefüllt = vorgemerkt */
export function Bookmark({ filled }: { filled: boolean }) {
  return (
    <svg className={`bookmark ${filled ? 'filled' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
      {bookmark}
    </svg>
  );
}

/** Haken für erledigte Lektionen */
export function Check() {
  return (
    <svg className="check-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
