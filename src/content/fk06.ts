// Fragenkomplex 06: Umsetzen, Integrieren und Prüfen von Maßnahmen zur IT-Sicherheit und zum Datenschutz
// (IHK-Prüfungskatalog AP1, LF 4).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk06: FkContent = {
  id: 'fk06',
  nr: '06',
  tks: {
    1: 'Regelungen zur IT-Sicherheit und zum Datenschutz anwenden',
    2: 'Schutzbedarfsanalyse nach BSI IT-Grundschutz',
    3: 'Arbeitsplatzbezogenes Sicherheitskonzept modellieren',
    4: 'Sicherheitskonzept umsetzen',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Schutzziele und Bedrohungen',
      min: 36,
      goal: 'Du kannst die Schutzziele Vertraulichkeit, Integrität und Verfügbarkeit erklären, Beispiele zuordnen und typische Bedrohungen wie Schadsoftware, Phishing und Social Engineering unterscheiden.',
      sum: [
        'Die drei Grundwerte (Schutzziele) der Informationssicherheit: Vertraulichkeit, Integrität, Verfügbarkeit (englisch CIA: Confidentiality, Integrity, Availability).',
        'Vertraulichkeit: Nur Berechtigte können die Daten lesen. Integrität: Daten sind vollständig und unverändert. Verfügbarkeit: Daten und Systeme sind nutzbar, wenn man sie braucht.',
        'Weitere Ziele: Authentizität (echt, Absender stimmt) und Verbindlichkeit (Nichtabstreitbarkeit).',
        'Eine Bedrohung nutzt eine Schwachstelle aus. Das Risiko ergibt sich aus Eintrittswahrscheinlichkeit und Schadenshöhe.',
        'Typische Bedrohungen: Schadsoftware (Virus, Wurm, Trojaner, Ransomware), Phishing, Social Engineering, Denial of Service, Fehlbedienung, Hardwaredefekt, Feuer und Wasser.',
      ],
      feyn: {
        q: 'Erkläre einer Kollegin an einem Beispiel aus dem Büro, welches Schutzziel jeweils verletzt ist.',
        a: 'Wenn jemand die Gehaltsliste auf dem Drucker liegen lässt und Fremde sie lesen, ist die Vertraulichkeit verletzt. Wenn ein Virus Zahlen in einer Rechnung ändert, ist die Integrität verletzt. Wenn der Server ausfällt und niemand an die Kundendaten kommt, ist die Verfügbarkeit verletzt.',
      },
      sections: [
        {
          h: 'Die drei Schutzziele',
          body: `<p>Informationssicherheit schützt Informationen, egal ob auf Papier, im Kopf oder im Computer. Das BSI nennt drei <b>Grundwerte</b>, oft <b>Schutzziele</b> genannt:</p>
<table class="t"><thead><tr><th>Schutzziel</th><th>Bedeutung</th><th>verletzt, wenn …</th><th>typische Maßnahme</th></tr></thead><tbody>
<tr><td><b>Vertraulichkeit</b></td><td>Nur Berechtigte können die Informationen sehen.</td><td>ein Fremder die Kundendatei liest</td><td>Verschlüsselung, Zugriffsrechte, Bildschirmsperre</td></tr>
<tr><td><b>Integrität</b></td><td>Informationen sind korrekt, vollständig und nicht unbemerkt verändert.</td><td>jemand den Betrag einer Überweisung ändert</td><td>Hashwerte, digitale Signatur, Rechtekonzept, Protokollierung</td></tr>
<tr><td><b>Verfügbarkeit</b></td><td>Systeme und Daten sind nutzbar, wenn sie gebraucht werden.</td><td>der Server ausfällt oder Ransomware alles verschlüsselt</td><td>Backup, RAID, USV, Redundanz, Wartung</td></tr></tbody></table>
<p>Dazu kommen oft:</p>
<ul><li><b>Authentizität:</b> Die Information oder Person ist echt, der Absender ist der, der er vorgibt zu sein.</li>
<li><b>Verbindlichkeit</b> (Nichtabstreitbarkeit): Jemand kann später nicht abstreiten, eine Nachricht gesendet oder etwas getan zu haben.</li></ul>
<div class="tipp"><b>Eselsbrücke:</b> <b>V</b>ertraulichkeit, <b>I</b>ntegrität, <b>V</b>erfügbarkeit: „VIV“, englisch „CIA“.</div>
<div class="bsp"><b>Ein Vorfall kann mehrere Ziele verletzen:</b> Ein unverschlüsseltes Notebook wird gestohlen. Der Dieb kann die Daten lesen: <b>Vertraulichkeit</b>. Die Mitarbeiterin kann nicht arbeiten, und nicht gesicherte Dateien fehlen: <b>Verfügbarkeit</b>. Die Integrität ist nur betroffen, wenn jemand Daten verändert. Begründe in der Prüfung jedes Ziel einzeln.</div>`,
          check: {
            type: 'match',
            q: 'Welches Schutzziel ist verletzt?',
            pairs: [
              ['Ein Unbefugter liest vertrauliche Personalakten', 'Vertraulichkeit'],
              ['Ein Angreifer ändert unbemerkt Preise im Onlineshop', 'Integrität'],
              ['Nach einem Stromausfall ist der Mailserver zwei Tage nicht erreichbar', 'Verfügbarkeit'],
            ],
            explain:
              'Lesen durch Unbefugte = Vertraulichkeit. Unbemerkte Änderung = Integrität. Nicht nutzbar = Verfügbarkeit.',
          },
        },
        {
          h: 'Bedrohung, Schwachstelle, Risiko',
          body: `<ul><li><b>Bedrohung:</b> etwas, das Schaden anrichten kann, zum Beispiel ein Angreifer, Schadsoftware, Feuer oder ein Bedienfehler.</li>
<li><b>Schwachstelle:</b> eine Lücke, durch die eine Bedrohung wirken kann, zum Beispiel fehlende Updates, schwaches Passwort, offener Serverraum.</li>
<li><b>Gefährdung:</b> eine Bedrohung, die auf eine konkrete Schwachstelle trifft.</li>
<li><b>Risiko:</b> wie wahrscheinlich ein Schaden ist und wie groß er wäre. Vereinfacht: <b>Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe</b>.</li></ul>
<div class="bsp"><b>Beispiel:</b> Bedrohung: Ransomware per E-Mail. Schwachstelle: Mitarbeitende öffnen Anhänge, Backups liegen im selben Netz. Risiko: hoch, weil wahrscheinlich und mit großem Schaden.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Windows-PC hat seit Monaten keine Sicherheitsupdates bekommen. Was ist das im Sinne der Informationssicherheit?',
            options: ['Eine Bedrohung', 'Eine Schwachstelle', 'Ein Schutzziel', 'Eine Zertifizierung'],
            answer: 1,
            explain:
              'Fehlende Updates sind eine Lücke, durch die eine Bedrohung (zum Beispiel Schadsoftware) wirken kann: eine Schwachstelle.',
          },
        },
        {
          h: 'Typische Bedrohungen',
          body: `<table class="t"><thead><tr><th>Bedrohung</th><th>Erklärung</th></tr></thead><tbody>
<tr><td><b>Virus</b></td><td>Schadcode, der sich an Dateien oder Programme hängt und sich beim Ausführen verbreitet</td></tr>
<tr><td><b>Wurm</b></td><td>verbreitet sich selbstständig über Netzwerke, ohne dass jemand etwas öffnen muss</td></tr>
<tr><td><b>Trojaner</b></td><td>tarnt sich als nützliches Programm und öffnet heimlich einen Zugang oder stiehlt Daten</td></tr>
<tr><td><b>Ransomware</b></td><td>verschlüsselt Daten und erpresst Lösegeld (greift vor allem die Verfügbarkeit an)</td></tr>
<tr><td><b>Spyware, Keylogger</b></td><td>spioniert Eingaben und Daten aus</td></tr>
<tr><td><b>Phishing</b></td><td>gefälschte E-Mails oder Webseiten, die Zugangsdaten abfragen</td></tr>
<tr><td><b>Social Engineering</b></td><td>Manipulation von Menschen, zum Beispiel falscher „IT-Support“ am Telefon, der nach dem Passwort fragt</td></tr>
<tr><td><b>DoS / DDoS</b></td><td>Überlastung eines Dienstes durch sehr viele Anfragen, von einem bzw. vielen Rechnern</td></tr>
<tr><td><b>höhere Gewalt, technisches Versagen, Fehlbedienung</b></td><td>Feuer, Wasser, Blitz, defekte Festplatte, versehentlich gelöschte Dateien</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Der Mensch ist oft das schwächste Glied. Deshalb gehören Schulungen (Sicherheitsbewusstsein) zu jedem Sicherheitskonzept.</div>
<p><b>Phishing erkennen, worauf du achtest:</b></p>
<ul><li>Die Absenderadresse sieht fast richtig aus, zum Beispiel <code>support@flrma.example</code> statt <code>support@firma.example</code>.</li>
<li>Es wird Druck gemacht: „Ihr Konto wird in 2 Stunden gesperrt.“</li>
<li>Du sollst Passwort, PIN oder Zahlungsdaten eingeben.</li>
<li>Der Link führt woanders hin als der Text sagt. Mit der Maus darüberfahren, ohne zu klicken, dann siehst du das echte Ziel.</li>
<li>Ein unerwarteter Anhang, zum Beispiel eine angebliche Rechnung als ZIP-Datei.</li></ul>
<p><b>Richtig reagieren:</b> nicht klicken, nicht antworten, der IT melden. Im Zweifel den Absender über eine Telefonnummer anrufen, die du schon kennst.</p>`,
          check: {
            type: 'mc',
            q: 'Ein Anrufer gibt sich als IT-Support aus und bittet eine Mitarbeiterin, ihm ihr Passwort zu nennen. Wie heißt diese Angriffsart?',
            options: ['Wurm', 'Social Engineering', 'DDoS', 'Ransomware'],
            answer: 1,
            explain: 'Der Angreifer manipuliert einen Menschen statt die Technik: Social Engineering.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Maßnahmen, TOM, Beauftragte und Sicherheitsrichtlinien',
      min: 46,
      goal: 'Du kannst technische, organisatorische, personelle und infrastrukturelle Maßnahmen unterscheiden, IT-Sicherheitsbeauftragten und Datenschutzbeauftragten abgrenzen, eine Passwort-Policy erklären und den Aufbau des BSI IT-Grundschutz-Kompendiums beschreiben.',
      sum: [
        'TOM = technische und organisatorische Maßnahmen. Die DSGVO (Art. 32) verlangt sie zum Schutz personenbezogener Daten.',
        'Maßnahmenarten: technisch (Virenschutz, Firewall, Verschlüsselung), organisatorisch (Richtlinien, Rechtekonzept), personell (Schulung, Vertretung), infrastrukturell (Schloss, Brandschutz, USV).',
        'IT-Sicherheitsbeauftragter (ISB): kümmert sich um die gesamte Informationssicherheit. Datenschutzbeauftragter (DSB): überwacht den Schutz personenbezogener Daten, gesetzlich vorgeschrieben ab 20 Personen, die ständig personenbezogene Daten automatisiert verarbeiten.',
        'Eine Passwort-Policy regelt Länge, Aufbau, Umgang und Mehrfaktor-Authentifizierung. Das BSI empfiehlt lange Passwörter statt häufigem Wechsel.',
        'Das BSI IT-Grundschutz-Kompendium enthält Bausteine (zum Beispiel SYS.2.1 Allgemeiner Client) mit Anforderungen für typische Komponenten.',
      ],
      feyn: {
        q: 'Ein Kollege fragt: „Wir haben doch einen Datenschutzbeauftragten. Wozu brauchen wir noch einen IT-Sicherheitsbeauftragten?“ Erkläre es.',
        a: 'Der Datenschutzbeauftragte kümmert sich nur um personenbezogene Daten und darum, dass die DSGVO eingehalten wird. Der IT-Sicherheitsbeauftragte schützt alle Informationen und Systeme, also auch Baupläne, Preise und die Verfügbarkeit der Server. Beide arbeiten zusammen, haben aber verschiedene Aufgaben. Eine Person sollte nicht beides sein, weil der DSB den ISB auch kontrollieren muss.',
      },
      sections: [
        {
          h: 'Arten von Schutzmaßnahmen und TOM',
          body: `<table class="t"><thead><tr><th>Art</th><th>Beispiele</th></tr></thead><tbody>
<tr><td><b>technisch</b></td><td>Virenschutz, Personal Firewall, Verschlüsselung, Backup, Updates, Zwei-Faktor-Anmeldung, Protokollierung</td></tr>
<tr><td><b>organisatorisch</b></td><td>Sicherheitsrichtlinien (Passwort-Policy, Clean Desk), Berechtigungskonzept, Vier-Augen-Prinzip, Notfallplan, Regeln für Besucher</td></tr>
<tr><td><b>personell</b></td><td>Schulungen und Sensibilisierung, Verpflichtung auf Vertraulichkeit, Vertretungsregeln, geregeltes Ausscheiden (Konten sperren)</td></tr>
<tr><td><b>infrastrukturell</b> (baulich)</td><td>abschließbarer Serverraum, Zutrittskontrolle, Brandmelder, Klimaanlage, USV, Schutz vor Wasser</td></tr></tbody></table>
<p>Die DSGVO spricht in Art. 32 von <b>TOM</b>, <b>technischen und organisatorischen Maßnahmen</b>. Gemeint ist: Ein Unternehmen muss passend zum Risiko alles Nötige tun, um personenbezogene Daten zu schützen, zum Beispiel durch Pseudonymisierung, Verschlüsselung, Sicherung der Verfügbarkeit und regelmäßige Überprüfung. Die TOM werden schriftlich dokumentiert.</p>
<div class="fehler"><b>Typischer Fehler:</b> Eine Schulung als „technische“ Maßnahme bezeichnen. Schulung ist <b>personell</b>, die Richtlinie dazu <b>organisatorisch</b>.</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Maßnahme der richtigen Art zu.',
            pairs: [
              ['Festplattenverschlüsselung mit BitLocker', 'technisch'],
              ['Clean-Desk-Richtlinie', 'organisatorisch'],
              ['Jährliche Phishing-Schulung', 'personell'],
              ['Brandmeldeanlage im Serverraum', 'infrastrukturell'],
            ],
            explain: 'Technik = technisch, Regeln = organisatorisch, Menschen = personell, Gebäude = infrastrukturell.',
          },
        },
        {
          h: 'IT-Sicherheitsbeauftragter und Datenschutzbeauftragter',
          body: `<table class="t"><thead><tr><th></th><th>IT-Sicherheitsbeauftragter (ISB)</th><th>Datenschutzbeauftragter (DSB)</th></tr></thead><tbody>
<tr><td>schützt</td><td><b>alle</b> Informationen und IT-Systeme</td><td><b>personenbezogene</b> Daten, also die Rechte der Menschen</td></tr>
<tr><td>Grundlage</td><td>Entscheidung der Leitung, Standards wie BSI IT-Grundschutz oder ISO 27001 (für manche Branchen gesetzlich verlangt)</td><td>DSGVO Art. 37 bis 39 und § 38 BDSG</td></tr>
<tr><td>Pflicht?</td><td>meist freiwillig, empfohlen</td><td>Pflicht, wenn in der Regel <b>mindestens 20 Personen ständig</b> mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind, oder bei besonders sensiblen Daten</td></tr>
<tr><td>Aufgaben</td><td>Sicherheitskonzept, Schutzbedarfsanalyse, Sicherheitsvorfälle, Schulungen, Berichte an die Leitung</td><td>beraten, Einhaltung des Datenschutzes überwachen, Ansprechpartner für Betroffene und Aufsichtsbehörde, Schulungen</td></tr>
<tr><td>Stellung</td><td>berichtet direkt an die Leitung</td><td><b>weisungsfrei</b>, darf wegen seiner Aufgabe nicht benachteiligt werden</td></tr></tbody></table>
<p>Beide arbeiten eng zusammen. Eine Person sollte nicht beides gleichzeitig sein, weil es zu Interessenkonflikten kommen kann: Der DSB muss auch prüfen, was der ISB umsetzt. Auch die Leitung oder der IT-Leiter sollten nicht DSB sein, weil sie sich sonst selbst kontrollieren.</p>`,
          check: {
            type: 'mc',
            q: 'Ab wann muss ein Unternehmen in Deutschland nach § 38 BDSG einen Datenschutzbeauftragten benennen?',
            options: [
              'Ab 5 Mitarbeitenden insgesamt',
              'Wenn in der Regel mindestens 20 Personen ständig personenbezogene Daten automatisiert verarbeiten',
              'Erst ab 250 Mitarbeitenden',
              'Nur wenn das Unternehmen eine Website hat',
            ],
            answer: 1,
            explain:
              '§ 38 BDSG: in der Regel mindestens 20 Personen ständig mit automatisierter Verarbeitung personenbezogener Daten beschäftigt (bei besonders sensiblen Verarbeitungen auch darunter).',
          },
        },
        {
          h: 'Sicherheitsrichtlinien: die Passwort-Policy',
          body: `<p>Eine <b>IT-Sicherheitsrichtlinie</b> ist eine verbindliche Regel im Unternehmen. Ein wichtiges Beispiel ist die <b>Passwort-Policy</b>. Sie regelt zum Beispiel:</p>
<ul><li><b>Länge und Aufbau:</b> lieber lang als kompliziert. Das BSI empfiehlt zum Beispiel lange Passphrasen (etwa 20 bis 25 Zeichen, auch aus Wörtern) oder kürzere Passwörter (8 bis 12 Zeichen) mit vier Zeichenarten.</li>
<li><b>Keine leicht zu erratenden Passwörter:</b> keine Namen, Geburtstage, Wörter aus dem Wörterbuch, keine bekannten geleakten Passwörter.</li>
<li><b>Jedes Konto ein eigenes Passwort</b>, ein Passwortmanager ist erlaubt und empfohlen.</li>
<li><b>Wechsel bei Verdacht</b> auf Kompromittierung. Ein regelmäßiger Zwangswechsel ohne Anlass wird vom BSI nicht mehr empfohlen, weil er zu schwachen Mustern führt („Sommer2026!“, „Herbst2026!“).</li>
<li><b>Zwei-Faktor-Authentifizierung</b> für wichtige Zugänge, zum Beispiel Fernzugriff und Administration.</li>
<li><b>Umgang:</b> Passwort nicht weitergeben, nicht aufschreiben und an den Monitor kleben, nie per E-Mail schicken. Kein echter Support fragt nach deinem Passwort.</li>
<li><b>Technik:</b> Sperre nach mehreren Fehlversuchen, Passwörter nur als Hash speichern, Standardpasswörter von Geräten sofort ändern.</li></ul>
<p>Weitere typische Richtlinien: <b>Clean Desk</b> (keine Unterlagen offen liegen lassen), <b>Bildschirmsperre</b> beim Verlassen (Windows + L), Nutzung privater Geräte (BYOD), Umgang mit USB-Sticks, E-Mail und Internet.</p>
<p><b>Warum hilft Länge so viel?</b> Rechnen wir nur mit Kleinbuchstaben (26 Zeichen):</p>
<ul><li>8 Zeichen: 26<sup>8</sup> ≈ 209 Milliarden Möglichkeiten</li><li>12 Zeichen: 26<sup>12</sup> ≈ 95 Billiarden Möglichkeiten, also rund 457.000-mal so viele</li></ul>
<p>Jedes weitere Zeichen macht das Ausprobieren 26-mal so aufwendig.</p>
<p><b>Virenschutz richtig betreiben:</b> Echtzeitschutz einschalten, Signaturen automatisch aktualisieren, regelmäßig ganz prüfen und Meldungen zentral auswerten. Ein Virenschutz findet nicht jede neue Schadsoftware. Er ersetzt also weder Updates noch Vorsicht.</p>`,
          check: {
            type: 'mc',
            q: 'Welche Regel entspricht den aktuellen Empfehlungen des BSI für Passwörter?',
            options: [
              'Alle 30 Tage muss ohne Anlass ein neues Passwort gesetzt werden',
              'Lange Passwörter oder Passphrasen, für jedes Konto ein eigenes, Wechsel bei Verdacht',
              'Ein einziges sicheres Passwort für alle Konten',
              'Passwörter am besten auf einen Zettel unter die Tastatur legen',
            ],
            answer: 1,
            explain:
              'Das BSI empfiehlt lange, einzigartige Passwörter und einen Wechsel bei Verdacht. Zwangswechsel ohne Anlass führen zu schwachen Mustern.',
          },
        },
        {
          h: 'Das BSI IT-Grundschutz-Kompendium',
          body: `<p>Das <b>BSI</b> (Bundesamt für Sicherheit in der Informationstechnik) beschreibt mit dem <b>IT-Grundschutz</b>, wie man ein normales Sicherheitsniveau erreicht. Dazu gehören die <b>BSI-Standards</b> 200-1 (ISMS), 200-2 (Vorgehen nach IT-Grundschutz), 200-3 (Risikoanalyse), 200-4 (Notfallmanagement) und das <b>IT-Grundschutz-Kompendium</b>.</p>
<p>Das Kompendium besteht aus <b>Bausteinen</b>. Jeder Baustein beschreibt für ein Thema die Gefährdungen und <b>Anforderungen</b> (Maßnahmen). Die Bausteine sind in Schichten sortiert:</p>
<table class="t"><thead><tr><th>Schicht</th><th>Thema</th><th>Beispiel-Baustein</th></tr></thead><tbody>
<tr><td>ISMS</td><td>Sicherheitsmanagement</td><td>ISMS.1 Sicherheitsmanagement</td></tr>
<tr><td>ORP</td><td>Organisation und Personal</td><td>ORP.4 Identitäts- und Berechtigungsmanagement</td></tr>
<tr><td>CON</td><td>Konzepte und Vorgehensweisen</td><td>CON.3 Datensicherungskonzept</td></tr>
<tr><td>OPS</td><td>Betrieb</td><td>OPS.1.1.4 Schutz vor Schadprogrammen</td></tr>
<tr><td>DER</td><td>Detektion und Reaktion</td><td>DER.2.1 Behandlung von Sicherheitsvorfällen</td></tr>
<tr><td>APP</td><td>Anwendungen</td><td>APP.1.1 Office-Produkte</td></tr>
<tr><td>SYS</td><td>IT-Systeme</td><td>SYS.2.1 Allgemeiner Client</td></tr>
<tr><td>NET</td><td>Netze und Kommunikation</td><td>NET.2.2 WLAN-Nutzung</td></tr>
<tr><td>INF</td><td>Infrastruktur</td><td>INF.7 Büroarbeitsplatz</td></tr>
<tr><td>IND</td><td>Industrielle IT</td><td>IND.2.1 Allgemeine ICS-Komponente</td></tr></tbody></table>
<p>Die Anforderungen sind gestuft: <b>Basis-Anforderungen</b> (immer zuerst umsetzen), <b>Standard-Anforderungen</b> (für normalen Schutzbedarf) und <b>Anforderungen bei erhöhtem Schutzbedarf</b>.</p>
<div class="bsp"><b>Auszug, sinngemäß aus SYS.2.1 Allgemeiner Client:</b> Benutzer authentisieren sich, Updates werden zeitnah eingespielt, ein Schutz vor Schadprogrammen ist aktiv, nicht benötigte Dienste und Schnittstellen sind deaktiviert, Daten werden regelmäßig gesichert.</div>
<div class="tipp"><b>Gut zu wissen:</b> Seit 2026 gibt es zusätzlich den Nachfolger <b>Grundschutz++</b> (BSI-Standard 300-1). Das Kompendium mit seinen Bausteinen wird in einer Übergangszeit weiter genutzt. Für die Prüfung lernst du die Bausteine, die Schutzbedarfskategorien und das Vorgehen aus dieser Lektion.</div>`,
          check: {
            type: 'mc',
            q: 'Was enthält ein Baustein im BSI IT-Grundschutz-Kompendium?',
            options: [
              'Werbung für geprüfte Produkte',
              'Gefährdungen und Anforderungen (Maßnahmen) für ein bestimmtes Thema, zum Beispiel einen Client',
              'Nur Gesetzestexte der DSGVO',
              'Preise für Sicherheitssoftware',
            ],
            answer: 1,
            explain:
              'Ein Baustein beschreibt für ein Thema (zum Beispiel SYS.2.1 Allgemeiner Client) die Gefährdungen und die Anforderungen.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 1,
      title: 'Datenschutz: DSGVO, BDSG und personenbezogene Daten',
      min: 42,
      goal: 'Du kannst erklären, was personenbezogene Daten sind, die Grundsätze der DSGVO nennen und sagen, wann eine Verarbeitung erlaubt ist.',
      sum: [
        'Die DSGVO gilt in der ganzen EU, das BDSG ergänzt sie in Deutschland.',
        'Personenbezogene Daten: alle Informationen über eine identifizierte oder identifizierbare natürliche Person (Name, E-Mail, IP-Adresse, Personalnummer, Standort …).',
        'Besondere Kategorien (Art. 9): Gesundheit, Religion, politische Meinung, ethnische Herkunft, Gewerkschaft, Sexualleben, genetische und biometrische Daten. Besonders geschützt.',
        'Grundsätze (Art. 5): rechtmäßig und transparent, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit, Rechenschaftspflicht.',
        'Verboten mit Erlaubnisvorbehalt: Eine Verarbeitung braucht eine Rechtsgrundlage nach Art. 6, zum Beispiel Einwilligung, Vertrag oder gesetzliche Pflicht.',
      ],
      feyn: {
        q: 'Erkläre, warum eine IP-Adresse ein personenbezogenes Datum sein kann.',
        a: 'Personenbezogen ist alles, womit man eine Person identifizieren kann, auch über Umwege. Der Internetanbieter weiß, welchem Anschluss eine IP-Adresse zu welcher Zeit gehört hat. Zusammen mit diesen Daten kann man also herausfinden, wer dahintersteckt. Deshalb gilt die IP-Adresse als personenbezogen.',
      },
      sections: [
        {
          h: 'DSGVO und BDSG',
          body: `<p>Die <b>DSGVO</b> (Datenschutz-Grundverordnung) gilt seit Mai 2018 direkt in allen EU-Staaten. Sie schützt <b>natürliche Personen</b> (Menschen, nicht Firmen) bei der Verarbeitung ihrer Daten.</p>
<p>Das <b>BDSG</b> (Bundesdatenschutzgesetz) <b>ergänzt</b> die DSGVO in Deutschland dort, wo sie Spielraum lässt, zum Beispiel bei der Pflicht zum Datenschutzbeauftragten (§ 38) und beim Beschäftigtendatenschutz (§ 26).</p>
<p><b>Verarbeitung</b> ist fast alles, was man mit Daten tun kann: erheben, speichern, ändern, lesen, übermitteln, löschen.</p>`,
          check: {
            type: 'mc',
            q: 'Wen schützt die DSGVO?',
            options: [
              'Unternehmen und ihre Geschäftsgeheimnisse',
              'Natürliche Personen und ihre Daten',
              'Nur Behörden',
              'Nur Kunden außerhalb der EU',
            ],
            answer: 1,
            explain:
              'Die DSGVO schützt Menschen (natürliche Personen). Geschäftsgeheimnisse schützt ein anderes Gesetz.',
          },
        },
        {
          h: 'Personenbezogene Daten',
          body: `<p><b>Personenbezogene Daten</b> sind alle Informationen, die sich auf eine <b>identifizierte oder identifizierbare</b> natürliche Person beziehen (Art. 4 DSGVO). Identifizierbar heißt: Man kann die Person direkt oder mit Zusatzwissen bestimmen.</p>
<table class="t"><thead><tr><th>personenbezogen</th><th>nicht personenbezogen</th></tr></thead><tbody>
<tr><td>Name, Adresse, Geburtsdatum, Telefonnummer</td><td>anonyme Statistik („42 % der Kunden kommen aus Bayern“)</td></tr>
<tr><td>E-Mail-Adresse, auch max.mustermann@firma.de</td><td>info@firma.de (wenn kein Mensch erkennbar ist)</td></tr>
<tr><td>IP-Adresse, Gerätekennung, Standortdaten</td><td>Daten über eine GmbH (Umsatz, Handelsregister)</td></tr>
<tr><td>Personalnummer, Kontonummer, Kfz-Kennzeichen, Foto</td><td>technische Daten eines Druckers ohne Bezug zu einer Person</td></tr></tbody></table>
<p><b>Besondere Kategorien</b> (Art. 9) sind besonders schutzwürdig und dürfen nur in Ausnahmen verarbeitet werden: Gesundheitsdaten, genetische und biometrische Daten (zum Beispiel Fingerabdruck zur Anmeldung), ethnische Herkunft, politische Meinung, religiöse Überzeugung, Gewerkschaftszugehörigkeit, Sexualleben und sexuelle Orientierung.</p>`,
          check: {
            type: 'multi',
            q: 'Welche Angaben sind personenbezogene Daten? (mehrere Antworten)',
            options: [
              'Die IP-Adresse eines Kunden',
              'Die Personalnummer einer Mitarbeiterin',
              'Der Jahresumsatz einer GmbH',
              'Das Foto eines Mitarbeiters auf der Website',
            ],
            answer: [0, 1, 3],
            explain:
              'IP-Adresse, Personalnummer und Foto beziehen sich auf Menschen. Der Umsatz einer GmbH betrifft eine juristische Person.',
          },
        },
        {
          h: 'Grundsätze und Rechtsgrundlagen',
          body: `<p><b>Grundsätze nach Art. 5 DSGVO:</b></p>
<table class="t"><thead><tr><th>Grundsatz</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Rechtmäßigkeit, Treu und Glauben, Transparenz</td><td>nur mit Rechtsgrundlage, fair, für Betroffene nachvollziehbar</td></tr>
<tr><td>Zweckbindung</td><td>nur für den vorher festgelegten Zweck</td></tr>
<tr><td>Datenminimierung</td><td>nur so viele Daten wie nötig</td></tr>
<tr><td>Richtigkeit</td><td>Daten müssen stimmen, falsche werden berichtigt oder gelöscht</td></tr>
<tr><td>Speicherbegrenzung</td><td>nur so lange wie nötig, danach löschen</td></tr>
<tr><td>Integrität und Vertraulichkeit</td><td>durch TOM geschützt</td></tr>
<tr><td>Rechenschaftspflicht</td><td>das Unternehmen muss die Einhaltung nachweisen können</td></tr></tbody></table>
<p><b>Verbot mit Erlaubnisvorbehalt:</b> Grundsätzlich ist die Verarbeitung verboten, außer es gibt eine <b>Rechtsgrundlage nach Art. 6</b>:</p>
<ol type="a"><li><b>Einwilligung</b> der betroffenen Person</li>
<li><b>Vertrag</b> oder vorvertragliche Maßnahmen (Lieferadresse für eine Bestellung)</li>
<li><b>rechtliche Verpflichtung</b> (Rechnungen 8 Jahre aufbewahren)</li>
<li><b>lebenswichtige Interessen</b></li>
<li><b>öffentliche Aufgabe</b></li>
<li><b>berechtigtes Interesse</b>, wenn die Interessen der Person nicht überwiegen (Videoüberwachung des Lagers gegen Diebstahl, mit Hinweisschild)</li></ol>
<div class="bsp"><b>Einen Fall prüfen:</b> Eine Firma will die Geburtstage aller Mitarbeitenden im Intranet zeigen.<br>
1. Personenbezogen? <b>Ja</b>, Name und Geburtstag.<br>
2. Rechtsgrundlage? Für den Arbeitsvertrag ist die Anzeige nicht nötig. Also braucht es eine freiwillige <b>Einwilligung</b>.<br>
3. Datenminimierung? Tag und Monat reichen, das Geburtsjahr weglassen.<br>
4. Speicherbegrenzung? Beim Ausscheiden löschen.</div>
<p><b>Wichtige Pflichten im Betrieb:</b></p>
<ul><li><b>Verzeichnis von Verarbeitungstätigkeiten</b> (Art. 30): Liste, welche Daten wozu verarbeitet werden, wer sie bekommt und wann sie gelöscht werden.</li>
<li><b>Auftragsverarbeitungsvertrag</b> (AVV, Art. 28): nötig, wenn ein Dienstleister Daten in unserem Auftrag verarbeitet, zum Beispiel ein Cloud-Anbieter.</li>
<li><b>Datenschutz-Folgenabschätzung</b> (Art. 35): Prüfung vorab, wenn ein hohes Risiko für die Menschen besteht.</li></ul>`,
          check: {
            type: 'mc',
            q: 'Ein Onlineshop fragt bei der Bestellung auch nach Geburtsdatum und Religion, obwohl er sie nicht braucht. Gegen welchen Grundsatz verstößt er vor allem?',
            options: ['Datenminimierung', 'Richtigkeit', 'Verfügbarkeit', 'Rechenschaftspflicht'],
            answer: 0,
            explain: 'Es werden mehr Daten erhoben als für die Bestellung nötig: Verstoß gegen die Datenminimierung.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 1,
      title: 'Betroffenenrechte, Einwilligung, Anonymisierung und Pseudonymisierung',
      min: 40,
      goal: 'Du kannst die Rechte der Betroffenen nennen, die Anforderungen und Folgen einer Einwilligung erklären, die Konsequenzen von Verstößen kennen und Anonymisierung von Pseudonymisierung unterscheiden.',
      sum: [
        'Rechte der Betroffenen: Information, Auskunft, Berichtigung, Löschung („Recht auf Vergessenwerden“), Einschränkung, Datenübertragbarkeit, Widerspruch.',
        'Auskunft muss in der Regel innerhalb eines Monats erteilt werden.',
        'Einwilligung: freiwillig, informiert, für einen bestimmten Zweck, eindeutig (aktiv, kein vorangekreuztes Kästchen), jederzeit widerrufbar. Das Unternehmen muss sie nachweisen.',
        'Verstöße: Bußgeld bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes, Schadensersatz, Imageschaden. Datenpannen innerhalb von 72 Stunden an die Aufsichtsbehörde melden.',
        'Anonymisierung: Personenbezug ist endgültig entfernt, die DSGVO gilt nicht mehr. Pseudonymisierung: Name wird durch Kennung ersetzt, mit Zusatzwissen ist die Person wieder bestimmbar, die DSGVO gilt weiter.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Anonymisierung und Pseudonymisierung an einer Mitarbeiterbefragung.',
        a: 'Bei Pseudonymisierung bekommt jede Person eine Nummer statt ihres Namens. Die Personalabteilung hat aber eine Liste, welche Nummer zu wem gehört. Man kann also zurückverfolgen, wer was gesagt hat. Bei Anonymisierung gibt es keine solche Liste, und die Antworten sind so zusammengefasst, dass niemand mehr bestimmbar ist. Pseudonymisierte Daten bleiben personenbezogen, anonyme nicht.',
      },
      sections: [
        {
          h: 'Rechte der betroffenen Personen',
          body: `<table class="t"><thead><tr><th>Recht</th><th>Artikel</th><th>Inhalt</th></tr></thead><tbody>
<tr><td>Information</td><td>Art. 13, 14</td><td>beim Erheben erfahren: wer, was, wozu, wie lange, welche Rechte</td></tr>
<tr><td><b>Auskunft</b></td><td>Art. 15</td><td>erfahren, welche Daten gespeichert sind, mit kostenloser Kopie</td></tr>
<tr><td>Berichtigung</td><td>Art. 16</td><td>falsche Daten korrigieren lassen</td></tr>
<tr><td><b>Löschung</b></td><td>Art. 17</td><td>„Recht auf Vergessenwerden“, wenn der Zweck entfallen ist oder die Einwilligung widerrufen wurde (außer gesetzliche Aufbewahrungspflicht)</td></tr>
<tr><td>Einschränkung</td><td>Art. 18</td><td>Daten sperren statt löschen, zum Beispiel während strittig ist, ob sie stimmen</td></tr>
<tr><td>Datenübertragbarkeit</td><td>Art. 20</td><td>Daten in einem gängigen, maschinenlesbaren Format bekommen, um den Anbieter zu wechseln</td></tr>
<tr><td>Widerspruch</td><td>Art. 21</td><td>der Verarbeitung widersprechen, zum Beispiel bei Direktwerbung</td></tr></tbody></table>
<p>Das Unternehmen muss in der Regel <b>innerhalb eines Monats</b> antworten (Art. 12). In schwierigen Fällen kann die Frist um zwei Monate verlängert werden, mit Begründung.</p>
<div class="bsp"><b>Eine Auskunftsanfrage bearbeiten:</b> Ein Kunde fragt per E-Mail, welche Daten gespeichert sind.<br>1. Eingang mit Datum festhalten, die Frist von einem Monat läuft.<br>2. An den Datenschutzbeauftragten oder die zuständige Stelle geben.<br>3. Prüfen, ob der Absender wirklich dieser Kunde ist.<br>4. Daten aus allen Systemen zusammenstellen.<br>5. Verständlich, kostenlos und auf sicherem Weg antworten, dann dokumentieren.</div>
<div class="fehler"><b>Typischer Fehler:</b> „Der Kunde will gelöscht werden, also löschen wir alles.“ Rechnungen müssen wegen des Steuerrechts 8 Jahre aufbewahrt werden. Sie werden bis dahin <b>gesperrt</b> und erst danach gelöscht. Werbedaten löscht man sofort.</div>`,
          check: {
            type: 'match',
            q: 'Ordne das Betroffenenrecht dem Wunsch zu.',
            pairs: [
              ['„Welche Daten haben Sie über mich gespeichert?“', 'Auskunft'],
              ['„Meine Adresse ist falsch, bitte korrigieren.“', 'Berichtigung'],
              ['„Bitte löschen Sie mein Kundenkonto komplett.“', 'Löschung'],
              ['„Geben Sie mir meine Daten als Datei für den neuen Anbieter.“', 'Datenübertragbarkeit'],
            ],
            explain: 'Art. 15 Auskunft, Art. 16 Berichtigung, Art. 17 Löschung, Art. 20 Datenübertragbarkeit.',
          },
        },
        {
          h: 'Die Einwilligung und ihre Konsequenzen',
          body: `<p>Eine <b>Einwilligung</b> ist nur wirksam, wenn sie:</p>
<ul><li><b>freiwillig</b> ist (keine Nachteile bei Ablehnung, kein Koppeln an Dinge, die damit nichts zu tun haben),</li>
<li><b>informiert</b> ist (die Person weiß, wer was wozu verarbeitet),</li>
<li>für einen <b>bestimmten Zweck</b> gilt,</li>
<li><b>eindeutig</b> ist, also durch eine aktive Handlung (Häkchen selbst setzen). Ein vorangekreuztes Kästchen oder Schweigen reicht nicht.</li>
<li>Bei Kindern unter <b>16 Jahren</b> müssen bei Online-Diensten die Eltern zustimmen.</li></ul>
<p><b>Konsequenzen der Einwilligung für die Betroffenen kennen:</b> Wer einwilligt, erlaubt die Verarbeitung für den genannten Zweck. Die Einwilligung kann <b>jederzeit widerrufen</b> werden, so einfach wie sie erteilt wurde. Der Widerruf gilt für die Zukunft, was vorher geschah, bleibt rechtmäßig. Das Unternehmen muss die Einwilligung <b>nachweisen</b> können.</p>
<p><b>Konsequenzen bei Verstößen für das Unternehmen:</b></p>
<ul><li><b>Bußgeld</b> bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes, je nachdem, was höher ist (Art. 83),</li>
<li><b>Schadensersatz</b> an Betroffene (Art. 82), auch für immateriellen Schaden,</li>
<li><b>Meldepflicht</b> einer Datenpanne an die Aufsichtsbehörde innerhalb von <b>72 Stunden</b> (Art. 33), bei hohem Risiko auch an die Betroffenen,</li>
<li>Imageschaden und Vertrauensverlust.</li></ul>`,
          check: {
            type: 'mc',
            q: 'Ein Newsletter-Formular hat ein bereits angekreuztes Kästchen „Ich möchte Werbung erhalten“. Ist das eine wirksame Einwilligung?',
            options: [
              'Ja, weil der Kunde das Häkchen entfernen könnte',
              'Nein, eine Einwilligung braucht eine aktive, eindeutige Handlung',
              'Ja, wenn der Kunde über 16 ist',
              'Ja, Werbung ist immer erlaubt',
            ],
            answer: 1,
            explain: 'Vorangekreuzte Kästchen sind keine eindeutige, aktive Einwilligung.',
          },
        },
        {
          h: 'Anonymisierung und Pseudonymisierung',
          body: `<table class="t"><thead><tr><th></th><th>Anonymisierung</th><th>Pseudonymisierung</th></tr></thead><tbody>
<tr><td>Vorgehen</td><td>Personenbezug wird <b>endgültig</b> entfernt, auch mit Zusatzwissen ist niemand mehr bestimmbar</td><td>Name wird durch ein <b>Pseudonym</b> (Kennung) ersetzt, die Zuordnung wird getrennt und geschützt aufbewahrt</td></tr>
<tr><td>Rückführbar?</td><td>nein</td><td>ja, mit der Zuordnungstabelle</td></tr>
<tr><td>Gilt die DSGVO?</td><td><b>nein</b>, es sind keine personenbezogenen Daten mehr</td><td><b>ja</b>, es bleiben personenbezogene Daten, aber das Risiko sinkt</td></tr>
<tr><td>Beispiel</td><td>Statistik „Abteilung Vertrieb: 12 Krankheitstage im Schnitt“</td><td>Testdaten mit Kundennummer K-4711 statt Name, Liste K-4711 = Frau Meier liegt nur bei der Fachabteilung</td></tr>
<tr><td>Techniken</td><td>Daten zusammenfassen (aggregieren), Merkmale entfernen oder vergröbern (Alter 34 → „30 bis 39“)</td><td>Ersetzen durch Nummer oder Hashwert mit geheimem Schlüssel</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> „Wir haben die Namen durch Nummern ersetzt, jetzt sind die Daten anonym.“ Falsch, das ist Pseudonymisierung, solange die Zuordnung irgendwo existiert.</div>`,
          check: {
            type: 'mc',
            q: 'In einer Testdatenbank werden Kundennamen durch Kundennummern ersetzt. Die Zuordnungsliste liegt verschlüsselt in der Fachabteilung. Was liegt vor?',
            options: ['Anonymisierung', 'Pseudonymisierung', 'Verschlüsselung der ganzen Datenbank', 'Löschung'],
            answer: 1,
            explain:
              'Mit der Zuordnungsliste ist die Person bestimmbar. Das ist Pseudonymisierung, die DSGVO gilt weiter.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 2,
      title: 'Schutzbedarfsanalyse nach BSI IT-Grundschutz',
      min: 46,
      goal: 'Du kannst für Anwendungen, IT-Systeme, Räume und Kommunikationsverbindungen den Schutzbedarf feststellen, ihn mit Schadensszenarien begründen und das Maximumprinzip, den Kumulations- und den Verteilungseffekt anwenden.',
      sum: [
        'Vorgehen nach BSI-Standard 200-2: Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, IT-Grundschutz-Check, Risikoanalyse, Umsetzung.',
        'Schutzbedarf wird je Grundwert (Vertraulichkeit, Integrität, Verfügbarkeit) festgestellt.',
        'Kategorien: normal (begrenzte Schäden), hoch (beträchtliche Schäden), sehr hoch (existenzbedrohende, katastrophale Schäden).',
        'Reihenfolge: zuerst Geschäftsprozesse und Anwendungen, daraus IT-Systeme, Räume und Kommunikationsverbindungen.',
        'Maximumprinzip: Ein System erbt den höchsten Schutzbedarf seiner Anwendungen. Kumulationseffekt: Viele normale Schäden zusammen ergeben einen höheren Bedarf. Verteilungseffekt: Bei Redundanz kann der Bedarf für die Verfügbarkeit sinken.',
      ],
      feyn: {
        q: 'Erkläre, warum ein Server, auf dem nur eine einzige Anwendung mit hohem Schutzbedarf läuft, insgesamt einen hohen Schutzbedarf hat.',
        a: 'Fällt der Server aus oder wird er gehackt, ist auch die wichtige Anwendung betroffen. Der Server muss also mindestens so gut geschützt werden wie die wichtigste Anwendung darauf. Das nennt man Maximumprinzip: Das System übernimmt den höchsten Schutzbedarf der Anwendungen, die es nutzen.',
      },
      sections: [
        {
          h: 'Das Vorgehen nach BSI-Standard 200-2',
          body: `<ol><li><b>Strukturanalyse:</b> Alles erfassen, was zum Informationsverbund gehört: Geschäftsprozesse, Anwendungen, IT-Systeme (Clients, Server, Drucker, Netzkomponenten), Räume und Gebäude, Kommunikationsverbindungen. Oft mit einem Netzplan.</li>
<li><b>Schutzbedarfsfeststellung:</b> Für jedes Objekt festlegen, wie schützenswert es ist (normal, hoch, sehr hoch), je Grundwert.</li>
<li><b>Modellierung:</b> Jedem Objekt die passenden Bausteine aus dem IT-Grundschutz-Kompendium zuordnen.</li>
<li><b>IT-Grundschutz-Check:</b> Soll-Ist-Vergleich: Welche Anforderungen der Bausteine sind schon erfüllt?</li>
<li><b>Risikoanalyse:</b> Nur für Objekte mit hohem oder sehr hohem Schutzbedarf oder wenn kein Baustein passt.</li>
<li><b>Umsetzung</b> der fehlenden Maßnahmen, dann <b>Aufrechterhaltung und Verbesserung</b> (PDCA).</li></ol>`,
          check: {
            type: 'order',
            q: 'Bringe die Schritte der Standard-Absicherung nach BSI-Standard 200-2 in die richtige Reihenfolge.',
            items: [
              'Strukturanalyse',
              'Schutzbedarfsfeststellung',
              'Modellierung',
              'IT-Grundschutz-Check',
              'Risikoanalyse',
              'Umsetzung der Maßnahmen',
            ],
            explain: 'Erst erfassen, dann bewerten, dann Bausteine zuordnen, prüfen, Risiken analysieren und umsetzen.',
          },
        },
        {
          h: 'Schutzbedarfskategorien und Schadensszenarien',
          body: `<table class="t"><thead><tr><th>Kategorie</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td><b>normal</b></td><td>Die Schadensauswirkungen sind <b>begrenzt und überschaubar</b>.</td></tr>
<tr><td><b>hoch</b></td><td>Die Schadensauswirkungen können <b>beträchtlich</b> sein.</td></tr>
<tr><td><b>sehr hoch</b></td><td>Die Schadensauswirkungen können ein <b>existenziell bedrohliches, katastrophales</b> Ausmaß erreichen.</td></tr></tbody></table>
<p>Was „beträchtlich“ heißt, legt jedes Unternehmen selbst fest, mit <b>Schadensszenarien</b>:</p>
<ul><li>Verstoß gegen Gesetze, Vorschriften oder Verträge</li>
<li>Beeinträchtigung des informationellen Selbstbestimmungsrechts (Datenschutz)</li>
<li>Beeinträchtigung der persönlichen Unversehrtheit (Gesundheit, Leben)</li>
<li>Beeinträchtigung der Aufgabenerfüllung (wie lange darf es ausfallen?)</li>
<li>negative Innen- oder Außenwirkung (Image)</li>
<li>finanzielle Auswirkungen</li></ul>
<div class="bsp"><b>Beispiel für eine Festlegung:</b> Finanzieller Schaden unter 5.000 € = normal, bis 100.000 € = hoch, darüber = sehr hoch. Ausfallzeit über 24 Stunden tolerierbar = normal, nur bis 4 Stunden = hoch, unter 1 Stunde = sehr hoch.</div>`,
          check: {
            type: 'mc',
            q: 'Was bedeutet die Schutzbedarfskategorie „hoch“ nach BSI?',
            options: [
              'Die Schadensauswirkungen sind begrenzt und überschaubar',
              'Die Schadensauswirkungen können beträchtlich sein',
              'Die Schadensauswirkungen sind existenzbedrohend',
              'Es gibt keine Schadensauswirkungen',
            ],
            answer: 1,
            explain: 'normal = begrenzt und überschaubar, hoch = beträchtlich, sehr hoch = existenzbedrohend.',
          },
        },
        {
          h: 'Schutzbedarf für Anwendungen, IT-Systeme, Räume und Verbindungen',
          body: `<p>Man beginnt bei den <b>Anwendungen</b> (bzw. Geschäftsprozessen), weil dort der eigentliche Wert liegt. Die anderen Objekte <b>erben</b> den Schutzbedarf:</p>
<table class="t"><thead><tr><th>Objekt</th><th>Beispiel</th><th>V</th><th>I</th><th>A</th><th>Begründung</th></tr></thead><tbody>
<tr><td>Anwendung</td><td>Lohnbuchhaltung</td><td>hoch</td><td>hoch</td><td>normal</td><td>Gehaltsdaten sind sensibel (Datenschutz), Fehler kosten Geld, ein Tag Ausfall ist verkraftbar</td></tr>
<tr><td>Anwendung</td><td>Intranet-Speiseplan</td><td>normal</td><td>normal</td><td>normal</td><td>kein großer Schaden möglich</td></tr>
<tr><td>IT-System</td><td>PC der Lohnbuchhalterin</td><td>hoch</td><td>hoch</td><td>normal</td><td>Maximumprinzip: höchster Bedarf der Anwendungen darauf</td></tr>
<tr><td>Raum</td><td>Büro Personalabteilung</td><td>hoch</td><td>hoch</td><td>normal</td><td>enthält den PC und Akten mit hohem Schutzbedarf</td></tr>
<tr><td>Kommunikationsverbindung</td><td>Verbindung PC → Lohnserver</td><td>hoch</td><td>hoch</td><td>normal</td><td>überträgt die sensiblen Daten</td></tr></tbody></table>
<p>V = Vertraulichkeit, I = Integrität, A = Verfügbarkeit (Availability).</p>
<p><b>Regeln beim Vererben:</b></p>
<ul><li><b>Maximumprinzip:</b> Ein Objekt übernimmt den <b>höchsten</b> Schutzbedarf der Anwendungen, die es nutzen.</li>
<li><b>Kumulationseffekt:</b> Laufen <b>viele</b> Anwendungen mit normalem Bedarf auf einem Server, kann der Gesamtschaden bei Ausfall beträchtlich werden. Der Bedarf steigt dann auf hoch.</li>
<li><b>Verteilungseffekt:</b> Ist eine Anwendung auf <b>mehrere redundante</b> Systeme verteilt, kann der Bedarf an Verfügbarkeit für das einzelne System niedriger sein.</li></ul>
<p>Jede Einstufung wird <b>schriftlich begründet</b>.</p>
<div class="bsp"><b>Schritt für Schritt vererben:</b> Auf Server S1 laufen drei Anwendungen. Bewertet wird die Verfügbarkeit.<br>
Zeiterfassung: <b>normal</b>. Onlineshop: <b>hoch</b>. Archiv: <b>normal</b>.<br>
1. Maximumprinzip: Der höchste Wert ist hoch, also ist S1 <b>hoch</b>.<br>
2. S1 steht im Serverraum. Der Raum erbt ebenfalls <b>hoch</b>.<br>
3. Die Leitung zwischen Shop und Internet: Fällt sie aus, ist der Shop nicht erreichbar, also <b>hoch</b>.<br>
4. Jetzt wird ein zweiter gleichwertiger Server S2 aufgebaut, der sofort übernehmen kann. Durch den Verteilungseffekt kann der Bedarf für S1 allein auf <b>normal</b> sinken. Das gilt nur für die Verfügbarkeit. Vertraulichkeit und Integrität bleiben gleich.</div>`,
          check: {
            type: 'match',
            q: 'Ordne den Begriff der Beschreibung zu.',
            pairs: [
              ['Maximumprinzip', 'System übernimmt den höchsten Bedarf seiner Anwendungen'],
              ['Kumulationseffekt', 'viele kleine Schäden zusammen ergeben einen großen'],
              ['Verteilungseffekt', 'Redundanz senkt den Verfügbarkeitsbedarf des einzelnen Systems'],
            ],
            explain: 'Maximum = höchster Wert wird geerbt, Kumulation = Häufung, Verteilung = Redundanz.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 3,
      title: 'Sicherheitskonzept modellieren: Bausteine, Risikomatrix, ISMS',
      min: 45,
      goal: 'Du kannst einem Arbeitsplatz passende Bausteine zuordnen, Schutzbedarfskategorien ableiten und begründen, Risiken mit einer Matrix klassifizieren und erklären, was ein ISMS ist.',
      sum: [
        'Modellierung: Jedem Objekt (Arbeitsplatz-PC, Raum, Anwendung, Netz) werden die passenden Bausteine zugeordnet.',
        'Für einen Büroarbeitsplatz typisch: SYS.2.1 Allgemeiner Client, SYS.2.2.3 Clients unter Windows, APP.1.1 Office-Produkte, INF.7 Büroarbeitsplatz, dazu ORP- und CON-Bausteine für das ganze Unternehmen.',
        'Risikomatrix: Eintrittshäufigkeit × Schadensauswirkung ergibt die Risikoklasse (zum Beispiel gering, mittel, hoch, sehr hoch).',
        'Umgang mit Risiken: vermeiden, reduzieren, übertragen (Versicherung, Dienstleister) oder bewusst akzeptieren.',
        'ISMS (Informationssicherheits-Managementsystem): Regeln und Abläufe, mit denen ein Unternehmen Informationssicherheit dauerhaft steuert und verbessert, zum Beispiel nach ISO/IEC 27001 oder BSI-Standard 200-1.',
      ],
      feyn: {
        q: 'Erkläre, warum ein Risiko mit hoher Eintrittswahrscheinlichkeit und geringem Schaden anders behandelt wird als eins mit geringer Wahrscheinlichkeit und existenzbedrohendem Schaden.',
        a: 'Das häufige kleine Risiko, zum Beispiel eine versehentlich gelöschte Datei, reduziert man mit einfachen Maßnahmen wie Schattenkopien und Schulung. Das seltene, aber existenzbedrohende Risiko, zum Beispiel ein Brand im Serverraum, darf man trotzdem nicht ignorieren. Dafür braucht man Backups an einem anderen Ort und eventuell eine Versicherung. Die Matrix hilft, beide richtig einzuordnen und die Maßnahmen zu priorisieren.',
      },
      sections: [
        {
          h: 'Bausteine für einen Arbeitsplatz zuordnen',
          body: `<p>Bei der <b>Modellierung</b> wählt man für jedes Objekt aus der Strukturanalyse die passenden Bausteine. Für einen typischen Büroarbeitsplatz mit Windows-PC:</p>
<table class="t"><thead><tr><th>Objekt</th><th>Baustein</th><th>Beispiele für Anforderungen</th></tr></thead><tbody>
<tr><td>PC (allgemein)</td><td>SYS.2.1 Allgemeiner Client</td><td>sichere Anmeldung, Updates, Schutz vor Schadprogrammen, Bildschirmsperre</td></tr>
<tr><td>Betriebssystem</td><td>SYS.2.2.3 Clients unter Windows</td><td>sichere Konfiguration, Telemetrie begrenzen, Gruppenrichtlinien</td></tr>
<tr><td>Notebook</td><td>SYS.3.1 Laptops</td><td>Festplattenverschlüsselung, Diebstahlschutz</td></tr>
<tr><td>Office-Software</td><td>APP.1.1 Office-Produkte</td><td>Makros einschränken, Updates</td></tr>
<tr><td>Raum</td><td>INF.7 Büroarbeitsplatz</td><td>abschließbar, Clean Desk, Schutz vor Einblick</td></tr>
<tr><td>ganzes Unternehmen</td><td>ORP.4 Identitäts- und Berechtigungsmanagement, CON.3 Datensicherungskonzept, OPS.1.1.4 Schutz vor Schadprogrammen, ORP.3 Sensibilisierung und Schulung</td><td>Rechtekonzept, Backups, Virenschutz, Awareness</td></tr></tbody></table>
<p>Danach folgt der <b>IT-Grundschutz-Check</b>: Für jede Anforderung wird geprüft „ja / teilweise / nein / entbehrlich“. Was fehlt, wird mit Verantwortlichem und Termin in einen Umsetzungsplan übernommen.</p>`,
          check: {
            type: 'mc',
            q: 'Welcher Baustein aus dem IT-Grundschutz-Kompendium passt zum Raum eines normalen Büroarbeitsplatzes?',
            options: [
              'INF.7 Büroarbeitsplatz',
              'IND.2.1 Allgemeine ICS-Komponente',
              'APP.1.1 Office-Produkte',
              'NET.2.2 WLAN-Nutzung',
            ],
            answer: 0,
            explain: 'INF-Bausteine betreffen die Infrastruktur. INF.7 ist der Büroarbeitsplatz.',
          },
        },
        {
          h: 'Schutzbedarfskategorien ableiten und begründen',
          body: `<p>Im Sicherheitskonzept wird für jedes Objekt der Schutzbedarf <b>je Grundwert</b> abgeleitet und <b>begründet</b>. Eine gute Begründung nennt das Schadensszenario:</p>
<div class="bsp"><b>Beispiel:</b> Arbeitsplatz einer Mitarbeiterin in der Arztpraxis-Verwaltung.<br>
<b>Vertraulichkeit: sehr hoch.</b> Auf dem PC werden Gesundheitsdaten verarbeitet (besondere Kategorie nach Art. 9 DSGVO). Ein Abfluss verletzt die Rechte der Patienten, führt zu Bußgeldern und schwerem Imageschaden.<br>
<b>Integrität: hoch.</b> Falsche Patientendaten können zu Fehlbehandlungen führen.<br>
<b>Verfügbarkeit: normal.</b> Bei Ausfall kann an einem Ersatz-PC weitergearbeitet werden, der Ausfall von einigen Stunden ist überbrückbar.</div>
<div class="tipp"><b>Prüfungstipp:</b> Immer alle drei Grundwerte getrennt bewerten und jede Einstufung mit einem konkreten Schaden begründen. „Weil es wichtig ist“ ist keine Begründung.</div>`,
          check: {
            type: 'mc',
            q: 'Auf einem PC werden Bewerbungsunterlagen mit Gesundheitsangaben gespeichert. Welcher Schutzbedarf für die Vertraulichkeit ist am besten begründet?',
            options: [
              'normal, weil Bewerbungen nicht wichtig sind',
              'hoch bis sehr hoch, weil besondere Kategorien personenbezogener Daten betroffen sind und ein Abfluss Bußgelder und Imageschaden bringt',
              'kein Schutzbedarf, weil es nur ein PC ist',
              'normal, weil der PC ein Passwort hat',
            ],
            answer: 1,
            explain:
              'Gesundheitsdaten sind besonders geschützt (Art. 9 DSGVO). Ein Abfluss hat beträchtliche bis existenzbedrohende Folgen.',
          },
        },
        {
          h: 'Risiko-Klassifikation mit einer Matrix',
          body: `<p>In der <b>Risikoanalyse</b> (BSI-Standard 200-3) bewertet man jede Gefährdung nach zwei Achsen:</p>
<ul><li><b>Eintrittshäufigkeit:</b> selten, mittel, häufig, sehr häufig</li>
<li><b>Schadensauswirkung:</b> vernachlässigbar, begrenzt, beträchtlich, existenzbedrohend</li></ul>
<table class="t"><thead><tr><th>Häufigkeit ↓ / Schaden →</th><th>vernachlässigbar</th><th>begrenzt</th><th>beträchtlich</th><th>existenzbedrohend</th></tr></thead><tbody>
<tr><td><b>sehr häufig</b></td><td>gering</td><td>mittel</td><td>hoch</td><td>sehr hoch</td></tr>
<tr><td><b>häufig</b></td><td>gering</td><td>mittel</td><td>hoch</td><td>sehr hoch</td></tr>
<tr><td><b>mittel</b></td><td>gering</td><td>gering</td><td>mittel</td><td>hoch</td></tr>
<tr><td><b>selten</b></td><td>gering</td><td>gering</td><td>mittel</td><td>hoch</td></tr></tbody></table>
<p>(Beispielmatrix, jedes Unternehmen legt sie selbst fest.)</p>
<p><b>Umgang mit dem Risiko:</b></p>
<ul><li><b>vermeiden:</b> die riskante Tätigkeit nicht machen (zum Beispiel keine privaten USB-Sticks)</li>
<li><b>reduzieren:</b> zusätzliche Maßnahmen (Backup, Schulung, Verschlüsselung)</li>
<li><b>übertragen:</b> an eine Versicherung oder einen Dienstleister (Cyberversicherung, Rechenzentrum)</li>
<li><b>akzeptieren:</b> bewusst tragen, wenn es gering ist. Die Leitung entscheidet und unterschreibt.</li></ul>
<div class="bsp"><b>Ein Risiko komplett bearbeiten:</b><br>
<b>Gefährdung:</b> Ein Außendienst-Notebook wird gestohlen.<br>
<b>Bewertung:</b> Häufigkeit „mittel“, Schaden „beträchtlich“ (Kundendaten) → Risiko <b>mittel</b>.<br>
<b>Maßnahme:</b> Festplatte verschlüsseln, Bildschirmsperre, tägliche Sicherung.<br>
<b>Neue Bewertung:</b> Der Diebstahl ist genauso häufig, aber der Dieb kann nichts lesen. Schaden jetzt „begrenzt“ → Risiko <b>gering</b>.<br>
<b>Restrisiko:</b> Das Gerät selbst ist weg. Die Leitung akzeptiert das.</div>`,
          check: {
            type: 'mc',
            q: 'Laut obiger Beispielmatrix: Eine Gefährdung tritt häufig auf und hat beträchtliche Auswirkungen. Welche Risikoklasse ergibt sich?',
            options: ['gering', 'mittel', 'hoch', 'sehr hoch'],
            answer: 2,
            explain: 'Zeile „häufig“, Spalte „beträchtlich“: hoch.',
          },
        },
        {
          h: 'ISMS: Informationssicherheits-Managementsystem',
          body: `<p>Ein <b>ISMS</b> ist das Managementsystem für Informationssicherheit: Regeln, Rollen und Abläufe, mit denen ein Unternehmen Sicherheit <b>planen, umsetzen, überwachen und verbessern</b> kann. Es funktioniert wie ein QM-System nach dem <b>PDCA-Zyklus</b> (siehe FK 05).</p>
<ul><li><b>Leitlinie zur Informationssicherheit:</b> Die Leitung legt Ziele und Verantwortung fest.</li>
<li><b>Rollen:</b> Leitung (Gesamtverantwortung), IT-Sicherheitsbeauftragter, Mitarbeitende.</li>
<li><b>Sicherheitskonzept:</b> Struktur, Schutzbedarf, Maßnahmen.</li>
<li><b>Überprüfung:</b> Audits, Kennzahlen, Behandlung von Sicherheitsvorfällen.</li></ul>
<p>Grundlage sind <b>ISO/IEC 27001</b> (international, zertifizierbar) oder <b>BSI-Standard 200-1</b> (ISO 27001 auf Basis von IT-Grundschutz, ebenfalls zertifizierbar).</p>
<p><b>Unterstützen</b> heißt für dich als Fachinformatiker: Richtlinien einhalten, Maßnahmen umsetzen und dokumentieren, Sicherheitsvorfälle sofort melden, an Schulungen teilnehmen und Verbesserungen vorschlagen.</p>`,
          check: {
            type: 'mc',
            q: 'Wie kannst du als Mitarbeitender das ISMS deines Unternehmens unterstützen?',
            options: [
              'Sicherheitsvorfälle sofort melden und Richtlinien einhalten',
              'Verdächtige E-Mails einfach löschen und niemandem etwas sagen',
              'Firewall abschalten, wenn sie stört',
              'Passwörter im Team teilen, damit Vertretungen leichter sind',
            ],
            answer: 0,
            explain: 'Ein ISMS lebt davon, dass Vorfälle gemeldet und Regeln eingehalten werden.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 4,
      title: 'Sicherheitsbewusstsein, Security by Design und Härtung',
      min: 40,
      goal: 'Du kannst erklären, wie man Sicherheitsbewusstsein schafft, was Security by Design und by Default bedeutet, Schutzmaßnahmen nach Art zuordnen und ein Betriebssystem härten.',
      sum: [
        'Sicherheitsbewusstsein (Awareness): Schulungen, Phishing-Übungen, klare Meldewege, Vorbild der Leitung.',
        'Security by Design: Sicherheit wird von Anfang an mitgeplant. Security by Default: Die Voreinstellungen sind sicher (Art. 25 DSGVO: datenschutzfreundliche Voreinstellungen).',
        'IT-Sicherheitsmanagement setzt das Sicherheitskonzept dauerhaft um und überwacht es.',
        'Härtung: Angriffsfläche verkleinern: Updates, unnötige Dienste und Programme entfernen, Standardpasswörter ändern, minimale Rechte, Schnittstellen sperren, Secure Boot, BIOS/UEFI-Passwort.',
      ],
      feyn: {
        q: 'Erkläre an einem neuen Router, was Security by Default bedeutet.',
        a: 'Security by Default heißt, dass ein Gerät ab Werk sicher eingestellt ist, ohne dass der Nutzer etwas tun muss. Ein Router sollte also nicht mit dem Passwort „admin“ kommen, sondern mit einem individuellen Passwort. Fernwartung und unnötige Dienste sind aus, WLAN ist verschlüsselt. Wer weniger Sicherheit will, muss das bewusst ändern.',
      },
      sections: [
        {
          h: 'Sicherheitsbewusstsein schaffen',
          body: `<p>Technik allein reicht nicht. Viele Angriffe beginnen bei Menschen (Phishing, Social Engineering). Deshalb ist <b>Sicherheitsbewusstsein</b> (Security Awareness) eine wichtige personelle Maßnahme:</p>
<ul><li>regelmäßige, kurze <b>Schulungen</b> mit echten Beispielen, auch für neue Mitarbeitende beim Start</li>
<li><b>Phishing-Simulationen</b> mit Rückmeldung statt Bestrafung</li>
<li>klare <b>Meldewege</b>: Wen rufe ich an, wenn ich auf einen Link geklickt habe? Melden ist erwünscht, keine Schuldzuweisung.</li>
<li><b>Vorbild</b> der Leitung, Merkblätter, Plakate, kurze Hinweise im Intranet</li>
<li>Unterschrift auf den Richtlinien (Verpflichtung)</li></ul>
<p><b>Was tun bei einem Sicherheitsvorfall?</b> Ein PC zeigt plötzlich eine Lösegeldforderung:</p>
<ol><li>Netzwerkkabel ziehen und WLAN aus, damit sich die Schadsoftware nicht ausbreitet.</li><li>Den PC nicht ausschalten und nichts löschen. Spuren im Arbeitsspeicher gehen sonst verloren.</li><li>Sofort die IT oder den IT-Sicherheitsbeauftragten anrufen.</li><li>Aufschreiben: Was, wann, was wurde vorher geöffnet?</li><li>Nicht selbst zahlen oder mit den Erpressern schreiben.</li></ol>
<p>Sind personenbezogene Daten betroffen, prüft der Betrieb die Meldung an die Aufsichtsbehörde (72 Stunden).</p>`,
          check: {
            type: 'mc',
            q: 'Eine Mitarbeiterin hat versehentlich auf einen Phishing-Link geklickt. Wie sollte eine gute Sicherheitskultur reagieren?',
            options: [
              'Die Mitarbeiterin abmahnen, damit es niemand mehr meldet',
              'Den Vorfall sofort melden lassen, schnell reagieren und ohne Schuldzuweisung daraus lernen',
              'Nichts tun, weil wahrscheinlich nichts passiert',
              'Den PC ausschalten und niemandem Bescheid sagen',
            ],
            answer: 1,
            explain: 'Schnelles Melden begrenzt den Schaden. Strafen führen dazu, dass Vorfälle verschwiegen werden.',
          },
        },
        {
          h: 'Security by Design, Security by Default und IT-Sicherheitsmanagement',
          body: `<table class="t"><thead><tr><th>Begriff</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Security by Design</b></td><td>Sicherheit wird von Anfang an in Planung und Entwicklung eingebaut, nicht nachträglich angeflanscht</td><td>Schon im Pflichtenheft: verschlüsselte Übertragung, Rechtekonzept, Protokollierung</td></tr>
<tr><td><b>Security by Default</b></td><td>Die Voreinstellungen sind sicher, der Nutzer muss nichts tun</td><td>neue Konten ohne Admin-Rechte, Router mit individuellem Passwort, Freigaben standardmäßig aus</td></tr>
<tr><td><b>Privacy by Design / by Default</b> (Art. 25 DSGVO)</td><td>Datenschutz durch Technikgestaltung und datenschutzfreundliche Voreinstellungen</td><td>Profil standardmäßig nicht öffentlich, nur nötige Felder sind Pflicht</td></tr></tbody></table>
<p><b>IT-Sicherheitsmanagement</b> ist die dauerhafte Aufgabe, das Sicherheitskonzept umzusetzen, zu überwachen (Logs, Kennzahlen, Audits), auf Vorfälle zu reagieren und es zu verbessern. Es wird vom ISB koordiniert und ist Teil des ISMS.</p>`,
          check: {
            type: 'mc',
            q: 'Eine neue App ist so eingestellt, dass Standortfreigabe und Werbe-Tracking erst aktiv werden, wenn der Nutzer sie selbst einschaltet. Welches Prinzip ist das?',
            options: [
              'Security by Obscurity',
              'Privacy bzw. Security by Default',
              'Kumulationseffekt',
              'Pseudonymisierung',
            ],
            answer: 1,
            explain: 'Die Voreinstellung ist die datenschutzfreundliche: by Default.',
          },
        },
        {
          h: 'Härtung des Betriebssystems',
          body: `<p><b>Härten</b> heißt: die <b>Angriffsfläche</b> eines Systems so klein wie möglich machen und bekannte Schwachstellen schließen.</p>
<table class="t"><thead><tr><th>Maßnahme</th><th>Warum?</th></tr></thead><tbody>
<tr><td>Updates und Patches zeitnah einspielen (Betriebssystem, Treiber, Firmware, Anwendungen)</td><td>schließt bekannte Sicherheitslücken</td></tr>
<tr><td>nicht benötigte Dienste, Programme und Funktionen deaktivieren oder deinstallieren</td><td>was nicht läuft, kann nicht angegriffen werden</td></tr>
<tr><td>Standardkonten deaktivieren, Standardpasswörter ändern</td><td>Standardzugänge sind öffentlich bekannt</td></tr>
<tr><td>Prinzip der minimalen Rechte: Nutzer arbeiten ohne Administratorrechte</td><td>Schadsoftware bekommt nur die Rechte des Nutzers</td></tr>
<tr><td>Schnittstellen sperren (USB-Speicher, Bluetooth), Autostart von Wechselmedien aus</td><td>verhindert Einschleppen von Schadsoftware und Datenabfluss</td></tr>
<tr><td>UEFI/BIOS-Passwort, Secure Boot, Booten nur von der internen Festplatte</td><td>verhindert Starten fremder Systeme</td></tr>
<tr><td>Festplattenverschlüsselung (BitLocker)</td><td>schützt Daten bei Diebstahl</td></tr>
<tr><td>Bildschirmsperre, Protokollierung, Virenschutz und Firewall aktiv</td><td>Basisschutz</td></tr>
<tr><td>Makros in Office nur signiert erlauben</td><td>häufiger Weg für Schadsoftware</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Härtung wird mit einer Checkliste umgesetzt und im Testprotokoll nachgewiesen (siehe FK 05).</div>`,
          check: {
            type: 'multi',
            q: 'Welche Maßnahmen gehören zur Härtung eines Windows-Clients? (mehrere Antworten)',
            options: [
              'Nicht benötigte Dienste deaktivieren',
              'Alle Nutzer zu lokalen Administratoren machen',
              'Updates zeitnah installieren',
              'Autostart von USB-Medien abschalten',
            ],
            answer: [0, 2, 3],
            explain: 'Härtung verkleinert die Angriffsfläche. Admin-Rechte für alle vergrößern sie.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 8
    {
      id: 'l8',
      tk: 4,
      title: 'Datensicherung und Verfügbarkeit: Backup, RAID, NAS, USV',
      min: 52,
      goal: 'Du kannst Voll-, inkrementelle und differenzielle Sicherung unterscheiden, die Wiederherstellung planen, die 3-2-1-Regel und das Generationenprinzip anwenden und Maßnahmen zur Sicherung der Verfügbarkeit wie RAID, NAS und USV bewerten.',
      sum: [
        'Vollsicherung: alles. Inkrementell: alles seit der letzten Sicherung (egal welcher Art). Differenziell: alles seit der letzten Vollsicherung.',
        'Wiederherstellung: inkrementell braucht Vollsicherung plus alle Inkremente, differenziell nur Vollsicherung plus letzte differenzielle.',
        '3-2-1-Regel: 3 Kopien, auf 2 verschiedenen Medien, 1 davon außer Haus (am besten auch eine offline).',
        'Generationenprinzip (Großvater-Vater-Sohn): täglich, wöchentlich, monatlich aufbewahrte Sicherungen.',
        'RAID erhöht die Verfügbarkeit, ersetzt aber kein Backup. Ein NAS ist ein Netzwerkspeicher, oft mit RAID. Eine USV überbrückt Stromausfälle.',
        'Backups regelmäßig mit einer Test-Wiederherstellung prüfen.',
      ],
      feyn: {
        q: 'Ein Kunde sagt: „Ich habe ein RAID 1, ich brauche kein Backup.“ Erkläre ihm, warum das falsch ist.',
        a: 'RAID 1 spiegelt die Festplatten. Fällt eine Platte aus, läuft alles weiter: Das schützt die Verfügbarkeit. Aber wenn Sie eine Datei löschen, ein Virus Dateien verschlüsselt oder das Gerät gestohlen wird, ist das sofort auf beiden Platten weg. Ein Backup ist eine getrennte Kopie, am besten außer Haus und offline, mit der Sie auch ältere Stände zurückholen können.',
      },
      sections: [
        {
          h: 'Backup-Verfahren',
          body: `<table class="t"><thead><tr><th>Verfahren</th><th>Was wird gesichert?</th><th>Platz und Zeit beim Sichern</th><th>Wiederherstellung</th></tr></thead><tbody>
<tr><td><b>Vollsicherung</b></td><td>alle Daten</td><td>viel</td><td>einfach: nur die letzte Vollsicherung</td></tr>
<tr><td><b>inkrementell</b></td><td>alles, was sich seit der <b>letzten Sicherung</b> (egal welcher) geändert hat</td><td>am wenigsten</td><td>aufwendig: Vollsicherung + <b>alle</b> Inkremente seitdem, in richtiger Reihenfolge</td></tr>
<tr><td><b>differenziell</b></td><td>alles, was sich seit der <b>letzten Vollsicherung</b> geändert hat</td><td>wächst jeden Tag</td><td>mittel: Vollsicherung + <b>letzte</b> differenzielle Sicherung</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Sonntag Vollsicherung, Montag bis Freitag täglich eine weitere Sicherung. Am Freitagmittag fällt der Server aus.<br>
Inkrementell: Vollsicherung Sonntag + Mo + Di + Mi + Do = <b>5 Sicherungen</b> einspielen.<br>
Differenziell: Vollsicherung Sonntag + Do = <b>2 Sicherungen</b> einspielen.</div>
<p>Weitere Begriffe: <b>Image-Sicherung</b> (ganzes System als Abbild, schnelle Wiederherstellung eines PCs), <b>Spiegelung/Synchronisation</b> (Löschungen werden mitgespiegelt, deshalb kein Ersatz für ein Backup), <b>Archivierung</b> (Daten langfristig und unveränderbar aufbewahren, zum Beispiel wegen Aufbewahrungspflichten).</p>
<p><b>Dieselbe Woche in Zahlen:</b> Am Sonntag sind 500 GB vorhanden. Jeden Tag ändern sich 10 GB, immer andere Dateien.</p>
<table class="t"><thead><tr><th>Tag</th><th>inkrementell</th><th>differenziell</th></tr></thead><tbody>
<tr><td>So (Vollsicherung)</td><td>500 GB</td><td>500 GB</td></tr>
<tr><td>Mo</td><td>10 GB</td><td>10 GB</td></tr>
<tr><td>Di</td><td>10 GB</td><td>20 GB</td></tr>
<tr><td>Mi</td><td>10 GB</td><td>30 GB</td></tr>
<tr><td>Do</td><td>10 GB</td><td>40 GB</td></tr>
<tr><td><b>Summe</b></td><td><b>540 GB</b></td><td><b>600 GB</b></td></tr></tbody></table>
<p>Inkrementell spart Speicherplatz. Differenziell ist schneller wiederhergestellt. Beides sind mögliche Begründungen, je nachdem, was dem Kunden wichtig ist.</p>`,
          check: {
            type: 'mc',
            q: 'Welche Sicherungsart speichert nur die Daten, die sich seit der letzten Vollsicherung geändert haben?',
            options: ['Vollsicherung', 'Inkrementelle Sicherung', 'Differenzielle Sicherung', 'Spiegelung'],
            answer: 2,
            explain:
              'Differenziell = seit der letzten Vollsicherung. Inkrementell = seit der letzten Sicherung irgendeiner Art.',
          },
        },
        {
          h: '3-2-1-Regel, Generationenprinzip und Restore-Test',
          body: `<p><b>3-2-1-Regel:</b></p>
<ul><li><b>3</b> Kopien der Daten (Original + 2 Sicherungen)</li>
<li>auf <b>2</b> verschiedenen Medien (zum Beispiel NAS und Band oder Cloud)</li>
<li><b>1</b> Kopie an einem anderen Ort (außer Haus). Gegen Ransomware zusätzlich eine Kopie <b>offline</b> oder unveränderbar.</li></ul>
<p><b>Generationenprinzip (Großvater-Vater-Sohn):</b> Man hebt mehrere Generationen auf, zum Beispiel:</p>
<ul><li><b>Sohn:</b> tägliche Sicherungen, werden nach einer Woche überschrieben</li>
<li><b>Vater:</b> wöchentliche Sicherungen, werden nach einem Monat überschrieben</li>
<li><b>Großvater:</b> monatliche Sicherungen, werden länger (zum Beispiel ein Jahr) aufbewahrt</li></ul>
<p>So kann man auch einen Fehler zurückholen, der erst nach Wochen bemerkt wird.</p>
<p>Das <b>Datensicherungskonzept</b> (BSI-Baustein CON.3) legt fest: was, wann, wie oft, wohin, wie lange, wer ist verantwortlich, wie wird wiederhergestellt. Und: <b>Regelmäßig eine Test-Wiederherstellung machen.</b> Ein Backup, das man nicht zurückspielen kann, ist wertlos.</p>
<p><b>Zwei Fragen bestimmen, wie oft und wie gesichert wird:</b></p>
<ul><li><b>RPO</b> (Recovery Point Objective): Wie viele Daten dürfen höchstens verloren gehen? RPO 4 Stunden heißt: mindestens alle 4 Stunden sichern.</li>
<li><b>RTO</b> (Recovery Time Objective): Wie lange darf die Wiederherstellung höchstens dauern?</li></ul>
<div class="bsp"><b>3-2-1 für ein kleines Büro:</b> Original auf dem Server, 1. Kopie jede Nacht auf ein NAS, 2. Kopie jede Woche auf eine verschlüsselte USB-Festplatte, die außer Haus liegt. Das sind 3 Kopien, 2 Medienarten, 1 davon außer Haus. Die USB-Festplatte ist außerdem offline und damit für Ransomware nicht erreichbar.</div>`,
          check: {
            type: 'mc',
            q: 'Was besagt die 3-2-1-Regel der Datensicherung?',
            options: [
              '3 Festplatten im RAID, 2 Server, 1 Administrator',
              '3 Kopien der Daten, auf 2 verschiedenen Medien, 1 Kopie außer Haus',
              'Alle 3 Tage sichern, 2 Wochen aufbewahren, 1 Mal testen',
              '3 Passwörter, 2 Faktoren, 1 Benutzer',
            ],
            answer: 1,
            explain: '3 Kopien, 2 Medien, 1 außer Haus. Gegen Ransomware zusätzlich offline.',
          },
        },
        {
          h: 'Verfügbarkeit sichern: NAS, RAID, USV, Redundanz',
          body: `<p>Backups helfen nach einem Schaden. <b>Verfügbarkeitsmaßnahmen</b> sorgen dafür, dass es gar nicht erst zum Ausfall kommt.</p>
<p><b>NAS</b> (Network Attached Storage): ein eigenes Speichergerät im Netzwerk mit mehreren Festplatten, meist im RAID. Gut für zentrale Dateiablage und als Backup-Ziel. Wichtig: Das Backup-NAS sollte nicht dauerhaft für alle als Laufwerk verbunden sein, sonst verschlüsselt Ransomware es mit.</p>
<p><b>RAID</b> (Redundant Array of Independent Disks) verbindet mehrere Festplatten:</p>
<table class="t"><thead><tr><th>Level</th><th>Prinzip</th><th>nutzbar bei n Platten</th><th>Ausfallsicherheit</th></tr></thead><tbody>
<tr><td>RAID 0</td><td>Striping, Daten verteilt, schnell</td><td>n × Größe</td><td><b>keine</b>, fällt eine Platte aus, ist alles weg</td></tr>
<tr><td>RAID 1</td><td>Spiegelung</td><td>1 × Größe</td><td>alle bis auf eine Platte dürfen ausfallen</td></tr>
<tr><td>RAID 5</td><td>Striping mit Parität, mind. 3 Platten</td><td>(n − 1) × Größe</td><td>1 Platte</td></tr>
<tr><td>RAID 6</td><td>doppelte Parität, mind. 4 Platten</td><td>(n − 2) × Größe</td><td>2 Platten</td></tr>
<tr><td>RAID 10</td><td>Spiegel + Striping, mind. 4 Platten</td><td>n ÷ 2 × Größe</td><td>1 Platte je Spiegelpaar</td></tr></tbody></table>
<p><b>USV</b> (unterbrechungsfreie Stromversorgung): überbrückt kurze Stromausfälle mit Akkus und fährt Server bei längeren Ausfällen sauber herunter. Schützt auch vor Spannungsspitzen.</p>
<p>Weitere Maßnahmen: <b>redundante</b> Netzteile und Netzwerkverbindungen, Cluster (zweiter Server übernimmt), Wartungsverträge mit kurzer Reaktionszeit, Ersatzgeräte auf Lager.</p>
<div class="fehler"><b>Typischer Fehler:</b> „RAID ist ein Backup.“ Nein. RAID schützt vor dem Ausfall einer Festplatte, nicht vor Löschen, Ransomware, Diebstahl oder Brand.</div>`,
          check: {
            type: 'num',
            q: 'Ein NAS hat 4 Festplatten mit je 6 TB im RAID 5. Wie viel TB sind nutzbar?',
            answer: 18,
            tol: 0.01,
            unit: 'TB',
            explain: 'RAID 5: (n − 1) × Größe = (4 − 1) × 6 TB = 18 TB.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 9
    {
      id: 'l9',
      tk: 4,
      title: 'Zugangs- und Zugriffskontrolle, Authentifizierung, Personal Firewall',
      min: 42,
      goal: 'Du kannst Zutritts-, Zugangs- und Zugriffskontrolle unterscheiden, Authentifizierungsfaktoren und Zwei-Faktor-Verfahren erklären, eine Passwort-Policy bewerten und eine Personal Firewall anpassen.',
      sum: [
        'Zutrittskontrolle: Wer darf in den Raum? Zugangskontrolle: Wer darf das System benutzen? Zugriffskontrolle: Wer darf welche Daten lesen oder ändern?',
        'Authentifizierungsfaktoren: Wissen (Passwort, PIN), Besitz (Smartphone, Token, Chipkarte), Inhärenz/Sein (Fingerabdruck, Gesicht).',
        'Zwei-Faktor-Authentifizierung: zwei Faktoren aus verschiedenen Kategorien. Passwort + PIN ist keine 2FA.',
        'Berechtigungen nach dem Prinzip der minimalen Rechte (need to know), am besten über Rollen und Gruppen.',
        'Personal Firewall: filtert ein- und ausgehenden Verkehr am einzelnen PC. Mit einer ausgehenden Regel kann man einem Programm den Internetzugriff sperren.',
      ],
      feyn: {
        q: 'Erkläre, warum Passwort und Sicherheitsfrage zusammen keine Zwei-Faktor-Authentifizierung sind.',
        a: 'Bei Zwei-Faktor-Authentifizierung müssen die Faktoren aus verschiedenen Kategorien kommen: etwas, das ich weiß, etwas, das ich habe, oder etwas, das ich bin. Passwort und Sicherheitsfrage sind beide Wissen. Wer mich ausspioniert oder einen Phishing-Angriff macht, kann beides erbeuten. Erst Passwort plus Smartphone-App oder plus Fingerabdruck sind zwei echte Faktoren.',
      },
      sections: [
        {
          h: 'Zutritt, Zugang, Zugriff',
          body: `<table class="t"><thead><tr><th>Begriff</th><th>Frage</th><th>Beispiele für Maßnahmen</th></tr></thead><tbody>
<tr><td><b>Zutrittskontrolle</b></td><td>Wer darf <b>Räume</b> betreten?</td><td>Schlüssel, Chipkarte, Besucherbuch, abgeschlossener Serverraum, Videoüberwachung</td></tr>
<tr><td><b>Zugangskontrolle</b></td><td>Wer darf ein <b>IT-System benutzen</b>?</td><td>Anmeldung mit Benutzername und Passwort, 2FA, Bildschirmsperre, Sperre nach Fehlversuchen</td></tr>
<tr><td><b>Zugriffskontrolle</b></td><td>Wer darf welche <b>Daten</b> lesen, ändern, löschen?</td><td>NTFS- und Freigaberechte, Rollen und Gruppen, Verschlüsselung einzelner Ordner, Protokollierung</td></tr></tbody></table>
<p><b>Berechtigungskonzept:</b> Rechte werden nach dem <b>Prinzip der minimalen Rechte</b> (least privilege, need to know) vergeben. Am besten über <b>Rollen bzw. Gruppen</b> (zum Beispiel AD-Gruppe „Buchhaltung“) statt an einzelne Personen. Beim Abteilungswechsel oder Ausscheiden werden Rechte sofort angepasst bzw. das Konto gesperrt. Rechte werden regelmäßig überprüft.</p>
<div class="tipp"><b>Eselsbrücke:</b> Zu<b>tritt</b> mit den Füßen (Raum), Zu<b>gang</b> zum Gerät, Zu<b>griff</b> mit den Fingern auf die Daten.</div>
<p><b>Berechtigungsmatrix:</b> So hält man fest, welche Rolle was darf.</p>
<table class="t"><thead><tr><th>Rolle</th><th>Ordner Rechnungen</th><th>Ordner Personal</th><th>Ordner Vorlagen</th></tr></thead><tbody>
<tr><td>Buchhaltung</td><td>lesen, ändern</td><td>kein Zugriff</td><td>lesen</td></tr>
<tr><td>Personal</td><td>kein Zugriff</td><td>lesen, ändern</td><td>lesen</td></tr>
<tr><td>Azubi im Vertrieb</td><td>kein Zugriff</td><td>kein Zugriff</td><td>lesen</td></tr></tbody></table>`,
          check: {
            type: 'match',
            q: 'Ordne die Maßnahme der Kontrollart zu.',
            pairs: [
              ['Chipkartenleser an der Tür zum Serverraum', 'Zutrittskontrolle'],
              ['Windows-Anmeldung mit Passwort und Authenticator-App', 'Zugangskontrolle'],
              ['Nur die Gruppe Personal darf den Ordner Gehälter lesen', 'Zugriffskontrolle'],
            ],
            explain: 'Raum = Zutritt, System = Zugang, Daten = Zugriff.',
          },
        },
        {
          h: 'Authentifizierung und Zwei-Faktor',
          body: `<p><b>Authentifizierung</b> heißt: Jemand beweist, dass er der ist, der er vorgibt zu sein. Danach folgt die <b>Autorisierung</b>: Welche Rechte bekommt er?</p>
<table class="t"><thead><tr><th>Faktor</th><th>Beispiele</th></tr></thead><tbody>
<tr><td><b>Wissen</b> (etwas, das ich weiß)</td><td>Passwort, PIN, Sicherheitsfrage</td></tr>
<tr><td><b>Besitz</b> (etwas, das ich habe)</td><td>Smartphone mit Authenticator-App, Hardware-Token, Chipkarte, Sicherheitsschlüssel (FIDO2)</td></tr>
<tr><td><b>Inhärenz</b> (etwas, das ich bin)</td><td>Fingerabdruck, Gesichtserkennung, Iris</td></tr></tbody></table>
<p><b>Zwei-Faktor-Authentifizierung (2FA)</b> bzw. <b>Mehr-Faktor (MFA)</b> nutzt Faktoren aus <b>verschiedenen</b> Kategorien. Wird das Passwort gestohlen, fehlt dem Angreifer trotzdem der zweite Faktor.</p>
<p>Varianten des zweiten Faktors, von schwächer nach stärker: SMS-Code (kann abgefangen werden), App mit Einmalcode (TOTP), Push-Bestätigung mit Zahlenabgleich, Hardware-Schlüssel (FIDO2/Passkey, phishing-resistent).</p>
<p><b>Passwort-Policy bewerten:</b> Prüfe, ob sie lange Passwörter verlangt, Wiederverwendung verbietet, bekannte geleakte Passwörter blockiert, eine Sperre nach Fehlversuchen hat, für kritische Zugänge 2FA fordert und keine sinnlosen Zwangswechsel vorschreibt.</p>
<div class="bsp"><b>Eine Policy bewerten, Musterlösung:</b> „6 Zeichen, Wechsel alle 60 Tage, Passwörter dürfen im Team geteilt werden, keine Sperre.“<br>
<b>6 Zeichen:</b> zu kurz, schnell durchprobiert. Besser mindestens 8 bis 12 Zeichen mit vier Zeichenarten oder eine lange Passphrase.<br>
<b>Wechsel alle 60 Tage:</b> führt zu Mustern wie „Haus1“, „Haus2“. Besser nur bei Verdacht.<br>
<b>Teilen:</b> Man weiß nicht mehr, wer etwas getan hat. Jede Person braucht ein eigenes Konto.<br>
<b>Keine Sperre:</b> Ein Angreifer kann beliebig oft raten. Besser nach zum Beispiel 5 Fehlversuchen sperren.<br>
<b>Es fehlt:</b> Zwei-Faktor-Anmeldung für wichtige Zugänge.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Kombination ist eine echte Zwei-Faktor-Authentifizierung?',
            options: [
              'Passwort und PIN',
              'Passwort und Sicherheitsfrage',
              'Passwort und Code aus einer Authenticator-App',
              'Benutzername und Passwort',
            ],
            answer: 2,
            explain: 'Passwort (Wissen) und App auf dem Smartphone (Besitz) sind zwei verschiedene Faktoren.',
          },
        },
        {
          h: 'Personal Firewall anpassen',
          body: `<p>Eine <b>Personal Firewall</b> (Desktop-Firewall, zum Beispiel die Windows Defender Firewall) läuft direkt auf dem PC und filtert den Netzwerkverkehr dieses einen Geräts. Sie ergänzt die Netzwerk-Firewall am Übergang zum Internet.</p>
<ul><li><b>Eingehende Regeln:</b> Standard „blockieren“, nur benötigte Dienste erlauben (zum Beispiel Fernwartung nur aus dem Admin-Netz).</li>
<li><b>Ausgehende Regeln:</b> Standard meist „zulassen“. Man kann einzelnen Programmen den Zugriff sperren.</li>
<li><b>Profile:</b> Domäne, Privat, Öffentlich. Im öffentlichen WLAN gelten strengere Regeln.</li></ul>
<div class="bsp"><b>Beispiel: Softwarezugriff auf das Internet sperren.</b> Ein altes Messprogramm soll nicht ins Internet senden.<br>
1. „Windows Defender Firewall mit erweiterter Sicherheit“ öffnen.<br>
2. <b>Ausgehende Regeln</b> → Neue Regel → Typ <b>Programm</b>.<br>
3. Pfad zur Programmdatei (.exe) wählen.<br>
4. Aktion <b>Verbindung blockieren</b>.<br>
5. Profile wählen (Domäne, Privat, Öffentlich), Namen vergeben.<br>
6. Testen: Programm starten, Verbindung muss fehlschlagen. Im Testprotokoll dokumentieren.<br>
Im Unternehmen verteilt man solche Regeln zentral per <b>Gruppenrichtlinie</b>, damit Nutzer sie nicht ändern können.</div>`,
          check: {
            type: 'mc',
            q: 'Ein bestimmtes Programm auf einem Client soll keine Verbindung ins Internet aufbauen dürfen. Welche Firewall-Regel legst du an?',
            options: [
              'Eingehende Regel, Port 80 erlauben',
              'Ausgehende Regel vom Typ Programm mit der Aktion Verbindung blockieren',
              'Firewall komplett deaktivieren',
              'Eingehende Regel für alle Programme blockieren',
            ],
            answer: 1,
            explain:
              'Das Programm baut die Verbindung von innen nach außen auf. Also eine ausgehende Regel für genau dieses Programm, Aktion blockieren.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 10
    {
      id: 'l10',
      tk: 4,
      title: 'Verschlüsselung: symmetrisch, asymmetrisch, hybrid',
      min: 40,
      goal: 'Du kannst symmetrische, asymmetrische und hybride Verschlüsselung erklären, Vor- und Nachteile nennen, die Anzahl der nötigen Schlüssel berechnen und Beispiele aus dem Alltag zuordnen.',
      sum: [
        'Symmetrisch: ein gemeinsamer geheimer Schlüssel zum Ver- und Entschlüsseln (zum Beispiel AES). Schnell, aber der Schlüssel muss sicher ausgetauscht werden.',
        'Asymmetrisch: Schlüsselpaar aus öffentlichem und privatem Schlüssel (zum Beispiel RSA, ECC). Mit dem öffentlichen Schlüssel des Empfängers verschlüsseln, mit seinem privaten entschlüsseln. Kein Schlüsselaustausch-Problem, aber langsam.',
        'Hybrid: Die Daten werden symmetrisch mit einem zufälligen Sitzungsschlüssel verschlüsselt, dieser wird asymmetrisch übertragen. So nutzen HTTPS (TLS), S/MIME und PGP das Beste aus beiden.',
        'Schlüsselanzahl bei n Teilnehmern: symmetrisch n × (n − 1) ÷ 2, asymmetrisch 2 × n (n Schlüsselpaare).',
      ],
      feyn: {
        q: 'Erkläre mit einem Briefkasten, wie asymmetrische Verschlüsselung funktioniert.',
        a: 'Der öffentliche Schlüssel ist wie der Einwurfschlitz eines Briefkastens: Jeder kann etwas einwerfen, also verschlüsseln. Herausholen kann es nur der, der den Schlüssel zum Briefkasten hat, also den privaten Schlüssel. Deshalb darf man den öffentlichen Schlüssel jedem geben, den privaten aber niemandem.',
      },
      sections: [
        {
          h: 'Symmetrische Verschlüsselung',
          body: `<p>Sender und Empfänger nutzen <b>denselben geheimen Schlüssel</b>.</p>
<pre>Klartext ──[ Schlüssel K ]──▶ Geheimtext ──[ Schlüssel K ]──▶ Klartext</pre>
<ul><li><b>Verfahren:</b> AES (Standard heute, Schlüssellänge 128 oder 256 Bit), ChaCha20. Veraltet und unsicher: DES.</li>
<li><b>Vorteil:</b> sehr <b>schnell</b>, gut für große Datenmengen (Festplatten mit BitLocker, ZIP-Archive mit AES, WLAN mit WPA2/WPA3).</li>
<li><b>Nachteil:</b> <b>Schlüsselaustausch</b>: Wie bekommt der Empfänger den Schlüssel sicher, ohne dass jemand mithört? Und: Jedes Paar von Teilnehmern braucht einen eigenen Schlüssel.</li></ul>
<div class="formel">Anzahl Schlüssel symmetrisch = n × (n − 1) ÷ 2</div>
<p>Beispiel: 10 Personen wollen paarweise geheim kommunizieren: 10 × 9 ÷ 2 = <b>45 Schlüssel</b>.</p>`,
          check: {
            type: 'num',
            q: '6 Mitarbeitende sollen paarweise symmetrisch verschlüsselt kommunizieren, jedes Paar mit eigenem Schlüssel. Wie viele Schlüssel werden benötigt?',
            answer: 15,
            tol: 0.01,
            unit: 'Schlüssel',
            explain: 'n × (n − 1) ÷ 2 = 6 × 5 ÷ 2 = 15.',
          },
        },
        {
          h: 'Asymmetrische Verschlüsselung',
          body: `<p>Jeder Teilnehmer hat ein <b>Schlüsselpaar</b>:</p>
<ul><li><b>öffentlicher Schlüssel</b> (Public Key): darf jeder kennen, wird veröffentlicht</li>
<li><b>privater Schlüssel</b> (Private Key): bleibt geheim beim Besitzer</li></ul>
<p><b>Verschlüsseln:</b> Alice verschlüsselt mit dem <b>öffentlichen Schlüssel von Bob</b>. Nur Bob kann mit <b>seinem privaten Schlüssel</b> entschlüsseln.</p>
<pre>Alice ── verschlüsselt mit Bobs Public Key ──▶ Geheimtext ──▶ Bob entschlüsselt mit Bobs Private Key</pre>
<ul><li><b>Verfahren:</b> RSA (Schlüssel ab 3000 Bit empfohlen), elliptische Kurven (ECC).</li>
<li><b>Vorteil:</b> kein geheimer Schlüsselaustausch nötig, wenige Schlüssel.</li>
<li><b>Nachteil:</b> viel <b>langsamer</b> als symmetrisch. Man muss sicher sein, dass der öffentliche Schlüssel wirklich zu Bob gehört (dafür gibt es Zertifikate).</li></ul>
<div class="formel">Anzahl Schlüssel asymmetrisch = 2 × n (also n Schlüsselpaare)</div>
<div class="fehler"><b>Typischer Fehler:</b> „Alice verschlüsselt mit ihrem privaten Schlüssel, damit Bob lesen kann.“ Zum <b>Verschlüsseln für Bob</b> nimmt man <b>Bobs öffentlichen</b> Schlüssel. Mit dem eigenen privaten Schlüssel <b>signiert</b> man (siehe nächste Lektion).</div>`,
          check: {
            type: 'mc',
            q: 'Alice möchte Bob eine vertrauliche Nachricht asymmetrisch verschlüsselt senden. Mit welchem Schlüssel verschlüsselt sie?',
            options: [
              'Mit ihrem eigenen privaten Schlüssel',
              'Mit Bobs öffentlichem Schlüssel',
              'Mit Bobs privatem Schlüssel',
              'Mit ihrem eigenen öffentlichen Schlüssel',
            ],
            answer: 1,
            explain:
              'Verschlüsselt wird mit dem öffentlichen Schlüssel des Empfängers. Nur Bob hat den passenden privaten Schlüssel.',
          },
        },
        {
          h: 'Hybride Verschlüsselung',
          body: `<p>Die <b>hybride Verschlüsselung</b> kombiniert beide Verfahren und nutzt ihre Vorteile:</p>
<ol><li>Der Sender erzeugt einen zufälligen <b>Sitzungsschlüssel</b> (symmetrisch).</li>
<li>Die eigentlichen Daten werden mit dem Sitzungsschlüssel <b>symmetrisch</b> verschlüsselt (schnell).</li>
<li>Der Sitzungsschlüssel wird mit dem <b>öffentlichen Schlüssel des Empfängers asymmetrisch</b> verschlüsselt (sicherer Austausch).</li>
<li>Der Empfänger entschlüsselt mit seinem privaten Schlüssel den Sitzungsschlüssel und damit die Daten.</li></ol>
<table class="t"><thead><tr><th>Verfahren</th><th>schnell</th><th>sicherer Schlüsselaustausch</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>symmetrisch</td><td>ja</td><td>nein</td><td>BitLocker, WPA2/WPA3, verschlüsseltes ZIP</td></tr>
<tr><td>asymmetrisch</td><td>nein</td><td>ja</td><td>Schlüsselaustausch, digitale Signatur</td></tr>
<tr><td><b>hybrid</b></td><td><b>ja</b></td><td><b>ja</b></td><td><b>HTTPS (TLS)</b>, E-Mail mit S/MIME oder PGP, VPN</td></tr></tbody></table>
<div class="bsp"><b>Welches Verfahren passt?</b><br>
Notebook-Festplatte verschlüsseln → <b>symmetrisch</b>: viele Daten, kein Austausch nötig.<br>
Vertrauliche E-Mail an einen neuen Kunden → <b>hybrid</b>: Es gibt noch keinen gemeinsamen Schlüssel, der Anhang ist groß.<br>
Beweisen, dass ein Update vom Hersteller kommt → <b>asymmetrisch</b>: digitale Signatur.</div>
<p><b>Verschlüsselt speichern und verschlüsselt übertragen</b> sind zwei Dinge. BitLocker schützt nur, was auf der Festplatte liegt. Schickst du die Datei per E-Mail, ist sie dadurch nicht geschützt. Dafür brauchst du zum Beispiel TLS oder S/MIME.</p>`,
          check: {
            type: 'mc',
            q: 'Warum nutzt HTTPS ein hybrides Verfahren?',
            options: [
              'Weil asymmetrische Verfahren schneller sind',
              'Weil so der Schlüsselaustausch asymmetrisch sicher ist und die Daten symmetrisch schnell verschlüsselt werden',
              'Weil symmetrische Verfahren unsicher sind',
              'Weil es gesetzlich vorgeschrieben ist',
            ],
            answer: 1,
            explain:
              'Asymmetrisch für den sicheren Austausch des Sitzungsschlüssels, symmetrisch für die schnelle Übertragung der Daten.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 11
    {
      id: 'l11',
      tk: 4,
      title: 'Hashwerte, Zertifikate und digitale Signaturen',
      min: 40,
      goal: 'Du kannst erklären, was ein Hashwert ist und wofür man ihn nutzt, wie Zertifikate und eine PKI Vertrauen schaffen und wie eine digitale Signatur erstellt und geprüft wird.',
      sum: [
        'Hashfunktion: macht aus beliebigen Daten einen Wert fester Länge (zum Beispiel SHA-256: 256 Bit). Einweg, kleinste Änderung ändert den Hash komplett, Kollisionen praktisch unmöglich.',
        'Hashes prüfen die Integrität (Download-Prüfsumme) und speichern Passwörter sicher (mit Salt). MD5 und SHA-1 gelten als unsicher.',
        'Zertifikat (X.509): bestätigt, dass ein öffentlicher Schlüssel zu einer Person oder Domain gehört. Ausgestellt und signiert von einer Zertifizierungsstelle (CA). Vertrauenskette bis zur Root-CA.',
        'Digitale Signatur: Hash der Nachricht wird mit dem privaten Schlüssel des Absenders verschlüsselt. Prüfen mit dem öffentlichen Schlüssel des Absenders.',
        'Signatur sichert Integrität, Authentizität und Nichtabstreitbarkeit, aber nicht die Vertraulichkeit.',
      ],
      feyn: {
        q: 'Erkläre, warum eine digital signierte E-Mail trotzdem von jedem gelesen werden kann.',
        a: 'Die Signatur hängt nur einen verschlüsselten Fingerabdruck (Hash) an die Nachricht. Die Nachricht selbst bleibt lesbar. Die Signatur beweist nur, dass sie vom Absender kommt und nicht verändert wurde. Damit niemand mitlesen kann, muss man die E-Mail zusätzlich verschlüsseln, mit dem öffentlichen Schlüssel des Empfängers.',
      },
      sections: [
        {
          h: 'Hashwerte',
          body: `<p>Eine <b>Hashfunktion</b> berechnet aus beliebig großen Daten einen kurzen Wert <b>fester Länge</b>, den <b>Hashwert</b> (Prüfsumme, „digitaler Fingerabdruck“).</p>
<pre>"Rechnung 100 €"  ── SHA-256 ──▶  3f2a…c91e (64 Hex-Zeichen)
"Rechnung 900 €"  ── SHA-256 ──▶  a87d…04b2 (völlig anders)</pre>
<p><b>Eigenschaften:</b></p>
<ul><li><b>Einwegfunktion:</b> Aus dem Hash kann man die Daten nicht zurückrechnen.</li>
<li><b>Lawineneffekt:</b> Die kleinste Änderung ergibt einen völlig anderen Hash.</li>
<li><b>Kollisionsresistent:</b> Zwei verschiedene Daten mit demselben Hash zu finden ist praktisch unmöglich.</li>
<li>Gleiche Daten ergeben immer denselben Hash.</li></ul>
<p><b>Verfahren:</b> SHA-256, SHA-3 (sicher). <b>MD5 und SHA-1 gelten als unsicher</b>, weil Kollisionen gefunden wurden.</p>
<p><b>Verwendung:</b></p>
<ul><li><b>Integrität prüfen:</b> Hersteller veröffentlicht den SHA-256-Wert einer ISO-Datei, du berechnest ihn nach dem Download (<code>certutil -hashfile datei.iso SHA256</code> oder <code>Get-FileHash</code>) und vergleichst.</li>
<li><b>Passwörter speichern:</b> nur der Hash wird gespeichert, mit einem zufälligen <b>Salt</b> pro Passwort und einem langsamen Verfahren (zum Beispiel bcrypt, Argon2). So nützt eine gestohlene Datenbank wenig.</li>
<li>Grundlage der <b>digitalen Signatur</b>.</li></ul>
<div class="fehler"><b>Typischer Fehler:</b> Hashen mit Verschlüsseln verwechseln. Verschlüsseltes kann man mit dem Schlüssel wieder entschlüsseln, einen Hash nicht.</div>`,
          check: {
            type: 'mc',
            q: 'Du lädst ein Installationsabbild herunter. Der Hersteller nennt den SHA-256-Wert. Wozu vergleichst du ihn?',
            options: [
              'Um die Datei zu entschlüsseln',
              'Um zu prüfen, ob die Datei vollständig und unverändert ist (Integrität)',
              'Um die Lizenz zu aktivieren',
              'Um die Datei zu komprimieren',
            ],
            answer: 1,
            explain: 'Stimmt der berechnete Hash mit dem veröffentlichten überein, ist die Datei unverändert.',
          },
        },
        {
          h: 'Zertifikate und PKI',
          body: `<p>Problem bei asymmetrischer Verschlüsselung: Woher weiß ich, dass ein öffentlicher Schlüssel wirklich zu meiner Bank gehört und nicht zu einem Angreifer?</p>
<p>Ein <b>digitales Zertifikat</b> (Standard <b>X.509</b>) ist wie ein Ausweis für einen öffentlichen Schlüssel. Es enthält:</p>
<ul><li>Inhaber (Person, Firma oder Domain, zum Beispiel www.bank.de)</li>
<li>den <b>öffentlichen Schlüssel</b> des Inhabers</li>
<li>Aussteller (<b>Zertifizierungsstelle, CA</b>, Certificate Authority)</li>
<li><b>Gültigkeitszeitraum</b>, Seriennummer, Verwendungszweck</li>
<li>die <b>digitale Signatur der CA</b></li></ul>
<p>Die <b>PKI</b> (Public-Key-Infrastruktur) ist das System aus CAs, Registrierungsstellen, Zertifikaten und Sperrlisten. Es gibt eine <b>Vertrauenskette</b>: Root-CA (im Browser bzw. Betriebssystem vorinstalliert) → Zwischen-CA → Zertifikat der Website. Der Browser prüft jedes Glied.</p>
<p>Ist ein Zertifikat abgelaufen, gesperrt, für eine andere Domain oder von einer unbekannten CA, zeigt der Browser eine <b>Warnung</b>. Diese Warnung niemals einfach wegklicken.</p>
<p>Verwendung: HTTPS, signierte und verschlüsselte E-Mails (S/MIME), Code-Signatur von Software, VPN, Anmeldung mit Smartcard.</p>
<table class="t"><thead><tr><th>Warnung im Browser</th><th>Bedeutung</th><th>Lösung für die eigene Website</th></tr></thead><tbody>
<tr><td>Zertifikat abgelaufen</td><td>Gültigkeit vorbei, oder die Uhr des PCs geht falsch</td><td>rechtzeitig erneuern, am besten automatisch</td></tr>
<tr><td>falscher Name</td><td>Zertifikat gehört zu einer anderen Domain</td><td>Zertifikat für den richtigen Namen ausstellen lassen</td></tr>
<tr><td>unbekannter Aussteller</td><td>selbst signiert oder CA nicht vertrauenswürdig</td><td>Zertifikat einer anerkannten CA verwenden</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> „Schloss im Browser heißt seriöse Seite.“ Es heißt nur: Die Verbindung ist verschlüsselt und gehört zu dieser Domain. Auch Betrüger können für ihre eigene Domain ein Zertifikat bekommen.</div>`,
          check: {
            type: 'mc',
            q: 'Was bestätigt ein von einer Zertifizierungsstelle ausgestelltes Zertifikat für eine Website?',
            options: [
              'Dass die Website virenfrei ist',
              'Dass der öffentliche Schlüssel tatsächlich zu dieser Domain gehört',
              'Dass die Website schnell lädt',
              'Dass der Betreiber die DSGVO einhält',
            ],
            answer: 1,
            explain:
              'Das Zertifikat verbindet den öffentlichen Schlüssel mit dem Inhaber (Domain). Die CA bestätigt das mit ihrer Signatur.',
          },
        },
        {
          h: 'Die digitale Signatur',
          body: `<p><b>Signieren</b> (Absender Alice):</p>
<ol><li>Hashwert der Nachricht berechnen.</li>
<li>Den Hash mit <b>Alices privatem Schlüssel</b> verschlüsseln. Das Ergebnis ist die <b>Signatur</b>.</li>
<li>Nachricht + Signatur (+ Zertifikat) senden.</li></ol>
<p><b>Prüfen</b> (Empfänger Bob):</p>
<ol><li>Signatur mit <b>Alices öffentlichem Schlüssel</b> entschlüsseln → Hash A.</li>
<li>Selbst den Hash der empfangenen Nachricht berechnen → Hash B.</li>
<li>Hash A = Hash B? Dann ist die Nachricht unverändert und stammt von Alice.</li></ol>
<table class="t"><thead><tr><th>Ziel</th><th>Signatur</th><th>Verschlüsselung</th></tr></thead><tbody>
<tr><td>Integrität (unverändert)</td><td>ja</td><td>nein (allein)</td></tr>
<tr><td>Authentizität (Absender echt)</td><td>ja</td><td>nein</td></tr>
<tr><td>Nichtabstreitbarkeit</td><td>ja</td><td>nein</td></tr>
<tr><td>Vertraulichkeit</td><td><b>nein</b></td><td><b>ja</b></td></tr></tbody></table>
<div class="tipp"><b>Merksatz:</b> <b>Verschlüsseln</b> mit dem <b>öffentlichen</b> Schlüssel des <b>Empfängers</b>. <b>Signieren</b> mit dem <b>privaten</b> Schlüssel des <b>Absenders</b>.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Schritte beim Erstellen und Prüfen einer digitalen Signatur in die richtige Reihenfolge.',
            items: [
              'Absender bildet den Hashwert der Nachricht',
              'Absender verschlüsselt den Hash mit seinem privaten Schlüssel',
              'Empfänger entschlüsselt die Signatur mit dem öffentlichen Schlüssel des Absenders',
              'Empfänger bildet selbst den Hash der Nachricht',
              'Empfänger vergleicht beide Hashwerte',
            ],
            explain:
              'Signieren: hashen, mit privatem Schlüssel verschlüsseln. Prüfen: mit öffentlichem Schlüssel entschlüsseln, selbst hashen, vergleichen.',
          },
        },
      ],
    },
  ],
  questions: [
    // ---------------- TK 1
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne das Schutzziel seiner Bedeutung zu.',
      pairs: [
        ['Vertraulichkeit', 'nur Berechtigte können Informationen lesen'],
        ['Integrität', 'Daten sind korrekt und nicht unbemerkt verändert'],
        ['Verfügbarkeit', 'Systeme und Daten sind nutzbar, wenn man sie braucht'],
      ],
      explain: 'Die drei Grundwerte der Informationssicherheit: Vertraulichkeit, Integrität, Verfügbarkeit.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Ransomware verschlüsselt alle Dateien auf dem Fileserver. Welches Schutzziel ist vor allem betroffen?',
      options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Authentizität'],
      answer: 2,
      explain:
        'Die Daten sind nicht mehr nutzbar: Verfügbarkeit. Moderne Ransomware stiehlt oft zusätzlich Daten (Vertraulichkeit).',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Schadsoftware zu.',
      pairs: [
        ['verbreitet sich selbstständig über das Netzwerk', 'Wurm'],
        ['tarnt sich als nützliches Programm', 'Trojaner'],
        ['verschlüsselt Daten und fordert Lösegeld', 'Ransomware'],
        ['zeichnet Tastatureingaben auf', 'Keylogger'],
      ],
      explain:
        'Wurm verbreitet sich selbst, Trojaner tarnt sich, Ransomware erpresst, Keylogger spioniert Eingaben aus.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wofür steht die Abkürzung TOM im Datenschutz?',
      options: [
        'Technische und organisatorische Maßnahmen',
        'Total Online Monitoring',
        'Testen, Optimieren, Messen',
        'Technisches Operations-Management',
      ],
      answer: 0,
      explain: 'TOM = technische und organisatorische Maßnahmen nach Art. 32 DSGVO.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Schutzmaßnahme ihrer Art zu.',
      pairs: [
        ['Unterbrechungsfreie Stromversorgung im Serverraum', 'infrastrukturell'],
        ['Konten ausgeschiedener Mitarbeitender sofort sperren', 'personell'],
        ['Personal Firewall auf allen Clients', 'technisch'],
        ['Vier-Augen-Prinzip bei Rechtevergabe', 'organisatorisch'],
      ],
      explain:
        'Gebäude/Versorgung = infrastrukturell, Personalthemen = personell, Software = technisch, Regeln und Abläufe = organisatorisch.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Wodurch unterscheidet sich die Aufgabe des Datenschutzbeauftragten von der des IT-Sicherheitsbeauftragten?',
      options: [
        'Der DSB schützt alle Firmendaten, der ISB nur Personaldaten',
        'Der DSB überwacht den Schutz personenbezogener Daten, der ISB kümmert sich um die Sicherheit aller Informationen und Systeme',
        'Beide haben genau dieselbe Aufgabe',
        'Der ISB ist gesetzlich immer vorgeschrieben, der DSB nie',
      ],
      answer: 1,
      explain: 'DSB = personenbezogene Daten und Rechte der Menschen. ISB = gesamte Informationssicherheit.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Warum sollte der IT-Leiter nicht gleichzeitig Datenschutzbeauftragter sein?',
      options: [
        'Weil er zu wenig verdient',
        'Weil er sich sonst selbst kontrollieren müsste (Interessenkonflikt)',
        'Weil der DSB keine IT-Kenntnisse haben darf',
        'Weil es dafür keine Schulungen gibt',
      ],
      answer: 1,
      explain: 'Der DSB überwacht auch die IT. Wer die IT leitet, würde sich selbst prüfen: Interessenkonflikt.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Regeln gehören in eine gute Passwort-Policy? (mehrere Antworten)',
      options: [
        'Für jedes Konto ein eigenes Passwort, Passwortmanager erlaubt',
        'Zwei-Faktor-Authentifizierung für Fernzugriff und Administration',
        'Passwort an Kollegen weitergeben, wenn man im Urlaub ist',
        'Sperre nach mehreren Fehlversuchen',
      ],
      answer: [0, 1, 3],
      explain: 'Passwörter werden nie weitergegeben. Für Vertretungen gibt es Rechte und Gruppen.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die Schicht des IT-Grundschutz-Kompendiums ihrem Thema zu.',
      pairs: [
        ['SYS', 'IT-Systeme'],
        ['APP', 'Anwendungen'],
        ['INF', 'Infrastruktur'],
        ['ORP', 'Organisation und Personal'],
      ],
      explain: 'SYS = Systeme, APP = Anwendungen, INF = Infrastruktur, ORP = Organisation und Personal.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was ist das BSI?',
      options: [
        'Bundesamt für Sicherheit in der Informationstechnik',
        'Bundesinstitut für Softwareindustrie',
        'Betriebliche Sicherheitsinspektion',
        'Ein Virenschutzprogramm',
      ],
      answer: 0,
      explain: 'Das BSI ist die Cybersicherheitsbehörde des Bundes und gibt den IT-Grundschutz heraus.',
    },
    {
      id: 'q11',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was sind personenbezogene Daten nach DSGVO?',
      options: [
        'Nur Name und Adresse',
        'Alle Informationen über eine identifizierte oder identifizierbare natürliche Person',
        'Alle Daten eines Unternehmens',
        'Nur Daten, die auf Papier stehen',
      ],
      answer: 1,
      explain: 'Alles, womit eine Person direkt oder indirekt bestimmbar ist, auch E-Mail, IP-Adresse, Personalnummer.',
    },
    {
      id: 'q12',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche gehören zu den besonderen Kategorien personenbezogener Daten nach Art. 9 DSGVO? (mehrere Antworten)',
      options: [
        'Gesundheitsdaten',
        'Religiöse Überzeugung',
        'Postleitzahl',
        'Biometrische Daten zur Identifizierung',
        'Lieblingsfarbe',
      ],
      answer: [0, 1, 3],
      explain: 'Gesundheit, Religion und biometrische Daten sind besondere Kategorien. PLZ und Lieblingsfarbe nicht.',
    },
    {
      id: 'q13',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne den DSGVO-Grundsatz zu.',
      pairs: [
        ['Nur für den vorher festgelegten Zweck verwenden', 'Zweckbindung'],
        ['Nur so viele Daten wie nötig erheben', 'Datenminimierung'],
        ['Daten löschen, wenn sie nicht mehr gebraucht werden', 'Speicherbegrenzung'],
        ['Einhaltung nachweisen können', 'Rechenschaftspflicht'],
      ],
      explain: 'Die Grundsätze stehen in Art. 5 DSGVO.',
    },
    {
      id: 'q14',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Händler speichert die Lieferadresse eines Kunden, um die Bestellung zu liefern. Welche Rechtsgrundlage nach Art. 6 DSGVO passt?',
      options: ['Einwilligung', 'Erfüllung eines Vertrags', 'Lebenswichtige Interessen', 'Öffentliche Aufgabe'],
      answer: 1,
      explain: 'Ohne Adresse kann der Kaufvertrag nicht erfüllt werden: Rechtsgrundlage Vertrag (Art. 6 Abs. 1 b).',
    },
    {
      id: 'q15',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Innerhalb welcher Frist muss ein Unternehmen eine Datenpanne in der Regel der Aufsichtsbehörde melden?',
      options: ['24 Stunden', '72 Stunden', '2 Wochen', '1 Monat'],
      answer: 1,
      explain: 'Art. 33 DSGVO: möglichst innerhalb von 72 Stunden, nachdem die Panne bekannt wurde.',
    },
    {
      id: 'q16',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Wie hoch kann ein Bußgeld bei schweren DSGVO-Verstößen höchstens sein?',
      options: [
        '10.000 €',
        'bis 20 Mio. € oder 4 % des weltweiten Jahresumsatzes, je nachdem, was höher ist',
        '1 % des Gewinns',
        'Es gibt keine Bußgelder',
      ],
      answer: 1,
      explain: 'Art. 83 Abs. 5 DSGVO: bis 20 Mio. € oder 4 % des weltweiten Vorjahresumsatzes.',
    },
    {
      id: 'q17',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Bedingungen muss eine wirksame Einwilligung erfüllen? (mehrere Antworten)',
      options: [
        'freiwillig',
        'informiert',
        'durch aktive, eindeutige Handlung',
        'unwiderruflich',
        'für einen bestimmten Zweck',
      ],
      answer: [0, 1, 2, 4],
      explain: 'Eine Einwilligung ist jederzeit widerrufbar. Unwiderruflich wäre unzulässig.',
    },
    {
      id: 'q18',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Eine Kundin widerruft ihre Einwilligung zum Newsletter. Was gilt?',
      options: [
        'Alle bisherigen Newsletter waren rückwirkend rechtswidrig',
        'Ab sofort dürfen keine Newsletter mehr geschickt werden, bisherige Versendungen bleiben rechtmäßig',
        'Der Widerruf gilt erst nach einem Jahr',
        'Ein Widerruf ist nicht möglich',
      ],
      answer: 1,
      explain: 'Der Widerruf wirkt für die Zukunft (Art. 7 Abs. 3 DSGVO).',
    },
    {
      id: 'q19',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Was unterscheidet anonymisierte von pseudonymisierten Daten?',
      options: [
        'Es gibt keinen Unterschied',
        'Anonymisierte Daten lassen sich keiner Person mehr zuordnen, pseudonymisierte mit Zusatzwissen schon',
        'Pseudonymisierte Daten sind immer verschlüsselt',
        'Anonymisierte Daten fallen besonders unter die DSGVO',
      ],
      answer: 1,
      explain: 'Anonym = endgültig ohne Personenbezug, DSGVO gilt nicht. Pseudonym = rückführbar, DSGVO gilt.',
    },
    {
      id: 'q20',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Innerhalb welcher Frist muss ein Unternehmen eine Auskunftsanfrage nach Art. 15 DSGVO in der Regel beantworten?',
      options: ['Innerhalb von 3 Tagen', 'Innerhalb eines Monats', 'Innerhalb eines Jahres', 'Es gibt keine Frist'],
      answer: 1,
      explain: 'Art. 12 Abs. 3: innerhalb eines Monats, in Ausnahmefällen mit Begründung verlängerbar.',
    },
    {
      id: 'q21',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein Unternehmen will Daten für eine Statistik nutzen, ohne dass die DSGVO greift. Welche Maßnahme ist dafür nötig?',
      options: [
        'Namen durch Nummern ersetzen und die Liste behalten',
        'Echte Anonymisierung, zum Beispiel Werte zusammenfassen, sodass niemand mehr bestimmbar ist',
        'Die Daten per E-Mail an die Statistikabteilung schicken',
        'Die Datei mit einem Passwort schützen',
      ],
      answer: 1,
      explain:
        'Nur wirklich anonyme Daten sind keine personenbezogenen Daten mehr. Pseudonymisierung und Passwortschutz reichen nicht.',
    },
    // ---------------- TK 2
    {
      id: 'q22',
      tk: 2,
      lv: 1,
      type: 'order',
      q: 'Bringe die Schutzbedarfskategorien nach BSI in aufsteigende Reihenfolge.',
      items: ['normal', 'hoch', 'sehr hoch'],
      explain: 'normal (begrenzt), hoch (beträchtlich), sehr hoch (existenzbedrohend).',
    },
    {
      id: 'q23',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Auf einem Server laufen eine Anwendung mit normalem und eine mit hohem Schutzbedarf (Vertraulichkeit). Welchen Schutzbedarf hat der Server für die Vertraulichkeit?',
      options: ['normal', 'hoch', 'sehr hoch', 'keinen'],
      answer: 1,
      explain: 'Maximumprinzip: Der Server übernimmt den höchsten Schutzbedarf der Anwendungen.',
    },
    {
      id: 'q24',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Auf einem Virtualisierungsserver laufen 15 Anwendungen, jede mit normalem Verfügbarkeitsbedarf. Fällt der Server aus, steht der ganze Betrieb still. Wie bewertest du den Server?',
      options: [
        'normal, weil jede Anwendung normal ist',
        'hoch, wegen des Kumulationseffekts',
        'niedrig, wegen des Verteilungseffekts',
        'keinen Schutzbedarf, weil er virtualisiert ist',
      ],
      answer: 1,
      explain: 'Viele normale Schäden addieren sich zu einem beträchtlichen Schaden: Kumulationseffekt, Bedarf hoch.',
    },
    {
      id: 'q25',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Ein Webshop läuft auf zwei Servern in verschiedenen Rechenzentren, jeder kann allein den ganzen Betrieb übernehmen. Welcher Effekt kann den Verfügbarkeitsbedarf des einzelnen Servers senken?',
      options: ['Maximumprinzip', 'Kumulationseffekt', 'Verteilungseffekt', 'Lawineneffekt'],
      answer: 2,
      explain: 'Durch Redundanz ist der Ausfall eines einzelnen Servers weniger schlimm: Verteilungseffekt.',
    },
    {
      id: 'q26',
      tk: 2,
      lv: 1,
      type: 'multi',
      q: 'Für welche Objekte wird bei der Schutzbedarfsanalyse nach BSI der Schutzbedarf festgestellt? (mehrere Antworten)',
      options: ['Anwendungen', 'IT-Systeme', 'Räume', 'Kommunikationsverbindungen', 'Kantinenessen'],
      answer: [0, 1, 2, 3],
      explain: 'Geschäftsprozesse/Anwendungen, IT-Systeme, Räume und Infrastruktur, Kommunikationsverbindungen.',
    },
    {
      id: 'q27',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Welche Schadensszenarien nutzt man, um den Schutzbedarf zu begründen? (mehrere Antworten)',
      options: [
        'Verstoß gegen Gesetze oder Verträge',
        'Beeinträchtigung der Aufgabenerfüllung',
        'Negative Außenwirkung',
        'Farbe des Gehäuses',
        'Finanzielle Auswirkungen',
      ],
      answer: [0, 1, 2, 4],
      explain:
        'Die BSI-Schadensszenarien betreffen Recht, Datenschutz, Unversehrtheit, Aufgabenerfüllung, Image und Finanzen.',
    },
    {
      id: 'q28',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Mit welchem Objekt beginnt man sinnvollerweise die Schutzbedarfsfeststellung?',
      options: [
        'Mit den Netzwerkkabeln',
        'Mit den Geschäftsprozessen bzw. Anwendungen, weil dort der eigentliche Wert liegt',
        'Mit dem Gebäude',
        'Mit den Druckern',
      ],
      answer: 1,
      explain: 'Systeme, Räume und Verbindungen erben ihren Schutzbedarf von den Anwendungen, die sie nutzen.',
    },
    {
      id: 'q29',
      tk: 2,
      lv: 3,
      type: 'match',
      q: 'Ein Unternehmen legt fest: Schaden unter 10.000 € normal, bis 250.000 € hoch, darüber sehr hoch. Ordne zu.',
      pairs: [
        ['Ausfall der Kantinen-App kostet etwa 500 €', 'normal'],
        ['Ausfall des Onlineshops einen Tag kostet etwa 80.000 €', 'hoch'],
        ['Verlust aller Konstruktionsdaten kostet etwa 2 Mio. €', 'sehr hoch'],
      ],
      explain: 'Die Beträge werden mit den eigenen Grenzen verglichen.',
    },
    {
      id: 'q30',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was passiert bei der Strukturanalyse nach BSI-Standard 200-2?',
      options: [
        'Alle Geschäftsprozesse, Anwendungen, IT-Systeme, Räume und Verbindungen werden erfasst',
        'Es wird ein Virenscan durchgeführt',
        'Die Mitarbeiter werden befragt, wie zufrieden sie sind',
        'Es wird eine Firewall gekauft',
      ],
      answer: 0,
      explain: 'Die Strukturanalyse erfasst den Informationsverbund, oft mit Netzplan.',
    },
    // ---------------- TK 3
    {
      id: 'q31',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Ordne dem Objekt den passenden Baustein aus dem IT-Grundschutz-Kompendium zu.',
      pairs: [
        ['Notebook eines Außendienstmitarbeiters', 'SYS.3.1 Laptops'],
        ['Office-Programme auf dem PC', 'APP.1.1 Office-Produkte'],
        ['Rechte- und Kontenverwaltung', 'ORP.4 Identitäts- und Berechtigungsmanagement'],
        ['Regeln für die Datensicherung', 'CON.3 Datensicherungskonzept'],
      ],
      explain: 'SYS für Systeme, APP für Anwendungen, ORP für Organisation, CON für Konzepte.',
    },
    {
      id: 'q32',
      tk: 3,
      lv: 1,
      type: 'order',
      q: 'Bringe die Anforderungsstufen eines IT-Grundschutz-Bausteins in die Reihenfolge, in der man sie umsetzt.',
      items: ['Basis-Anforderungen', 'Standard-Anforderungen', 'Anforderungen bei erhöhtem Schutzbedarf'],
      explain:
        'Zuerst die Basis, dann der Standard für normalen Schutzbedarf, dann Zusatzanforderungen bei hohem Bedarf.',
    },
    {
      id: 'q33',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Was wird beim IT-Grundschutz-Check gemacht?',
      options: [
        'Ein Soll-Ist-Vergleich: Welche Anforderungen der Bausteine sind bereits erfüllt?',
        'Ein Virenscan aller Server',
        'Die Zertifizierung durch das BSI',
        'Die Auswahl neuer Hardware',
      ],
      answer: 0,
      explain: 'Der Check prüft je Anforderung „ja / teilweise / nein / entbehrlich“ und zeigt die Lücken.',
    },
    {
      id: 'q34',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Ordne die Risikobehandlung dem Beispiel zu.',
      pairs: [
        ['Cyberversicherung abschließen', 'Risiko übertragen'],
        ['Zusätzliche Offline-Backups einführen', 'Risiko reduzieren'],
        ['Private USB-Sticks komplett verbieten', 'Risiko vermeiden'],
        ['Geringes Restrisiko von der Leitung unterschreiben lassen', 'Risiko akzeptieren'],
      ],
      explain: 'Vermeiden, reduzieren, übertragen, akzeptieren sind die vier Möglichkeiten.',
    },
    {
      id: 'q35',
      tk: 3,
      lv: 3,
      type: 'mc',
      q: 'Nach der Beispielmatrix der Lektion: Eine Gefährdung tritt selten auf, wäre aber existenzbedrohend. Welche Risikoklasse ergibt sich, und was folgt daraus?',
      options: [
        'gering, man kann es ignorieren',
        'hoch, man muss trotz Seltenheit Maßnahmen ergreifen oder das Risiko übertragen',
        'mittel, es reicht ein Hinweis im Intranet',
        'Die Matrix ist darauf nicht anwendbar',
      ],
      answer: 1,
      explain:
        'Seltene, aber existenzbedrohende Gefährdungen (zum Beispiel Brand) ergeben ein hohes Risiko. Dagegen helfen Offsite-Backups oder eine Versicherung.',
    },
    {
      id: 'q36',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein ISMS?',
      options: [
        'Ein Virenschutzprogramm',
        'Ein Managementsystem, mit dem ein Unternehmen Informationssicherheit plant, umsetzt, überwacht und verbessert',
        'Ein Netzwerkprotokoll',
        'Ein Messenger für Sicherheitsbeauftragte',
      ],
      answer: 1,
      explain: 'ISMS = Informationssicherheits-Managementsystem, zum Beispiel nach ISO/IEC 27001 oder BSI 200-1.',
    },
    {
      id: 'q37',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Nach welcher Norm kann ein ISMS international zertifiziert werden?',
      options: ['ISO 9001', 'ISO/IEC 27001', 'ISO 14001', 'DIN 5008'],
      answer: 1,
      explain:
        'ISO/IEC 27001 ist die Norm für ISMS. In Deutschland gibt es auch ISO 27001 auf Basis von IT-Grundschutz.',
    },
    {
      id: 'q38',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Eine Risikobewertung nutzt Punkte: Eintrittswahrscheinlichkeit 1 bis 4, Schadenshöhe 1 bis 4, Risiko = Wahrscheinlichkeit × Schaden. Ein Laptop-Diebstahl hat Wahrscheinlichkeit 3 und Schaden 4. Wie hoch ist der Risikowert?',
      answer: 12,
      tol: 0.01,
      unit: 'Punkte',
      explain: '3 × 4 = 12 Punkte.',
    },
    {
      id: 'q39',
      tk: 3,
      lv: 3,
      type: 'mc',
      q: 'Ein Arbeitsplatz verarbeitet Personaldaten (Vertraulichkeit hoch). Welche Begründung gehört ins Sicherheitskonzept?',
      options: [
        '„Personaldaten sind wichtig.“',
        '„Ein Abfluss verletzt das Persönlichkeitsrecht der Beschäftigten, verstößt gegen DSGVO und BDSG und kann Bußgelder und Vertrauensverlust verursachen. Der Schaden ist beträchtlich.“',
        '„Der PC ist neu.“',
        '„Die Mitarbeiterin ist zuverlässig.“',
      ],
      answer: 1,
      explain: 'Eine Begründung nennt die Schadensszenarien und die Höhe des Schadens.',
    },
    {
      id: 'q40',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Was gehört zu einem ISMS? (mehrere Antworten)',
      options: [
        'Leitlinie zur Informationssicherheit der Leitung',
        'Festgelegte Rollen, zum Beispiel ein IT-Sicherheitsbeauftragter',
        'Regelmäßige Überprüfung und Verbesserung',
        'Verzicht auf jede Dokumentation',
      ],
      answer: [0, 1, 2],
      explain: 'Ein ISMS braucht Leitlinie, Rollen, Konzept, Dokumentation und kontinuierliche Verbesserung.',
    },
    // ---------------- TK 4
    {
      id: 'q41',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Was bedeutet Security by Design?',
      options: [
        'Sicherheit wird erst nach einem Angriff eingebaut',
        'Sicherheit wird von Anfang an in Planung und Entwicklung berücksichtigt',
        'Das Design der Software ist besonders schön',
        'Sicherheit durch Geheimhaltung des Quellcodes',
      ],
      answer: 1,
      explain: 'By Design: von Anfang an mitgeplant. By Default: sichere Voreinstellungen.',
    },
    {
      id: 'q42',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Was bedeutet „Härtung“ eines Betriebssystems?',
      options: [
        'Das Gehäuse besonders robust machen',
        'Die Angriffsfläche verkleinern: Updates, unnötige Dienste aus, minimale Rechte, Schnittstellen sperren',
        'Möglichst viele Programme installieren',
        'Die Festplatte defragmentieren',
      ],
      answer: 1,
      explain: 'Härtung schließt Schwachstellen und entfernt alles, was nicht gebraucht wird.',
    },
    {
      id: 'q43',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Welche Maßnahmen stärken das Sicherheitsbewusstsein der Mitarbeitenden? (mehrere Antworten)',
      options: [
        'Regelmäßige kurze Schulungen mit echten Beispielen',
        'Phishing-Simulationen mit Rückmeldung',
        'Klare, einfache Meldewege bei Verdacht',
        'Strafen für jede gemeldete Fehlbedienung',
      ],
      answer: [0, 1, 2],
      explain: 'Strafen führen dazu, dass Vorfälle verschwiegen werden. Gute Sicherheitskultur belohnt das Melden.',
    },
    {
      id: 'q44',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Sonntag Vollsicherung, Montag bis Donnerstag inkrementelle Sicherungen. Am Freitag früh muss alles wiederhergestellt werden. Welche Sicherungen brauchst du?',
      options: [
        'Nur die Vollsicherung',
        'Vollsicherung und die Sicherung vom Donnerstag',
        'Vollsicherung und alle inkrementellen Sicherungen von Montag bis Donnerstag',
        'Nur die Sicherung vom Donnerstag',
      ],
      answer: 2,
      explain:
        'Inkrementell sichert nur die Änderungen seit der letzten Sicherung. Man braucht die Vollsicherung und jedes Inkrement.',
    },
    {
      id: 'q45',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Sonntag Vollsicherung, Montag bis Samstag täglich differenzielle Sicherungen. Am Samstagabend wird wiederhergestellt. Wie viele Sicherungen müssen insgesamt eingespielt werden?',
      answer: 2,
      tol: 0,
      unit: 'Sicherungen',
      explain: 'Differenziell: Vollsicherung + letzte differenzielle Sicherung = 2.',
    },
    {
      id: 'q46',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Sonntag Vollsicherung, Montag bis Samstag täglich inkrementelle Sicherungen. Am Samstagabend wird nach der Sicherung wiederhergestellt. Wie viele Sicherungen müssen insgesamt eingespielt werden?',
      answer: 7,
      tol: 0,
      unit: 'Sicherungen',
      explain: 'Inkrementell: Vollsicherung + 6 Inkremente (Mo bis Sa) = 7.',
    },
    {
      id: 'q47',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Warum ist ein RAID 1 kein Ersatz für ein Backup?',
      options: [
        'Weil RAID 1 langsamer ist',
        'Weil Löschungen, Ransomware und Diebstahl sofort beide Platten betreffen',
        'Weil RAID 1 nur mit SSDs funktioniert',
        'Weil RAID 1 keine Daten speichert',
      ],
      answer: 1,
      explain:
        'RAID schützt nur vor dem Ausfall einer Festplatte, nicht vor Löschen, Verschlüsselung, Diebstahl oder Brand.',
    },
    {
      id: 'q48',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Ein Server hat 6 Festplatten mit je 2 TB im RAID 6. Wie viele TB sind nutzbar?',
      answer: 8,
      tol: 0.01,
      unit: 'TB',
      explain: 'RAID 6: (n − 2) × Größe = (6 − 2) × 2 TB = 8 TB.',
    },
    {
      id: 'q49',
      tk: 4,
      lv: 2,
      type: 'match',
      q: 'Ordne die Generation im Großvater-Vater-Sohn-Prinzip zu.',
      pairs: [
        ['tägliche Sicherung', 'Sohn'],
        ['wöchentliche Sicherung', 'Vater'],
        ['monatliche Sicherung', 'Großvater'],
      ],
      explain: 'Sohn täglich, Vater wöchentlich, Großvater monatlich.',
    },
    {
      id: 'q50',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Wozu dient eine USV im Serverraum?',
      options: [
        'Sie kühlt die Server',
        'Sie überbrückt Stromausfälle und fährt Server bei längeren Ausfällen sauber herunter',
        'Sie verschlüsselt die Daten',
        'Sie ersetzt die Datensicherung',
      ],
      answer: 1,
      explain:
        'Unterbrechungsfreie Stromversorgung: Akkus überbrücken, bei längerem Ausfall geordnetes Herunterfahren.',
    },
    {
      id: 'q51',
      tk: 4,
      lv: 3,
      type: 'multi',
      q: 'Ein kleines Büro sichert täglich auf ein NAS, das als Netzlaufwerk an allen PCs verbunden ist. Was solltest du verbessern? (mehrere Antworten)',
      options: [
        'Zusätzlich eine Kopie außer Haus bzw. offline anlegen (3-2-1)',
        'Das Backup-Ziel nicht dauerhaft als Laufwerk für alle verbinden (Ransomware)',
        'Regelmäßig eine Test-Wiederherstellung durchführen',
        'Das Backup abschalten, weil das NAS ein RAID hat',
      ],
      answer: [0, 1, 2],
      explain:
        'Ransomware erreicht verbundene Laufwerke. 3-2-1 mit Offline-Kopie und Restore-Tests machen das Backup verlässlich.',
    },
    {
      id: 'q52',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne die Kontrollart ihrer Frage zu.',
      pairs: [
        ['Zutrittskontrolle', 'Wer darf den Raum betreten?'],
        ['Zugangskontrolle', 'Wer darf das IT-System benutzen?'],
        ['Zugriffskontrolle', 'Wer darf welche Daten lesen oder ändern?'],
      ],
      explain: 'Zutritt = Raum, Zugang = System, Zugriff = Daten.',
    },
    {
      id: 'q53',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne das Merkmal dem Authentifizierungsfaktor zu.',
      pairs: [
        ['PIN', 'Wissen'],
        ['Hardware-Token', 'Besitz'],
        ['Fingerabdruck', 'Inhärenz'],
      ],
      explain: 'Etwas, das ich weiß, habe oder bin.',
    },
    {
      id: 'q54',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Was beschreibt das Prinzip der minimalen Rechte?',
      options: [
        'Jeder bekommt Administratorrechte, damit er schneller arbeitet',
        'Jeder bekommt nur die Rechte, die er für seine Aufgabe wirklich braucht',
        'Niemand bekommt Rechte',
        'Rechte werden nur nach Dienstalter vergeben',
      ],
      answer: 1,
      explain: 'Least Privilege oder Need to know: so wenig Rechte wie möglich, so viele wie nötig.',
    },
    {
      id: 'q55',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'Bewerte diese Passwort-Policy: „Mindestens 8 Zeichen, alle 30 Tage Pflichtwechsel, keine Zwei-Faktor-Anmeldung, auch nicht für VPN.“ Was ist die beste Verbesserung?',
      options: [
        'Den Wechsel auf alle 7 Tage verkürzen',
        'Längere Passwörter bzw. Passphrasen, Wechsel nur bei Verdacht, Zwei-Faktor für VPN und Admin-Zugänge',
        'Passwörter ganz abschaffen',
        'Nur Zahlen als Passwort erlauben',
      ],
      answer: 1,
      explain: 'Länge schlägt Komplexität, Zwangswechsel führen zu schwachen Mustern, 2FA schützt kritische Zugänge.',
    },
    {
      id: 'q56',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Wo filtert eine Personal Firewall den Netzwerkverkehr?',
      options: [
        'Am Übergang des Firmennetzes zum Internet',
        'Direkt auf dem einzelnen PC, für dessen ein- und ausgehende Verbindungen',
        'Nur auf dem E-Mail-Server',
        'Im WLAN-Access-Point',
      ],
      answer: 1,
      explain: 'Die Personal Firewall läuft auf dem Endgerät selbst. Sie ergänzt die Netzwerk-Firewall.',
    },
    {
      id: 'q57',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne das Verschlüsselungsverfahren zu.',
      pairs: [
        ['ein gemeinsamer geheimer Schlüssel', 'symmetrisch'],
        ['Schlüsselpaar aus öffentlichem und privatem Schlüssel', 'asymmetrisch'],
        ['Sitzungsschlüssel wird asymmetrisch übertragen, Daten symmetrisch verschlüsselt', 'hybrid'],
      ],
      explain: 'Symmetrisch = ein Schlüssel, asymmetrisch = Schlüsselpaar, hybrid = beides kombiniert.',
    },
    {
      id: 'q58',
      tk: 4,
      lv: 2,
      type: 'num',
      q: '20 Personen sollen paarweise symmetrisch verschlüsselt kommunizieren, jedes Paar mit eigenem Schlüssel. Wie viele Schlüssel werden benötigt?',
      answer: 190,
      tol: 0,
      unit: 'Schlüssel',
      explain: 'n × (n − 1) ÷ 2 = 20 × 19 ÷ 2 = 190.',
    },
    {
      id: 'q59',
      tk: 4,
      lv: 2,
      type: 'num',
      q: '20 Personen nutzen asymmetrische Verschlüsselung, jede mit eigenem Schlüsselpaar. Wie viele Schlüssel gibt es insgesamt (öffentliche und private zusammen)?',
      answer: 40,
      tol: 0,
      unit: 'Schlüssel',
      explain: '2 × n = 2 × 20 = 40 (20 Schlüsselpaare).',
    },
    {
      id: 'q60',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Was ist der größte Nachteil symmetrischer Verschlüsselung?',
      options: [
        'Sie ist sehr langsam',
        'Der geheime Schlüssel muss sicher zum Empfänger gelangen (Schlüsselaustausch)',
        'Sie kann keine großen Dateien verschlüsseln',
        'Sie braucht ein Zertifikat',
      ],
      answer: 1,
      explain: 'Symmetrisch ist schnell, aber der gemeinsame Schlüssel muss sicher ausgetauscht werden.',
    },
    {
      id: 'q61',
      tk: 4,
      lv: 2,
      type: 'match',
      q: 'Ordne das Beispiel dem Verfahren zu.',
      pairs: [
        ['BitLocker-Festplattenverschlüsselung mit AES', 'symmetrisch'],
        ['HTTPS-Verbindung mit TLS', 'hybrid'],
        ['RSA-Schlüsselpaar für eine Signatur', 'asymmetrisch'],
      ],
      explain: 'AES ist symmetrisch, RSA asymmetrisch, TLS kombiniert beides.',
    },
    {
      id: 'q62',
      tk: 4,
      lv: 1,
      type: 'multi',
      q: 'Welche Eigenschaften hat eine kryptografische Hashfunktion? (mehrere Antworten)',
      options: [
        'Ergebnis hat immer dieselbe Länge',
        'Aus dem Hash lassen sich die Daten zurückrechnen',
        'Kleine Änderung der Daten ändert den Hash komplett',
        'Gleiche Daten ergeben immer denselben Hash',
      ],
      answer: [0, 2, 3],
      explain: 'Hashfunktionen sind Einwegfunktionen: Man kann nicht zurückrechnen.',
    },
    {
      id: 'q63',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Welches Hashverfahren solltest du heute zur Prüfung der Integrität verwenden?',
      options: ['MD5', 'SHA-1', 'SHA-256', 'CRC als Sicherheitsmerkmal'],
      answer: 2,
      explain: 'MD5 und SHA-1 gelten als gebrochen. SHA-256 (oder SHA-3) ist aktueller Standard.',
    },
    {
      id: 'q64',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Wie sollte eine Anwendung Passwörter speichern?',
      options: [
        'Im Klartext in einer Tabelle',
        'Symmetrisch verschlüsselt mit einem Schlüssel im Programmcode',
        'Als gesalzener Hash mit einem langsamen Verfahren wie bcrypt oder Argon2',
        'Als MD5-Hash ohne Salt',
      ],
      answer: 2,
      explain: 'Mit Salt und langsamem Hashverfahren nützt eine gestohlene Datenbank Angreifern kaum.',
    },
    {
      id: 'q65',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Was steht in einem X.509-Zertifikat? (mehrere Antworten)',
      options: [
        'Öffentlicher Schlüssel des Inhabers',
        'Gültigkeitszeitraum',
        'Signatur der Zertifizierungsstelle',
        'Privater Schlüssel des Inhabers',
      ],
      answer: [0, 1, 2],
      explain: 'Der private Schlüssel ist niemals im Zertifikat. Er bleibt geheim beim Inhaber.',
    },
    {
      id: 'q66',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Mit welchem Schlüssel erstellt der Absender eine digitale Signatur?',
      options: [
        'Mit dem öffentlichen Schlüssel des Empfängers',
        'Mit seinem eigenen privaten Schlüssel',
        'Mit dem öffentlichen Schlüssel der CA',
        'Mit einem symmetrischen Sitzungsschlüssel',
      ],
      answer: 1,
      explain: 'Signieren mit dem eigenen privaten Schlüssel. Jeder kann mit dem öffentlichen Schlüssel prüfen.',
    },
    {
      id: 'q67',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Welche Schutzziele erfüllt eine digitale Signatur? (mehrere Antworten)',
      options: ['Integrität', 'Authentizität', 'Vertraulichkeit', 'Nichtabstreitbarkeit'],
      answer: [0, 1, 3],
      explain:
        'Die Signatur macht die Nachricht nicht geheim. Für Vertraulichkeit muss zusätzlich verschlüsselt werden.',
    },
    {
      id: 'q68',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'Eine E-Mail soll vertraulich sein und der Empfänger soll sicher wissen, dass sie vom Absender stammt. Welche Schlüssel werden benutzt?',
      options: [
        'Nur der private Schlüssel des Empfängers',
        'Signieren mit dem privaten Schlüssel des Absenders und verschlüsseln mit dem öffentlichen Schlüssel des Empfängers',
        'Signieren mit dem öffentlichen Schlüssel des Absenders und verschlüsseln mit dem privaten Schlüssel des Empfängers',
        'Nur ein gemeinsames Passwort',
      ],
      answer: 1,
      explain: 'Signieren: privat beim Absender. Verschlüsseln: öffentlich beim Empfänger.',
    },
    {
      id: 'q69',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Der Browser zeigt beim Aufruf des Firmen-Webmails eine Zertifikatswarnung. Was ist richtig?',
      options: [
        'Warnung wegklicken, das passiert öfter',
        'Nicht fortfahren, die Ursache prüfen (abgelaufen, falsche Domain, unbekannte CA) und die IT informieren',
        'Den Browser wechseln, dann ist die Warnung weg',
        'Das Passwort trotzdem eingeben, aber schnell',
      ],
      answer: 1,
      explain: 'Eine Zertifikatswarnung kann auf einen Angriff (Man-in-the-Middle) hindeuten. Erst die Ursache klären.',
    },
    {
      id: 'q70',
      tk: 4,
      lv: 3,
      type: 'order',
      q: 'Bringe die Schritte der hybriden Verschlüsselung in die richtige Reihenfolge.',
      items: [
        'Zufälligen Sitzungsschlüssel erzeugen',
        'Daten mit dem Sitzungsschlüssel symmetrisch verschlüsseln',
        'Sitzungsschlüssel mit dem öffentlichen Schlüssel des Empfängers verschlüsseln',
        'Empfänger entschlüsselt den Sitzungsschlüssel mit seinem privaten Schlüssel',
        'Empfänger entschlüsselt die Daten mit dem Sitzungsschlüssel',
      ],
      explain: 'Sitzungsschlüssel erzeugen, Daten symmetrisch, Schlüssel asymmetrisch. Der Empfänger geht rückwärts.',
    },
    {
      id: 'q71',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Welcher zweite Faktor gilt als besonders sicher gegen Phishing?',
      options: [
        'SMS-Code',
        'Sicherheitsfrage',
        'Hardware-Sicherheitsschlüssel nach FIDO2 (Passkey)',
        'Zweites Passwort',
      ],
      answer: 2,
      explain:
        'FIDO2-Schlüssel prüfen die Adresse der Website selbst und geben auf einer gefälschten Seite nichts preis.',
    },
    {
      id: 'q72',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Ein RAID 10 besteht aus 8 Festplatten mit je 4 TB. Wie viele TB sind nutzbar?',
      answer: 16,
      tol: 0.01,
      unit: 'TB',
      explain: 'RAID 10: n ÷ 2 × Größe = 8 ÷ 2 × 4 TB = 16 TB.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Woran kannst du eine Phishing-E-Mail erkennen? (mehrere Antworten)',
      options: [
        'Die Absenderadresse ist leicht verändert',
        'Es wird mit einer Sperre in wenigen Stunden gedroht',
        'Der Link führt zu einer anderen Adresse als angezeigt',
        'Die E-Mail hat eine Betreffzeile',
      ],
      answer: [0, 1, 2],
      explain:
        'Veränderter Absender, Zeitdruck und ein Link mit anderem Ziel sind Warnzeichen. Eine Betreffzeile hat jede E-Mail, sie sagt allein nichts aus.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein Kunde verlangt die Löschung aller Daten. Von ihm gibt es eine Rechnung aus dem letzten Jahr. Was ist richtig?',
      options: [
        'Alles sofort löschen, auch die Rechnung',
        'Werbedaten löschen, die Rechnung bis zum Ende der Aufbewahrungsfrist gesperrt behalten',
        'Nichts löschen, weil es eine Rechnung gibt',
        'Alle Daten behalten und den Namen ausblenden',
      ],
      answer: 1,
      explain:
        'Die gesetzliche Aufbewahrungspflicht geht für die Rechnung vor (8 Jahre). Alles ohne Rechtsgrundlage, zum Beispiel Werbedaten, wird gelöscht.',
    },
    {
      id: 'qx3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Deine Firma speichert Kundendaten bei einem Cloud-Anbieter, der sie nur im Auftrag verarbeitet. Was braucht ihr nach Art. 28 DSGVO?',
      options: [
        'Einen Auftragsverarbeitungsvertrag (AVV)',
        'Eine Prokura',
        'Eine Einwilligung des Cloud-Anbieters',
        'Nichts, die Cloud ist immer sicher',
      ],
      answer: 0,
      explain:
        'Verarbeitet ein Dienstleister personenbezogene Daten im Auftrag, ist ein Auftragsverarbeitungsvertrag (AVV) Pflicht.',
    },
    {
      id: 'qx4',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Ein zweiter Server übernimmt sofort, wenn der erste ausfällt. Der Schutzbedarf für die Vertraulichkeit war hoch. Wie ist er jetzt?',
      options: [
        'normal, wegen des Verteilungseffekts',
        'weiterhin hoch, der Verteilungseffekt gilt nur für die Verfügbarkeit',
        'sehr hoch, wegen des Maximumprinzips',
        'kein Schutzbedarf mehr',
      ],
      answer: 1,
      explain:
        'Redundanz hilft nur der Verfügbarkeit. Die vertraulichen Daten liegen jetzt sogar auf zwei Servern und müssen auf beiden geschützt werden.',
    },
    {
      id: 'qx5',
      tk: 4,
      lv: 2,
      type: 'order',
      q: 'Auf deinem PC erscheint eine Lösegeldforderung. Bringe die Schritte in eine sinnvolle Reihenfolge.',
      items: [
        'PC vom Netzwerk trennen',
        'IT oder IT-Sicherheitsbeauftragten anrufen',
        'Beobachtungen aufschreiben',
        'System bereinigen oder neu installieren',
        'Daten aus einer sauberen Sicherung zurückholen',
      ],
      explain:
        'Erst die Ausbreitung stoppen, dann melden, dann dokumentieren. Die Wiederherstellung kommt nach der Bereinigung.',
    },
    {
      id: 'qx6',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Vollsicherung am Sonntag: 400 GB. Montag bis Freitag ändern sich täglich 20 GB, immer andere Dateien. Wie viele GB belegen Vollsicherung und fünf differenzielle Sicherungen zusammen?',
      answer: 700,
      tol: 0,
      unit: 'GB',
      explain: 'Differenziell wächst: 20 + 40 + 60 + 80 + 100 = 300 GB. Mit der Vollsicherung: 400 + 300 = 700 GB.',
    },
    {
      id: 'qx7',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde sagt: „Wir dürfen höchstens 2 Stunden Arbeit verlieren.“ Was folgt daraus für die Datensicherung?',
      options: [
        'Mindestens alle 2 Stunden sichern',
        'Einmal pro Woche sichern reicht',
        'Die Wiederherstellung darf 2 Tage dauern',
        'Zwei Festplatten kaufen reicht',
      ],
      answer: 0,
      explain:
        'Das ist das RPO (Recovery Point Objective). Der Abstand zwischen zwei Sicherungen darf höchstens 2 Stunden sein.',
    },
    {
      id: 'qx8',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'Warum ist ein gemeinsames Konto „Lager“ für fünf Personen ein Problem?',
      options: [
        'Weil man nicht nachvollziehen kann, wer etwas getan hat',
        'Weil Windows nur vier Personen erlaubt',
        'Weil das Konto dann langsamer ist',
        'Weil Lagerdaten nie gespeichert werden dürfen',
      ],
      answer: 0,
      explain:
        'Im Protokoll steht nur „Lager“. Man kann niemandem etwas zuordnen, und beim Ausscheiden einer Person muss das Passwort für alle geändert werden.',
    },
    {
      id: 'qx9',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Eine Datei liegt auf einem mit BitLocker verschlüsselten Notebook. Du schickst sie als normalen E-Mail-Anhang. Ist sie beim Empfänger noch durch BitLocker geschützt?',
      options: [
        'Ja, die Verschlüsselung bleibt an der Datei',
        'Nein, BitLocker schützt nur die Daten auf dem Datenträger',
        'Ja, aber nur bei PDF-Dateien',
        'Ja, wenn der Empfänger auch BitLocker hat',
      ],
      answer: 1,
      explain:
        'BitLocker schützt nur gespeicherte Daten auf dem Datenträger. Für den Versand braucht man eine eigene Verschlüsselung.',
    },
    {
      id: 'qx10',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Was sagt das Schloss-Symbol im Browser aus?',
      options: [
        'Die Seite ist garantiert seriös',
        'Die Verbindung ist verschlüsselt und das Zertifikat passt zur Domain',
        'Die Seite hat keine Viren',
        'Die Seite speichert keine Daten',
      ],
      answer: 1,
      explain:
        'Es bedeutet: verschlüsselte Verbindung und gültiges Zertifikat für diese Domain. Ob der Betreiber ehrlich ist, sagt es nicht.',
    },
  ],
  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Drei Schutzziele (Grundwerte)?',
      b: 'Vertraulichkeit, Integrität, Verfügbarkeit (CIA). Dazu oft Authentizität und Verbindlichkeit.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Bedrohung, Schwachstelle, Risiko?',
      b: 'Bedrohung kann Schaden anrichten. Schwachstelle ist die Lücke. Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe.',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Virus, Wurm, Trojaner, Ransomware?',
      b: 'Virus hängt sich an Dateien. Wurm verbreitet sich selbst. Trojaner tarnt sich. Ransomware verschlüsselt und erpresst.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Social Engineering?',
      b: 'Manipulation von Menschen, um an Daten oder Zugänge zu kommen, zum Beispiel falscher Support am Telefon.',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'TOM?',
      b: 'Technische und organisatorische Maßnahmen zum Schutz personenbezogener Daten (Art. 32 DSGVO).',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'Vier Arten von Schutzmaßnahmen?',
      b: 'technisch, organisatorisch, personell, infrastrukturell.',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'ISB vs. DSB?',
      b: 'ISB: Sicherheit aller Informationen und Systeme. DSB: Schutz personenbezogener Daten, weisungsfrei, Pflicht ab 20 Personen (§ 38 BDSG).',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'Passwort-Policy nach BSI?',
      b: 'Lang statt kompliziert, für jedes Konto eigenes Passwort, Wechsel bei Verdacht, 2FA für kritische Zugänge, nie weitergeben.',
    },
    {
      id: 'c9',
      tk: 1,
      f: 'BSI IT-Grundschutz-Kompendium?',
      b: 'Sammlung von Bausteinen mit Gefährdungen und Anforderungen, sortiert in Schichten (ISMS, ORP, CON, OPS, DER, APP, SYS, NET, INF, IND).',
    },
    {
      id: 'c10',
      tk: 1,
      f: 'BSI-Standards 200-1 bis 200-4?',
      b: '200-1 ISMS, 200-2 IT-Grundschutz-Methodik, 200-3 Risikoanalyse, 200-4 Notfallmanagement.',
    },
    {
      id: 'c11',
      tk: 1,
      f: 'DSGVO und BDSG?',
      b: 'DSGVO gilt EU-weit direkt. BDSG ergänzt sie in Deutschland (zum Beispiel DSB-Pflicht, Beschäftigtendatenschutz).',
    },
    {
      id: 'c12',
      tk: 1,
      f: 'Personenbezogene Daten?',
      b: 'Alle Informationen über eine identifizierte oder identifizierbare natürliche Person: Name, E-Mail, IP-Adresse, Personalnummer, Foto.',
    },
    {
      id: 'c13',
      tk: 1,
      f: 'Besondere Kategorien (Art. 9)?',
      b: 'Gesundheit, Genetik, Biometrie, ethnische Herkunft, politische Meinung, Religion, Gewerkschaft, Sexualleben.',
    },
    {
      id: 'c14',
      tk: 1,
      f: 'Grundsätze Art. 5 DSGVO?',
      b: 'Rechtmäßigkeit/Transparenz, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität/Vertraulichkeit, Rechenschaftspflicht.',
    },
    {
      id: 'c15',
      tk: 1,
      f: 'Rechtsgrundlagen Art. 6?',
      b: 'Einwilligung, Vertrag, rechtliche Pflicht, lebenswichtige Interessen, öffentliche Aufgabe, berechtigtes Interesse.',
    },
    {
      id: 'c16',
      tk: 1,
      f: 'Betroffenenrechte?',
      b: 'Information, Auskunft (Art. 15), Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch. Antwort in 1 Monat.',
    },
    {
      id: 'c17',
      tk: 1,
      f: 'Wirksame Einwilligung?',
      b: 'freiwillig, informiert, bestimmter Zweck, eindeutig/aktiv, jederzeit widerrufbar (wirkt für die Zukunft), nachweisbar. Unter 16: Eltern.',
    },
    {
      id: 'c18',
      tk: 1,
      f: 'Konsequenzen von DSGVO-Verstößen?',
      b: 'Bußgeld bis 20 Mio. € oder 4 % des Weltumsatzes, Schadensersatz, Meldung von Pannen in 72 Stunden, Imageschaden.',
    },
    {
      id: 'c19',
      tk: 1,
      f: 'Anonymisierung vs. Pseudonymisierung?',
      b: 'Anonym: endgültig kein Personenbezug, DSGVO gilt nicht. Pseudonym: mit Zuordnung rückführbar, DSGVO gilt weiter.',
    },
    {
      id: 'c20',
      tk: 2,
      f: 'Vorgehen BSI 200-2?',
      b: 'Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, IT-Grundschutz-Check, Risikoanalyse, Umsetzung, Verbesserung.',
    },
    {
      id: 'c21',
      tk: 2,
      f: 'Schutzbedarfskategorien?',
      b: 'normal: begrenzt und überschaubar. hoch: beträchtlich. sehr hoch: existenzbedrohend, katastrophal.',
    },
    {
      id: 'c22',
      tk: 2,
      f: 'Objekte der Schutzbedarfsanalyse?',
      b: 'Geschäftsprozesse/Anwendungen, IT-Systeme, Räume/Infrastruktur, Kommunikationsverbindungen.',
    },
    {
      id: 'c23',
      tk: 2,
      f: 'Maximumprinzip?',
      b: 'Ein Objekt übernimmt den höchsten Schutzbedarf der Anwendungen, die es nutzen.',
    },
    {
      id: 'c24',
      tk: 2,
      f: 'Kumulations- und Verteilungseffekt?',
      b: 'Kumulation: viele kleine Schäden ergeben einen großen, Bedarf steigt. Verteilung: Redundanz senkt den Verfügbarkeitsbedarf.',
    },
    {
      id: 'c25',
      tk: 2,
      f: 'Schadensszenarien BSI?',
      b: 'Gesetzesverstoß, informationelle Selbstbestimmung, persönliche Unversehrtheit, Aufgabenerfüllung, Außenwirkung, Finanzen.',
    },
    {
      id: 'c26',
      tk: 3,
      f: 'Bausteine für einen Büroarbeitsplatz?',
      b: 'SYS.2.1 Allgemeiner Client, SYS.2.2.3 Clients unter Windows, APP.1.1 Office-Produkte, INF.7 Büroarbeitsplatz, dazu ORP.4, CON.3, OPS.1.1.4.',
    },
    {
      id: 'c27',
      tk: 3,
      f: 'Anforderungsstufen eines Bausteins?',
      b: 'Basis-Anforderungen, Standard-Anforderungen, Anforderungen bei erhöhtem Schutzbedarf.',
    },
    {
      id: 'c28',
      tk: 3,
      f: 'IT-Grundschutz-Check?',
      b: 'Soll-Ist-Vergleich je Anforderung: ja, teilweise, nein, entbehrlich. Lücken kommen in den Umsetzungsplan.',
    },
    {
      id: 'c29',
      tk: 3,
      f: 'Risikomatrix?',
      b: 'Eintrittshäufigkeit × Schadensauswirkung ergibt die Risikoklasse (gering, mittel, hoch, sehr hoch).',
    },
    {
      id: 'c30',
      tk: 3,
      f: 'Umgang mit Risiken?',
      b: 'vermeiden, reduzieren, übertragen (Versicherung, Dienstleister), akzeptieren (Leitung entscheidet).',
    },
    {
      id: 'c31',
      tk: 3,
      f: 'ISMS?',
      b: 'Informationssicherheits-Managementsystem: Leitlinie, Rollen, Konzept, Überprüfung, Verbesserung (PDCA). ISO/IEC 27001 oder BSI 200-1.',
    },
    {
      id: 'c32',
      tk: 4,
      f: 'Security by Design / by Default?',
      b: 'Design: Sicherheit von Anfang an mitgeplant. Default: sichere Voreinstellungen. Art. 25 DSGVO für den Datenschutz.',
    },
    {
      id: 'c33',
      tk: 4,
      f: 'Härtung?',
      b: 'Angriffsfläche verkleinern: Updates, unnötige Dienste aus, Standardpasswörter ändern, minimale Rechte, Schnittstellen sperren, Secure Boot.',
    },
    {
      id: 'c34',
      tk: 4,
      f: 'Voll, inkrementell, differenziell?',
      b: 'Voll: alles. Inkrementell: seit letzter Sicherung. Differenziell: seit letzter Vollsicherung.',
    },
    {
      id: 'c35',
      tk: 4,
      f: 'Wiederherstellung inkrementell vs. differenziell?',
      b: 'Inkrementell: Voll + alle Inkremente. Differenziell: Voll + letzte differenzielle.',
    },
    {
      id: 'c36',
      tk: 4,
      f: '3-2-1-Regel?',
      b: '3 Kopien, 2 verschiedene Medien, 1 außer Haus (zusätzlich eine offline gegen Ransomware).',
    },
    {
      id: 'c37',
      tk: 4,
      f: 'Großvater-Vater-Sohn?',
      b: 'Generationenprinzip: Sohn täglich, Vater wöchentlich, Großvater monatlich aufbewahrte Sicherungen.',
    },
    {
      id: 'c38',
      tk: 4,
      f: 'RAID 0, 1, 5, 6, 10 nutzbar?',
      b: '0: n×G (keine Sicherheit). 1: 1×G. 5: (n−1)×G. 6: (n−2)×G. 10: n÷2×G.',
    },
    {
      id: 'c39',
      tk: 4,
      f: 'NAS und USV?',
      b: 'NAS: Netzwerkspeicher, oft mit RAID. USV: überbrückt Stromausfälle, fährt Server sauber herunter.',
    },
    {
      id: 'c40',
      tk: 4,
      f: 'Zutritt, Zugang, Zugriff?',
      b: 'Zutritt: Räume. Zugang: IT-System benutzen. Zugriff: Daten lesen oder ändern.',
    },
    {
      id: 'c41',
      tk: 4,
      f: 'Authentifizierungsfaktoren?',
      b: 'Wissen (Passwort), Besitz (Token, Smartphone), Inhärenz (Fingerabdruck). 2FA = zwei verschiedene Kategorien.',
    },
    {
      id: 'c42',
      tk: 4,
      f: 'Personal Firewall: Programm sperren?',
      b: 'Ausgehende Regel, Typ Programm, Pfad zur .exe, Aktion Verbindung blockieren, Profile wählen, testen. Zentral per Gruppenrichtlinie.',
    },
    {
      id: 'c43',
      tk: 4,
      f: 'Symmetrisch?',
      b: 'Ein gemeinsamer Schlüssel (AES). Schnell, aber Schlüsselaustausch-Problem. Schlüssel: n × (n − 1) ÷ 2.',
    },
    {
      id: 'c44',
      tk: 4,
      f: 'Asymmetrisch?',
      b: 'Schlüsselpaar (RSA, ECC). Verschlüsseln mit öffentlichem Schlüssel des Empfängers. Langsam. Schlüssel: 2 × n.',
    },
    {
      id: 'c45',
      tk: 4,
      f: 'Hybrid?',
      b: 'Daten symmetrisch mit Sitzungsschlüssel, Sitzungsschlüssel asymmetrisch übertragen. HTTPS/TLS, S/MIME, PGP.',
    },
    {
      id: 'c46',
      tk: 4,
      f: 'Hashwert?',
      b: 'Einweg-Prüfsumme fester Länge (SHA-256). Integrität prüfen, Passwörter mit Salt speichern. MD5/SHA-1 unsicher.',
    },
    {
      id: 'c47',
      tk: 4,
      f: 'Zertifikat und PKI?',
      b: 'X.509-Zertifikat bestätigt, dass ein öffentlicher Schlüssel zum Inhaber gehört. CA signiert. Vertrauenskette bis Root-CA.',
    },
    {
      id: 'c48',
      tk: 4,
      f: 'Digitale Signatur?',
      b: 'Hash mit privatem Schlüssel des Absenders verschlüsseln. Prüfen mit dessen öffentlichem Schlüssel. Integrität, Authentizität, Nichtabstreitbarkeit.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Phishing: Warnzeichen?',
      b: 'Veränderte Absenderadresse, Zeitdruck, Frage nach Zugangsdaten, Link mit anderem Ziel, unerwarteter Anhang.',
    },
    {
      id: 'cx2',
      tk: 1,
      f: 'AVV?',
      b: 'Auftragsverarbeitungsvertrag (Art. 28 DSGVO). Pflicht, wenn ein Dienstleister personenbezogene Daten im Auftrag verarbeitet.',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Löschwunsch und Aufbewahrungspflicht?',
      b: 'Rechnungen bleiben bis zum Ende der Frist (8 Jahre) gesperrt gespeichert. Alles andere ohne Rechtsgrundlage wird gelöscht.',
    },
    {
      id: 'cx4',
      tk: 4,
      f: 'Ransomware: erste Schritte?',
      b: 'Vom Netz trennen, nicht ausschalten, IT anrufen, aufschreiben, nicht zahlen.',
    },
    {
      id: 'cx5',
      tk: 4,
      f: 'RPO und RTO?',
      b: 'RPO: höchstens erlaubter Datenverlust (Abstand der Sicherungen). RTO: höchstens erlaubte Dauer der Wiederherstellung.',
    },
  ],
  map: {
    l1: ['c1', 'c2', 'c3', 'c4', 'q1', 'q2', 'q3', 'qx1', 'cx1'],
    l2: ['c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'],
    l3: ['c11', 'c12', 'c13', 'c14', 'c15', 'q11', 'q12', 'q13', 'q14', 'qx3', 'cx2'],
    l4: ['c16', 'c17', 'c18', 'c19', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'qx2', 'cx3'],
    l5: [
      'c20',
      'c21',
      'c22',
      'c23',
      'c24',
      'c25',
      'q22',
      'q23',
      'q24',
      'q25',
      'q26',
      'q27',
      'q28',
      'q29',
      'q30',
      'qx4',
    ],
    l6: [
      'c26',
      'c27',
      'c28',
      'c29',
      'c30',
      'c31',
      'q31',
      'q32',
      'q33',
      'q34',
      'q35',
      'q36',
      'q37',
      'q38',
      'q39',
      'q40',
    ],
    l7: ['c32', 'c33', 'q41', 'q42', 'q43', 'qx5', 'cx4'],
    l8: [
      'c34',
      'c35',
      'c36',
      'c37',
      'c38',
      'c39',
      'q44',
      'q45',
      'q46',
      'q47',
      'q48',
      'q49',
      'q50',
      'q51',
      'q72',
      'qx6',
      'qx7',
      'cx5',
    ],
    l9: ['c40', 'c41', 'c42', 'q52', 'q53', 'q54', 'q55', 'q56', 'q71', 'qx8'],
    l10: ['c43', 'c44', 'c45', 'q57', 'q58', 'q59', 'q60', 'q61', 'q70', 'qx9'],
    l11: ['c46', 'c47', 'c48', 'q62', 'q63', 'q64', 'q65', 'q66', 'q67', 'q68', 'q69', 'qx10'],
  },
};

export default fk06;
