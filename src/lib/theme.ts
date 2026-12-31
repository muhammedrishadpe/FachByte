// Hell, Dunkel oder Automatisch (wie das Gerät). Gilt nur für dieses Gerät und gehört nicht zum Lernstand.
import { create } from 'zustand';

export type Theme = 'auto' | 'light' | 'dark';
const KEY = 'fachbyte-theme';

function load(): Theme {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

/** Setzt das Farbschema auf der Seite. Die Farben selbst stehen in styles/tokens.css (Schalter --light und --dark). */
function applyTheme(theme: Theme) {
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

export const useTheme = create<{ theme: Theme; setTheme(t: Theme): void }>((set) => ({
  theme: load(),
  setTheme(theme) {
    try {
      if (theme === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch {
      // Speicher nicht verfügbar: gilt dann nur bis zum Neuladen
    }
    applyTheme(theme);
    set({ theme });
  },
}));

/** Beim Start aufrufen, bevor die App gezeichnet wird (kein Aufblitzen) */
export const initTheme = () => applyTheme(useTheme.getState().theme);
