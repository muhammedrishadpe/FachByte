// Datenschutzerklärung und Lizenzhinweise. Kurz und ehrlich: Was passiert mit welchen Daten?
import { Link } from 'react-router';

export function PrivacyPage() {
  return (
    <>
      <section className="band legal">
        <h1>Datenschutz</h1>
        <p className="lead">
          FachByte speichert deinen Lernstand nur auf deinem eigenen Gerät. Es gibt kein Konto, kein Tracking und keine
          Werbung
          {__CLASS_SITE__ ? ', nur ein technisch notwendiges Cookie für das Klassenpasswort' : ' und keine Cookies'}.
        </p>

        <h2>Verantwortlich</h2>
        <p>
          Verantwortlich für diese private, nicht kommerzielle Lernseite ist{' '}
          <span translate="no">Muhammed Rishad PE</span> (GitHub: <span translate="no">muhammedrishadpe</span>).
        </p>
        <p>
          E-Mail:{' '}
          <a href="mailto:m.rishad.pe@gmail.com" translate="no">
            m.rishad.pe@gmail.com
          </a>
        </p>
        <p>
          Schreibst du eine E-Mail, wird deine Nachricht nur verwendet, um dir zu antworten (Art. 6 Abs. 1 lit. f
          DSGVO), und danach gelöscht. Das Postfach liegt bei Gmail (Google).
        </p>

        {__CLASS_SITE__ ? <ClassHosting /> : <PagesHosting />}

        <h2>Dein Lernstand</h2>
        <p>
          Erledigte Lektionen, Antworten, Wiederholungstermine, Merkliste, XP, Lerntage, Prüfungsergebnisse, Erfolge,
          Prüfungsdatum, Wiederholungstag, Sprache und Farbschema (hell oder dunkel) werden im{' '}
          <b>Speicher deines Browsers</b> (localStorage) abgelegt. Das ist nötig, damit die App funktioniert (§ 25 Abs.
          2 Nr. 2 TDDDG), und wird nirgendwohin gesendet. Kein Name, keine E-Mail-Adresse, keine Gerätedaten. Löschen
          kannst du alles jederzeit unter <Link to="/profil#datenschutz">Profil → Alles zurücksetzen</Link> oder über
          die Browserdaten.
        </p>
        <p>
          Deine Antworten in einer Prüfungssimulation liegen ebenfalls nur im Speicher deines Browsers, damit beim
          Neuladen nichts verloren geht. Sie sind nicht in der Sicherungskopie enthalten und werden ersetzt, sobald du
          eine neue Simulation startest.
        </p>
        <p>
          Nutzt du die App innerhalb von Claude (claude.ai), wird der Lernstand stattdessen im privaten Speicherbereich
          deines Claude-Kontos gespeichert. Dafür gilt die Datenschutzerklärung von Anthropic.
        </p>

        <h2>Sicherungskopie</h2>
        <p>
          Speicherst du deinen Lernstand als Datei, legt dein Browser sie auf deinem Gerät ab. Die App sendet sie
          nirgendwohin. Du entscheidest selbst, wo du sie aufbewahrst.
        </p>

        <h2>Erinnerung im Kalender</h2>
        <p>
          Auf Wunsch erstellt die App eine Kalenderdatei für deinen Wiederholungstag. Sie entsteht auf deinem Gerät und
          enthält nur Wochentag, Uhrzeit, das Ende vor deiner Prüfung und den Link zur App. Fügst du sie einem
          Online-Kalender hinzu, gilt die Datenschutzerklärung dieses Kalenders.
        </p>

        <h2>Übersetzung</h2>
        <p>
          Wählst du eine andere Sprache, übersetzt die eingebaute Übersetzungsfunktion deines Browsers (z. B. Chrome
          oder Edge) direkt auf deinem Gerät. Die App sendet dafür keine Texte an einen Server.
        </p>

        <h2>Keine fremden Dienste</h2>
        <p>
          Alle Dateien, auch die Schriften, liegen in der App selbst. Es werden keine Inhalte von fremden Servern
          geladen{__CLASS_SITE__ ? '' : ', keine Cookies gesetzt'} und keine Analyse- oder Werbedienste eingebunden.
          Eine Content-Security-Policy verhindert technisch, dass die Seite andere Server kontaktiert.
        </p>

        <h2>Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch (Art.
          15 bis 21 DSGVO) sowie das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Außer einer
          E-Mail, die du selbst schickst, erhält der Betreiber keine Daten über dich. Du kannst deinen Lernstand selbst
          einsehen (Profil → Meine Daten anzeigen) und löschen.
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
            Bibliotheken (React, React Router, Zustand und weitere):{' '}
            <a href="licenses/third-party.txt">Lizenzhinweise</a>
          </li>
        </ul>
      </section>
    </>
  );
}

function PagesHosting() {
  return (
    <>
      <h2>Hosting bei GitHub Pages</h2>
      <p>
        Die Seite liegt bei GitHub Pages (GitHub, Inc., USA, ein Unternehmen von Microsoft). Beim Aufruf verarbeitet
        GitHub technisch notwendige Daten, insbesondere deine <b>IP-Adresse</b>, um die Seite auszuliefern und vor
        Angriffen zu schützen. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren Bereitstellung (Art. 6
        Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden. Einzelheiten stehen in der
        Datenschutzerklärung von GitHub (GitHub General Privacy Statement). Der Betreiber dieser Seite selbst erhält
        keine Besucherdaten.
      </p>
    </>
  );
}

/** Klassen-Seite: Die Kurzfassung für alle ohne Passwort steht in worker/pages.ts. */
function ClassHosting() {
  return (
    <>
      <h2>Hosting bei Cloudflare</h2>
      <p>
        Die Seite liegt bei Cloudflare, Inc. (USA). Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten,
        insbesondere deine <b>IP-Adresse</b>, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage
        ist das berechtigte Interesse an einer sicheren Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Grundlage ist der
        Vertrag zur Auftragsverarbeitung von Cloudflare. Dabei können Daten in die USA übermittelt werden. Dafür nutzt
        Cloudflare das EU-US Data Privacy Framework und Standardvertragsklauseln. Der Betreiber dieser Seite sieht nur
        zusammengefasste Zahlen, zum Beispiel die Anzahl der Aufrufe.
      </p>

      <h2>Klassenpasswort und Cookie</h2>
      <p>
        Alle nutzen dasselbe Passwort. Die Anmeldung verrät deshalb nicht, wer du bist. Nach der Anmeldung speichert
        dein Browser <b>ein technisch notwendiges Cookie</b> (__Host-fachbyte) für 90 Tage, damit du das Passwort nicht
        jedes Mal eingeben musst. Es enthält nur ein Ablaufdatum und eine Prüfsumme (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst
        es über die Browserdaten löschen.
      </p>
      <p>
        Gegen das Erraten des Passworts zählt Cloudflare die Anmeldeversuche je IP-Adresse für eine Minute (Art. 6 Abs.
        1 lit. f DSGVO).
      </p>
    </>
  );
}
