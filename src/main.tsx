import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { startDomTranslation } from './i18n/translateDom';
import { initTheme } from './lib/theme';
import './styles/app.css';

initTheme();
const root = document.getElementById('root')!;

// Schutz vor Clickjacking: Eine fremde Seite könnte FachByte unsichtbar einbetten und Klicks abfangen.
// GitHub Pages kann das nicht per HTTP-Header verbieten (die Klassen-Seite schon), deshalb startet die App in einem fremden Rahmen nicht.
if (window.top !== window.self && !__ARTIFACT__) {
  const link = document.createElement('a');
  link.href = location.origin + location.pathname;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'FachByte in einem eigenen Tab öffnen';
  root.append(link);
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  startDomTranslation();
}
