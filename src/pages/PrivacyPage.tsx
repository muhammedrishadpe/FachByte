// Datenschutzerklärung und Lizenzhinweise. Kurz und ehrlich: Was passiert mit welchen Daten?
import { Link } from 'react-router';
import { syncAvailable } from '@/sync/remote';

export function PrivacyPage() {
  return (
    <>
      <section className="band legal">
        <h1>Datenschutz</h1>
        <p className="lead">
          FachByte speichert deinen Lernstand auf deinem eigenen Gerät
          {syncAvailable && ' und nur auf deinen Wunsch zusätzlich verschlüsselt online'}. Es gibt kein Konto, keine
          Cookies, kein Tracking und keine Werbung.
        </p>

        <h2>Verantwortlich</h2>
        <p>
          Betreiber dieser privaten, nicht kommerziellen Lernseite ist der Inhaber des GitHub-Kontos{' '}
          <span translate="no">muhammedrishadpe</span>. Kontakt über GitHub.
        </p>

        <h2>Hosting bei GitHub Pages</h2>
        <p>
          Die Seite liegt bei GitHub Pages (GitHub, Inc., USA, ein Unternehmen von Microsoft). Beim Aufruf verarbeitet
          GitHub technisch notwendige Daten, insbesondere deine <b>IP-Adresse</b>, um die Seite auszuliefern und vor
          Angriffen zu schützen. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren Bereitstellung (Art. 6
          Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden. Einzelheiten stehen in der
          Datenschutzerklärung von GitHub (GitHub General Privacy Statement). Der Betreiber dieser Seite selbst erhält
          keine Besucherdaten.
        </p>

        <h2>Dein Lernstand</h2>
        <p>
          Erledigte Lektionen, Antworten, Wiederholungstermine, Merkliste, XP, Lerntage, Prüfungsergebnisse, Erfolge,
          Prüfungsdatum, Sprache und Farbschema (hell oder dunkel) werden im <b>Speicher deines Browsers</b>{' '}
          (localStorage) abgelegt. Das ist nötig, damit die App funktioniert (§ 25 Abs. 2 Nr. 2 TDDDG), und wird nicht
          gesendet
          {syncAvailable && ', solange du den Live-Abgleich nicht einschaltest'}. Kein Name, keine E-Mail-Adresse, keine
          Gerätedaten. Löschen kannst du alles jederzeit unter{' '}
          <Link to="/profil#datenschutz">Profil → Alles zurücksetzen</Link> oder über die Browserdaten.
        </p>
        <p>
          Nutzt du die App innerhalb von Claude (claude.ai), wird der Lernstand stattdessen im privaten Speicherbereich
          deines Claude-Kontos gespeichert. Dafür gilt die Datenschutzerklärung von Anthropic.
        </p>

        {syncAvailable && (
          <>
            <h2>Live-Abgleich zwischen deinen Geräten (freiwillig)</h2>
            <p>
              Der Abgleich ist ausgeschaltet, bis du ihn unter <Link to="/profil#geraete">Profil</Link> einschaltest
              oder ein Gerät verbindest. Dann speichert die App eine Kopie deines Lernstands in der Firebase Realtime
              Database von Google (für Nutzer in Europa: Google Cloud EMEA Limited, Irland). Der gewählte Speicherort
              ist Belgien (europe-west1).
            </p>
            <ul>
              <li>
                <b>Verschlüsselt:</b> Dein Gerät verschlüsselt den Lernstand vor dem Senden (AES-256-GCM). Der Schlüssel
                entsteht aus deinem Geräte-Code und wird nie an Google oder den Betreiber gesendet. Beide können den
                Inhalt nicht lesen.
              </li>
              <li>
                <b>Was Google sieht:</b> deine IP-Adresse und Browserkennung (laut Google in der Regel wenige Tage
                gespeichert), eine zufällige Kennung, die Zeitpunkte und die Größe der verschlüsselten Daten. Kein Name,
                keine E-Mail-Adresse, kein Konto. Zum Schutz vor Missbrauch zählt die Datenbank, wie viele Kopien pro
                Tag neu angelegt werden, und merkt sich dazu Zeitpunkt und Kennung der letzten.
              </li>
              <li>
                <b>Rechtsgrundlage:</b> Bereitstellung der von dir gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO).
                Der Geräte-Code liegt dafür im Speicher deines Browsers (§ 25 Abs. 2 Nr. 2 TDDDG). Google handelt als
                Auftragsverarbeiter. Ein Zugriff aus den USA lässt sich nicht völlig ausschließen; dafür gelten die
                Datenverarbeitungsbedingungen von Firebase mit Standardvertragsklauseln.
              </li>
              <li>
                <b>Speicherdauer:</b> bis du die Online-Kopie löschst (Profil → Online-Kopie löschen). Kopien, die 12
                Monate nicht benutzt wurden, darf der Betreiber löschen. „Gerät trennen“ beendet den Abgleich nur auf
                diesem Gerät.
              </li>
            </ul>
          </>
        )}

        <h2>Übertragung auf ein anderes Gerät</h2>
        <p>
          Beim Übertragen per QR-Code wird der Lernstand nur über den Bildschirm an die Kamera deines anderen Geräts
          gegeben. Die Kamera startet erst, wenn du „Empfangen“ wählst und es im Browser erlaubst. Das Kamerabild wird
          nur auf deinem Gerät nach QR-Codes durchsucht, nicht gespeichert und nicht gesendet. Danach wird die Kamera
          beendet. Beim Übertragen per Datei entscheidest du selbst, wie du die Datei weitergibst.
        </p>

        <h2>Übersetzung</h2>
        <p>
          Wählst du eine andere Sprache, übersetzt die eingebaute Übersetzungsfunktion deines Browsers (z. B. Chrome
          oder Edge) direkt auf deinem Gerät. Die App sendet dafür keine Texte an einen Server.
        </p>

        <h2>Keine fremden Dienste</h2>
        <p>
          Alle Dateien, auch die Schriften, liegen in der App selbst. Es werden keine Inhalte von fremden Servern
          geladen, keine Cookies gesetzt und keine Analyse- oder Werbedienste eingebunden. Eine Content-Security-Policy
          verhindert technisch, dass die Seite andere Server kontaktiert
          {syncAvailable && ' (Ausnahme: die Datenbank, wenn du den Live-Abgleich nutzt)'}.
        </p>

        <h2>Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch (Art.
          15 bis 21 DSGVO) sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Der Betreiber
          {syncAvailable ? ' kann keine lesbaren Daten über dich einsehen' : ' speichert keine Daten über dich'}. Du
          kannst deinen Lernstand selbst einsehen (Profil → Meine Daten anzeigen) und löschen.
        </p>
      </section>

      <section className="band legal" id="lizenzen">
        <h2>Lizenzen</h2>
        <p>
          Die Lerninhalte sind eigene Texte und eigene Übungsaufgaben nach den Themen des IHK-Prüfungskatalogs, keine
          Original-Prüfungsaufgaben. Alle Grafiken wurden für FachByte erstellt.
        </p>
        <p>
          Code und Lerninhalte wurden mit KI (Claude von Anthropic) erstellt und können Fehler enthalten. Verbindlich
          sind immer die Angaben deiner IHK.
        </p>
        <ul>
          <li>
            FachByte ist Open Source: Code unter der MIT-Lizenz, Lerninhalte unter CC BY-SA 4.0.{' '}
            <a href="https://github.com/muhammedrishadpe/FachByte#lizenz" target="_blank" rel="noopener noreferrer">
              Quellcode und Lizenztexte auf GitHub
            </a>
          </li>
          <li>
            Schriften, SIL Open Font License 1.1: <a href="licenses/gabarito-OFL.txt">Gabarito</a>,{' '}
            <a href="licenses/inter-OFL.txt">Inter</a>, <a href="licenses/jetbrains-mono-OFL.txt">JetBrains Mono</a>
          </li>
          <li>
            Bibliotheken (React, React Router, Zustand, uqr, jsQR und weitere, MIT und Apache-2.0):{' '}
            <a href="licenses/third-party.txt">Lizenzhinweise</a>
          </li>
        </ul>
      </section>
    </>
  );
}
