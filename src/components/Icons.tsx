// Symbole der Hauptnavigation (einfache Linien, gut erkennbar auch klein)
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

export function NavIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
