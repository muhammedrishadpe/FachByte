// Profil: Statistik, Stärken, Sprache, Erfolge und alles zu deinen Daten (Datenschutz)
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { LanguagePicker } from '@/components/LanguagePicker';
import { ThemeSwitch } from '@/components/ThemeSwitch';
import { TopicList } from '@/components/TopicList';
import { SyncPanel } from '@/components/SyncPanel';
import { TransferPanel } from '@/components/TransferPanel';
import { formatDate } from '@/lib/dates';
import { streak } from '@/lib/progress';
import { BADGES } from '@/state/badges';
import { topicStats } from '@/state/selectors';
import { useData, useStore } from '@/state/store';
import { useUi } from '@/state/ui';
import { syncAvailable } from '@/sync/remote';
import { useSync } from '@/sync/sync';

const WHERE_SYNC =
  'In diesem Browser und als verschlüsselte Kopie in einer Google-Datenbank in Belgien. Lesen können sie nur deine verbundenen Geräte.';

const WHERE = {
  cloud:
    'In deinem privaten Speicherbereich auf claude.ai. Nur dein Konto kann ihn lesen. Er ist auf allen deinen Geräten verfügbar.',
  local: 'Nur in diesem Browser auf diesem Gerät. Andere Personen und Webseiten haben keinen Zugriff.',
  none: 'Speichern ist gerade nicht möglich. Dein Fortschritt geht beim Schließen verloren.',
  loading: 'Speicher wird verbunden …',
};

export function ProfilePage() {
  const data = useData();
  const where = useStore((s) => s.where);
  const synced = useSync((s) => s.status !== 'off');
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [exported, setExported] = useState<{ json: string; copied: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const answers = data.stats.correct + data.stats.wrong;
  const days = streak(data.days);

  useEffect(() => {
    if (hash === '#datenschutz' || hash === '#geraete') document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const exportData = async () => {
    const json = JSON.stringify(data, null, 1);
    let copied = false;
    try {
      await navigator.clipboard.writeText(json);
      copied = true;
    } catch {
      copied = false;
    }
    setExported({ json, copied });
  };

  const reset = async () => {
    await useStore.getState().resetAll();
    setConfirmReset(false);
    setExported(null);
    useStore.getState().toast('Alles zurückgesetzt.');
    navigate('/');
    useUi.getState().openDialog('settings');
  };

  return (
    <>
      <section className="band">
        <h1>Profil</h1>
        <div className="stats">
          <div>
            <b>{data.xp}</b>
            <span>XP gesamt</span>
          </div>
          <div>
            <b>{days}</b>
            <span>Tage Lernserie</span>
          </div>
          <div>
            <b>{data.days.length}</b>
            <span>Lerntage</span>
          </div>
          <div>
            <b>{answers ? `${Math.round((data.stats.correct / answers) * 100)} %` : '–'}</b>
            <span>richtig ({answers} Antworten)</span>
          </div>
        </div>
        <p className="muted">Lernserie: Pro Kalenderwoche darf ein Tag ausfallen, ohne dass die Serie reißt.</p>
      </section>
      <section className="band">
        <h2>Stärken und Schwächen</h2>
        <TopicList topics={topicStats(data)} />
      </section>
      <section className="band">
        <h2>Sprache und Aussehen</h2>
        <LanguagePicker />
        <ThemeSwitch />
      </section>
      <section className="band">
        <h2>Erfolge</h2>
        <div className="badges">
          {BADGES.map((b) => (
            <div key={b.id} className={`badge ${data.badges[b.id] ? 'got' : ''}`}>
              <b>{b.name}</b>
              <span>{b.text}</span>
              {data.badges[b.id] && <span className="d">{formatDate(data.badges[b.id])}</span>}
            </div>
          ))}
        </div>
      </section>
      <section className="band" id="geraete">
        <h2>Auf anderem Gerät weiterlernen</h2>
        {syncAvailable && where === 'local' && (
          <>
            <SyncPanel />
            <h3>Einmalig übertragen, ohne Internet-Speicher</h3>
          </>
        )}
        <TransferPanel />
      </section>
      <section className="band" id="datenschutz">
        <h2>Deine Daten</h2>
        <p>
          <b>Wo:</b> {synced ? WHERE_SYNC : WHERE[where]}
        </p>
        <p>
          <b>Was:</b> Nur dein Lernstand: erledigte Lektionen, Antworten (richtig oder falsch), Wiederholungstermine,
          Merkliste, XP, Lerntage, Prüfungsergebnisse, Erfolge, Prüfungsdatum und Sprache. Kein Name, keine
          E-Mail-Adresse, keine Gerätedaten.
        </p>
        <p>
          <b>Nicht:</b> Keine Werbung, kein Tracking, keine Cookies, keine Analyse-Tools, keine Weitergabe. Alle
          Dateien, auch die Schriften, liegen in der App selbst.{' '}
          {synced
            ? 'Außer der Datenbank für den Abgleich werden keine fremden Server kontaktiert.'
            : 'Es werden keine fremden Server kontaktiert.'}{' '}
          Die Übersetzung läuft direkt auf deinem Gerät.
        </p>
        <div className="row">
          <button type="button" className="btn sec" onClick={exportData}>
            Meine Daten anzeigen und kopieren
          </button>
          <button type="button" className="btn warnb" onClick={() => setConfirmReset(true)}>
            Alles zurücksetzen
          </button>
        </div>
        {confirmReset && (
          <div className="confirm" role="alertdialog" aria-label="Zurücksetzen bestätigen">
            <span>
              Wirklich alles zurücksetzen? Fortschritt, Wiederholungen, Prüfungsergebnisse, Erfolge und dein
              Prüfungstermin werden gelöscht{synced && ', auch auf allen verbundenen Geräten'}. Das kann nicht
              rückgängig gemacht werden.
            </span>
            <button type="button" className="btn warnb sm" onClick={reset}>
              Ja, zurücksetzen
            </button>
            <button type="button" className="btn sec sm" onClick={() => setConfirmReset(false)}>
              Abbrechen
            </button>
          </div>
        )}
        {exported && (
          <>
            <textarea readOnly rows={8} aria-label="Deine Daten als JSON" value={exported.json} translate="no" />
            <p className="muted">
              {exported.copied ? 'In die Zwischenablage kopiert.' : 'Markiere den Text und kopiere ihn mit Strg+C.'}
            </p>
          </>
        )}
      </section>
      <section className="band">
        <h2>Quellen und Hinweise</h2>
        <p className="muted">
          Themen nach dem IHK-Prüfungskatalog AP1 „Einrichten eines IT-gestützten Arbeitsplatzes“ (Fachinformatiker AO
          2020). Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-Prüfungsaufgaben. Dauer der
          Prüfung: 90 Minuten.
        </p>
        <p>
          <Link className="inline-link" to="/datenschutz">
            Datenschutzerklärung und Lizenzen
          </Link>
        </p>
      </section>
    </>
  );
}
