// Datenschutzerklärung und Lizenzhinweise. Kurz und ehrlich: Was passiert mit welchen Daten?
import { Link } from 'react-router';
import { chatAvailable } from '@/chat/transport';
import { syncAvailable } from '@/sync/remote';

const EXCEPTIONS = [
  syncAvailable && 'die Datenbank, wenn du den Live-Abgleich nutzt',
  chatAvailable && 'die KI, wenn du im KI-Chat eine Frage abschickst',
]
  .filter(Boolean)
  .join(', und ');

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

        {chatAvailable && <ChatPrivacy />}

        <h2>Fragen an ChatGPT, Claude oder Gemini (freiwillig)</h2>
        <p>
          FachByte kann eine fertige Frage zum aktuellen Thema zusammenstellen. FachByte sendet und speichert sie nicht.
          Erst wenn du ChatGPT, Claude oder Gemini antippst, kopiert dein Browser die Frage und öffnet die Seite des
          Anbieters in einem neuen Tab. Bei ChatGPT und Claude steht die Frage dabei in der Adresse, also auch im
          Verlauf deines Browsers.
        </p>
        <p>
          Dort chattest du ohne FachByte. Für den Chat ist der Anbieter verantwortlich, es gelten seine Bedingungen und
          Datenschutzhinweise: OpenAI (ChatGPT), Anthropic (Claude) oder Google (Gemini). Dabei können Daten in die USA
          gelangen, und manche Anbieter nutzen Chats zum Training ihrer KI, wenn du das in deinem Konto nicht
          ausschaltest. Gib keine persönlichen oder vertraulichen Daten ein, auch keine aus deinem Betrieb. Beachte das
          Mindestalter: Claude ist ab 18 Jahren, bei ChatGPT brauchst du unter 18 die Zustimmung deiner Eltern. Für
          Gemini gelten die Altersregeln deines Google-Kontos. FachByte steht in keiner Verbindung zu diesen Anbietern.
        </p>

        <h2>Keine fremden Dienste</h2>
        <p>
          Alle Dateien, auch die Schriften, liegen in der App selbst. Es werden keine Inhalte von fremden Servern
          geladen, keine Cookies gesetzt und keine Analyse- oder Werbedienste eingebunden. Eine Content-Security-Policy
          verhindert technisch, dass die Seite andere Server kontaktiert
          {EXCEPTIONS && ` (Ausnahme: ${EXCEPTIONS})`}. Links zu anderen Seiten öffnen sich nur, wenn du sie antippst.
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
          Original-Prüfungsaufgaben. Alle Grafiken sind selbst erstellt.
        </p>
        <ul>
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

function ChatPrivacy() {
  if (__ARTIFACT__)
    return (
      <>
        <h2>KI-Chat (freiwillig)</h2>
        <p>
          In dieser Probe-Version beantwortet Claude (Anthropic) deine Fragen über dein eigenes Claude-Konto. Dafür gilt
          die Datenschutzerklärung von Anthropic. FachByte speichert den Chat nicht, nach dem Neuladen ist er weg.
        </p>
      </>
    );
  return (
    <>
      <h2>KI-Chat (freiwillig)</h2>
      <p>
        Der KI-Chat ist ein Computerprogramm, kein Mensch. Erst wenn du eine Frage abschickst, gehen Daten an Cloudflare
        (Cloudflare, Inc., USA). Dort läuft das KI-Modell Gemma.
      </p>
      <ul>
        <li>
          <b>Was gesendet wird:</b> deine Frage, die letzten Fragen und Antworten aus diesem Chat, das Thema und die
          Sprache der App. Dein Lernstand, dein Name und dein Geräte-Code werden nicht gesendet.
        </li>
        <li>
          <b>IP-Adresse:</b> Cloudflare verarbeitet sie, um die Antwort zuzustellen. Außerdem zählt der Chat-Server
          damit für kurze Zeit die Fragen pro Minute, damit niemand den Chat missbraucht.
        </li>
        <li>
          <b>Speicherdauer:</b> FachByte speichert und protokolliert keine Fragen und Antworten. Der Chat steht nur auf
          deiner geöffneten Seite und ist nach dem Neuladen weg. Cloudflare nutzt die Inhalte nach eigenen Angaben nicht
          zum Training von KI-Modellen.
        </li>
        <li>
          <b>Rechtsgrundlage:</b> Bereitstellung der von dir gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO), Schutz
          vor Missbrauch (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare handelt als Auftragsverarbeiter. Dabei können Daten in
          die USA und andere Länder außerhalb der EU übermittelt werden; dafür gelten die Datenverarbeitungsbedingungen
          von Cloudflare mit Standardvertragsklauseln.
        </li>
      </ul>
      <p>
        Gib keine persönlichen oder vertraulichen Daten ein, auch keine aus deinem Betrieb. Die KI kann sich irren.
        Entscheidend ist, was in deinen Unterlagen und im Prüfungskatalog steht.
      </p>
    </>
  );
}
