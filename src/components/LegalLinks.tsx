// Links zu Impressum und Datenschutz: in der Seitenleiste, auf dem Handy am Seitenende und in den Startfenstern
import { Link } from 'react-router';

export function LegalLinks({ className = '' }: { className?: string }) {
  return (
    <p className={`legal-links ${className}`}>
      <Link to="/impressum">Impressum</Link>
      <Link to="/datenschutz">Datenschutz und Lizenzen</Link>
    </p>
  );
}

/** Auf diesen Seiten öffnet sich kein Startfenster, damit sie immer sofort lesbar sind */
export const isLegalPage = (path: string) => path === '/impressum' || path === '/datenschutz';
