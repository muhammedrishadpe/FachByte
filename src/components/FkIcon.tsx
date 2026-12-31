// Eigene kleine Zeichnungen: ein Bild je Fragenkomplex, damit man die Themen auf einen Blick wiedererkennt.
// „fill“ ist die helle Fläche, „solid“ der kräftige Akzent, der Rest sind Linien. Farben in styles/progress.css (.fk-icon).
const ART: Record<string, React.ReactNode> = {
  // Arbeitsaufgaben planen: Gantt-Balken
  fk01: (
    <>
      <path d="M8 8v32h32" />
      <rect className="solid" x="13" y="11" width="14" height="6" rx="2" />
      <rect className="fill" x="19" y="21" width="15" height="6" rx="2" />
      <rect className="solid" x="28" y="31" width="12" height="6" rx="2" />
    </>
  ),
  // Kunden beraten: zwei Sprechblasen
  fk02: (
    <>
      <path className="fill" d="M10 8h18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H17l-6 6v-6h-1a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" />
      <path
        className="solid"
        d="M37 19h1a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-1v6l-6-6H22a4 4 0 0 1-4-4v-2h13a6 6 0 0 0 6-6z"
      />
      <path d="M13 14h12M13 19h7" />
    </>
  ),
  // IT-Systeme beurteilen: Prozessor
  fk03: (
    <>
      <path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" />
      <rect className="fill" x="12" y="12" width="24" height="24" rx="4" />
      <rect className="solid" x="19" y="19" width="10" height="10" rx="2" />
    </>
  ),
  // IT-Lösungen entwickeln: Fenster mit Code
  fk04: (
    <>
      <rect className="fill" x="6" y="9" width="36" height="30" rx="4" />
      <path className="solid" d="M10 9h28a4 4 0 0 1 4 4v4H6v-4a4 4 0 0 1 4-4z" />
      <path d="M18 23l-5 5 5 5M30 23l5 5-5 5M26 22l-4 12" />
    </>
  ),
  // Qualität sichern: Lupe mit Haken
  fk05: (
    <>
      <circle className="fill" cx="21" cy="21" r="14" />
      <path className="thick" d="M32 32l9 9" />
      <path d="M15 21l4.5 4.5L28 17" />
    </>
  ),
  // IT-Sicherheit und Datenschutz: Schild mit Schloss
  fk06: (
    <>
      <path className="fill" d="M24 5l15 6v11c0 10-6 17-15 21C15 39 9 32 9 22V11z" />
      <path d="M19 22v-4a5 5 0 0 1 10 0v4" />
      <rect className="solid" x="16" y="22" width="16" height="11" rx="3" />
    </>
  ),
  // Leistungen erbringen: Paket mit Haken
  fk07: (
    <>
      <path className="fill" d="M6 16h36v21a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" />
      <path className="solid" d="M11 7h26l5 9H6z" />
      <path d="M24 7v9M17 28l5 5 9-9" />
    </>
  ),
};

export function FkIcon({ fk, hue, size = '' }: { fk: string; hue: number; size?: '' | 'large' | 'sm' }) {
  return (
    <span className={`fk-icon ${size}`} style={{ '--h': hue } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 48 48">{ART[fk]}</svg>
    </span>
  );
}
