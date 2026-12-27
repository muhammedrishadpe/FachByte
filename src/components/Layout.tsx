// Grundgerüst: Seitenleiste (auf dem Handy unten), Inhalt, Hinweise und Dialoge
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useStore } from '@/state/store';
import { useUi } from '@/state/ui';
import { useSync } from '@/sync/sync';
import { Chat } from './ChatPanel';
import { Logo, NavIcon } from './Icons';
import { LanguageDialog } from './LanguageDialog';
import { LanguagePicker } from './LanguagePicker';
import { ThemeSwitch, ThemeToggle } from './ThemeSwitch';
import { ScoreBadge } from './ScoreBadge';
import { SettingsDialog } from './SettingsDialog';
import { Toasts } from './Toasts';

const NAV = [
  { to: '/', icon: 'heute', label: 'Heute' },
  { to: '/lernen', icon: 'lernen', label: 'Lernen' },
  { to: '/ueben', icon: 'ueben', label: 'Üben' },
  { to: '/rechnen', icon: 'rechnen', label: 'Rechnen' },
  { to: '/pruefung', icon: 'pruefung', label: 'Prüfung' },
  { to: '/plan', icon: 'plan', label: 'Plan' },
  { to: '/profil', icon: 'profil', label: 'Profil' },
] as const;

const SAVE_TEXT = {
  cloud: 'privat gespeichert',
  local: 'nur in diesem Browser',
  none: 'nicht gespeichert',
  loading: 'verbinde …',
};

const SYNC_TEXT = {
  busy: 'wird abgeglichen …',
  live: 'auf allen Geräten aktuell',
  offline: 'offline, wird nachgeholt',
  full: 'Abgleich heute nicht möglich',
  error: 'Abgleich gestört',
};

export function Layout() {
  const sync = useSync((s) => s.status);
  const where = useStore((s) => s.where);
  const dialog = useUi((s) => s.dialog);
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);

  // Bei Seitenwechsel nach oben und Fokus auf den Inhalt (für Tastatur und Screenreader)
  useEffect(() => {
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="app">
      <a className="skip" href="#inhalt" onClick={(e) => (e.preventDefault(), main.current?.focus())}>
        Zum Inhalt springen
      </a>
      <ThemeToggle />
      <aside className="side">
        <Link className="brand" to="/">
          <Logo />
          <span className="brand-name" translate="no">
            FachByte
          </span>
        </Link>
        <ThemeSwitch />
        <nav className="nav" aria-label="Hauptnavigation">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}>
              <NavIcon name={n.icon} />
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <ScoreBadge />
        <div className="sidelang">
          <LanguagePicker />
        </div>
        <Link className="save" to="/profil#datenschutz">
          <span className="savestate" data-w={where}>
            {sync === 'off' ? SAVE_TEXT[where] : SYNC_TEXT[sync]}
          </span>
        </Link>
        <Link className="legal-link" to="/datenschutz">
          Datenschutz und Lizenzen
        </Link>
      </aside>
      <main id="inhalt" className="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Chat />
      <Toasts />
      {dialog === 'language' && <LanguageDialog />}
      {dialog === 'settings' && <SettingsDialog />}
    </div>
  );
}
