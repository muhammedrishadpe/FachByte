// Erstes Öffnen: Sprache wählen. Zweisprachig, weil die Person vielleicht noch kein Deutsch liest.
import { useState } from 'react';
import { LANGUAGES } from '@/i18n/translator';
import { settingsOf } from '@/state/selectors';
import { useStore } from '@/state/store';
import { useUi } from '@/state/ui';
import { Dialog } from './Dialog';
import { LegalLinks } from './LegalLinks';
import { chooseLanguage, LanguageOptions } from './LanguagePicker';

function guessLanguage(): string {
  const nav = (navigator.language || 'de').toLowerCase();
  return LANGUAGES.find((c) => c.toLowerCase() === nav) ?? LANGUAGES.find((c) => c === nav.split('-')[0]) ?? 'de';
}

export function LanguageDialog() {
  const [lang, setLang] = useState(guessLanguage);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    chooseLanguage(lang); // im Klick, damit der Browser das Sprachpaket laden darf
    const needsSettings = !settingsOf(useStore.getState().data).date;
    useUi.getState().openDialog(needsSettings ? 'settings' : null);
  };
  return (
    <Dialog label="Sprache · Language" noTranslate>
      <form onSubmit={submit}>
        <h2>Sprache · Language</h2>
        <p className="muted">
          Die Prüfung ist auf Deutsch. Du kannst die App trotzdem in deiner Sprache lesen. · The exam is in German. You
          can still read the app in your language.
        </p>
        <div className="fields set">
          <label>
            Sprache · Language
            <select name="lang" value={lang} onChange={(e) => setLang(e.target.value)}>
              <LanguageOptions />
            </select>
          </label>
        </div>
        <div className="row">
          <button className="btn" type="submit">
            Weiter · Continue
          </button>
        </div>
      </form>
      <LegalLinks />
    </Dialog>
  );
}
