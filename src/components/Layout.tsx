// Grundgerüst: Seitenleiste (auf dem Handy unten), Inhalt, Hinweise und Dialoge
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useStore } from '@/state/store';
import { useUi } from '@/state/ui';
import { Logo, NavIcon } from './Icons';
import { LanguageDialog } from './LanguageDialog';
import { LanguagePicker } from './LanguagePicker';
import { isLegalPage, LegalLinks } from './LegalLinks';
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

export function Layout() {
  const where = useStore((s) => s.where);
  const { pathname } = useLocation();
  const openDialog = useUi((s) => s.dialog);
  const dialog = isLegalPage(pathname) ? null : openDialog;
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
            {SAVE_TEXT[where]}
          </span>
        </Link>
        <LegalLinks />
      </aside>
      <main id="inhalt" className="main" ref={main} tabIndex={-1}>
        <Outlet />
        <LegalLinks className="page-end" />
      </main>
      <Toasts />
      {dialog === 'language' && <LanguageDialog />}
      {dialog === 'settings' && <SettingsDialog />}
    </div>
  );
}
