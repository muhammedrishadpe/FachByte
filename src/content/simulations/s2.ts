// Prüfungssimulation 2: Tablets und Verwaltungssoftware für einen Kita-Träger
import type { Simulation } from '../types';

export const s2: Simulation = {
  id: 's2',
  title: 'Tablets für einen Kita-Träger',
  scenario:
    'Du arbeitest in der IT-Abteilung der <b>Sonnenhang Kitas gGmbH</b> mit acht Standorten. Die Teams sollen Anwesenheit, Fotos und Elternbriefe künftig mit 40 Tablets und einer neuen Verwaltungssoftware bearbeiten.',
  tasks: [
    {
      title: 'Angebote bewerten und Support organisieren',
      intro: `<p>Für die 40 Tablets liegen zwei Angebote vor.</p>
<div class="scroll"><table class="t"><thead><tr><th></th><th>Angebot A</th><th>Angebot B</th></tr></thead><tbody>
<tr><td>Preis</td><td>Listenpreis 320 € je Stück, 15 % Rabatt, 2 % Skonto</td><td>10.690 € für alle, inklusive Versand</td></tr>
<tr><td>Versand</td><td>96 € für die ganze Lieferung</td><td>inklusive</td></tr>
<tr><td>Lieferzeit</td><td>5 Tage</td><td>6 Wochen</td></tr>
</tbody></table></div>
<p>Bewertung von 1 (schlecht) bis 5 (sehr gut):</p>
<div class="scroll"><table class="t"><thead><tr><th>Kriterium</th><th>Gewicht</th><th>Punkte A</th><th>Punkte B</th></tr></thead><tbody>
<tr><td>Preis</td><td>40 %</td><td>3</td><td>4</td></tr>
<tr><td>Lieferzeit</td><td>20 %</td><td>5</td><td>2</td></tr>
<tr><td>Service</td><td>25 %</td><td>4</td><td>2</td></tr>
<tr><td>Robustheit</td><td>15 %</td><td>4</td><td>3</td></tr>
</tbody></table></div>`,
      parts: [
        {
          lesson: 'fk02:l2',
          q: 'Berechne den Bezugspreis von Angebot A für alle 40 Tablets.',
          num: { answer: 10758.4, tol: 0.01, unit: '€' },
          solution: `<ul><li>Listenpreis: 40 × 320 € = 12.800 €</li><li>− 15 % Rabatt (1.920 €) = 10.880 € Zieleinkaufspreis</li><li>− 2 % Skonto (217,60 €) = 10.662,40 € Bareinkaufspreis</li><li>+ 96 € Versand = <b>10.758,40 €</b> Bezugspreis</li></ul>`,
          marks: [
            { t: 'Listenpreis 12.800 €', p: 1 },
            { t: 'Zieleinkaufspreis 10.880 €', p: 1 },
            { t: 'Skonto vom Zieleinkaufspreis: 10.662,40 €', p: 2 },
            { t: 'Bezugspreis 10.758,40 €', p: 1 },
          ],
        },
        {
          lesson: 'fk02:l2',
          q: 'Nenne vier qualitative Kriterien, nach denen man Angebote zusätzlich zum Preis vergleichen kann.',
          solution:
            'Zum Beispiel: Lieferzeit und Liefertreue, Garantiebedingungen, Service und Erreichbarkeit, Qualität und Robustheit, Kompatibilität mit vorhandenen Systemen, Umweltfreundlichkeit, Erfahrungen mit dem Lieferanten.',
          marks: [{ t: 'Passendes Kriterium', p: 1, n: 4 }],
        },
        {
          lesson: 'fk02:l8',
          q: 'Berechne den Nutzwert von Angebot A.',
          num: { answer: 3.8, tol: 0.001, unit: 'Punkte' },
          solution:
            '0,40 × 3 + 0,20 × 5 + 0,25 × 4 + 0,15 × 4 = 1,2 + 1,0 + 1,0 + 0,6 = <b>3,8 Punkte</b>. Ohne Umrechnung in Dezimalzahlen ergibt sich 380, auch das ist richtig, dann vergibst du die Punkte selbst.',
          marks: [
            { t: 'Gewicht × Punkte als Rechenweg', p: 1 },
            { t: 'Alle vier Teilnutzen richtig', p: 2 },
            { t: 'Nutzwert 3,8 (oder 380)', p: 1 },
          ],
        },
        {
          lesson: 'fk02:l8',
          q: 'Vergleiche den Nutzwert von A mit dem von B und gib eine begründete Empfehlung.',
          solution:
            'Angebot B: 0,40 × 4 + 0,20 × 2 + 0,25 × 2 + 0,15 × 3 = 1,6 + 0,4 + 0,5 + 0,45 = <b>2,95 Punkte</b>. Empfehlung: <b>Angebot A</b>, weil der Nutzwert höher ist. B ist nur 68,40 € günstiger, liefert aber viel später und bietet weniger Service.',
          marks: [
            { t: 'Nutzwert B: 2,95', p: 1 },
            { t: 'Empfehlung passt zum höheren Nutzwert', p: 1 },
            { t: 'Begründung mit einem Kriterium aus der Tabelle', p: 1 },
          ],
        },
        {
          lesson: 'fk02:l1',
          q: 'Es gibt nur wenige Anbieter von Tablet-Betriebssystemen, aber sehr viele Käufer. Benenne die Marktform und nenne eine mögliche Folge für die Käufer.',
          solution:
            '<b>Oligopol</b> (Angebotsoligopol). Mögliche Folgen: weniger Auswahl, ähnliche Preise, die Anbieter beobachten sich gegenseitig, ein Wechsel ist aufwendig.',
          marks: [
            { t: 'Oligopol', p: 1 },
            { t: 'Mögliche Folge', p: 1 },
          ],
        },
        {
          lesson: 'fk01:l6',
          q: 'Störungen sollen künftig über ein Ticketsystem laufen. Nenne vier Angaben, die in jedes Ticket gehören.',
          solution:
            'Zum Beispiel: Ticketnummer, meldende Person mit Kontaktdaten, Datum und Uhrzeit, betroffenes Gerät, Beschreibung der Störung, Kategorie, Priorität, Status, zuständiger Bearbeiter, Lösung.',
          marks: [{ t: 'Passende Angabe', p: 1, n: 4 }],
        },
        {
          lesson: 'fk01:l6',
          q: 'Drei Tickets sind offen: (1) An allen Standorten ist die Anmeldung an der Software gestört. (2) Eine Mitarbeiterin wünscht sich ein neues Hintergrundbild. (3) An einem Standort druckt der einzige Drucker nicht, morgen müssen Elternbriefe verteilt werden. Bringe die Tickets in die richtige Reihenfolge und begründe sie mit Auswirkung und Dringlichkeit.',
          solution:
            '<b>1 → 3 → 2.</b> Ticket 1 betrifft alle Standorte und verhindert die Arbeit: hohe Auswirkung, hohe Dringlichkeit. Ticket 3 betrifft nur einen Standort, ist aber bis morgen dringend. Ticket 2 betrifft eine Person und ist nicht dringend.',
          marks: [
            { t: 'Reihenfolge 1, 3, 2', p: 1 },
            { t: 'Mit der Auswirkung begründet (wie viele sind betroffen)', p: 1 },
            { t: 'Mit der Dringlichkeit begründet (wie eilig ist es)', p: 1 },
          ],
        },
      ],
    },
    {
      title: 'IT-Systeme beurteilen',
      intro:
        '<p>Die neue Verwaltungssoftware gibt es als Cloud-Lösung (SaaS) oder zur Installation auf einem eigenen Server. Die Tablets sollen an allen Standorten per WLAN arbeiten. Die Gebäude haben zum Teil dicke Wände.</p>',
      parts: [
        {
          lesson: 'fk03:l5',
          q: 'Erkläre den Begriff SaaS und nenne für die Kitas je zwei Vorteile und Nachteile gegenüber einem eigenen Server.',
          solution:
            '<b>SaaS</b> (Software as a Service): Der Anbieter betreibt die fertige Software in der Cloud, genutzt wird sie über Browser oder App. Vorteile: keine eigene Serverhardware, der Anbieter kümmert sich um Updates, von allen Standorten nutzbar, leicht erweiterbar. Nachteile: ohne Internet nicht nutzbar, laufende Kosten, Abhängigkeit vom Anbieter, Datenschutz muss vertraglich geregelt werden (AVV).',
          marks: [
            { t: 'SaaS richtig erklärt', p: 1 },
            { t: 'Vorteil', p: 1, n: 2 },
            { t: 'Nachteil', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk03:l3',
          q: 'Vergleiche 2,4 GHz und 5 GHz nach Reichweite und Geschwindigkeit. Empfiehl ein Vorgehen für Räume hinter dicken Wänden.',
          solution:
            '<b>2,4 GHz:</b> größere Reichweite, durchdringt Wände besser, aber langsamer und störanfälliger. <b>5 GHz:</b> schneller, aber geringere Reichweite. Empfehlung: zusätzliche Access Points per Netzwerkkabel anbinden, damit in jedem Raum 5 GHz ankommt, 2,4 GHz als Ergänzung für entfernte Ecken.',
          marks: [
            { t: '2,4 GHz: mehr Reichweite, langsamer', p: 1 },
            { t: '5 GHz: schneller, weniger Reichweite', p: 1 },
            { t: 'Sinnvolle Empfehlung', p: 1 },
            { t: 'Empfehlung mit den Wänden begründet', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l4',
          q: 'Ordne jeweils die passende Schicht des OSI-Modells mit Nummer und Namen zu: Netzwerkkabel, Switch, Router, HTTPS.',
          solution:
            'Netzwerkkabel: <b>1 Bitübertragung</b>. Switch: <b>2 Sicherung</b>. Router: <b>3 Vermittlung</b>. HTTPS: <b>7 Anwendung</b>.',
          marks: [{ t: 'Richtige Zuordnung', p: 1, n: 4 }],
        },
        {
          lesson: 'fk03:l7',
          q: 'Die Kamera der Tablets nimmt Fotos mit 4.000 × 3.000 Pixeln und 24 Bit Farbtiefe auf. Berechne die Größe eines unkomprimierten Fotos in MB (1 MB = 1.000.000 Byte).',
          num: { answer: 36, unit: 'MB' },
          solution:
            '4.000 × 3.000 = 12.000.000 Pixel. 24 Bit = 3 Byte je Pixel. 12.000.000 × 3 Byte = 36.000.000 Byte = <b>36 MB</b>.',
          marks: [
            { t: '12.000.000 Pixel', p: 1 },
            { t: 'Farbtiefe berücksichtigt: 288.000.000 Bit oder 3 Byte je Pixel', p: 1 },
            { t: 'Umrechnung in 36.000.000 Byte', p: 1 },
            { t: 'Ergebnis 36 MB', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l7',
          q: 'Die Tablets komprimieren Fotos auf 3,6 MB. Von 64 GB Speicher sind 75 % frei. Berechne, wie viele ganze Fotos auf ein Tablet passen (1 GB = 1.000 MB).',
          num: { answer: 13333, unit: 'Fotos' },
          solution:
            'Freier Speicher: 64 GB × 0,75 = 48 GB = 48.000 MB. 48.000 MB ÷ 3,6 MB = 13.333,3. Es passen <b>13.333</b> ganze Fotos. Hier wird immer abgerundet.',
          marks: [
            { t: 'Freier Speicher 48.000 MB', p: 1 },
            { t: 'Division durch 3,6 MB', p: 1 },
            { t: 'Abgerundet auf 13.333 Fotos', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l8',
          q: 'Ein eigener Server benötigt 360 W. Das Netzteil hat einen Wirkungsgrad von 90 %. Berechne, wie viel Leistung es aus dem Stromnetz aufnimmt.',
          num: { answer: 400, unit: 'W' },
          solution:
            'Zugeführte Leistung = abgegebene Leistung ÷ Wirkungsgrad = 360 W ÷ 0,9 = <b>400 W</b>. Die übrigen 40 W werden zu Wärme.',
          marks: [
            { t: 'Formel: abgegebene Leistung ÷ Wirkungsgrad', p: 1 },
            { t: 'Richtig eingesetzt: 360 ÷ 0,9', p: 1 },
            { t: 'Ergebnis 400 W', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l6',
          q: 'Nenne zwei Vorteile von UEFI gegenüber dem alten BIOS.',
          solution:
            'Zum Beispiel: Start von Laufwerken über 2 TiB (GPT), Secure Boot lässt nur signierte Bootloader zu, schnellerer Start, Bedienung mit Maus und grafischer Oberfläche.',
          marks: [{ t: 'Passender Vorteil', p: 1, n: 2 }],
        },
      ],
    },
    {
      title: 'Software für die Geräteausleihe entwickeln',
      intro:
        '<p>Mitarbeitende können Tablets auch für Ausflüge ausleihen. Dafür soll eine kleine eigene Anwendung entstehen.</p>',
      parts: [
        {
          lesson: 'fk04:l1',
          q: 'Unterscheide Lastenheft und Pflichtenheft nach Ersteller und Inhalt.',
          solution:
            '<b>Lastenheft:</b> schreibt der Auftraggeber. Es beschreibt, was gebraucht wird und wofür. <b>Pflichtenheft:</b> schreibt der Auftragnehmer. Es beschreibt, wie und womit die Anforderungen umgesetzt werden.',
          marks: [
            { t: 'Lastenheft: Auftraggeber', p: 1 },
            { t: 'Lastenheft: was und wofür', p: 1 },
            { t: 'Pflichtenheft: Auftragnehmer', p: 1 },
            { t: 'Pflichtenheft: wie und womit', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l1',
          q: 'Formuliere für die Ausleih-Anwendung eine funktionale und eine messbare nicht-funktionale Anforderung.',
          solution:
            'Funktional: „Die Anwendung speichert, wer welches Tablet bis wann ausgeliehen hat.“ Nicht-funktional: „Die Suche zeigt ein Ergebnis in höchstens zwei Sekunden an.“',
          marks: [
            { t: 'Funktionale Anforderung (was das System tut)', p: 1 },
            { t: 'Messbare nicht-funktionale Anforderung (wie gut)', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l11',
          q: 'Bei verspäteter Rückgabe wird eine Gebühr fällig. Die ersten 3 Tage sind kostenlos. Jeder weitere Tag kostet 2 €, insgesamt höchstens 20 €. Schreibe einen Pseudocode, der die Zahl der verspäteten Tage einliest und die Gebühr ausgibt.',
          solution: `<pre>EINGABE tage
WENN tage <= 3 DANN
  gebuehr ← 0
SONST
  gebuehr ← (tage − 3) * 2
  WENN gebuehr > 20 DANN
    gebuehr ← 20
AUSGABE gebuehr</pre><p>Teste deine Lösung: 3 Tage = 0 €, 5 Tage = 4 €, 20 Tage = 20 €.</p>`,
          marks: [
            { t: 'Eingabe der Tage und Ausgabe der Gebühr', p: 1 },
            { t: 'Verzweigung für die ersten 3 Tage (0 €)', p: 1 },
            { t: 'Berechnung (tage − 3) × 2', p: 2 },
            { t: 'Obergrenze von 20 €', p: 1 },
            { t: 'Eindeutig lesbar, zum Beispiel durch Einrückung', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l12',
          q: 'Entwirf die Klasse „Tablet“ in UML-Schreibweise. Sie hat eine private Inventarnummer (Text), einen privaten Akkustand (ganze Zahl) und eine öffentliche Methode istBereit, die wahr oder falsch zurückgibt. Schreibe eine Zeile je Element.',
          solution: `<pre>Tablet
--------------------------
− inventarnummer: String
− akkustand: Integer
--------------------------
+ istBereit(): Boolean</pre>`,
          marks: [
            { t: 'Klassenname, Attribute und Methoden getrennt', p: 1 },
            { t: 'Beide Attribute mit passendem Datentyp', p: 1 },
            { t: 'Methode mit Klammern und Rückgabetyp Boolean', p: 1 },
            { t: 'Sichtbarkeit: − für privat, + für öffentlich', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l13',
          q: 'Nenne drei Anforderungen, damit auch Menschen mit einer Sehbehinderung die Bildschirmmaske bedienen können.',
          solution:
            'Zum Beispiel: hoher Kontrast, Schrift vergrößerbar, Beschriftungen und Alternativtexte für Screenreader, Bedienung nur mit der Tastatur möglich, Informationen nie nur durch Farbe zeigen.',
          marks: [{ t: 'Passende Anforderung', p: 1, n: 3 }],
        },
        {
          lesson: 'fk04:l8',
          q: 'Erkläre den Unterschied zwischen einem Compiler und einem Interpreter.',
          solution:
            'Ein <b>Compiler</b> übersetzt den gesamten Quellcode vor der Ausführung, zum Beispiel in Maschinencode. Ein <b>Interpreter</b> liest den Code zur Laufzeit und führt ihn Anweisung für Anweisung aus.',
          marks: [
            { t: 'Compiler: übersetzt alles vor dem Start', p: 1 },
            { t: 'Interpreter: führt zur Laufzeit Schritt für Schritt aus', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l5',
          q: 'Euer Team verändert ein Programm unter der GPL und will es an andere Kita-Träger weitergeben. Erkläre, was dabei zu beachten ist.',
          solution:
            'Weitergeben ist erlaubt. Wegen des <b>Copyleft</b> muss die veränderte Fassung aber wieder unter der GPL stehen, und die Empfänger müssen den <b>Quelltext</b> bekommen können.',
          marks: [
            { t: 'Weitergabe wieder unter der GPL (Copyleft)', p: 1 },
            { t: 'Quelltext zugänglich machen', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l6',
          q: 'Auf dem Linux-Server wird <code>chmod 640 ausleihe.db</code> ausgeführt. Erkläre, welche Rechte danach gelten.',
          solution:
            '6 = lesen und schreiben für den <b>Besitzer</b>, 4 = nur lesen für die <b>Gruppe</b>, 0 = keine Rechte für <b>alle anderen</b>.',
          marks: [
            { t: 'Ziffern richtig Besitzer, Gruppe und anderen zugeordnet', p: 1 },
            { t: 'Rechte richtig: lesen und schreiben, lesen, keine', p: 1 },
          ],
        },
      ],
    },
    {
      title: 'Datenschutz, Qualität und Veränderung',
      intro: `<p>In der Software werden Daten von Kindern und Eltern gespeichert. Kurz vor dem Start kommt bei den Kitas diese E-Mail an:</p>
<pre>Von: IT-Support &lt;support@sonnenhang-kitas.login-service.example&gt;
Betreff: DRINGEND: Ihr Konto wird heute gesperrt!

Sehr geehrter Nutzer,
bestätigen Sie in den nächsten 2 Stunden Ihr Passwort,
sonst werden alle Daten gelöscht: Hier klicken</pre>`,
      parts: [
        {
          lesson: 'fk06:l3',
          q: 'Beurteile vier Angaben: Name eines Kindes, Allergien eines Kindes, Anzahl der Kinder je Standort, E-Mail-Adresse eines Vaters. Gib jeweils an, ob sie personenbezogen sind und ob sie zu den besonderen Kategorien gehören.',
          solution:
            'Name: personenbezogen. <b>Allergien: personenbezogen und besondere Kategorie</b> (Gesundheitsdaten, Art. 9 DSGVO). Anzahl der Kinder je Standort: nicht personenbezogen. E-Mail-Adresse: personenbezogen.',
          marks: [{ t: 'Angabe richtig eingeordnet', p: 1, n: 4 }],
        },
        {
          lesson: 'fk06:l4',
          q: 'Für Fotos der Kinder auf der Website braucht ihr eine Einwilligung der Eltern. Nenne vier Anforderungen an eine wirksame Einwilligung.',
          solution:
            'Sie ist freiwillig, informiert (Eltern wissen, was mit den Fotos passiert), für einen bestimmten Zweck, aktiv gegeben (kein vorausgewähltes Häkchen), jederzeit widerrufbar und nachweisbar.',
          marks: [{ t: 'Passende Anforderung', p: 1, n: 4 }],
        },
        {
          lesson: 'fk06:l1',
          q: 'Nenne drei Merkmale, an denen du die E-Mail als Phishing erkennst, und beschreibe, wie die Mitarbeitenden richtig reagieren.',
          solution:
            'Merkmale: fremde Domain in der Absenderadresse, starker Zeitdruck und Drohung, Aufforderung zur Eingabe des Passworts, unpersönliche Anrede, Link ohne erkennbares Ziel. Richtig reagieren: nicht klicken, nichts eingeben, der IT-Abteilung melden.',
          marks: [
            { t: 'Merkmal aus der E-Mail', p: 1, n: 3 },
            { t: 'Richtige Reaktion: nicht klicken und melden', p: 1 },
          ],
        },
        {
          lesson: 'fk06:l7',
          q: 'Ein Tablet kann auf einem Ausflug verloren gehen. Nenne zwei technische Maßnahmen, die die Daten darauf schützen.',
          solution:
            'Zum Beispiel: Gerätespeicher verschlüsseln, automatische Bildschirmsperre mit PIN oder Fingerabdruck, Sperren und Löschen aus der Ferne über eine Geräteverwaltung (MDM), Daten nicht auf dem Gerät speichern.',
          marks: [{ t: 'Passende technische Maßnahme', p: 1, n: 2 }],
        },
        {
          lesson: 'fk05:l5',
          q: 'Im Testbetrieb gab es 80 Störungen: 36 beim WLAN, 24 durch vergessene Passwörter, 12 durch Ladekabel und 8 sonstige. Berechne für eine Pareto-Auswertung, wie viel Prozent aller Störungen die beiden häufigsten Ursachen zusammen ausmachen.',
          num: { answer: 75, unit: '%' },
          solution:
            '36 + 24 = 60 Störungen. 60 ÷ 80 × 100 = <b>75 %</b> (WLAN 45 %, Passwörter 30 %). Diese beiden Ursachen sollten zuerst behoben werden.',
          marks: [
            { t: 'Die beiden größten Ursachen gewählt: 60 Störungen', p: 1 },
            { t: 'Durch alle 80 Störungen geteilt', p: 1 },
            { t: 'Ergebnis 75 %', p: 1 },
          ],
        },
        {
          lesson: 'fk05:l2',
          q: 'Erkläre den kontinuierlichen Verbesserungsprozess (KVP) und gib ein Beispiel aus dem Kita-Alltag.',
          solution:
            'KVP bedeutet, dass alle Mitarbeitenden Abläufe ständig in <b>kleinen Schritten</b> verbessern. Beispiel: Ein Team schlägt eine feste Ladestation mit beschrifteten Kabeln vor. Danach fallen weniger Tablets wegen leerer Akkus aus.',
          marks: [
            { t: 'Ständige Verbesserung in kleinen Schritten', p: 1 },
            { t: 'Passendes Beispiel', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l8',
          q: 'Einige Mitarbeitende lehnen die Tablets ab. Nenne zwei mögliche Ursachen und zu jeder eine passende Maßnahme.',
          solution:
            'Zum Beispiel: Angst, die Technik nicht zu beherrschen: Schulung und feste Ansprechperson. Sorge vor Mehrarbeit: Zeitersparnis an einem Beispiel zeigen. Schlechte Erfahrungen mit früheren Einführungen: ehrlich zeigen, was diesmal anders ist, und eine Pilotgruppe einbeziehen.',
          marks: [
            { t: 'Mögliche Ursache', p: 1, n: 2 },
            { t: 'Dazu passende Maßnahme', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk07:l2',
          q: 'Der Servicevertrag für die Software legt eine Servicezeit von Montag bis Freitag, 8 bis 17 Uhr, und eine Reaktionszeit von 4 Stunden fest. Eine Störung wird am Donnerstag um 15:30 Uhr gemeldet. Gib an, bis wann der Anbieter spätestens reagieren muss.',
          solution:
            'Am Donnerstag zählen noch 1,5 Stunden (15:30 bis 17:00 Uhr). Es bleiben 2,5 Stunden für Freitag ab 8:00 Uhr. Der Anbieter muss bis <b>Freitag, 10:30 Uhr</b> reagieren.',
          marks: [
            { t: 'Nur die Servicezeit gezählt (1,5 Stunden am Donnerstag)', p: 1 },
            { t: 'Freitag, 10:30 Uhr', p: 1 },
          ],
        },
      ],
    },
  ],
};
