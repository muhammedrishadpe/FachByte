// Prüfungssimulation 1: neue Arbeitsplätze für ein Architekturbüro
import type { Simulation } from '../types';

export const s1: Simulation = {
  id: 's1',
  title: 'Neue Arbeitsplätze im Architekturbüro',
  scenario:
    'Du arbeitest im IT-Systemhaus <b>Bytewerk Systems GmbH</b>. Euer Kunde, das <b>Planungsbüro Seehof</b>, bekommt zwölf neue Arbeitsplätze mit Netzwerk, Datensicherung und Einweisung. Du begleitest den Auftrag von der Planung bis zur Übergabe.',
  tasks: [
    {
      title: 'Projekt planen und Kunden beraten',
      intro: `<p>Für den Auftrag liegt diese Vorgangsliste vor. Ein Vorgang beginnt erst, wenn alle seine Vorgänger beendet sind. Das Projekt startet am Tag 0.</p>
<div class="scroll"><table class="t"><thead><tr><th>Vorgang</th><th>Beschreibung</th><th>Dauer (Tage)</th><th>Vorgänger</th></tr></thead><tbody>
<tr><td>A</td><td>Bedarf klären</td><td>2</td><td>–</td></tr>
<tr><td>B</td><td>Hardware bestellen und liefern lassen</td><td>8</td><td>A</td></tr>
<tr><td>C</td><td>Netzwerk vorbereiten</td><td>4</td><td>A</td></tr>
<tr><td>D</td><td>Standard-Image erstellen</td><td>3</td><td>A</td></tr>
<tr><td>E</td><td>Arbeitsplätze aufbauen</td><td>3</td><td>B, C</td></tr>
<tr><td>F</td><td>Software verteilen und testen</td><td>2</td><td>D, E</td></tr>
<tr><td>G</td><td>Abnahme und Einweisung</td><td>1</td><td>F</td></tr>
</tbody></table></div>`,
      parts: [
        {
          lesson: 'fk01:l1',
          q: 'Nenne drei Merkmale eines Projekts und zeige jeweils an diesem Auftrag, dass sie zutreffen.',
          solution:
            '<b>Einmalig:</b> Die Einrichtung wird in dieser Form nur einmal durchgeführt. <b>Klares Ziel:</b> zwölf betriebsbereite Arbeitsplätze. <b>Begrenzt:</b> fester Zeitraum, festes Budget und Personal. Auch richtig: eigene Projektorganisation, Komplexität, Risiko.',
          marks: [{ t: 'Merkmal mit Bezug zum Auftrag', p: 1, n: 3 }],
        },
        {
          lesson: 'fk01:l3',
          q: 'Ermittle die kürzeste Projektdauer in Tagen. Eine Skizze des Netzplans auf Papier hilft dir.',
          num: { answer: 16, unit: 'Tage' },
          solution: `<p>Vorwärtsrechnung (FAZ → FEZ), bei mehreren Vorgängern zählt der größte FEZ:</p>
<ul><li>A: 0 → 2</li><li>B: 2 → 10, C: 2 → 6, D: 2 → 5</li><li>E: 10 → 13 (wartet auf B)</li><li>F: 13 → 15 (wartet auf E)</li><li>G: 15 → <b>16</b></li></ul>`,
          marks: [
            { t: 'B, C und D beginnen nach A am Tag 2', p: 1 },
            { t: 'E beginnt am Tag 10, weil B der spätere Vorgänger ist', p: 1 },
            { t: 'F beginnt am Tag 13', p: 1 },
            { t: 'Projektdauer 16 Tage', p: 1 },
          ],
        },
        {
          lesson: 'fk01:l3',
          q: 'Gib den kritischen Weg an und erkläre, was ein kritischer Vorgang ist.',
          solution:
            'Kritischer Weg: <b>A – B – E – F – G</b>. Ein kritischer Vorgang hat keinen Puffer (Gesamtpuffer 0). Verzögert er sich, verschiebt sich das Projektende.',
          marks: [
            { t: 'Kritischer Weg A – B – E – F – G', p: 2 },
            { t: 'Erklärung: kein Puffer, Verzug verschiebt das Projektende', p: 1 },
          ],
        },
        {
          lesson: 'fk01:l3',
          q: 'Berechne den Gesamtpuffer von Vorgang C in Tagen.',
          num: { answer: 4, unit: 'Tage' },
          solution:
            'E muss am Tag 10 beginnen, also ist SEZ von C = 10. SAZ = 10 − 4 = 6. Gesamtpuffer = SAZ − FAZ = 6 − 2 = <b>4 Tage</b>.',
          marks: [
            { t: 'SEZ von C = 10 (oder SAZ = 6)', p: 1 },
            { t: 'Rechenweg GP = SAZ − FAZ (oder SEZ − FEZ)', p: 1 },
            { t: 'Ergebnis 4 Tage', p: 1 },
          ],
        },
        {
          lesson: 'fk01:l3',
          q: 'Vorgang C dauert fünf Tage länger als geplant. Beschreibe die Auswirkung auf das Projektende und nenne zwei Maßnahmen, um den ursprünglichen Termin doch noch zu halten.',
          solution:
            'Der Puffer von C beträgt vier Tage. Fünf Tage Verzug verschieben das Projektende deshalb um <b>einen Tag</b> auf Tag 17. Mögliche Maßnahmen: mehr Personal für den Aufbau einsetzen, Aufbau und Softwareverteilung überlappen lassen, Überstunden, Umfang in Absprache mit dem Kunden verringern.',
          marks: [
            { t: 'Projektende verschiebt sich um einen Tag', p: 1 },
            { t: 'Begründung: vier Tage Puffer sind aufgebraucht', p: 1 },
            { t: 'Passende Maßnahme', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk02:l5',
          q: 'Du bereitest das Bedarfsgespräch mit dem Planungsbüro vor. Formuliere vier offene Fragen, mit denen du den Bedarf an den neuen Arbeitsplätzen ermittelst.',
          solution:
            'Zum Beispiel: „Welche Programme nutzen Sie täglich?“, „Was stört Sie an den jetzigen Rechnern?“, „Wie arbeiten Sie auf der Baustelle oder im Homeoffice?“, „Welche Geräte sollen weiter genutzt werden?“, „Wie speichern und teilen Sie Ihre Pläne?“ Offene Fragen beginnen mit einem W-Wort und lassen sich nicht mit Ja oder Nein beantworten.',
          marks: [{ t: 'Offene Frage mit Bezug zum Bedarf', p: 1, n: 4 }],
        },
        {
          lesson: 'fk02:l4',
          q: 'Nach dem Aufbau des ersten Rechners sagt eine Mitarbeiterin: „Der startet ja noch langsamer als mein alter!“ Deute die Aussage auf allen vier Seiten des Modells von Schulz von Thun.',
          solution:
            '<b>Sachinhalt:</b> Der neue Rechner braucht länger zum Starten als der alte. <b>Selbstkundgabe:</b> Ich bin enttäuscht oder ungeduldig. <b>Beziehung:</b> Ich zweifle, ob ihr eure Arbeit gut macht. <b>Appell:</b> Kümmert euch darum, dass er schneller startet.',
          marks: [{ t: 'Seite richtig benannt und passend gedeutet', p: 1, n: 4 }],
        },
      ],
    },
    {
      title: 'Hardware auswählen und Kosten vergleichen',
      intro: `<p>Im Planungsbüro werden große 3D-Gebäudemodelle an festen Plätzen bearbeitet. Drei Geräte stehen zur Auswahl:</p>
<div class="scroll"><table class="t"><thead><tr><th></th><th>Gerät 1 (Desktop)</th><th>Gerät 2 (Desktop)</th><th>Gerät 3 (Notebook)</th></tr></thead><tbody>
<tr><td>CPU</td><td>6 Kerne</td><td>12 Kerne</td><td>8 Kerne</td></tr>
<tr><td>RAM</td><td>16 GB</td><td>64 GB</td><td>16 GB</td></tr>
<tr><td>Grafik</td><td>integriert</td><td>dediziert, 12 GB VRAM</td><td>integriert</td></tr>
<tr><td>Speicher</td><td>512 GB NVMe-SSD</td><td>1 TB NVMe-SSD</td><td>256 GB SATA-SSD</td></tr>
</tbody></table></div>`,
      parts: [
        {
          lesson: 'fk03:l2',
          q: 'Empfiehl ein Gerät und begründe deine Wahl mit drei technischen Merkmalen und ihrem Nutzen für das Planungsbüro.',
          solution:
            '<b>Gerät 2.</b> Die dedizierte Grafikkarte mit eigenem Speicher stellt große 3D-Modelle flüssig dar. 64 GB RAM halten große Modelle und mehrere Programme gleichzeitig im Speicher. Zwölf Kerne verkürzen das Berechnen von Bildern (Rendern). Auch richtig: Die NVMe-SSD mit 1 TB lädt große Dateien schnell und bietet genug Platz.',
          marks: [
            { t: 'Gerät 2 empfohlen', p: 1 },
            { t: 'Merkmal mit Nutzen für die 3D-Arbeit', p: 1, n: 3 },
          ],
        },
        {
          lesson: 'fk03:l7',
          q: 'Die Projektdaten (450 GB) werden über ein Netzwerk mit 1 Gbit/s auf den neuen Server kopiert. Davon sind 80 % nutzbar. Berechne die Dauer in Minuten (1 GB = 1.000 MB).',
          num: { answer: 75, unit: 'Minuten' },
          solution:
            'Datenmenge: 450 GB × 8 = 3.600 Gbit. Nutzbare Datenrate: 1 Gbit/s × 0,8 = 0,8 Gbit/s. Zeit: 3.600 ÷ 0,8 = 4.500 s. 4.500 ÷ 60 = <b>75 Minuten</b>.',
          marks: [
            { t: 'Umrechnung in Bit: 3.600 Gbit', p: 2 },
            { t: 'Nutzbare Datenrate 0,8 Gbit/s', p: 1 },
            { t: 'Division: 4.500 Sekunden', p: 1 },
            { t: 'Ergebnis 75 Minuten', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l8',
          q: 'Jeder der zwölf PCs nimmt im Durchschnitt 180 W auf und läuft 9 Stunden an 220 Tagen im Jahr. Eine kWh kostet 0,32 €. Berechne die Stromkosten aller PCs pro Jahr und runde auf zwei Nachkommastellen.',
          num: { answer: 1368.58, tol: 0.02, unit: '€' },
          solution:
            '180 W = 0,18 kW. Energie: 0,18 kW × 9 h × 220 × 12 = 4.276,8 kWh. Kosten: 4.276,8 kWh × 0,32 €/kWh = 1.368,576 € ≈ <b>1.368,58 €</b>.',
          marks: [
            { t: 'Umrechnung in 0,18 kW', p: 1 },
            { t: 'Betriebsstunden: 9 × 220 = 1.980 h', p: 1 },
            { t: 'Energie für zwölf PCs: 4.276,8 kWh', p: 2 },
            { t: 'Kosten 1.368,58 €', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l9',
          q: 'Ein PC kostet beim Kauf 2.150 € und zusätzlich 90 € Wartung pro Jahr. Beim Leasing kostet er 68 € im Monat, die Wartung ist enthalten. Berechne, um wie viel Euro der Kauf für alle zwölf PCs in drei Jahren günstiger ist.',
          num: { answer: 336, unit: '€' },
          solution:
            'Kauf je PC: 2.150 € + 3 × 90 € = 2.420 €. Leasing je PC: 36 × 68 € = 2.448 €. Unterschied je PC: 28 €. Für zwölf PCs: 12 × 28 € = <b>336 €</b> (29.040 € gegen 29.376 €).',
          marks: [
            { t: 'Kauf: 2.420 € je PC (oder 29.040 € gesamt)', p: 2 },
            { t: 'Leasing: 2.448 € je PC (oder 29.376 € gesamt)', p: 2 },
            { t: 'Unterschied 336 €', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l1',
          q: 'Nenne zwei Gründe, warum sich das Planungsbüro trotzdem für Leasing entscheiden könnte, und einen Nachteil des Leasings.',
          solution:
            'Gründe: Es muss kein hoher Betrag auf einmal bezahlt werden (Liquidität bleibt erhalten), die Raten sind gut planbar, nach Vertragsende gibt es einfach neue Technik. Nachteile: Das Büro wird nicht Eigentümer, es ist an die Laufzeit gebunden, die Gesamtkosten sind oft höher.',
          marks: [
            { t: 'Grund für Leasing', p: 1, n: 2 },
            { t: 'Nachteil des Leasings', p: 1 },
          ],
        },
        {
          lesson: 'fk03:l1',
          q: 'Das Planungsbüro möchte umweltfreundlicher arbeiten. Nenne drei Maßnahmen bei Auswahl, Nutzung oder Entsorgung der IT-Geräte.',
          solution:
            'Zum Beispiel: sparsame Geräte mit guter Energieeffizienzklasse wählen, auf Umweltzeichen wie den Blauen Engel achten, Energiesparmodus einrichten und Geräte abends ausschalten, reparierbare Geräte lange nutzen, alte Geräte aufbereiten lassen oder fachgerecht zurückgeben.',
          marks: [{ t: 'Passende Maßnahme', p: 1, n: 3 }],
        },
      ],
    },
    {
      title: 'Netzwerk einrichten, Daten und Abläufe verstehen',
      intro: `<p>Das Büro nutzt das Netz <b>192.168.40.0/26</b>. So sind die Geräte eingerichtet:</p>
<div class="scroll"><table class="t"><thead><tr><th>Gerät</th><th>IP-Adresse</th><th>Subnetzmaske</th><th>Gateway</th></tr></thead><tbody>
<tr><td>Router</td><td>192.168.40.1</td><td>255.255.255.192</td><td>–</td></tr>
<tr><td>Drucker</td><td>192.168.40.10</td><td>255.255.255.192</td><td>192.168.40.1</td></tr>
<tr><td>Server</td><td>192.168.40.11</td><td>255.255.255.192</td><td>192.168.40.1</td></tr>
<tr><td>PC 7</td><td>192.168.40.75</td><td>255.255.255.192</td><td>192.168.40.1</td></tr>
</tbody></table></div>`,
      parts: [
        {
          lesson: 'fk04:l2',
          q: 'Berechne, wie viele Geräte in diesem Netz eine eigene IP-Adresse bekommen können.',
          num: { answer: 62, unit: 'Geräte' },
          solution:
            'Hostanteil: 32 − 26 = 6 Bit. 2<sup>6</sup> = 64 Adressen. Netzadresse und Broadcastadresse abziehen: 64 − 2 = <b>62</b>.',
          marks: [
            { t: '6 Bit für Hosts', p: 1 },
            { t: '64 Adressen im Netz', p: 1 },
            { t: 'Zwei Adressen abgezogen: 62', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l2',
          q: 'Gib die Broadcastadresse und die letzte nutzbare Hostadresse des Netzes an.',
          solution: 'Broadcastadresse: <b>192.168.40.63</b>. Letzte nutzbare Hostadresse: <b>192.168.40.62</b>.',
          marks: [
            { t: 'Broadcast 192.168.40.63', p: 1 },
            { t: 'Letzter Host 192.168.40.62', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l2',
          q: 'PC 7 erreicht weder den Server noch das Internet. Erkläre den Fehler in der Konfiguration und gib eine funktionierende IP-Adresse für PC 7 an.',
          solution:
            'Mit der Maske 255.255.255.192 beginnt alle 64 Adressen ein neues Netz. 192.168.40.75 liegt im Netz <b>192.168.40.64/26</b>, Server und Gateway liegen aber im Netz 192.168.40.0/26. PC 7 kann sein Gateway deshalb nicht erreichen. Lösung: eine freie Adresse aus dem richtigen Netz, zum Beispiel <b>192.168.40.20</b>.',
          marks: [
            { t: 'PC 7 liegt in einem anderen Netz (192.168.40.64/26)', p: 2 },
            { t: 'Folge: Das Gateway ist nicht erreichbar, weil es nicht im selben Netz liegt', p: 1 },
            { t: 'Freie Adresse von .2 bis .62 (nicht .10 oder .11)', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l7',
          q: 'Nenne zwei Konsolenbefehle für die Fehlersuche im Netzwerk und erkläre, was du mit ihnen prüfst.',
          solution:
            '<code>ipconfig /all</code> (Linux: <code>ip a</code>) zeigt die eigene IP-Konfiguration. <code>ping</code> prüft, ob ein Gerät erreichbar ist. Auch richtig: <code>tracert</code> zeigt den Weg zum Ziel, <code>nslookup</code> prüft die Namensauflösung (DNS).',
          marks: [
            { t: 'Passender Befehl', p: 1, n: 2 },
            { t: 'Zweck richtig erklärt', p: 1, n: 2 },
          ],
        },
        {
          lesson: 'fk04:l2',
          q: 'Ein anderer PC soll seine Adresse automatisch bekommen und zeigt 169.254.12.7 an. Erkläre, was das bedeutet, und nenne eine mögliche Ursache.',
          solution:
            'Der PC hat sich selbst eine Adresse gegeben (APIPA), weil er <b>keinen DHCP-Server erreicht</b> hat. Mögliche Ursachen: Netzwerkkabel nicht eingesteckt, DHCP-Dienst ausgefallen, keine freie Adresse mehr im DHCP-Bereich.',
          marks: [
            { t: 'Kein DHCP-Server erreicht, Adresse selbst vergeben', p: 1 },
            { t: 'Mögliche Ursache', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l14',
          q: 'Das Büro will seine Geräte in einer Datenbank verwalten. Ein Mitarbeiter kann mehrere Geräte haben. Jedes Gerät gehört zu höchstens einem Mitarbeiter. Gib die Kardinalität an und entwirf die beiden Tabellen mit mindestens zwei weiteren Attributen, Primärschlüsseln und Fremdschlüssel.',
          solution: `<p>Kardinalität: Mitarbeiter <b>1 : n</b> Gerät. Der Fremdschlüssel steht auf der n-Seite.</p>
<p>Mitarbeiter (<b>MitarbeiterNr</b> [PK], Vorname, Nachname)<br>Gerät (<b>GeraeteNr</b> [PK], Bezeichnung, Seriennummer, <b>MitarbeiterNr</b> [FK])</p>`,
          marks: [
            { t: 'Kardinalität 1 : n', p: 1 },
            { t: 'Primärschlüssel in beiden Tabellen', p: 1 },
            { t: 'Fremdschlüssel MitarbeiterNr in der Tabelle Gerät', p: 2 },
            { t: 'Mindestens zwei sinnvolle weitere Attribute', p: 1 },
          ],
        },
        {
          lesson: 'fk04:l11',
          q: `Führe einen Schreibtischtest durch und gib die Ausgabe an.<pre>summe ← 0
FÜR i ← 1 BIS 5
  WENN i MOD 2 = 1 DANN
    summe ← summe + i * 2
  SONST
    summe ← summe − 1
AUSGABE summe</pre>`,
          num: { answer: 16, unit: '' },
          solution: `<p>MOD liefert den Rest. Bei ungeradem i ist der Rest 1.</p>
<div class="scroll"><table class="t"><thead><tr><th>i</th><th>i MOD 2</th><th>summe</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>2</td></tr><tr><td>2</td><td>0</td><td>1</td></tr><tr><td>3</td><td>1</td><td>7</td></tr><tr><td>4</td><td>0</td><td>6</td></tr><tr><td>5</td><td>1</td><td><b>16</b></td></tr></tbody></table></div>`,
          marks: [{ t: 'Durchlauf mit richtigem Wert von summe', p: 1, n: 5 }],
        },
      ],
    },
    {
      title: 'Sicherheit, Qualität und Übergabe',
      intro:
        '<p>Die Arbeitsplätze stehen. Vor der Übergabe kümmerst du dich um Informationssicherheit, Tests und Abnahme. Im Server werden vier Festplatten mit je 4 TB als RAID 5 eingerichtet.</p>',
      parts: [
        {
          lesson: 'fk06:l1',
          q: 'Nenne die drei Schutzziele der Informationssicherheit und zu jedem eine passende Maßnahme im Planungsbüro.',
          solution:
            '<b>Vertraulichkeit:</b> Festplatten verschlüsseln, Zugriffsrechte vergeben. <b>Integrität:</b> Prüfsummen (Hashwerte) oder digitale Signaturen, Schreibrechte beschränken. <b>Verfügbarkeit:</b> Datensicherung, RAID, USV.',
          marks: [
            { t: 'Schutzziel genannt', p: 1, n: 3 },
            { t: 'Dazu passende Maßnahme', p: 1, n: 3 },
          ],
        },
        {
          lesson: 'fk06:l8',
          q: 'Berechne die nutzbare Speicherkapazität des RAID-Verbunds in TB.',
          num: { answer: 12, unit: 'TB' },
          solution:
            'RAID 5: (n − 1) × Größe = (4 − 1) × 4 TB = <b>12 TB</b>. Eine Festplattengröße geht für die Parität weg.',
          marks: [
            { t: 'Rechenweg (4 − 1) × 4 TB', p: 1 },
            { t: 'Ergebnis 12 TB', p: 1 },
          ],
        },
        {
          lesson: 'fk06:l8',
          q: 'Der Kunde meint: „Mit RAID brauchen wir keine Datensicherung.“ Widerlege die Aussage und erkläre ihm die 3-2-1-Regel.',
          solution:
            'RAID schützt nur vor dem Ausfall einer Festplatte. Gelöschte, überschriebene oder von Schadsoftware verschlüsselte Dateien sind sofort auf dem ganzen Verbund betroffen. <b>3-2-1-Regel:</b> drei Kopien der Daten, auf zwei verschiedenen Medien, davon eine an einem anderen Ort.',
          marks: [
            { t: 'RAID schützt nicht vor Löschen, Schadsoftware oder Brand', p: 1 },
            { t: 'Drei Kopien', p: 1 },
            { t: 'Zwei verschiedene Medien', p: 1 },
            { t: 'Eine Kopie außer Haus', p: 1 },
          ],
        },
        {
          lesson: 'fk05:l7',
          q: 'Du erstellst ein Testprotokoll für die Arbeitsplätze. Nenne vier Angaben, die hineingehören.',
          solution:
            'Zum Beispiel: Auftrag oder Arbeitsplatz, Prüfer, Datum, geprüfter Punkt, Vorgehen, erwartetes Ergebnis, tatsächliches Ergebnis, Status (bestanden oder nicht), Mängel, Unterschrift.',
          marks: [{ t: 'Passende Angabe', p: 1, n: 4 }],
        },
        {
          lesson: 'fk05:l6',
          q: 'Beim Test fehlten an mehreren Plätzen die Druckertreiber. Beschreibe zu jeder Phase des PDCA-Zyklus einen Schritt, mit dem dein Team diesen Fehler künftig verhindert.',
          solution:
            '<b>Plan:</b> Ursache ermitteln und eine Checkliste oder ein ergänztes Image planen. <b>Do:</b> Die Checkliste beim nächsten Auftrag ausprobieren. <b>Check:</b> Zählen, wie oft Treiber noch fehlen, und mit dem Ziel vergleichen. <b>Act:</b> Die Checkliste verbindlich machen oder verbessern.',
          marks: [{ t: 'Phase mit passendem Schritt', p: 1, n: 4 }],
        },
        {
          lesson: 'fk07:l9',
          q: 'Bei der Abnahme fällt ein kleiner Kratzer am Gehäuse eines Monitors auf. Alles funktioniert. Beurteile, ob der Kunde die Abnahme verweigern darf, und beschreibe, wie ihr mit dem Mangel umgeht.',
          solution:
            'Nein. Ein Kratzer ist ein <b>unwesentlicher Mangel</b>, deswegen darf die Abnahme nicht verweigert werden. Der Mangel wird im <b>Abnahmeprotokoll</b> mit Vorbehalt festgehalten, und es wird eine <b>Frist</b> für Austausch oder Nachbesserung vereinbart.',
          marks: [
            { t: 'Keine Verweigerung, weil der Mangel unwesentlich ist', p: 1 },
            { t: 'Mangel im Abnahmeprotokoll festhalten', p: 1 },
            { t: 'Frist zur Beseitigung vereinbaren', p: 1 },
          ],
        },
        {
          lesson: 'fk07:l3',
          q: 'Erkläre den Unterschied zwischen einem Werkvertrag und einem Dienstvertrag.',
          solution:
            '<b>Werkvertrag:</b> Geschuldet ist ein Erfolg, zum Beispiel ein funktionierendes Netzwerk. Es gibt eine Abnahme. <b>Dienstvertrag:</b> Geschuldet ist nur die Tätigkeit, zum Beispiel eine Schulung oder Hotline.',
          marks: [
            { t: 'Werkvertrag: Erfolg geschuldet', p: 1 },
            { t: 'Dienstvertrag: Tätigkeit geschuldet', p: 1 },
          ],
        },
      ],
    },
  ],
};
