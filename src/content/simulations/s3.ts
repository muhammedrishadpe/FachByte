// Prüfungssimulation 3: IT für die neue Filiale eines Fahrradhändlers
import type { Simulation } from '../types';

export const s3: Simulation = {
  id: 's3',
  title: 'IT für eine neue Fahrradfiliale',
  scenario:
    'Du arbeitest beim IT-Dienstleister <b>Nordwind IT GmbH</b>. Euer Kunde, die <b>Radwelt Tannenberg GmbH</b>, eröffnet eine zweite Filiale mit Kasse, Werkstatt, Büro und einem Lager auf der anderen Seite des Geländes. Ihr plant und liefert die gesamte IT.',
  tasks: [
    {
      title: 'Ziele, Risiken und Kosten',
      intro: `<p>Die Geschäftsführerin gibt als Ziel vor: <b>„Die neue Filiale soll bald eine gute IT haben.“</b> Die Anforderungen stehen vollständig fest, der Eröffnungstermin auch.</p>
<p>So sieht die Kalkulation für den Auftrag aus. Eine Arbeitsstunde kostet 75 €.</p>
<div class="scroll"><table class="t"><thead><tr><th></th><th>Plan</th><th>Ist</th></tr></thead><tbody>
<tr><td>Material</td><td>8.400 €</td><td>8.950 €</td></tr>
<tr><td>Arbeitszeit</td><td>40 Stunden</td><td>46 Stunden</td></tr>
<tr><td>Fahrtkosten</td><td>200 €</td><td>260 €</td></tr>
</tbody></table></div>`,
      parts: [
        {
          lesson: 'fk01:l1',
          q: 'Erkläre an zwei Punkten, warum das Ziel nicht SMART ist, und formuliere ein SMARTes Ziel.',
          solution:
            '„Gute IT“ ist weder konkret noch messbar, „bald“ ist kein Termin. Besser: „Bis zum 30. April sind in der neuen Filiale zwei Kassen, drei PCs und WLAN eingerichtet, und alle Punkte des Testprotokolls sind bestanden.“',
          marks: [
            { t: 'Verletztes SMART-Merkmal erklärt', p: 1, n: 2 },
            { t: 'Neues Ziel ist konkret', p: 1 },
            { t: 'Neues Ziel ist messbar', p: 1 },
            { t: 'Neues Ziel hat einen festen Termin', p: 1 },
          ],
        },
        {
          lesson: 'fk01:l1',
          q: 'Entscheide, ob das Wasserfallmodell oder Scrum besser zu diesem Auftrag passt, und nenne zwei Gründe.',
          solution:
            '<b>Wasserfallmodell.</b> Die Anforderungen stehen fest und ändern sich kaum. Die Phasen bauen aufeinander auf (erst Verkabelung, dann Geräte). Kosten und Termin lassen sich gut vorher planen.',
          marks: [
            { t: 'Wasserfallmodell', p: 1 },
            { t: 'Grund mit Bezug zum Auftrag', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk01:l5',
          q: 'Stakeholder sind alle, die vom Projekt betroffen sind oder Einfluss darauf haben. Nenne drei Stakeholder dieses Auftrags und jeweils ihr wichtigstes Interesse.',
          solution:
            'Zum Beispiel: Geschäftsführung (Eröffnung zum Termin, Kosten einhalten), Verkaufsteam (einfache, schnelle Kasse), Werkstatt (robuste Geräte), Kundschaft (kurze Wartezeit), Vermieter des Gebäudes (keine Schäden durch die Verkabelung), Hardwarelieferant (pünktliche Zahlung).',
          marks: [{ t: 'Stakeholder mit passendem Interesse', p: 1, n: 3 }],
        },
        {
          lesson: 'fk01:l5',
          q: 'Mit 20 % Wahrscheinlichkeit wird die Hardware zu spät geliefert. Der Schaden wäre 15.000 €. Berechne den erwarteten Schaden (Risikowert).',
          num: { answer: 3000, unit: '€' },
          solution: 'Risikowert = Eintrittswahrscheinlichkeit × Schadenshöhe = 0,20 × 15.000 € = <b>3.000 €</b>.',
          marks: [
            { t: 'Formel: Wahrscheinlichkeit × Schadenshöhe', p: 1 },
            { t: 'Ergebnis 3.000 €', p: 2 },
          ],
        },
        {
          lesson: 'fk01:l5',
          q: 'Ein Ersatzlieferant kostet 1.200 € und senkt die Wahrscheinlichkeit auf 5 %. Beurteile mit einer Rechnung, ob sich die Maßnahme lohnt.',
          solution:
            'Neuer Risikowert: 0,05 × 15.000 € = 750 €. Der erwartete Schaden sinkt um 3.000 € − 750 € = 2.250 €. Das ist mehr als die Kosten von 1.200 €. Die Maßnahme <b>lohnt sich</b>.',
          marks: [
            { t: 'Neuer Risikowert 750 €', p: 1 },
            { t: 'Verringerung um 2.250 €', p: 1 },
            { t: 'Lohnt sich, weil 2.250 € größer als 1.200 € ist', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l10',
          q: 'Führe die Nachkalkulation durch. Berechne, um wie viel Prozent die Istkosten von den Plankosten abweichen, und runde auf zwei Nachkommastellen.',
          num: { answer: 9.14, tol: 0.01, unit: '%' },
          solution:
            'Plan: 8.400 € + 40 × 75 € + 200 € = 11.600 €. Ist: 8.950 € + 46 × 75 € + 260 € = 12.660 €. Abweichung: 1.060 €. 1.060 ÷ 11.600 × 100 ≈ <b>9,14 %</b>.',
          marks: [
            { t: 'Plankosten 11.600 €', p: 1 },
            { t: 'Istkosten 12.660 €', p: 1 },
            { t: 'Abweichung 1.060 €', p: 1 },
            { t: 'Durch die Plankosten geteilt', p: 1 },
            { t: 'Ergebnis 9,14 %', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l10',
          q: 'Nenne zwei mögliche Ursachen für die höheren Kosten und eine Erkenntnis (Lessons Learned) für den nächsten Auftrag.',
          solution:
            'Ursachen: Preise beim Lieferanten sind gestiegen, Material wurde vergessen oder nachbestellt, die Verkabelung war aufwendiger als gedacht, zusätzliche Fahrten. Erkenntnis: vor dem Angebot einen Ortstermin machen, Preise verbindlich anfragen oder einen Puffer einplanen.',
          marks: [
            { t: 'Mögliche Ursache', p: 1, n: 2 },
            { t: 'Umsetzbare Erkenntnis', p: 1 },
          ],
        },
      ],
    },
    {
      title: 'Arbeitsplätze, Drucker und Verkabelung',
      intro: `<p>Für das Büro stehen zwei Drucker zur Wahl. Gerechnet wird mit 1.500 Seiten im Monat und einer Nutzung von drei Jahren.</p>
<div class="scroll"><table class="t"><thead><tr><th></th><th>Drucker A</th><th>Drucker B</th></tr></thead><tbody>
<tr><td>Anschaffung</td><td>240 €</td><td>480 €</td></tr>
<tr><td>Kosten je Seite</td><td>0,05 €</td><td>0,02 €</td></tr>
</tbody></table></div>
<p>Auszug aus dem Datenblatt des Access Points:</p>
<blockquote lang="en" translate="no">The access point supports IEEE 802.11ax and has one 2.5 Gbit/s Ethernet port. It is powered via PoE (IEEE 802.3at). A power adapter is not included. Maximum power consumption: 19 W. For indoor use only. The warranty is limited to 24 months and does not cover water damage.</blockquote>`,
      parts: [
        {
          lesson: 'fk02:l3',
          q: 'Du richtest den Büroarbeitsplatz ein. Nenne vier Anforderungen an einen ergonomischen Bildschirmarbeitsplatz.',
          solution:
            'Zum Beispiel: Bildschirm blendfrei und seitlich zum Fenster, oberste Zeile höchstens auf Augenhöhe, Sehabstand mindestens 50 cm, verstellbarer Stuhl, ausreichend großer Tisch, mindestens 500 Lux, getrennte Tastatur, genug Bewegungsfläche.',
          marks: [{ t: 'Passende Anforderung', p: 1, n: 4 }],
        },
        {
          lesson: 'fk03:l9',
          q: 'Berechne die Seitenzahl, bei der beide Drucker gleich viel kosten.',
          num: { answer: 8000, unit: 'Seiten' },
          solution:
            '240 + 0,05 × x = 480 + 0,02 × x. Daraus folgt 0,03 × x = 240, also x = 240 ÷ 0,03 = <b>8.000 Seiten</b>.',
          marks: [
            { t: 'Unterschied der Anschaffung: 240 €', p: 1 },
            { t: 'Unterschied je Seite: 0,03 €', p: 1 },
            { t: 'Division 240 ÷ 0,03', p: 1 },
            { t: 'Ergebnis 8.000 Seiten', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l9',
          q: 'Berechne, wie viel Euro der Kunde in den drei Jahren mit dem günstigeren Drucker spart.',
          num: { answer: 1380, unit: '€' },
          solution:
            'Menge: 1.500 × 36 = 54.000 Seiten. A: 240 € + 54.000 × 0,05 € = 2.940 €. B: 480 € + 54.000 × 0,02 € = 1.560 €. Mit Drucker B spart der Kunde <b>1.380 €</b>.',
          marks: [
            { t: '54.000 Seiten', p: 1 },
            { t: 'Gesamtkosten A: 2.940 €', p: 1 },
            { t: 'Gesamtkosten B: 1.560 €', p: 1 },
            { t: 'Ersparnis 1.380 €', p: 1 },
          ],
        },
        {
          lesson: 'fk02:l6',
          q: 'Beantworte mit dem Datenblatt auf Deutsch: Wie wird der Access Point mit Strom versorgt? Was fehlt im Lieferumfang? Darf er außen an der Hauswand hängen? Wie lange gilt die Garantie?',
          solution:
            'Strom kommt über das Netzwerkkabel (PoE nach IEEE 802.3at). Es liegt kein Netzteil bei. Nein, er ist nur für Innenräume geeignet. Die Garantie gilt 24 Monate.',
          marks: [{ t: 'Frage richtig beantwortet', p: 1, n: 4 }],
        },
        {
          lesson: 'fk03:l3',
          q: 'Der Access Point hängt 70 m vom Switch entfernt. Wähle ein Kupferkabel, das seine volle Datenrate überträgt, und prüfe die Länge.',
          solution:
            'Der Anschluss schafft 2,5 Gbit/s. Dafür genügt <b>Cat 5e</b>, besser ist Cat 6 oder Cat 6A mit Reserve für die Zukunft. 70 m sind in Ordnung, denn Kupferkabel dürfen bis zu <b>100 m</b> lang sein.',
          marks: [
            { t: 'Datenrate 2,5 Gbit/s aus dem Datenblatt erkannt', p: 1 },
            { t: 'Cat 5e oder höher gewählt', p: 1 },
            { t: 'Länge zulässig, weil höchstens 100 m erlaubt sind', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l3',
          q: 'Das Lager ist 400 m entfernt. Empfiehl ein Übertragungsmedium für die Verbindung und nenne zwei Gründe.',
          solution:
            '<b>Glasfaser (Lichtwellenleiter)</b>, bei dieser Entfernung am besten Singlemode. Gründe: Kupfer reicht nur 100 m, Glasfaser ist unempfindlich gegen elektrische Störungen, trennt die Gebäude elektrisch (Schutz bei Blitz), bietet hohe Datenraten.',
          marks: [
            { t: 'Glasfaser', p: 1 },
            { t: 'Passender Grund', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk02:l7',
          q: 'Du stellst dem Kunden das Konzept vor. Nenne drei Regeln für gut gestaltete Folien.',
          solution:
            'Zum Beispiel: nur eine Kernaussage je Folie, wenige Stichpunkte statt ganzer Sätze, große Schrift, starker Kontrast, Diagramme statt Zahlenkolonnen, einheitliches Design, Quellen angeben.',
          marks: [{ t: 'Passende Regel', p: 1, n: 3 }],
        },
      ],
    },
    {
      title: 'Netzwerk und Software der Filiale',
      intro:
        '<p>Die Kassen der Filiale bekommen das Netz <b>10.20.30.96/27</b>. Der Server steht in der Hauptfiliale. Ein kleines Programm berechnet den durchschnittlichen Tagesumsatz.</p>',
      parts: [
        {
          lesson: 'fk04:l2',
          q: 'Gib für das Kassennetz die erste und letzte nutzbare Hostadresse und die Broadcastadresse an.',
          solution:
            'Ein /27-Netz hat 32 Adressen, also 96 bis 127. Erster Host: <b>10.20.30.97</b>. Letzter Host: <b>10.20.30.126</b>. Broadcast: <b>10.20.30.127</b>.',
          marks: [
            { t: 'Erster Host 10.20.30.97', p: 1 },
            { t: 'Letzter Host 10.20.30.126', p: 1 },
            { t: 'Broadcast 10.20.30.127', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l2',
          q: 'Kürze die IPv6-Adresse 2001:0db8:0000:0000:00a0:0000:0000:0015 so weit wie möglich.',
          solution:
            '<b>2001:db8::a0:0:0:15</b>. Führende Nullen fallen weg. Die Abkürzung :: darf nur einmal vorkommen. Auch 2001:db8:0:0:a0::15 ist gleich kurz und gültig, üblich ist es, bei gleicher Länge die erste Nullgruppe zu ersetzen.',
          marks: [
            { t: 'Führende Nullen weggelassen', p: 1 },
            { t: ':: genau einmal und richtig benutzt', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l7',
          q: 'Die Büro-PCs erhalten ihre Adresse per DHCP. Beschreibe die vier Schritte, in denen ein PC seine Adresse bekommt.',
          solution:
            '<b>Discover:</b> Der PC sucht per Broadcast einen DHCP-Server. <b>Offer:</b> Der Server bietet eine Adresse an. <b>Request:</b> Der PC fordert diese Adresse an. <b>Acknowledge:</b> Der Server bestätigt sie mit einer Leasedauer.',
          marks: [{ t: 'Schritt in richtiger Reihenfolge beschrieben', p: 1, n: 4 }],
        },
        {
          lesson: 'fk04:l11',
          q: `Das Array <code>werte</code> enthält die Zahlen 10, 20, 30, 40, 50. Der erste Index ist 0. Gib an, was das Programm ausgibt.<pre>summe ← 0
i ← 1
SOLANGE i < 5
  summe ← summe + werte[i]
  i ← i + 1
AUSGABE summe / 5</pre>`,
          num: { answer: 28, unit: '' },
          solution:
            'i läuft von 1 bis 4. summe: 20 → 50 → 90 → 140. Ausgabe: 140 ÷ 5 = <b>28</b>. Der Wert werte[0] = 10 wird nie addiert.',
          marks: [
            { t: 'Erkannt: werte[1] ist 20', p: 1 },
            { t: 'Schleife endet nach i = 4', p: 1 },
            { t: 'summe = 140', p: 1 },
            { t: 'Ausgabe 28', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l11',
          q: 'Erkläre den Fehler in diesem Programm, benenne die Fehlerart und gib die Korrektur an.',
          solution:
            'Die Schleife beginnt beim zweiten Element, der erste Wert fehlt in der Summe. Es ist ein <b>logischer (inhaltlicher) Fehler</b>: Das Programm läuft, liefert aber ein falsches Ergebnis. Korrektur: <code>i ← 0</code>. Dann ist die Ausgabe 30.',
          marks: [
            { t: 'Ursache: Das erste Element (Index 0) wird übersprungen', p: 1 },
            { t: 'Logischer Fehler', p: 1 },
            { t: 'Korrektur i ← 0', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l7',
          q: 'Die Filiale soll über das Internet dauerhaft auf den Server in der Hauptfiliale zugreifen. Nenne die passende VPN-Art und erkläre zwei Aufgaben oder Vorteile des VPN.',
          solution:
            '<b>Site-to-Site-VPN</b>: Es verbindet die Netze zweier Standorte. Der Datenverkehr läuft verschlüsselt durch einen Tunnel, nur berechtigte Gegenstellen kommen hinein, und die Mitarbeitenden arbeiten wie in einem gemeinsamen Netz, ohne sich einzeln einzuwählen.',
          marks: [
            { t: 'Site-to-Site-VPN', p: 1 },
            { t: 'Aufgabe oder Vorteil erklärt', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk04:l4',
          q: 'Der Kunde schwankt zwischen einer Standardsoftware und einer eigens entwickelten Warenwirtschaft. Nenne zwei Vorteile und einen Nachteil der Standardsoftware.',
          solution:
            'Vorteile: günstiger, sofort verfügbar, erprobt, regelmäßige Updates, viele Schulungsangebote. Nachteile: passt nicht genau zu allen Abläufen, enthält überflüssige Funktionen, Anpassungen sind nur begrenzt möglich.',
          marks: [
            { t: 'Vorteil', p: 1, n: 2 },
            { t: 'Nachteil', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l3',
          q: 'Eine Kollegin im Büro hat eine starke Sehbehinderung. Nenne drei Hilfsmittel (Hardware oder Software) für ihren Arbeitsplatz.',
          solution:
            'Zum Beispiel: großer Monitor, Bildschirmlupe oder Vergrößerungssoftware, Screenreader, Braillezeile, Tastatur mit großer, kontrastreicher Beschriftung, Sprachausgabe.',
          marks: [{ t: 'Passendes Hilfsmittel', p: 1, n: 3 }],
        },
      ],
    },
    {
      title: 'Schutz, Verfügbarkeit und Verträge',
      intro:
        '<p>Die Filiale speichert Namen, Anschriften und Käufe ihrer Kundschaft. Die Datensicherung läuft jede Nacht um 22 Uhr: sonntags voll, von Montag bis Samstag inkrementell. Das Kassensystem war im letzten Jahr an 300 Tagen je 10 Stunden geplant in Betrieb und fiel in dieser Zeit insgesamt 12 Stunden aus.</p>',
      parts: [
        {
          lesson: 'fk06:l5',
          q: 'Lege für die Kundendatenbank den Schutzbedarf (normal, hoch, sehr hoch) für Vertraulichkeit und Verfügbarkeit fest und begründe beide Stufen.',
          solution:
            'Zum Beispiel: <b>Vertraulichkeit hoch</b>, weil personenbezogene Daten vieler Menschen gespeichert sind. Ein Leck wäre ein Verstoß gegen die DSGVO und würde dem Ruf schaden. <b>Verfügbarkeit normal</b>, weil der Verkauf für kurze Zeit auch ohne die Datenbank weitergeht. Eine andere Stufe ist richtig, wenn du sie mit einem passenden Schaden begründest.',
          marks: [
            { t: 'Nachvollziehbare Stufe', p: 1, n: 2 },
            { t: 'Begründung mit einem möglichen Schaden', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk06:l8',
          q: 'Am Donnerstagvormittag fällt der Server aus. Nenne alle Sicherungen, die du für die Wiederherstellung brauchst. Wie wäre es, wenn von Montag bis Samstag differenziell gesichert würde?',
          solution:
            '<b>Inkrementell:</b> Vollsicherung vom Sonntag und die inkrementellen Sicherungen von Montag, Dienstag und Mittwoch, in dieser Reihenfolge. <b>Differenziell:</b> nur die Vollsicherung vom Sonntag und die Sicherung vom Mittwoch.',
          marks: [
            { t: 'Vollsicherung vom Sonntag', p: 1 },
            { t: 'Inkrementelle Sicherungen Montag bis Mittwoch', p: 2 },
            { t: 'Differenziell: Sonntag und Mittwoch', p: 1 },
          ],
        },
        {
          lesson: 'fk06:l9',
          q: 'Der Fernzugriff soll mit Zwei-Faktor-Authentifizierung geschützt werden. Erkläre das Prinzip und beurteile, ob Passwort und PIN zusammen ausreichen.',
          solution:
            'Man weist sich mit <b>zwei verschiedenen Arten</b> von Faktoren aus: Wissen (Passwort), Besitz (Smartphone, Token) oder Biometrie (Fingerabdruck). Passwort und PIN sind <b>beide Wissen</b> und deshalb keine Zwei-Faktor-Authentifizierung.',
          marks: [
            { t: 'Zwei verschiedene Arten von Faktoren', p: 1 },
            { t: 'Beispiel für zwei Arten, z. B. Passwort und Smartphone', p: 1 },
            { t: 'Passwort und PIN reichen nicht, beides ist Wissen', p: 1 },
          ],
        },
        {
          lesson: 'fk06:l10',
          q: 'Beschreibe, wie eine hybride Verschlüsselung funktioniert, und nenne ihren Vorteil.',
          solution:
            'Die Daten werden <b>symmetrisch</b> mit einem zufälligen Sitzungsschlüssel verschlüsselt. Dieser Schlüssel wird <b>asymmetrisch</b> geschützt übertragen, zum Beispiel mit dem öffentlichen Schlüssel des Empfängers. Vorteil: Sie verbindet die hohe Geschwindigkeit der symmetrischen mit dem sicheren Schlüsselaustausch der asymmetrischen Verschlüsselung.',
          marks: [
            { t: 'Daten symmetrisch verschlüsselt', p: 1 },
            { t: 'Sitzungsschlüssel asymmetrisch ausgetauscht', p: 1 },
            { t: 'Vorteil: schnell und sicherer Schlüsselaustausch', p: 1 },
          ],
        },
        {
          lesson: 'fk05:l4',
          q: 'Berechne die Verfügbarkeit des Kassensystems im letzten Jahr in Prozent.',
          num: { answer: 99.6, tol: 0.001, unit: '%' },
          solution:
            'Geplante Betriebszeit: 300 × 10 h = 3.000 h. Verfügbarkeit = (3.000 − 12) ÷ 3.000 × 100 = <b>99,6 %</b>.',
          marks: [
            { t: 'Geplante Betriebszeit 3.000 h', p: 1 },
            { t: 'Ausfallzeit abgezogen: 2.988 h', p: 1 },
            { t: 'Ergebnis 99,6 %', p: 1 },
          ],
        },
        {
          lesson: 'fk05:l3',
          q: 'Die Nordwind IT GmbH lässt sich nach ISO 9001 zertifizieren. Nenne zwei Vorteile für das Unternehmen.',
          solution:
            'Zum Beispiel: mehr Vertrauen bei Kunden, bessere Chancen bei Ausschreibungen, klare und einheitliche Abläufe, Fehler werden früher erkannt.',
          marks: [{ t: 'Passender Vorteil', p: 1, n: 2 }],
        },
        {
          lesson: 'fk05:l5',
          q: 'Eine Kasse druckt falsche Preise. Erkläre an diesem Beispiel den Unterschied zwischen einer Korrektur und einer Korrekturmaßnahme.',
          solution:
            '<b>Korrektur:</b> beseitigt den aktuellen Fehler, zum Beispiel den falschen Preis im System ändern. <b>Korrekturmaßnahme:</b> beseitigt die Ursache, zum Beispiel Preisänderungen künftig im Vier-Augen-Prinzip freigeben.',
          marks: [
            { t: 'Korrektur: der Fehler selbst', p: 1 },
            { t: 'Korrekturmaßnahme: die Ursache', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l4',
          q: 'Die Radwelt Tannenberg GmbH hat zehn Handscanner gekauft. Geliefert werden nur acht. Benenne die Art des Mangels und beschreibe, was der Kunde jetzt tun muss und welches Recht er zuerst hat.',
          solution:
            'Es ist eine <b>Minderlieferung</b> (zu wenig geliefert, ein Mangel). Unter Kaufleuten muss der Kunde die Ware <b>unverzüglich prüfen und den Mangel rügen</b> (§ 377 HGB), am besten schriftlich. Zuerst hat er das Recht auf <b>Nacherfüllung</b>, also Nachlieferung der zwei Scanner. Dafür setzt er eine angemessene Frist.',
          marks: [
            { t: 'Minderlieferung', p: 1 },
            { t: 'Unverzüglich prüfen und rügen', p: 1 },
            { t: 'Recht auf Nacherfüllung (Nachlieferung)', p: 1 },
            { t: 'Angemessene Frist setzen', p: 1 },
          ],
        },
      ],
    },
  ],
};
