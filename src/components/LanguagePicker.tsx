// Sprachauswahl (Seitenleiste und Profil) mit Statusmeldung der Übersetzung
import { LANGUAGES, languageName, switchLanguage, useI18n } from '@/i18n/translator';
import { saveLanguage } from '@/state/actions';

export function LanguageOptions() {
  return (
    <>
      {LANGUAGES.map((c) => (
        <option key={c} value={c}>
          {languageName(c)}
          {c === 'de' ? ' (Original)' : ''}
        </option>
      ))}
    </>
  );
}

/** Sprache wählen, speichern und Übersetzung starten */
export function chooseLanguage(lang: string) {
  saveLanguage(lang);
  void switchLanguage(lang);
}

export function LanguagePicker() {
  const lang = useI18n((s) => s.lang);
  return (
    <div className="lang-box">
      <label className="lang-pick" translate="no">
        <span>Sprache · Language</span>
        <select value={lang} aria-label="Sprache" onChange={(e) => chooseLanguage(e.target.value)}>
          <LanguageOptions />
        </select>
      </label>
      <LanguageStatus />
    </div>
  );
}

export function LanguageStatus() {
  const { lang, status, progress } = useI18n();
  if (status === 'off') return null;
  return (
    <div className="langmsg" aria-live="polite">
      {status === 'preparing' && <p className="muted">Übersetzung wird vorbereitet …</p>}
      {status === 'downloading' && (
        <p className="muted">Sprachpaket wird einmalig geladen: {Math.round(progress * 100)} %</p>
      )}
      {status === 'on' && (
        <p className="muted">
          Maschinell übersetzt, direkt auf deinem Gerät. Fachbegriffe stehen zusätzlich auf Deutsch, denn die Prüfung
          ist auf Deutsch.
        </p>
      )}
      {status === 'needs-click' && (
        <button type="button" className="btn sm" onClick={() => void switchLanguage(lang)}>
          Übersetzung starten
        </button>
      )}
      {status === 'unsupported' && (
        <div className="howto">
          <p>
            Dein Browser kann diese Sprache nicht direkt in der App übersetzen. Du kannst aber die Übersetzung deines
            Browsers nutzen:
          </p>
          <ul>
            <li>
              <b>Chrome, Edge:</b> Rechtsklick auf die Seite, dann „Übersetzen“
            </li>
            <li>
              <b>Safari:</b> in der Adressleiste auf „aA“ und „Übersetzen“
            </li>
            <li>
              <b>Firefox:</b> auf das Übersetzungs-Symbol in der Adressleiste
            </li>
          </ul>
          <p>Die Lerninhalte bleiben so lange auf Deutsch.</p>
        </div>
      )}
    </div>
  );
}
