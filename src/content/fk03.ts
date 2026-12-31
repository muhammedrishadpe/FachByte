// Fragenkomplex 03: Beurteilen marktgängiger IT-Systeme und kundenspezifischer Lösungen
// Quelle der Themen: IHK-Prüfungskatalog AP1 (AO 2020), Fragenkomplex 03, LF 2 und LF 3.
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk03: FkContent = {
  id: 'fk03',
  nr: '03',
  tks: {
    1: 'Marktgängige IT-Systeme kennen und beurteilen',
    2: 'Typische IT-Systeme und Einsatzbereiche',
    3: 'Leistungsfähigkeit und Energieeffizienz',
    4: 'Wirtschaftlichkeit von IT-Systemen',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Kriterien für die Auswahl von IT-Systemen',
      min: 20,
      goal: 'Du kannst ein IT-System nach funktionalen, ökonomischen und ökologischen Kriterien bewerten und Ergonomie sowie Barrierefreiheit einbeziehen.',
      sum: [
        'Begründe jede Auswahl mit Kriterium und Kundenbezug.',
        'Funktional: kann es die Aufgabe? Ökonomisch: Kosten über die Nutzungsdauer (TCO). Ökologisch: Energie, Herstellung, Recycling.',
        'Ergonomie: ArbStättV Anhang 6 und DIN EN ISO 9241, z. B. höhenverstellbarer, entspiegelter Monitor.',
        'Barrierefreiheit: BFSG, BITV 2.0, WCAG; Hilfen wie Screenreader, Braillezeile, Bildschirmlupe.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, warum der billigste Drucker nicht unbedingt die günstigste Wahl ist.',
        a: 'Beim Drucker zählen nicht nur die einmaligen Kosten, sondern auch die laufenden Kosten über die ganze Nutzungsdauer, vor allem Toner oder Tinte pro Seite. Rechnet man Kaufpreis plus Kosten pro Seite mal Seitenzahl (TCO), kann ein teurerer Drucker mit günstigem Verbrauchsmaterial insgesamt deutlich billiger sein.',
      },
      sections: [
        {
          h: 'Warum Kriterien?',
          body: `<p>In der Prüfung sollst du oft für einen Kunden ein Gerät auswählen und die Wahl <b>begründen</b>. Eine Begründung ist nur stark, wenn sie sich auf klare Kriterien stützt. Der Prüfungskatalog nennt drei Gruppen: <b>funktional</b>, <b>ökonomisch</b> und <b>ökologisch</b>.</p>
<table class="t"><thead><tr><th>Gruppe</th><th>Frage dahinter</th><th>Beispiele</th></tr></thead><tbody>
<tr><td>Funktional</td><td>Kann das Gerät die Aufgabe erfüllen?</td><td>Leistungsparameter (CPU, RAM, Speicher), Schnittstellen, Kompatibilität, Erweiterbarkeit, Ergonomie, Barrierefreiheit</td></tr>
<tr><td>Ökonomisch</td><td>Was kostet es über die ganze Zeit?</td><td>einmalige Kosten (Kauf, Einrichtung), laufende Kosten (Strom, Wartung, Lizenzen), Nutzungsdauer</td></tr>
<tr><td>Ökologisch</td><td>Wie stark belastet es die Umwelt?</td><td>Energieverbrauch, Recyclingfähigkeit, Reparierbarkeit, Umweltsiegel</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Eine gute Begründung nennt immer ein Kriterium <i>und</i> den Bezug zum Kunden. Nicht „16 GB RAM sind gut“, sondern „16 GB RAM reichen für die drei gleichzeitig genutzten Office-Programme und den Browser des Sachbearbeiters“.</div>`,
          check: {
            type: 'mc',
            q: 'Zu welcher Kriteriengruppe gehört der Energieverbrauch eines PCs im Betrieb?',
            options: [
              'Nur funktional',
              'Ökonomisch und ökologisch',
              'Nur ergonomisch',
              'Keiner, er ist für die Auswahl egal',
            ],
            answer: 1,
            explain:
              'Strom kostet Geld (ökonomisch, laufende Kosten) und verursacht CO₂-Ausstoß (ökologisch). Ein Kriterium kann also zu zwei Gruppen gehören.',
          },
        },
        {
          h: 'Einmalige und laufende Kosten',
          body: `<p><b>Einmalige Kosten</b> fallen nur am Anfang an: Kaufpreis, Lieferung, Installation, Einrichtung, Schulung.</p>
<p><b>Laufende Kosten</b> fallen während der ganzen Nutzungsdauer an: Strom, Wartung, Support, Verbrauchsmaterial (Toner, Papier), Abo-Lizenzen, Cloud-Gebühren.</p>
<p>Die Summe aus beiden über die gesamte Nutzungsdauer nennt man <b>Total Cost of Ownership (TCO)</b>, auf Deutsch Gesamtbetriebskosten.</p>
<div class="bsp"><b>Beispiel:</b> Drucker A kostet 150 €, Drucker B 400 €. A braucht aber Toner für 0,04 € pro Seite, B nur 0,01 €. Bei 20.000 Seiten in der Nutzungsdauer kostet A insgesamt 150 + 800 = 950 €, B nur 400 + 200 = 600 €. Der billigere Drucker ist also der teurere.</div>
<div class="fehler"><b>Typischer Fehler:</b> Nur den Kaufpreis vergleichen. In Prüfungsaufgaben steckt die Falle fast immer in den laufenden Kosten.</div>`,
          check: {
            type: 'mc',
            q: 'Was beschreibt der Begriff TCO?',
            options: [
              'Den Kaufpreis ohne Mehrwertsteuer',
              'Alle Kosten eines Systems über die gesamte Nutzungsdauer',
              'Die monatliche Leasingrate',
              'Die Kosten für den Transport',
            ],
            answer: 1,
            explain:
              'TCO (Total Cost of Ownership) umfasst einmalige und laufende Kosten über die ganze Nutzungsdauer.',
          },
        },
        {
          h: 'Ergonomie am Arbeitsplatz',
          body: `<p><b>Ergonomie</b> heißt: Die Technik passt sich dem Menschen an, nicht umgekehrt. Ziel ist gesundes und ermüdungsarmes Arbeiten. Rechtliche Grundlage in Deutschland ist die <b>Arbeitsstättenverordnung (ArbStättV)</b>, Anhang 6 regelt Bildschirmarbeitsplätze. Die Normenreihe <b>DIN EN ISO 9241</b> beschreibt Ergonomie von Hardware und Software.</p>
<ul><li><b>Monitor:</b> höhenverstellbar, neigbar, entspiegelt, flimmerfrei, ausreichend groß, oberer Bildrand etwa auf Augenhöhe</li>
<li><b>Tastatur und Maus:</b> getrennt vom Bildschirm, flach, rutschfest, passend zur Hand</li>
<li><b>Lautstärke:</b> leise Lüfter, keine störenden Geräusche</li>
<li><b>Software-Ergonomie:</b> verständlich, fehlertolerant, steuerbar, erwartungskonform (ISO 9241-110)</li></ul>
<div class="tipp"><b>Prüfungstipp:</b> Wenn nach „ergonomischen Kriterien für einen Monitor“ gefragt wird, nenne konkrete Eigenschaften (höhenverstellbar, entspiegelt), nicht nur „bequem“.</div>`,
          check: {
            type: 'multi',
            q: 'Welche Eigenschaften machen einen Monitor ergonomisch? (mehrere richtig)',
            options: [
              'höhenverstellbar',
              'entspiegelte Oberfläche',
              'besonders günstiger Preis',
              'flimmerfreie Darstellung',
            ],
            answer: [0, 1, 3],
            explain:
              'Höhenverstellung, entspiegelte Oberfläche und Flimmerfreiheit dienen der Gesundheit. Der Preis ist ein ökonomisches, kein ergonomisches Kriterium.',
          },
        },
        {
          h: 'Barrierefreiheit',
          body: `<p><b>Barrierefrei</b> ist ein IT-System, wenn Menschen mit Behinderungen es ohne fremde Hilfe nutzen können. Seit dem 28. Juni 2025 gilt in Deutschland das <b>Barrierefreiheitsstärkungsgesetz (BFSG)</b> für viele Produkte und digitale Dienste. Für Webseiten öffentlicher Stellen gilt die <b>BITV 2.0</b>, technisch orientiert an den <b>WCAG</b> (Web Content Accessibility Guidelines).</p>
<table class="t"><thead><tr><th>Einschränkung</th><th>Hilfe am Arbeitsplatz</th></tr></thead><tbody>
<tr><td>Sehbehinderung</td><td>größerer Monitor, Bildschirmlupe, hoher Kontrast, Screenreader, Braillezeile</td></tr>
<tr><td>Blindheit</td><td>Screenreader mit Sprachausgabe, Braillezeile, vollständige Tastaturbedienung</td></tr>
<tr><td>Hörbehinderung</td><td>Untertitel, visuelle Signale statt Töne, Headset mit Verstärkung</td></tr>
<tr><td>motorische Einschränkung</td><td>Spracheingabe, große oder spezielle Tastatur, Trackball, Kopf- oder Augensteuerung</td></tr></tbody></table>
<p>Einstellungen auf Webseiten und im Betriebssystem: Schriftgröße, Kontrastmodus, Bildschirmlupe, Bildschirmtastatur, Sprachsteuerung, Animationen reduzieren.</p>
<div class="bsp"><b>Beispiel aus dem Alltag:</b> Ein Formular zeigt Pflichtfelder nur mit roter Farbe an. Wer Rot und Grün nicht unterscheiden kann, sieht das nicht. Lösung: zusätzlich ein Sternchen und der Text „Pflichtfeld“.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Mitarbeiter ist blind. Welche Lösung hilft ihm am meisten am PC?',
            options: [
              'Ein größerer Monitor',
              'Screenreader mit Braillezeile',
              'Eine kabellose Maus',
              'Ein schnellerer Prozessor',
            ],
            answer: 1,
            explain:
              'Ein Screenreader liest Bildschirminhalte vor, eine Braillezeile zeigt sie in Blindenschrift. Ein größerer Monitor hilft nur bei Sehschwäche, nicht bei Blindheit.',
          },
        },
        {
          h: 'Ökologische Kriterien',
          body: `<ul><li><b>Energieverbrauch</b> im Betrieb und im Standby</li>
<li><b>Herstellung:</b> Rohstoffe, CO₂-Ausstoß, Arbeitsbedingungen</li>
<li><b>Nutzungsdauer und Reparierbarkeit:</b> austauschbarer Akku, Ersatzteile, Updates über viele Jahre</li>
<li><b>Recyclingfähigkeit:</b> sortenreine Materialien, Rücknahme durch den Hersteller (in Deutschland regelt das Elektro- und Elektronikgerätegesetz, ElektroG, die Rücknahme)</li>
<li><b>Verpackung</b> und Transportwege</li></ul>
<p>Umweltsiegel helfen beim Vergleich. Sie stehen ausführlich in der Lektion zu Energie und Leistung.</p>
<div class="merke"><b>Merke:</b> Das am längsten genutzte Gerät ist oft das umweltfreundlichste, weil der größte Teil der Umweltbelastung bei der Herstellung entsteht.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Maßnahme verbessert die Ökobilanz eines Notebooks am stärksten?',
            options: [
              'Jedes Jahr ein neues Modell kaufen',
              'Das Gerät länger nutzen und reparieren',
              'Den Bildschirmschoner abschalten',
              'Eine schwarze Tastatur wählen',
            ],
            answer: 1,
            explain:
              'Bei Notebooks entsteht ein großer Teil der Umweltbelastung in der Herstellung. Längere Nutzung verteilt diese Last auf mehr Jahre.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Hardware: PC-Komponenten und Netzwerkgeräte',
      min: 55,
      goal: 'Du kennst die Komponenten eines PCs und die wichtigsten Netzwerkgeräte, ihre Kenngrößen und weißt, worauf es bei der Auswahl ankommt.',
      sum: [
        'CPU: Kerne, Threads, Takt, Cache, TDP; GHz nur innerhalb einer Architektur vergleichbar.',
        'RAM ist flüchtig; DDR4 und DDR5 sind nicht kompatibel.',
        'SSD: schnell, leise, stoßfest. HDD: günstig pro TB für große Datenmengen.',
        'Netzteil: Leistung plus Reserve, Wirkungsgrad (80 PLUS). Integrierte Grafik reicht fürs Büro.',
        'Switch: Schicht 2, MAC, im Netz. Router: Schicht 3, IP, zwischen Netzen. Access Point: WLAN ins LAN.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Switch und Router so, dass ihn ein Laie versteht.',
        a: 'Ein Switch verbindet Geräte innerhalb eines Netzes, zum Beispiel alle PCs in einem Büro, und schickt Daten gezielt an das richtige Gerät anhand der MAC-Adresse. Ein Router verbindet verschiedene Netze miteinander, zum Beispiel das Büronetz mit dem Internet, und entscheidet anhand der IP-Adresse, wohin ein Paket weitergeleitet wird.',
      },
      sections: [
        {
          h: 'Prozessor (CPU)',
          body: `<p>Die <b>CPU</b> (Central Processing Unit) führt die Befehle der Programme aus. Wichtige Kenngrößen:</p>
<table class="t"><thead><tr><th>Kenngröße</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Kerne</td><td>Anzahl unabhängiger Recheneinheiten. Mehr Kerne helfen bei vielen gleichzeitigen Aufgaben.</td></tr>
<tr><td>Threads</td><td>Durch Hyper-Threading (Intel) oder SMT (AMD) bearbeitet ein Kern zwei Befehlsströme. 8 Kerne können so 16 Threads haben.</td></tr>
<tr><td>Taktfrequenz</td><td>Arbeitstakt in GHz. Höher ist schneller, aber nur innerhalb derselben Architektur vergleichbar.</td></tr>
<tr><td>Cache (L1, L2, L3)</td><td>sehr schneller Zwischenspeicher direkt in der CPU</td></tr>
<tr><td>TDP</td><td>Thermal Design Power in Watt: wie viel Wärme die Kühlung abführen muss, ein Hinweis auf den Stromverbrauch</td></tr>
<tr><td>Architektur</td><td>x86-64 (Intel, AMD) oder ARM (z. B. Apple M-Chips, Smartphones)</td></tr>
<tr><td>Sockel</td><td>muss zum Mainboard passen</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> „Mehr GHz ist immer schneller.“ Eine moderne CPU mit 3,5 GHz kann deutlich schneller sein als eine alte mit 4,0 GHz, weil sie pro Takt mehr Arbeit erledigt.</div>
<p><b>Was heißt das für die Auswahl?</b></p>
<table class="t"><thead><tr><th>Arbeitsplatz</th><th>Wichtig bei der CPU</th></tr></thead><tbody>
<tr><td>Büro (Office, Browser)</td><td>4 bis 6 Kerne reichen, niedrige TDP: leise und sparsam</td></tr>
<tr><td>Softwareentwicklung, virtuelle Maschinen</td><td>viele Kerne, Virtualisierung wird unterstützt</td></tr>
<tr><td>CAD, einzelne schwere Programme</td><td>hohe Leistung pro Kern</td></tr>
<tr><td>Notebook unterwegs</td><td>niedrige TDP für lange Akkulaufzeit</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Eine CPU hat 6 Kerne und SMT. Wie viele Threads kann sie gleichzeitig bearbeiten?',
            options: ['3', '6', '12', '24'],
            answer: 2,
            explain: 'Mit SMT (bzw. Hyper-Threading) bearbeitet jeder Kern zwei Threads: 6 × 2 = 12.',
          },
        },
        {
          h: 'Mainboard und Arbeitsspeicher',
          body: `<p>Das <b>Mainboard</b> (Hauptplatine, englisch auch Motherboard) verbindet alle Komponenten. Darauf sitzen der CPU-Sockel, der <b>Chipsatz</b>, die RAM-Steckplätze, PCIe-Steckplätze für Erweiterungskarten, M.2-Steckplätze für SSDs und die Anschlüsse nach außen. Gängige <b>Formfaktoren</b> sind ATX (groß), Micro-ATX und Mini-ITX (klein).</p>
<p>Der <b>Arbeitsspeicher (RAM)</b> hält die Programme und Daten, mit denen gerade gearbeitet wird. Er ist <b>flüchtig</b>: Ohne Strom ist der Inhalt weg.</p>
<ul><li><b>Typ:</b> DDR4 oder DDR5. Die Typen sind nicht untereinander steckbar.</li>
<li><b>Kapazität:</b> 8 GB für einfache Büroarbeit knapp, 16 GB üblich, 32 GB und mehr für Entwicklung, CAD, Videoschnitt</li>
<li><b>Datenrate</b> in MT/s (z. B. DDR5-5600) und <b>Latenz</b> (CL)</li>
<li><b>Dual-Channel:</b> zwei gleiche Module sind schneller als eins</li>
<li><b>ECC-RAM</b> erkennt und korrigiert Speicherfehler, üblich in Servern</li></ul>
<div class="bsp"><b>Beispiel Aufrüsten:</b> Ein PC hat 8 GB RAM (1 Modul DDR4) und zwei Steckplätze. Er ist langsam, wenn viele Programme offen sind. Vor dem Kauf prüfst du: Ist ein Steckplatz frei? Welcher Typ passt (DDR4, nicht DDR5)? Wie viel RAM erlaubt das Mainboard? Lösung: ein zweites gleiches Modul mit 8 GB. Das ergibt 16 GB und Dual-Channel.</div>
<p><b>RAM oder SSD?</b> Der RAM ist der Schreibtisch: klein, schnell, wird jeden Abend leer. Die SSD ist der Schrank: groß, langsamer, behält alles.</p>`,
          check: {
            type: 'mc',
            q: 'Was bedeutet „RAM ist flüchtig“?',
            options: [
              'Er ist besonders schnell',
              'Sein Inhalt geht ohne Stromversorgung verloren',
              'Er kann leicht ausgebaut werden',
              'Er speichert nur Bilder',
            ],
            answer: 1,
            explain:
              'Flüchtiger Speicher braucht dauerhaft Strom, um Daten zu halten. Deshalb speichert man Dateien auf SSD oder HDD.',
          },
        },
        {
          h: 'Datenspeicher: HDD und SSD',
          body: `<table class="t"><thead><tr><th></th><th>HDD</th><th>SATA-SSD</th><th>NVMe-SSD (M.2)</th></tr></thead><tbody>
<tr><td>Technik</td><td>magnetische, rotierende Scheiben</td><td>Flash-Speicher</td><td>Flash-Speicher am PCIe-Bus</td></tr>
<tr><td>Lesen (ca.)</td><td>150–250 MB/s</td><td>bis ca. 550 MB/s</td><td>PCIe 4.0 bis ca. 7.000 MB/s</td></tr>
<tr><td>Zugriffszeit</td><td>mehrere ms</td><td>unter 0,1 ms</td><td>unter 0,1 ms</td></tr>
<tr><td>Preis pro TB</td><td>niedrig</td><td>mittel</td><td>mittel</td></tr>
<tr><td>Stoßempfindlich</td><td>ja (Mechanik)</td><td>nein</td><td>nein</td></tr>
<tr><td>Einsatz</td><td>große Datenmengen, Backup, NAS</td><td>ältere PCs, Aufrüstung</td><td>Systemlaufwerk in neuen PCs</td></tr></tbody></table>
<p>Kenngrößen: Kapazität, Lese- und Schreibrate, <b>IOPS</b> (Ein-/Ausgabe-Operationen pro Sekunde), bei SSDs die Haltbarkeit in <b>TBW</b> (Terabytes Written). Bei HDDs zählt auch die Drehzahl (5.400 oder 7.200 U/min).</p>
<div class="tipp"><b>Prüfungstipp:</b> Für einen Büro-PC begründest du eine SSD mit kurzen Start- und Ladezeiten, Geräuschlosigkeit und Stoßunempfindlichkeit.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Kunde will 20 TB Videoarchiv günstig speichern. Was empfiehlst du?',
            options: ['NVMe-SSDs', 'HDDs, z. B. in einem NAS', 'Mehr RAM', 'USB-Sticks'],
            answer: 1,
            explain:
              'Für große Datenmengen, die nicht ständig schnell gelesen werden müssen, sind HDDs pro Terabyte deutlich günstiger.',
          },
        },
        {
          h: 'Netzteil und Grafikkarte',
          body: `<p>Das <b>Netzteil</b> wandelt 230 V Wechselspannung in die Gleichspannungen für den PC um (12 V, 5 V, 3,3 V). Wichtig sind:</p>
<ul><li><b>Leistung</b> in Watt: Summe aller Komponenten plus Reserve (etwa 20–30 %)</li>
<li><b>Wirkungsgrad:</b> Ein Teil der Energie wird zu Wärme. Das Siegel <b>80 PLUS</b> (Bronze, Silber, Gold, Platinum, Titanium) zeigt die Effizienz.</li>
<li>Anschlüsse und Formfaktor, leiser Lüfter</li></ul>
<p>Die <b>Grafikkarte (GPU)</b> berechnet die Bildausgabe. <b>Integrierte</b> Grafik (in der CPU) reicht für Büroarbeit. Eine <b>dedizierte</b> Grafikkarte mit eigenem Grafikspeicher (VRAM) braucht man für CAD, Videoschnitt, Spiele und KI-Anwendungen. Kenngrößen: VRAM in GB, Recheneinheiten, Anschlüsse (HDMI, DisplayPort), Stromverbrauch.</p>
<div class="bsp"><b>Beispiel Netzteil auswählen:</b> CPU 125 W, Grafikkarte 220 W, Mainboard, RAM, SSD und Lüfter zusammen 75 W. Summe: 420 W. Mit 25 % Reserve: 420 × 1,25 = 525 W. Du wählst die nächste Größe, zum Beispiel <b>550 W</b>.</div>`,
          check: {
            type: 'mc',
            q: 'Eine Sachbearbeiterin arbeitet nur mit Office und Browser. Braucht sie eine dedizierte Grafikkarte?',
            options: [
              'Ja, sonst startet Office nicht',
              'Nein, integrierte Grafik reicht und spart Strom und Geld',
              'Ja, für zwei Monitore braucht man immer eine',
              'Nein, Grafikkarten gibt es nicht mehr',
            ],
            answer: 1,
            explain:
              'Für Büroarbeit reicht integrierte Grafik. Auch zwei Monitore sind damit meist möglich. Eine dedizierte Karte würde nur Kosten und Strom verursachen.',
          },
        },
        {
          h: 'Peripherie, Sensoren und Schnittstellen',
          body: `<p><b>Peripheriegeräte</b> werden an den PC angeschlossen:</p>
<ul><li><b>Eingabe:</b> Tastatur, Maus, Scanner, Mikrofon, Webcam</li>
<li><b>Ausgabe:</b> Monitor, Drucker, Lautsprecher</li>
<li><b>Ein- und Ausgabe:</b> Touchscreen, Headset, Multifunktionsgerät</li></ul>
<p><b>Sensoren</b> erfassen Messwerte: Temperatur, Helligkeit, Bewegung, Fingerabdruck, Beschleunigung. Sie stecken in Notebooks und Smartphones und in IoT-Geräten (Internet of Things).</p>
<p><b>Monitor-Kenngrößen:</b> Diagonale (Zoll), Auflösung (z. B. 1920 × 1080 Full HD, 2560 × 1440 WQHD, 3840 × 2160 UHD/4K), Panel (IPS, VA, TN, OLED), Bildwiederholrate (Hz), Reaktionszeit (ms).</p>
<table class="t"><thead><tr><th>Schnittstelle</th><th>max. Datenrate (brutto)</th></tr></thead><tbody>
<tr><td>USB 2.0</td><td>480 Mbit/s</td></tr>
<tr><td>USB 3.2 Gen 1 (früher USB 3.0)</td><td>5 Gbit/s</td></tr>
<tr><td>USB 3.2 Gen 2</td><td>10 Gbit/s</td></tr>
<tr><td>USB 3.2 Gen 2×2</td><td>20 Gbit/s</td></tr>
<tr><td>USB4 / Thunderbolt 4</td><td>40 Gbit/s</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Datenraten von Schnittstellen und Netzwerken werden in <b>Bit</b> pro Sekunde angegeben, Dateigrößen in <b>Byte</b>. Für Rechnungen musst du umrechnen: 1 Byte = 8 Bit.</div>
<p><b>Drucker auswählen:</b></p>
<table class="t"><thead><tr><th>Druckerart</th><th>So druckt er</th><th>Stärken</th><th>Schwächen</th></tr></thead><tbody>
<tr><td>Laserdrucker</td><td>Toner (Pulver) wird mit Hitze fixiert</td><td>schnell, wischfest, günstig bei vielen Textseiten</td><td>teurer im Kauf, schwächer bei Fotos</td></tr>
<tr><td>Tintenstrahldrucker</td><td>sprüht feine Tintentropfen</td><td>günstig im Kauf, gute Fotos</td><td>Tinte kann eintrocknen, Seite je nach Modell teuer</td></tr>
<tr><td>Thermodrucker</td><td>Hitze färbt Spezialpapier oder überträgt Farbe von einem Band</td><td>klein, leise, gut für Etiketten und Kassenbons</td><td>Spezialpapier, Schrift verblasst oft</td></tr>
<tr><td>Nadeldrucker</td><td>Nadeln schlagen auf ein Farbband</td><td>druckt Durchschläge</td><td>laut, langsam</td></tr></tbody></table>
<p>Kenngrößen: Seiten pro Minute, Auflösung in dpi, Kosten pro Seite, automatischer Duplexdruck (beidseitig), Anschluss (USB, LAN, WLAN).</p>
<p><b>Anschlüsse:</b> <b>HDMI</b> und <b>DisplayPort</b> übertragen Bild und Ton. <b>USB-C</b> ist nur die <i>Form</i> des Steckers. Je nach Gerät überträgt er Daten, Bild (DisplayPort über USB-C) und Strom (USB Power Delivery). So kann ein Notebook mit einem einzigen Kabel an der Dockingstation hängen.</p>
<div class="fehler"><b>Typischer Fehler:</b> „USB-C ist immer schnell.“ Der Stecker sagt nichts über die Geschwindigkeit. Es gibt USB-C-Anschlüsse, die nur USB 2.0 können. Immer ins Datenblatt sehen.</div>`,
          check: {
            type: 'mc',
            q: 'Welches Gerät ist ein reines Eingabegerät?',
            options: ['Drucker', 'Scanner', 'Lautsprecher', 'Touchscreen'],
            answer: 1,
            explain:
              'Ein Scanner liefert nur Daten an den PC. Ein Touchscreen ist Ein- und Ausgabe, Drucker und Lautsprecher sind Ausgabe.',
          },
        },
        {
          h: 'Die wichtigsten Netzwerkgeräte',
          body: `<table class="t"><thead><tr><th>Gerät</th><th>OSI-Schicht</th><th>Aufgabe</th></tr></thead><tbody>
<tr><td>Hub (veraltet)</td><td>1</td><td>sendet alles an alle Anschlüsse</td></tr>
<tr><td>Switch</td><td>2</td><td>verbindet Geräte in einem Netz und leitet Frames gezielt anhand der <b>MAC-Adresse</b> weiter (MAC-Tabelle)</td></tr>
<tr><td>Access Point</td><td>2</td><td>bindet WLAN-Geräte an das kabelgebundene Netz an</td></tr>
<tr><td>Router</td><td>3</td><td>verbindet <b>verschiedene Netze</b> und leitet Pakete anhand der <b>IP-Adresse</b> weiter (Routingtabelle)</td></tr>
<tr><td>Gateway</td><td>3 bis 7</td><td>Übergang zwischen Netzen, oft mit Übersetzung zwischen Protokollen. Im Alltag heißt der Router ins Internet „Standardgateway“.</td></tr></tbody></table>
<p>Die Schichtnummern beziehen sich auf das OSI-Modell, das du in Lektion 4 genau kennenlernst.</p>
<p>Ein <b>Layer-3-Switch</b> kann zusätzlich routen. Ein <b>WLAN-Router</b> für zu Hause vereint Router, Switch, Access Point, DHCP-Server und Firewall in einem Gerät.</p>
<div class="fehler"><b>Typischer Fehler:</b> Switch und Router verwechseln. Merksatz: Der Switch bleibt <i>im</i> Netz (MAC), der Router verbindet <i>zwischen</i> Netzen (IP).</div>
<p><b>Weitere Geräte:</b></p>
<ul><li><b>Modem:</b> wandelt das Signal der Leitung (DSL, Kabel) in Netzwerkdaten um. Oft ist es im Router eingebaut.</li>
<li><b>Firewall:</b> prüft den Datenverkehr nach Regeln und sperrt Unerlaubtes.</li>
<li><b>Repeater:</b> verstärkt ein Signal und vergrößert so die Reichweite, zum Beispiel im WLAN.</li>
<li><b>Managed Switch:</b> lässt sich einstellen, zum Beispiel für getrennte Netze (VLAN). Ein <b>Unmanaged Switch</b> arbeitet ohne Einstellungen.</li></ul>
<p><b>MAC-Adresse und IP-Adresse:</b> Die MAC-Adresse gehört fest zur Netzwerkkarte und hat 48 Bit, zum Beispiel <code>3C:52:82:1A:0B:7F</code>. Sie gilt nur im eigenen Netz. Die IP-Adresse hängt vom Netz ab, in dem das Gerät gerade ist. Vergleich: Die MAC-Adresse ist wie dein Name, die IP-Adresse wie deine Postanschrift.</p>`,
          check: {
            type: 'mc',
            q: 'Welches Gerät verbindet das Firmennetz mit dem Internet und arbeitet mit IP-Adressen?',
            options: ['Switch', 'Hub', 'Router', 'Access Point'],
            answer: 2,
            explain:
              'Der Router verbindet unterschiedliche Netze (Firmennetz und Internet) und entscheidet anhand der IP-Adresse (Schicht 3).',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 1,
      title: 'Software, Cloud, KI und virtuelle Desktops',
      min: 40,
      goal: 'Du kannst Softwarearten unterscheiden, Cloud-Modelle erklären und kennst KI-Software und virtuelle Desktops.',
      sum: [
        'Systemsoftware betreibt die Hardware, Standardsoftware ist für viele gleich, Branchensoftware (ERP, SCM, CRM) für bestimmte Prozesse.',
        'Compiler übersetzt vorher komplett, Interpreter zur Laufzeit Zeile für Zeile.',
        'IaaS, PaaS, SaaS, DaaS: je weiter rechts, desto mehr übernimmt der Anbieter.',
        'Cloud: skalierbar und flexibel, aber Abhängigkeit, Datenschutz (Serverstandort, AVV) prüfen.',
        'Virtuelle Desktops laufen auf dem Server, ein Thin Client zeigt sie nur an.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden den Unterschied zwischen SaaS und IaaS an einem Beispiel.',
        a: 'Bei SaaS mietet man eine fertige Anwendung, zum Beispiel ein Online-Office im Browser. Der Anbieter kümmert sich um Server, Updates und Betrieb. Bei IaaS mietet man nur die Infrastruktur, zum Beispiel einen virtuellen Server. Betriebssystem, Software und Updates muss man dann selbst installieren und pflegen.',
      },
      sections: [
        {
          h: 'Softwarearten',
          body: `<table class="t"><thead><tr><th>Art</th><th>Beschreibung</th><th>Beispiele</th></tr></thead><tbody>
<tr><td>Systemsoftware</td><td>betreibt die Hardware und stellt die Grundlage für Programme bereit</td><td>Betriebssystem, Treiber, Firmware</td></tr>
<tr><td>Standardsoftware</td><td>für viele Nutzer gleich, sofort einsetzbar</td><td>Office-Paket, Browser, Datenbank-Managementsystem (DBMS)</td></tr>
<tr><td>Branchensoftware</td><td>für die Prozesse bestimmter Branchen oder Unternehmensbereiche</td><td><b>ERP</b> (Enterprise Resource Planning: Einkauf, Lager, Produktion, Finanzen), <b>SCM</b> (Supply Chain Management: Lieferkette), <b>CRM</b> (Customer Relationship Management: Kundenbeziehungen)</td></tr>
<tr><td>Individualsoftware</td><td>eigens für einen Kunden entwickelt</td><td>spezielles Steuerprogramm einer Maschine</td></tr>
<tr><td>Entwicklungssysteme</td><td>Werkzeuge zum Programmieren</td><td>Editor, IDE, Compiler, Interpreter, Debugger, virtuelle Maschine</td></tr></tbody></table>
<p><b>Compiler:</b> übersetzt den ganzen Quelltext vor der Ausführung in Maschinencode. <b>Interpreter:</b> übersetzt und führt den Quelltext Zeile für Zeile zur Laufzeit aus. <b>Virtuelle Maschine</b> (z. B. Java VM): führt vorübersetzten Bytecode aus, dadurch läuft das Programm auf vielen Systemen. <b>Debugger:</b> hilft, Fehler zu finden (Haltepunkte, Variablen beobachten).</p>`,
          check: {
            type: 'mc',
            q: 'Welche Software verwaltet die Kundenbeziehungen eines Unternehmens?',
            options: ['ERP', 'CRM', 'SCM', 'DBMS'],
            answer: 1,
            explain:
              'CRM steht für Customer Relationship Management: Kundendaten, Kontakte, Angebote, Verkaufschancen.',
          },
        },
        {
          h: 'Cloud-Lösungen',
          body: `<p>Bei <b>Cloud Computing</b> mietet man IT-Leistungen über das Internet, statt sie selbst zu betreiben. Man unterscheidet die Servicemodelle danach, wie viel der Anbieter übernimmt:</p>
<table class="t"><thead><tr><th>Modell</th><th>Was du bekommst</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>IaaS (Infrastructure as a Service)</td><td>virtuelle Server, Speicher, Netz. Betriebssystem und Software verwaltest du selbst.</td><td>gemietete virtuelle Maschine</td></tr>
<tr><td>PaaS (Platform as a Service)</td><td>fertige Plattform zum Entwickeln und Betreiben eigener Anwendungen</td><td>Hosting-Plattform für Web-Apps</td></tr>
<tr><td>SaaS (Software as a Service)</td><td>fertige Anwendung im Browser, alles wird vom Anbieter betrieben</td><td>Online-Office, Webmail, CRM in der Cloud</td></tr>
<tr><td>DaaS (Desktop as a Service)</td><td>kompletter Arbeitsplatz-Desktop aus der Cloud</td><td>Cloud-PC</td></tr></tbody></table>
<p>Bereitstellungsmodelle: <b>Public Cloud</b> (für alle), <b>Private Cloud</b> (nur ein Unternehmen), <b>Hybrid Cloud</b> (Mischung).</p>
<ul><li><b>Vorteile:</b> schnell skalierbar, Bezahlung nach Nutzung (Pay-per-Use), keine eigene Hardware, Zugriff von überall</li>
<li><b>Nachteile:</b> abhängig von Internetverbindung und Anbieter (Vendor-Lock-in), laufende Kosten, Datenschutz: Serverstandort und DSGVO prüfen, Vertrag zur Auftragsverarbeitung (AVV) nötig</li></ul>
<p><b>Wer kümmert sich um was?</b></p>
<table class="t"><thead><tr><th>Aufgabe</th><th>eigener Server</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr></thead><tbody>
<tr><td>Gebäude, Strom, Hardware</td><td>du</td><td>Anbieter</td><td>Anbieter</td><td>Anbieter</td></tr>
<tr><td>Betriebssystem und Updates</td><td>du</td><td>du</td><td>Anbieter</td><td>Anbieter</td></tr>
<tr><td>Anwendung</td><td>du</td><td>du</td><td>du</td><td>Anbieter</td></tr>
<tr><td>eigene Daten und Benutzerrechte</td><td>du</td><td>du</td><td>du</td><td>du</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Für die eigenen Daten und Zugriffsrechte bist du in jedem Modell selbst verantwortlich.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Kunde will ein fertiges Buchhaltungsprogramm im Browser nutzen, ohne sich um Server oder Updates zu kümmern. Welches Modell ist das?',
            options: ['IaaS', 'PaaS', 'SaaS', 'Private Cloud ohne Anbieter'],
            answer: 2,
            explain: 'Bei SaaS betreibt der Anbieter alles. Der Kunde nutzt nur die fertige Anwendung.',
          },
        },
        {
          h: 'Virtuelle Desktops und KI-Software',
          body: `<p>Bei <b>virtuellen Desktops</b> läuft der Windows- oder Linux-Desktop nicht auf dem Gerät am Platz, sondern auf einem Server. Das Gerät zeigt ihn nur an, oft ein günstiger <b>Thin Client</b>.</p>
<ul><li><b>Lokal (VDI im eigenen Rechenzentrum):</b> volle Kontrolle, eigene Hardware nötig</li>
<li><b>Cloud (DaaS):</b> kein eigener Server, monatliche Kosten</li>
<li><b>Vorteile:</b> zentrale Verwaltung und Updates, Daten verlassen das Rechenzentrum nicht, schneller Austausch defekter Endgeräte</li>
<li><b>Nachteile:</b> ohne Netzwerk kein Arbeiten, Server muss leistungsstark sein</li></ul>
<p><b>KI-Software</b> sind Programme, die mit künstlicher Intelligenz arbeiten: Chat-Assistenten auf Basis großer Sprachmodelle, Übersetzung, Bild- und Spracherkennung, Code-Assistenten. Bei der Auswahl prüfst du:</p>
<ul><li>Datenschutz: Wohin gehen die Eingaben? Werden sie zum Training genutzt?</li><li>Zuverlässigkeit: KI kann falsche Antworten erzeugen („Halluzinationen“), Ergebnisse müssen geprüft werden.</li><li>Kosten und Lizenz, Betrieb lokal oder in der Cloud</li><li>Rechtliche Vorgaben, z. B. die EU-KI-Verordnung (AI Act)</li></ul>
<p>Der <b>AI Act</b> teilt KI nach Risiko ein:</p>
<table class="t"><thead><tr><th>Risiko</th><th>Folge</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>unannehmbar</td><td>verboten</td><td>Bewertung von Menschen nach ihrem Verhalten (Social Scoring)</td></tr>
<tr><td>hoch</td><td>strenge Pflichten, menschliche Aufsicht</td><td>KI wählt Bewerber aus</td></tr>
<tr><td>begrenzt</td><td>Transparenz: Nutzer müssen wissen, dass es KI ist</td><td>Chatbot im Support</td></tr>
<tr><td>minimal</td><td>keine besonderen Pflichten</td><td>Spamfilter</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Was ist ein Thin Client?',
            options: [
              'Ein besonders dünnes Notebook',
              'Ein einfaches Endgerät, das den Desktop von einem Server anzeigt',
              'Ein Server ohne Festplatte',
              'Ein Smartphone mit Tastatur',
            ],
            answer: 1,
            explain:
              'Ein Thin Client hat wenig eigene Rechenleistung. Programme laufen auf dem Server, der Thin Client zeigt nur Bild und Ton an und schickt Eingaben weiter.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 2,
      title: 'Kommunikation, Client-Server, Domäne und OSI-Modell',
      min: 52,
      goal: 'Du kennst typische IT-Systeme im Unternehmen, kannst Client-Server und Domäne erklären, die 7 OSI-Schichten nennen und Protokolle zuordnen.',
      sum: [
        'Kommunikationssysteme: Videokonferenz, Chat, VoIP; mobile Geräte werden per MDM verwaltet.',
        'Client-Server: zentrale Dienste und Verwaltung, aber Server als Single Point of Failure.',
        'Domäne: zentrale Benutzer- und Rechteverwaltung mit Active Directory und Gruppenrichtlinien.',
        'OSI: 7 Schichten, Merksatz „Alle deutschen Studenten trinken verschiedene Sorten Bier“ (7 nach 1).',
        'TCP zuverlässig, UDP schnell. Ports: HTTP 80, HTTPS 443, DNS 53, SSH 22.',
      ],
      feyn: {
        q: 'Erkläre, was beim Senden einer Webseite durch die OSI-Schichten passiert (Kapselung).',
        a: 'Der Browser erzeugt auf Schicht 7 eine HTTP-Anfrage. Auf dem Weg nach unten fügt jede Schicht eigene Steuerinformationen hinzu: Schicht 4 einen TCP-Header mit Ports, Schicht 3 einen IP-Header mit IP-Adressen, Schicht 2 einen Ethernet-Header mit MAC-Adressen und eine Prüfsumme. Schicht 1 überträgt alles als Bits. Beim Empfänger werden die Header in umgekehrter Reihenfolge wieder entfernt.',
      },
      sections: [
        {
          h: 'Kommunikationssysteme und mobile Geräte',
          body: `<p><b>Kommunikationssysteme</b> im Unternehmen: Videokonferenzsysteme, Chat, VoIP-Telefonie (Telefonieren über IP-Netze), soziale Medien für Marketing und interne Kommunikation.</p>
<p>Anforderungen an einen <b>Videokonferenz-Arbeitsplatz</b>: Webcam, Headset mit Mikrofon (Geräuschunterdrückung), stabile Internetverbindung mit ausreichend Upload, Datenschutz (Anbieter, Serverstandort, Verschlüsselung).</p>
<p><b>Mobile Geräte</b> (Smartphone, Tablet) werden im Unternehmen mit <b>Mobile Device Management (MDM)</b> verwaltet: Apps verteilen, Sicherheitsrichtlinien setzen, verlorene Geräte sperren oder löschen.</p>
<ul><li><b>BYOD</b> (Bring Your Own Device): Mitarbeitende nutzen private Geräte. Günstig, aber schwer abzusichern, private und dienstliche Daten müssen getrennt werden.</li>
<li><b>Firmengeräte:</b> mehr Kontrolle, höhere Kosten</li></ul>
<p><b>Welches System passt wofür?</b></p>
<table class="t"><thead><tr><th>System</th><th>Gut für</th><th>Achten auf</th></tr></thead><tbody>
<tr><td>E-Mail</td><td>Angebote, Dokumente, alles, was belegt sein soll</td><td>nicht für Eiliges, ohne Verschlüsselung keine sensiblen Daten</td></tr>
<tr><td>Chat</td><td>kurze, schnelle Absprachen im Team</td><td>wichtige Entscheidungen gehen leicht verloren</td></tr>
<tr><td>Videokonferenz</td><td>Besprechungen und Vorführungen über Entfernung</td><td>Bandbreite, Aufzeichnung nur mit Zustimmung</td></tr>
<tr><td>VoIP-Telefonie</td><td>direkter Kontakt mit Kunden</td><td>braucht Strom und Netz, Notruf bedenken</td></tr>
<tr><td>Social Media</td><td>Werbung, Bewerber finden, Fragen von Kunden beantworten</td><td>öffentlich, Datenschutz, Regeln für Mitarbeitende (Social-Media-Guideline)</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Ein Kunde schreibt seine Kundennummer und ein Problem öffentlich unter einen Beitrag. Du antwortest freundlich, bittest ihn aber, per privater Nachricht oder Telefon weiterzumachen. So bleiben seine Daten nicht öffentlich stehen.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Firmen-Smartphone wird gestohlen. Womit kann die IT es aus der Ferne löschen?',
            options: ['Mit einem Switch', 'Mit Mobile Device Management (MDM)', 'Mit dem BIOS', 'Mit einem Hub'],
            answer: 1,
            explain: 'MDM erlaubt die zentrale Verwaltung mobiler Geräte, inklusive Sperren und Fernlöschen.',
          },
        },
        {
          h: 'Client-Server und Peer-to-Peer',
          body: `<p>Im <b>Client-Server-Modell</b> stellt ein <b>Server</b> Dienste zentral bereit (z. B. Dateien, E-Mail, Datenbank, Webseiten). <b>Clients</b> fragen diese Dienste an. Der Server antwortet.</p>
<ul><li><b>Vorteile:</b> zentrale Verwaltung und Datensicherung, Rechtevergabe an einer Stelle, gut skalierbar</li>
<li><b>Nachteile:</b> Fällt der Server aus, ist der Dienst weg (Single Point of Failure). Server kosten Anschaffung und Betreuung.</li></ul>
<p>Im <b>Peer-to-Peer-Netz</b> sind alle Rechner gleichberechtigt und teilen Ressourcen direkt miteinander. Das ist für sehr kleine Netze einfach, wird aber ab wenigen Rechnern unübersichtlich und unsicher.</p>
<div class="bsp"><b>Beispiel:</b> Wenn du eine Webseite aufrufst, ist dein Browser der Client, der Webserver des Anbieters der Server.</div>
<table class="t"><thead><tr><th></th><th>Client-Server</th><th>Peer-to-Peer</th></tr></thead><tbody>
<tr><td>Rollen</td><td>Server bietet an, Client fragt an</td><td>alle sind gleichberechtigt</td></tr>
<tr><td>Benutzer und Rechte</td><td>zentral</td><td>an jedem Gerät einzeln</td></tr>
<tr><td>Datensicherung</td><td>an einer Stelle</td><td>jeder für sich</td></tr>
<tr><td>Kosten</td><td>höher (Server, Betreuung)</td><td>niedrig</td></tr>
<tr><td>Passt zu</td><td>Firmen ab etwa 10 Arbeitsplätzen</td><td>2 bis 5 Geräte, z. B. zu Hause</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Was ist ein Nachteil des Client-Server-Modells?',
            options: [
              'Keine zentrale Datensicherung möglich',
              'Der Server kann ein Single Point of Failure sein',
              'Rechte können nicht verwaltet werden',
              'Clients können nichts anfragen',
            ],
            answer: 1,
            explain:
              'Fällt der zentrale Server aus, können alle Clients den Dienst nicht mehr nutzen. Gegenmittel: Redundanz, z. B. ein zweiter Server.',
          },
        },
        {
          h: 'Einbindung in eine Domäne',
          body: `<p>Eine <b>Domäne</b> ist ein zentral verwaltetes Netzwerk von Benutzern, Gruppen und Computern. In Windows-Netzen übernimmt das <b>Active Directory</b> (AD) auf einem <b>Domänencontroller</b> diese Verwaltung.</p>
<ul><li>Benutzer melden sich mit <b>einem</b> Konto an jedem Rechner der Domäne an.</li>
<li>Passwortregeln, Software und Einstellungen werden zentral über <b>Gruppenrichtlinien</b> (GPO) verteilt.</li>
<li>Rechte auf Dateien und Drucker werden über Gruppen vergeben.</li></ul>
<p><b>Ablauf beim Einbinden eines PCs:</b></p>
<ol><li>PC ins Netz bringen, DNS-Server muss der Domänencontroller sein</li><li>In den Systemeinstellungen „Domäne beitreten“ wählen und Domänennamen eingeben</li><li>Mit einem berechtigten Konto bestätigen</li><li>Neustart, danach Anmeldung mit Domänenkonto</li></ol>
<div class="fehler"><b>Typischer Fehler:</b> Die Domäne im Netzwerk mit einer Internet-Domain wie beispiel.de verwechseln. Gemeint ist die zentrale Benutzerverwaltung.</div>`,
          check: {
            type: 'mc',
            q: 'Warum sollte ein Büro mit 30 PCs eine Domäne nutzen?',
            options: [
              'Damit jeder PC eigene Benutzerkonten hat',
              'Für zentrale Verwaltung von Benutzern, Rechten und Richtlinien',
              'Weil das Internet sonst nicht geht',
              'Damit kein Passwort nötig ist',
            ],
            answer: 1,
            explain:
              'Eine Domäne erlaubt zentrale Benutzer- und Rechteverwaltung. Bei 30 PCs wäre es sehr aufwendig und fehleranfällig, alles an jedem Gerät einzeln einzurichten.',
          },
        },
        {
          h: 'Das OSI-Modell',
          body: `<p>Das <b>OSI-Referenzmodell</b> teilt die Kommunikation im Netzwerk in <b>7 Schichten</b>. Jede Schicht hat eine feste Aufgabe und nutzt die Dienste der Schicht darunter. Beim Senden fügt jede Schicht ihre Steuerinformationen hinzu (<b>Kapselung</b>), beim Empfangen werden sie Schicht für Schicht wieder entfernt.</p>
<div class="widget" data-w="osi"></div>
<div class="merke"><b>Merksatz von oben (7) nach unten (1):</b> „<b>A</b>lle <b>D</b>eutschen <b>S</b>tudenten <b>T</b>rinken <b>V</b>erschiedene <b>S</b>orten <b>B</b>ier“ = Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung.</div>`,
          check: {
            type: 'mc',
            q: 'Auf welcher OSI-Schicht arbeitet ein Switch?',
            options: [
              'Schicht 1 (Bitübertragung)',
              'Schicht 2 (Sicherung)',
              'Schicht 3 (Vermittlung)',
              'Schicht 7 (Anwendung)',
            ],
            answer: 1,
            explain:
              'Ein Switch leitet Frames anhand von MAC-Adressen weiter. MAC-Adressen gehören zur Sicherungsschicht (Schicht 2).',
          },
        },
        {
          h: 'TCP/IP-Modell und wichtige Protokolle',
          body: `<p>Im Internet wird praktisch das <b>TCP/IP-Modell</b> mit 4 Schichten genutzt. Es lässt sich auf das OSI-Modell abbilden:</p>
<table class="t"><thead><tr><th>TCP/IP</th><th>OSI</th><th>Beispiele</th></tr></thead><tbody>
<tr><td>Anwendung</td><td>5, 6, 7</td><td>HTTP, HTTPS, DNS, DHCP, SMTP, IMAP, SSH, FTP</td></tr>
<tr><td>Transport</td><td>4</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>3</td><td>IP (IPv4, IPv6), ICMP (ping)</td></tr>
<tr><td>Netzzugang</td><td>1, 2</td><td>Ethernet, WLAN</td></tr></tbody></table>
<p><b>TCP</b> ist verbindungsorientiert und zuverlässig: Verbindungsaufbau mit Drei-Wege-Handshake, Bestätigungen, verlorene Daten werden neu gesendet. Gut für Webseiten, E-Mail, Dateien.<br><b>UDP</b> ist verbindungslos und schnell, ohne Bestätigung. Gut für Videotelefonie, Streaming, DNS-Anfragen.</p>
<table class="t"><thead><tr><th>Protokoll</th><th>Port</th><th>Aufgabe</th></tr></thead><tbody>
<tr><td>HTTP / HTTPS</td><td>80 / 443</td><td>Webseiten (HTTPS verschlüsselt mit TLS)</td></tr>
<tr><td>DNS</td><td>53</td><td>übersetzt Namen in IP-Adressen</td></tr>
<tr><td>DHCP</td><td>67 / 68</td><td>vergibt IP-Adressen automatisch</td></tr>
<tr><td>SSH</td><td>22</td><td>verschlüsselter Fernzugriff</td></tr>
<tr><td>SMTP</td><td>25 (587)</td><td>E-Mail senden</td></tr>
<tr><td>IMAP / POP3</td><td>143 / 110</td><td>E-Mail abrufen</td></tr>
<tr><td>FTP</td><td>20 / 21</td><td>Dateiübertragung (unverschlüsselt)</td></tr>
<tr><td>RDP</td><td>3389</td><td>Remotedesktop (Windows)</td></tr></tbody></table>
<p><b>So arbeitet DNS:</b> Du gibst <code>www.beispiel.de</code> ein.</p>
<ol><li>Der PC schaut im eigenen Zwischenspeicher (Cache) nach.</li><li>Kennt er die Adresse nicht, fragt er seinen DNS-Server.</li><li>Kennt auch dieser sie nicht, fragt er weitere DNS-Server im Internet.</li><li>Der PC bekommt die IP-Adresse und baut die Verbindung dorthin auf.</li></ol>
<p><b>Ethernet, IP und TCP arbeiten zusammen:</b> Ethernet bringt die Daten zum nächsten Gerät im eigenen Netz (MAC-Adresse). IP bringt sie bis zum Zielnetz und Zielgerät (IP-Adresse). TCP bringt sie zum richtigen Programm (Port) und prüft, ob alles angekommen ist.</p>
<table class="t"><thead><tr><th>unverschlüsselt</th><th>verschlüsselt</th></tr></thead><tbody>
<tr><td>HTTP (80)</td><td>HTTPS (443)</td></tr>
<tr><td>IMAP (143)</td><td>IMAPS (993)</td></tr>
<tr><td>POP3 (110)</td><td>POP3S (995)</td></tr>
<tr><td>FTP (21)</td><td>SFTP (22, über SSH)</td></tr>
<tr><td>Telnet (23)</td><td>SSH (22)</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Für eine Videokonferenz ist geringe Verzögerung wichtiger als jedes einzelne Datenpaket. Welches Transportprotokoll passt?',
            options: ['TCP', 'UDP', 'SMTP', 'FTP'],
            answer: 1,
            explain:
              'UDP verzichtet auf Bestätigungen und erneutes Senden. Ein verlorenes Bildpaket stört weniger als eine Verzögerung.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 3,
      title: 'BIOS, UEFI, Partitionen und Dateisysteme',
      min: 30,
      goal: 'Du kennst den Unterschied zwischen BIOS und UEFI, MBR und GPT und kannst ein passendes Dateisystem auswählen.',
      sum: [
        'UEFI ersetzt das BIOS: GPT-Boot über 2 TiB, Secure Boot, schneller Start.',
        'MBR: max. 2 TiB und 4 primäre Partitionen. GPT: sehr groß, viele Partitionen.',
        'Erst partitionieren, dann formatieren.',
        'FAT32: max. 4 GB pro Datei. exFAT für Wechseldatenträger, NTFS für Windows, APFS für Apple, ext4 für Linux.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, warum er eine 6-GB-Datei nicht auf seinen USB-Stick kopieren kann.',
        a: 'Der USB-Stick ist wahrscheinlich mit FAT32 formatiert. FAT32 erlaubt nur Dateien bis 4 GB, egal wie viel Platz frei ist. Lösung: Daten vom Stick sichern und ihn mit exFAT neu formatieren. exFAT erlaubt große Dateien und funktioniert unter Windows und macOS.',
      },
      sections: [
        {
          h: 'BIOS und UEFI',
          body: `<p>Beim Einschalten startet zuerst die <b>Firmware</b> auf dem Mainboard. Sie prüft die Hardware und startet dann das Betriebssystem.</p>
<table class="t"><thead><tr><th></th><th>BIOS (alt)</th><th>UEFI (heute)</th></tr></thead><tbody>
<tr><td>Bedienung</td><td>Text, nur Tastatur</td><td>oft grafisch, mit Maus</td></tr>
<tr><td>Partitionstabelle zum Starten</td><td>MBR</td><td>GPT</td></tr>
<tr><td>Bootlaufwerk</td><td>bis 2 TiB</td><td>sehr groß (weit über 2 TiB)</td></tr>
<tr><td>Secure Boot</td><td>nein</td><td>ja: startet nur signierte Bootloader</td></tr>
<tr><td>Startzeit</td><td>langsamer</td><td>schneller</td></tr></tbody></table>
<p><b>Typische Einstellungen im UEFI:</b> Bootreihenfolge, Secure Boot, TPM (Sicherheitschip, z. B. für Windows 11 und BitLocker nötig), Virtualisierung (Intel VT-x, AMD-V) für virtuelle Maschinen, RAM-Profile (XMP/EXPO), Lüftersteuerung, Firmware-Passwort.</p>
<p>Der <b>CSM</b> (Compatibility Support Module) lässt UEFI wie ein altes BIOS starten. Für Secure Boot muss er aus sein.</p>
<p><b>Was passiert beim Einschalten?</b></p>
<ol><li>Das Netzteil versorgt das Mainboard mit Strom.</li><li>Die Firmware (UEFI) startet und prüft die Hardware. Dieser Selbsttest heißt <b>POST</b> (Power-On Self-Test). Bei Fehlern piept der PC oder zeigt einen Code.</li><li>Die Firmware sucht nach der <b>Bootreihenfolge</b> ein startfähiges Laufwerk.</li><li>Der <b>Bootloader</b> wird geladen. Secure Boot prüft seine Signatur.</li><li>Der Bootloader startet das Betriebssystem.</li></ol>
<div class="bsp"><b>Beispiel:</b> Ein PC soll Windows vom USB-Stick installieren, startet aber immer das alte System. Lösung: Im UEFI den USB-Stick in der Bootreihenfolge nach oben setzen.</div>`,
          check: {
            type: 'mc',
            q: 'Was bewirkt Secure Boot?',
            options: [
              'Es verschlüsselt die Festplatte',
              'Es startet nur Bootloader mit gültiger Signatur',
              'Es macht den PC schneller',
              'Es ersetzt den Virenscanner',
            ],
            answer: 1,
            explain:
              'Secure Boot prüft die digitale Signatur des Bootloaders. So kann sich keine Schadsoftware vor dem Betriebssystem einnisten.',
          },
        },
        {
          h: 'Partitionierung: MBR und GPT',
          body: `<p><b>Partitionieren</b> heißt, einen Datenträger in getrennte Bereiche aufzuteilen. <b>Formatieren</b> heißt, in einer Partition ein Dateisystem anzulegen.</p>
<table class="t"><thead><tr><th></th><th>MBR (Master Boot Record)</th><th>GPT (GUID Partition Table)</th></tr></thead><tbody>
<tr><td>max. Datenträgergröße</td><td>2 TiB</td><td>praktisch unbegrenzt</td></tr>
<tr><td>Partitionen</td><td>4 primäre (oder 3 + erweiterte)</td><td>bis 128 unter Windows</td></tr>
<tr><td>Ausfallsicherheit</td><td>eine Kopie</td><td>Sicherungskopie am Ende des Datenträgers</td></tr>
<tr><td>Starten mit</td><td>BIOS</td><td>UEFI</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Erst partitionieren, dann formatieren. Beim Formatieren werden vorhandene Daten in der Partition unbrauchbar.</div>`,
          check: {
            type: 'mc',
            q: 'Eine neue 4-TB-Festplatte soll komplett als Systemlaufwerk genutzt werden. Was brauchst du?',
            options: ['MBR und BIOS', 'GPT und UEFI', 'FAT32', 'Eine zweite Festplatte'],
            answer: 1,
            explain:
              'MBR kann nur 2 TiB verwalten. Für 4 TB als Bootlaufwerk braucht man GPT, und zum Starten von GPT UEFI.',
          },
        },
        {
          h: 'Dateisysteme',
          body: `<table class="t"><thead><tr><th>Dateisystem</th><th>System</th><th>Eigenschaften</th></tr></thead><tbody>
<tr><td>FAT32</td><td>alle (USB-Sticks)</td><td>sehr kompatibel, aber <b>max. 4 GB pro Datei</b>, keine Zugriffsrechte, kein Journaling</td></tr>
<tr><td>exFAT</td><td>Windows, macOS, Linux</td><td>große Dateien möglich, gut für USB-Sticks und SD-Karten, keine Zugriffsrechte</td></tr>
<tr><td>NTFS</td><td>Windows</td><td>Zugriffsrechte (ACL), Journaling, Verschlüsselung (EFS), Komprimierung, sehr große Dateien</td></tr>
<tr><td>APFS</td><td>macOS, iOS</td><td>für SSDs optimiert, Snapshots, Verschlüsselung</td></tr>
<tr><td>ext4</td><td>Linux</td><td>Journaling, Unix-Rechte, Standard bei vielen Distributionen</td></tr></tbody></table>
<p><b>Journaling</b> heißt: Änderungen werden erst in einem Protokoll vermerkt. Nach einem Absturz kann das Dateisystem schnell wieder in einen konsistenten Zustand gebracht werden.</p>
<div class="bsp"><b>Typische Prüfungssituation:</b> Ein Kunde kann eine 6 GB große Videodatei nicht auf seinen USB-Stick kopieren, obwohl 30 GB frei sind. Ursache: Der Stick ist mit FAT32 formatiert. Lösung: mit exFAT (oder NTFS) formatieren, vorher Daten sichern.</div>`,
          check: {
            type: 'mc',
            q: 'Welches Dateisystem ist für einen USB-Stick am besten, der an Windows und Mac genutzt wird und Dateien über 4 GB speichern soll?',
            options: ['FAT32', 'exFAT', 'ext4', 'APFS'],
            answer: 1,
            explain:
              'exFAT wird von Windows und macOS gelesen und geschrieben und erlaubt große Dateien. FAT32 ist auf 4 GB pro Datei begrenzt.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 3,
      title: 'Ethernet, Glasfaser und WLAN',
      min: 32,
      goal: 'Du kannst Ethernet-, Glasfaser- und WLAN-Standards einordnen und für eine Situation das passende Medium begründen.',
      sum: [
        'Kupfer-Ethernet: max. 100 m pro Segment; 10 Gbit/s über 100 m braucht Cat 6A.',
        'Glasfaser: Multimode bis einige hundert Meter, Singlemode viele Kilometer; störsicher, galvanische Trennung.',
        'Wi-Fi 4, 5, 6, 7 = 802.11n, ac, ax, be. 2,4 GHz mehr Reichweite, 5 und 6 GHz mehr Tempo.',
        'Firmen-WLAN: WPA2/WPA3-Enterprise mit RADIUS statt gemeinsamem Passwort.',
      ],
      feyn: {
        q: 'Begründe, welches Medium du für die Verbindung zweier Gebäude in 800 m Abstand wählst.',
        a: 'Kupferkabel scheiden aus, weil Ethernet über Kupfer nur 100 m pro Segment erlaubt. Ich wähle Glasfaser, und zwar Singlemode, weil sie sicher über diese Entfernung reicht. Glasfaser ist außerdem unempfindlich gegen elektromagnetische Störungen und trennt die Gebäude elektrisch, was bei Blitzschlag schützt.',
      },
      sections: [
        {
          h: 'Ethernet und Kupferkabel',
          body: `<p><b>Ethernet</b> (IEEE 802.3) ist der Standard für kabelgebundene lokale Netze. Für Kupferkabel mit RJ45-Stecker gilt eine maximale Segmentlänge von <b>100 m</b>.</p>
<table class="t"><thead><tr><th>Standard</th><th>Datenrate</th><th>Kabel (mindestens)</th></tr></thead><tbody>
<tr><td>100BASE-TX (Fast Ethernet)</td><td>100 Mbit/s</td><td>Cat 5</td></tr>
<tr><td>1000BASE-T (Gigabit)</td><td>1 Gbit/s</td><td>Cat 5e</td></tr>
<tr><td>2.5GBASE-T / 5GBASE-T</td><td>2,5 / 5 Gbit/s</td><td>Cat 5e / Cat 6</td></tr>
<tr><td>10GBASE-T</td><td>10 Gbit/s</td><td>Cat 6A (100 m)</td></tr></tbody></table>
<p>Abschirmung: U/UTP (ungeschirmt) bis S/FTP (Geflecht plus Folie um jedes Paar). Bessere Schirmung schützt vor elektromagnetischen Störungen.</p>
<p>Die <b>Netzwerkkarte</b> (NIC, Network Interface Card) verbindet den Rechner mit dem Netz. Kenngrößen: <b>Datenrate</b> (1, 2,5 oder 10 Gbit/s), <b>Anschluss</b> (RJ45 für Kupfer, SFP/SFP+ für Glasfaser), <b>Bauform</b> (onboard, PCIe-Karte, USB-Adapter), eindeutige <b>MAC-Adresse</b> und Funktionen wie Wake-on-LAN. Eine WLAN-Karte wird zusätzlich nach dem WLAN-Standard (z. B. Wi-Fi 6) bewertet.</p>
<p><b>PoE</b> (Power over Ethernet) versorgt Geräte wie Access Points, IP-Telefone oder Kameras über das Netzwerkkabel mit Strom.</p>
<p><b>Begründen in der Prüfung:</b> Ein 90 m langes Kabel soll 10 Gbit/s schaffen. Cat 6 reicht nur bis etwa 55 m, also Cat 6A. Für 1 Gbit/s würde Cat 5e genügen. Bei Neubauten verlegt man trotzdem ein besseres Kabel, weil es viele Jahre in der Wand bleibt.</p>`,
          check: {
            type: 'mc',
            q: 'Wie lang darf ein Ethernet-Kupferkabel-Segment nach Standard höchstens sein?',
            options: ['10 m', '55 m', '100 m', '1.000 m'],
            answer: 2,
            explain:
              'Für Twisted-Pair-Ethernet gilt eine maximale Segmentlänge von 100 m (90 m fest verlegt plus 10 m Patchkabel).',
          },
        },
        {
          h: 'Lichtwellenleiter (LWL, Glasfaser)',
          body: `<p>Ein <b>Lichtwellenleiter</b> überträgt Daten als Lichtimpulse in einer Glasfaser.</p>
<table class="t"><thead><tr><th></th><th>Multimode</th><th>Singlemode (Monomode)</th></tr></thead><tbody>
<tr><td>Kerndurchmesser</td><td>50 oder 62,5 µm</td><td>etwa 9 µm</td></tr>
<tr><td>Reichweite</td><td>einige hundert Meter</td><td>viele Kilometer</td></tr>
<tr><td>Einsatz</td><td>im Gebäude, Rechenzentrum</td><td>zwischen Gebäuden, Provider-Netze</td></tr></tbody></table>
<p><b>Vorteile:</b> sehr hohe Datenraten, große Entfernungen, unempfindlich gegen elektromagnetische Störungen, schwer abzuhören, keine elektrische Verbindung zwischen Gebäuden (galvanische Trennung, wichtig bei Blitzschlag).</p>
<p><b>Nachteile:</b> teurer in Verlegung und Technik, Biegeradius beachten, spezielle Werkzeuge zum Spleißen nötig.</p>`,
          check: {
            type: 'mc',
            q: 'Zwei Firmengebäude liegen 2 km auseinander. Welches Medium wählst du?',
            options: ['Cat-6A-Kabel', 'Singlemode-Glasfaser', 'Multimode-Glasfaser', 'USB-Kabel'],
            answer: 1,
            explain:
              'Für mehrere Kilometer ist Singlemode-Glasfaser geeignet. Kupfer endet bei 100 m, Multimode bei einigen hundert Metern.',
          },
        },
        {
          h: 'WLAN-Standards',
          body: `<p>WLAN ist in der Normenreihe <b>IEEE 802.11</b> beschrieben. Die Wi-Fi Alliance hat einfache Namen eingeführt (Wi-Fi 4 bis Wi-Fi 7).</p>
<table class="t"><thead><tr><th>Standard</th><th>Name</th><th>Frequenz</th><th>max. brutto</th></tr></thead><tbody>
<tr><td>802.11n</td><td>Wi-Fi 4</td><td>2,4 und 5 GHz</td><td>600 Mbit/s</td></tr>
<tr><td>802.11ac</td><td>Wi-Fi 5</td><td>5 GHz</td><td>ca. 6,9 Gbit/s</td></tr>
<tr><td>802.11ax</td><td>Wi-Fi 6 / 6E</td><td>2,4 und 5 GHz (6E: zusätzlich 6 GHz)</td><td>ca. 9,6 Gbit/s</td></tr>
<tr><td>802.11be</td><td>Wi-Fi 7</td><td>2,4, 5 und 6 GHz</td><td>ca. 46 Gbit/s</td></tr></tbody></table>
<ul><li><b>2,4 GHz:</b> höhere Reichweite, durchdringt Wände besser, aber weniger Kanäle und mehr Störungen</li>
<li><b>5 und 6 GHz:</b> höhere Datenraten, weniger Störungen, geringere Reichweite</li></ul>
<p>Sicherheit: <b>WPA2</b> oder besser <b>WPA3</b>. Für Privat: Pre-Shared Key (PSK, ein gemeinsames Passwort). Für Firmen: <b>Enterprise</b> mit individueller Anmeldung über einen RADIUS-Server (802.1X).</p>
<div class="fehler"><b>Typischer Fehler:</b> Die Bruttorate als echte Geschwindigkeit annehmen. Die Nettorate ist im WLAN oft nur ein Drittel bis die Hälfte, und alle Geräte teilen sich die Funkzelle.</div>
<p><b>WLAN richtig aufbauen:</b></p>
<ul><li>Die <b>SSID</b> ist der Name des WLANs.</li>
<li>Benachbarte Access Points brauchen verschiedene <b>Kanäle</b>, sonst stören sie sich. Bei 2,4 GHz überlappen sich nur die Kanäle <b>1, 6 und 11</b> nicht.</li>
<li>Access Points zentral und hoch anbringen, nicht hinter Metall oder dicken Betonwänden.</li>
<li>Gäste bekommen ein eigenes WLAN, getrennt vom Firmennetz.</li></ul>
<table class="t"><thead><tr><th></th><th>LAN (Kabel)</th><th>WLAN</th></tr></thead><tbody>
<tr><td>Vorteil</td><td>stabil, schnell, schwer abzuhören</td><td>beweglich, kein Kabel nötig</td></tr>
<tr><td>Nachteil</td><td>Verlegung kostet, fester Platz</td><td>störanfällig, alle teilen sich die Bandbreite</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Warum hat 2,4-GHz-WLAN meist eine größere Reichweite als 5 GHz?',
            options: [
              'Es ist neuer',
              'Niedrigere Frequenzen werden von Wänden weniger gedämpft',
              'Es nutzt Glasfaser',
              'Es hat mehr Kanäle',
            ],
            answer: 1,
            explain:
              'Niedrigere Frequenzen durchdringen Hindernisse besser. Dafür bietet 5 GHz mehr Kanäle und höhere Datenraten.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 3,
      title: 'Rechnen: Datenmengen und Übertragungszeiten',
      min: 45,
      goal: 'Du kannst Datenmengen umrechnen, Bild- und Videogrößen berechnen und Übertragungszeiten sicher ausrechnen.',
      sum: [
        '1 Byte = 8 Bit. Datenraten sind dezimal und in Bit/s.',
        'kB, MB, GB dezimal (1.000er); KiB, MiB, GiB binär (1.024er).',
        'Übertragungszeit = Datenmenge in Bit ÷ Datenrate in Bit/s.',
        'Bildgröße = Breite × Höhe × Farbtiefe; Video zusätzlich × fps × Sekunden.',
      ],
      feyn: {
        q: 'Erkläre Schritt für Schritt, wie du die Übertragungszeit einer Datei berechnest, und nenne den häufigsten Fehler.',
        a: 'Zuerst rechne ich die Dateigröße in Bit um: Byte mal 8, dabei auf dezimal oder binär achten. Dann rechne ich die Datenrate in Bit pro Sekunde um, zum Beispiel 100 Mbit/s = 100.000.000 Bit/s. Dann teile ich Bit durch Bit pro Sekunde und erhalte Sekunden. Der häufigste Fehler ist, den Faktor 8 zu vergessen.',
      },
      sections: [
        {
          h: 'Bit, Byte und Präfixe',
          body: `<p>1 <b>Byte</b> = 8 <b>Bit</b>. Für Vielfache gibt es zwei Systeme:</p>
<table class="t"><thead><tr><th>Dezimal (SI)</th><th>Wert</th><th>Binär (IEC)</th><th>Wert</th></tr></thead><tbody>
<tr><td>1 kB (Kilobyte)</td><td>1.000 Byte</td><td>1 KiB (Kibibyte)</td><td>1.024 Byte</td></tr>
<tr><td>1 MB</td><td>1.000² = 1.000.000 Byte</td><td>1 MiB</td><td>1.024² = 1.048.576 Byte</td></tr>
<tr><td>1 GB</td><td>1.000³ Byte</td><td>1 GiB</td><td>1.024³ = 1.073.741.824 Byte</td></tr>
<tr><td>1 TB</td><td>1.000⁴ Byte</td><td>1 TiB</td><td>1.024⁴ Byte</td></tr></tbody></table>
<p>Festplattenhersteller rechnen dezimal, Windows zeigt binär an (schreibt aber „GB“). Deshalb erscheint eine 1-TB-Platte in Windows mit etwa 931 „GB“: 1.000.000.000.000 ÷ 1.024³ ≈ 931,3 GiB.</p>
<div class="merke"><b>Merke:</b> Datenraten (Mbit/s, Gbit/s) sind <b>immer dezimal</b>. 100 Mbit/s = 100.000.000 Bit/s.</div>
<div class="tipp"><b>Prüfungstipp:</b> Lies genau, ob MB oder MiB gemeint ist. Steht nur „MB“ ohne Hinweis, rechne dezimal und schreibe deine Annahme dazu.</div>`,
          check: {
            type: 'num',
            q: 'Wie viele Bit sind 3 MB (dezimal)?',
            answer: 24000000,
            tol: 0,
            unit: 'Bit',
            explain: '3 MB = 3.000.000 Byte. 3.000.000 × 8 = 24.000.000 Bit.',
          },
        },
        {
          h: 'Übertragungszeit berechnen',
          body: `<p>Die Grundformel:</p>
<div class="formel">Übertragungszeit t = Datenmenge (in Bit) ÷ Datenrate (in Bit/s)</div>
<p><b>Vorgehen in 3 Schritten:</b></p>
<ol><li>Datenmenge in <b>Bit</b> umrechnen (× 8, Präfix beachten)</li><li>Datenrate in <b>Bit/s</b> umrechnen</li><li>Teilen und das Ergebnis sinnvoll angeben (Sekunden, Minuten)</li></ol>
<div class="bsp"><b>Beispiel:</b> Eine 2-GB-Datei wird über eine 100-Mbit/s-Leitung übertragen.<br>
1. 2 GB = 2.000.000.000 Byte × 8 = 16.000.000.000 Bit<br>
2. 100 Mbit/s = 100.000.000 Bit/s<br>
3. t = 16.000.000.000 ÷ 100.000.000 = <b>160 s = 2 min 40 s</b></div>
<p>Probiere es selbst aus:</p>
<div class="widget" data-w="transfer"></div>
<div class="fehler"><b>Typischer Fehler:</b> Den Faktor 8 vergessen. Dann ist das Ergebnis achtmal zu klein.</div>
<div class="bsp"><b>Beispiel mit GiB:</b> 2 <b>GiB</b> über 100 Mbit/s.<br>
1. 2 × 1.024³ = 2.147.483.648 Byte × 8 = 17.179.869.184 Bit<br>
2. 100 Mbit/s = 100.000.000 Bit/s<br>
3. t = 17.179.869.184 ÷ 100.000.000 ≈ <b>171,8 s</b>. Das ist länger als bei 2 GB, denn GiB ist größer.</div>
<div class="bsp"><b>Beispiel mit Overhead:</b> Von 100 Mbit/s sind nur 80 % für die Daten nutzbar, der Rest geht für Steuerdaten (Overhead) weg. Netto: 100 × 0,8 = 80 Mbit/s. Für 2 GB: 16.000.000.000 ÷ 80.000.000 = <b>200 s</b> statt 160 s.</div>
<p><b>Formel umstellen:</b></p>
<div class="formel">Datenmenge = Datenrate × Zeit &nbsp;&nbsp;&nbsp; Datenrate = Datenmenge ÷ Zeit</div>
<div class="bsp"><b>Beispiel:</b> 45 GB sollen in 1 Stunde übertragen werden. 45.000.000.000 × 8 = 360.000.000.000 Bit. 1 h = 3.600 s. Nötige Datenrate: 360.000.000.000 ÷ 3.600 = 100.000.000 Bit/s = <b>100 Mbit/s</b>.</div>`,
          check: {
            type: 'num',
            q: 'Wie viele Sekunden dauert die Übertragung von 500 MB über 50 Mbit/s (ohne Overhead)?',
            answer: 80,
            tol: 0.5,
            unit: 's',
            explain:
              '500 MB = 500.000.000 Byte × 8 = 4.000.000.000 Bit. 50 Mbit/s = 50.000.000 Bit/s. 4.000.000.000 ÷ 50.000.000 = 80 s.',
          },
        },
        {
          h: 'Bildgröße und Videogröße berechnen',
          body: `<p>Ein unkomprimiertes Rastergrafik-Bild braucht:</p>
<div class="formel">Speicher (Bit) = Breite (Pixel) × Höhe (Pixel) × Farbtiefe (Bit pro Pixel)</div>
<p><b>Farbtiefe:</b> 1 Bit = schwarz/weiß, 8 Bit = 256 Farben oder Graustufen, 24 Bit = True Color (je 8 Bit für Rot, Grün, Blau, rund 16,7 Millionen Farben).</p>
<div class="bsp"><b>Beispiel Full-HD-Bild, 24 Bit:</b> 1920 × 1080 × 24 = 49.766.400 Bit ÷ 8 = 6.220.800 Byte ≈ <b>6,22 MB</b> (≈ 5,93 MiB)</div>
<p><b>Video unkomprimiert:</b> Bildgröße × Bilder pro Sekunde (fps) × Dauer in Sekunden.</p>
<div class="bsp"><b>Beispiel:</b> 10 s Full-HD-Video, 24 Bit, 25 fps: 6.220.800 Byte × 25 × 10 = 1.555.200.000 Byte ≈ <b>1,56 GB</b>. Deshalb werden Videos komprimiert (z. B. H.264, H.265).</div>
<p><b>Gescannte Dokumente:</b> Die Auflösung wird in dpi (dots per inch) angegeben, 1 Zoll = 2,54 cm. Eine A4-Seite (21,0 × 29,7 cm) mit 300 dpi: 21,0 ÷ 2,54 × 300 ≈ 2.480 Pixel breit, 29,7 ÷ 2,54 × 300 ≈ 3.508 Pixel hoch.</p>
<div class="bsp"><b>Weiter gerechnet, A4-Scan in Farbe (24 Bit):</b><br>2.480 × 3.508 Pixel = 8.699.840 Pixel<br>× 24 Bit = 208.796.160 Bit<br>÷ 8 = 26.099.520 Byte ≈ <b>26,1 MB</b> pro Seite<br>In Graustufen (8 Bit) ist es ein Drittel: ≈ 8,7 MB. In Schwarz-Weiß (1 Bit): ≈ 1,09 MB.</div>
<div class="bsp"><b>Mit Kompression:</b> Eine Kompression auf 10 % der Größe macht aus 26,1 MB rund 2,6 MB. 200 solche Seiten brauchen dann etwa 522 MB statt 5,2 GB.</div>
<div class="fehler"><b>Typischer Fehler:</b> cm direkt mit dpi multiplizieren. Erst durch 2,54 teilen, dann mit dpi multiplizieren.</div>`,
          check: {
            type: 'num',
            q: 'Wie viele Byte braucht ein unkomprimiertes Bild mit 800 × 600 Pixeln und 24 Bit Farbtiefe?',
            answer: 1440000,
            tol: 0,
            unit: 'Byte',
            explain: '800 × 600 × 24 = 11.520.000 Bit. ÷ 8 = 1.440.000 Byte = 1,44 MB.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 8
    {
      id: 'l8',
      tk: 3,
      title: 'Rechnen: Strom, Leistung, Wirkungsgrad, Energiekosten',
      min: 42,
      goal: 'Du kannst Leistung, Energie und Stromkosten berechnen, Wirkungsgrade bestimmen und kennst die wichtigsten Umwelt- und Energiesiegel.',
      sum: [
        'P = U × I. Energie (kWh) = Leistung (kW) × Zeit (h). Kosten = kWh × Preis.',
        'Wirkungsgrad η = P_ab ÷ P_zu; aus der Steckdose kommt immer mehr als die Komponenten brauchen.',
        'Siegel: EU-Energielabel, Blauer Engel, TCO Certified, Energy Star, EPEAT, 80 PLUS. CE ist kein Gütesiegel.',
      ],
      feyn: {
        q: 'Erkläre, wie du die jährlichen Stromkosten eines PCs berechnest.',
        a: 'Ich ermittle die Betriebsstunden pro Jahr (Stunden pro Tag mal Arbeitstage). Dann rechne ich die Leistung in Kilowatt um und multipliziere sie mit den Stunden, das ergibt die Energie in kWh. Zum Schluss multipliziere ich die kWh mit dem Strompreis pro kWh.',
      },
      sections: [
        {
          h: 'Spannung, Strom, Leistung',
          body: `<table class="t"><thead><tr><th>Größe</th><th>Zeichen</th><th>Einheit</th></tr></thead><tbody>
<tr><td>Spannung</td><td>U</td><td>Volt (V)</td></tr>
<tr><td>Stromstärke</td><td>I</td><td>Ampere (A)</td></tr>
<tr><td>Leistung</td><td>P</td><td>Watt (W)</td></tr>
<tr><td>Energie (Arbeit)</td><td>W bzw. E</td><td>Wattstunde (Wh), Kilowattstunde (kWh)</td></tr></tbody></table>
<div class="formel">P = U × I &nbsp;&nbsp;&nbsp; und umgestellt &nbsp;&nbsp;&nbsp; I = P ÷ U</div>
<div class="bsp"><b>Beispiel:</b> Ein Gerät nimmt an 230 V eine Leistung von 460 W auf. I = 460 W ÷ 230 V = <b>2 A</b>.</div>
<div class="formel">Energie W = P × t &nbsp;&nbsp;&nbsp; (Leistung mal Zeit)</div>
<p>1 kWh = 1.000 Wh. Ein Gerät mit 100 W braucht in 10 Stunden 1.000 Wh = 1 kWh.</p>
<p><b>Zum Vorstellen:</b> Denke an einen Wasserschlauch. Die <b>Spannung</b> ist der Druck, die <b>Stromstärke</b> ist die Wassermenge, die pro Sekunde fließt, und die <b>Leistung</b> ist die Kraft, mit der das Wasser ein Rad dreht. Die <b>Energie</b> ist alles, was über die ganze Zeit zusammenkommt. Du bezahlst die Energie, nicht die Leistung.</p>
<div class="bsp"><b>Praxisbeispiel Steckdosenleiste:</b> Sie ist mit 16 A bei 230 V abgesichert. P = 230 × 16 = <b>3.680 W</b> höchstens. Drei PCs mit je 400 W und ein Drucker mit 900 W brauchen 2.100 W. Das geht.</div>`,
          check: {
            type: 'num',
            q: 'Ein Server nimmt an 230 V einen Strom von 1,5 A auf. Wie groß ist die Leistung in Watt?',
            answer: 345,
            tol: 0.5,
            unit: 'W',
            explain: 'P = U × I = 230 V × 1,5 A = 345 W.',
          },
        },
        {
          h: 'Energiekosten berechnen',
          body: `<p><b>Vorgehen:</b></p>
<ol><li>Betriebsstunden pro Jahr ermitteln (Stunden pro Tag × Tage)</li><li>Energie: Leistung in kW × Stunden = kWh</li><li>Kosten: kWh × Strompreis pro kWh</li></ol>
<div class="bsp"><b>Beispiel:</b> Ein PC braucht 120 W, läuft 8 h pro Tag an 220 Arbeitstagen. Strompreis 0,30 €/kWh.<br>
1. 8 h × 220 = 1.760 h<br>
2. 0,12 kW × 1.760 h = 211,2 kWh<br>
3. 211,2 kWh × 0,30 €/kWh = <b>63,36 €</b> pro Jahr</div>
<div class="widget" data-w="power"></div>
<p>Vergiss in Aufgaben den <b>Standby</b> nicht: Ein Gerät, das nachts im Standby mit 2 W läuft, braucht in 16 h × 365 Tagen = 5.840 h rund 11,7 kWh pro Jahr.</p>
<div class="fehler"><b>Typischer Fehler:</b> Watt und Kilowatt mischen. Rechne die Leistung immer zuerst in kW um, wenn der Preis pro kWh angegeben ist.</div>`,
          check: {
            type: 'num',
            q: 'Ein Monitor mit 25 W läuft 10 h am Tag an 250 Tagen. Wie viele Euro kostet das bei 0,32 €/kWh im Jahr?',
            answer: 20,
            tol: 0.01,
            unit: '€',
            explain: '10 h × 250 = 2.500 h. 0,025 kW × 2.500 h = 62,5 kWh. 62,5 × 0,32 € = 20,00 €.',
          },
        },
        {
          h: 'Wirkungsgrad',
          body: `<p>Der <b>Wirkungsgrad η</b> (Eta) zeigt, welcher Anteil der aufgenommenen Leistung nutzbar abgegeben wird. Der Rest wird zu Wärme (Verlustleistung).</p>
<div class="formel">η = P<sub>ab</sub> ÷ P<sub>zu</sub> &nbsp;&nbsp;&nbsp; P<sub>zu</sub> = P<sub>ab</sub> ÷ η &nbsp;&nbsp;&nbsp; P<sub>Verlust</sub> = P<sub>zu</sub> − P<sub>ab</sub></div>
<div class="bsp"><b>Beispiel:</b> Die Komponenten eines PCs brauchen 300 W (abgegebene Leistung des Netzteils). Das Netzteil hat 90 % Wirkungsgrad.<br>
P<sub>zu</sub> = 300 W ÷ 0,90 = <b>333,3 W</b> aus der Steckdose. Verlust: 333,3 − 300 = <b>33,3 W</b> Wärme.</div>
<p>Das Siegel <b>80 PLUS</b> garantiert bei 20 %, 50 % und 100 % Last mindestens 80 % Wirkungsgrad. Höhere Stufen (Bronze, Silber, Gold, Platinum, Titanium) verlangen mehr, z. B. Gold etwa 87 bis 90 %.</p>
<div class="fehler"><b>Typischer Fehler:</b> Mit dem Wirkungsgrad multiplizieren statt teilen. Die Steckdose liefert immer <i>mehr</i> als die Komponenten brauchen.</div>`,
          check: {
            type: 'num',
            q: 'Ein Netzteil gibt 450 W ab und nimmt 500 W auf. Wie groß ist der Wirkungsgrad in Prozent?',
            answer: 90,
            tol: 0.1,
            unit: '%',
            explain: 'η = 450 W ÷ 500 W = 0,9 = 90 %.',
          },
        },
        {
          h: 'Netzteile vergleichen: Ab wann lohnt sich das bessere?',
          body: `<p>Ein Gerät mit besserem Wirkungsgrad kostet oft mehr, spart aber jeden Monat Strom. <b>Amortisiert</b> hat es sich, wenn die Ersparnis den Mehrpreis hereingeholt hat.</p>
<ol><li>Leistung aus dem Stromnetz für beide Geräte: P<sub>ab</sub> ÷ η</li><li>Energiekosten pro Monat für beide Geräte</li><li>Ersparnis = höhere Kosten − niedrigere Kosten</li><li>Mehrpreis ÷ Ersparnis pro Monat, auf volle Monate aufrunden</li></ol>
<div class="formel">Amortisationszeit = Mehrpreis ÷ Ersparnis pro Monat</div>
<div class="bsp"><b>Beispiel:</b> Zwei PCs brauchen je 90 W und laufen 168 h im Monat (8 h × 21 Tage). Strompreis 0,35 €/kWh. PC B kostet 45 € mehr.<br>
1. PC A mit 60 %: 90 ÷ 0,6 = 150 W. PC B mit 90 %: 90 ÷ 0,9 = 100 W<br>
2. PC A: 0,15 kW × 168 h × 0,35 € = 8,82 €. PC B: 0,1 kW × 168 h × 0,35 € = 5,88 €<br>
3. 8,82 € − 5,88 € = 2,94 € Ersparnis pro Monat<br>
4. 45 € ÷ 2,94 € = 15,31, also <b>16 Monate</b></div>
<p>Auf der Seite <b>Rechnen</b> übst du das mit immer neuen Zahlen: „Netzteile vergleichen“.</p>
<div class="fehler"><b>Typischer Fehler:</b> Den Mehrpreis durch die Kosten eines Geräts teilen. Richtig ist immer die <b>Ersparnis</b>, also der Unterschied zwischen beiden.</div>`,
          check: {
            type: 'num',
            q: 'PC A kostet 7,40 € Strom im Monat, PC B nur 4,90 €. PC B kostet beim Kauf 60 € mehr. Nach wie vielen Monaten hat sich PC B amortisiert?',
            answer: 24,
            tol: 0,
            unit: 'Monate',
            explain: 'Ersparnis: 7,40 € − 4,90 € = 2,50 € pro Monat. 60 € ÷ 2,50 € = 24 Monate.',
          },
        },
        {
          h: 'Gütesiegel für Energieeffizienz und Umwelt',
          body: `<table class="t"><thead><tr><th>Siegel</th><th>Aussage</th></tr></thead><tbody>
<tr><td>EU-Energielabel</td><td>Energieeffizienzklasse A bis G, Pflicht z. B. für Monitore und Fernseher</td></tr>
<tr><td>Blauer Engel</td><td>deutsches Umweltzeichen: geringer Verbrauch, schadstoffarm, recyclinggerecht, lange Ersatzteilversorgung</td></tr>
<tr><td>TCO Certified</td><td>Nachhaltigkeit über den ganzen Lebenszyklus inklusive Ergonomie und sozialer Verantwortung in der Herstellung</td></tr>
<tr><td>Energy Star</td><td>Energieeffizienz-Programm aus den USA, auf vielen IT-Geräten zu finden</td></tr>
<tr><td>EPEAT</td><td>Umweltbewertung von IT-Produkten (Bronze, Silber, Gold)</td></tr>
<tr><td>80 PLUS</td><td>Wirkungsgrad von Netzteilen</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> Das <b>CE-Zeichen</b> als Qualitäts- oder Umweltsiegel nennen. Mit CE erklärt der Hersteller nur selbst, dass das Produkt die EU-Vorschriften erfüllt.</div>
<p><b>Smartphones und Tablets:</b> Seit dem 20. Juni 2025 brauchen auch neue Smartphones und Tablets in der EU das Energielabel. Es zeigt neben der Klasse A bis G auch die Akkulaufzeit, die Zahl der Ladezyklen, die Reparierbarkeit (A bis E) und die Robustheit.</p>
<div class="bsp"><b>So nutzt du Siegel in einer Begründung:</b> „Monitor A hat die Energieeffizienzklasse C, Monitor B die Klasse F. Bei 20 Arbeitsplätzen spart A jedes Jahr Strom. Außerdem trägt A den Blauen Engel, Ersatzteile sind also lange lieferbar.“</div>`,
          check: {
            type: 'mc',
            q: 'Welches Siegel ist das deutsche Umweltzeichen?',
            options: ['CE', 'Blauer Engel', '80 PLUS', 'GS'],
            answer: 1,
            explain:
              'Der Blaue Engel ist das Umweltzeichen der Bundesregierung. CE ist eine Herstellererklärung, GS steht für geprüfte Sicherheit, 80 PLUS bewertet Netzteile.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 9
    {
      id: 'l9',
      tk: 4,
      title: 'Wirtschaftlichkeit: Kosten, Angebote, Nutzwertanalyse',
      min: 52,
      goal: 'Du kannst Kostenarten unterscheiden, Kauf, Leasing und Pay-per-Use vergleichen, Angebote quantitativ und qualitativ bewerten und eine Nutzwertanalyse durchführen.',
      sum: [
        'Fixe Kosten bleiben gleich, variable steigen mit der Menge.',
        'Kritische Menge = (Fix A − Fix B) ÷ (variabel B − variabel A); immer die Probe machen.',
        'Bezugskalkulation: Listenpreis − Rabatt − Skonto + Bezugskosten = Bezugspreis.',
        'Nutzwertanalyse: Gewichte ergeben 100 %, Punkte × Gewicht, Summe vergleichen.',
      ],
      feyn: {
        q: 'Erkläre, wann sich Leasing für einen Kunden lohnt und wann ein Kauf besser ist.',
        a: 'Leasing lohnt sich, wenn der Kunde seine Liquidität schonen will, planbare monatliche Kosten möchte oder Geräte regelmäßig erneuern will, oft mit Service. Ein Kauf ist meist insgesamt günstiger und lohnt sich, wenn genug Kapital da ist und das Gerät lange genutzt wird. Man vergleicht dazu die Summe aller Leasingraten mit dem Kaufpreis.',
      },
      sections: [
        {
          h: 'Kostenarten',
          body: `<table class="t"><thead><tr><th>Kostenart</th><th>Erklärung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Anschaffungskosten</td><td>Preis plus Nebenkosten, minus Preisnachlässe</td><td>Kaufpreis, Lieferung, Installation</td></tr>
<tr><td>Betriebskosten</td><td>laufende Kosten im Betrieb</td><td>Strom, Wartung, Support, Toner</td></tr>
<tr><td>Lizenzkosten</td><td>Nutzungsrecht für Software, einmalig oder als Abo</td><td>Office-Abo pro Nutzer und Monat</td></tr>
<tr><td>Finanzierungskosten</td><td>Kosten für geliehenes Geld</td><td>Kreditzinsen</td></tr>
<tr><td>Fixe Kosten</td><td>unabhängig von der Nutzungsmenge</td><td>Miete, Leasingrate, Grundgebühr</td></tr>
<tr><td>Variable Kosten</td><td>steigen mit der Nutzungsmenge</td><td>Kosten pro gedruckter Seite</td></tr></tbody></table>
<div class="formel">Gesamtkosten K = Fixkosten + variable Kosten pro Stück × Menge</div>
<p><b>Abschreibung:</b> Die Anschaffungskosten werden über die Nutzungsdauer verteilt. Linear: jährlicher Betrag = Anschaffungskosten ÷ Nutzungsdauer. Hinweis: Steuerlich dürfen Computerhardware und Software in Deutschland seit 2021 auch in einem Jahr abgeschrieben werden. In Prüfungsaufgaben nimmst du die Nutzungsdauer, die in der Aufgabe steht.</p>
<div class="bsp"><b>Beispiel Gesamtkosten:</b> Ein Kopierer kostet 80 € Miete im Monat (fix) und 0,02 € pro Seite (variabel). Bei 3.000 Seiten: 80 + 3.000 × 0,02 = 80 + 60 = <b>140 €</b>. Pro Seite sind das 140 ÷ 3.000 ≈ 0,047 €. Je mehr man druckt, desto billiger wird die einzelne Seite, weil sich die fixen Kosten verteilen.</div>
<div class="bsp"><b>Beispiel Finanzierungskosten:</b> 6.000 € Kredit für ein Jahr, 5 % Zinsen pro Jahr, Rückzahlung am Ende. Zinsen: 6.000 × 0,05 = <b>300 €</b>. Die Geräte kosten also 6.300 €.</div>
<div class="bsp"><b>Beispiel Lizenzkosten:</b> Einmalkauf 280 € pro PC oder Abo 7 € pro Monat. 280 ÷ 7 = 40 Monate. Bis 40 Monate ist das Abo nicht teurer, danach der Kauf günstiger. Beim Abo sind Updates aber meist enthalten.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Kosten sind variabel?',
            options: [
              'Monatliche Leasingrate für einen Kopierer',
              'Kosten pro gedruckter Seite',
              'Grundgebühr des Internetanschlusses',
              'Jährliche Wartungspauschale',
            ],
            answer: 1,
            explain:
              'Variable Kosten hängen von der Menge ab. Je mehr Seiten gedruckt werden, desto höher die Kosten. Die anderen bleiben gleich, egal wie viel genutzt wird.',
          },
        },
        {
          h: 'Kostenvergleich und kritische Menge',
          body: `<p>Zwei Angebote mit unterschiedlichen fixen und variablen Kosten vergleicht man über die <b>kritische Menge</b> (Break-even-Punkt): die Menge, bei der beide gleich viel kosten.</p>
<div class="formel">kritische Menge = (Fixkosten A − Fixkosten B) ÷ (variable Kosten B − variable Kosten A)</div>
<div class="bsp"><b>Beispiel:</b> Drucker A: 300 € Kauf, 0,02 € pro Seite. Drucker B: 120 € Kauf, 0,035 € pro Seite.<br>
kritische Menge = (300 − 120) ÷ (0,035 − 0,02) = 180 ÷ 0,015 = <b>12.000 Seiten</b><br>
Unter 12.000 Seiten ist B günstiger, darüber A.</div>
<div class="widget" data-w="breakeven"></div>
<div class="tipp"><b>Prüfungstipp:</b> Mache immer die Probe: 300 + 12.000 × 0,02 = 540 €, und 120 + 12.000 × 0,035 = 540 €. Beide gleich, also stimmt es.</div>`,
          check: {
            type: 'num',
            q: 'Angebot A: 500 € fix, 0,05 € pro Einheit. Angebot B: 200 € fix, 0,08 € pro Einheit. Bei welcher Menge kosten beide gleich viel?',
            answer: 10000,
            tol: 0,
            unit: 'Einheiten',
            explain:
              '(500 − 200) ÷ (0,08 − 0,05) = 300 ÷ 0,03 = 10.000 Einheiten. Probe: 500 + 500 = 1.000 €, 200 + 800 = 1.000 €.',
          },
        },
        {
          h: 'Kauf, Leasing, Finanzierung, Pay-per-Use',
          body: `<table class="t"><thead><tr><th></th><th>Kauf</th><th>Finanzierung (Kredit)</th><th>Leasing</th><th>Pay-per-Use</th></tr></thead><tbody>
<tr><td>Eigentum</td><td>sofort</td><td>sofort (oft mit Sicherung für die Bank)</td><td>nein, Leasinggeber bleibt Eigentümer</td><td>nein</td></tr>
<tr><td>Zahlung</td><td>einmalig, hoch</td><td>Raten mit Zinsen</td><td>monatliche Rate</td><td>nach tatsächlicher Nutzung</td></tr>
<tr><td>Vorteile</td><td>insgesamt meist am günstigsten, frei verfügbar</td><td>Eigentum ohne sofort viel Geld</td><td>schont Liquidität, planbare Kosten, oft Service und regelmäßiger Austausch</td><td>sehr flexibel, keine Kosten bei Nichtnutzung</td></tr>
<tr><td>Nachteile</td><td>bindet viel Kapital, Gerät veraltet</td><td>Zinskosten</td><td>insgesamt oft teurer, Vertragsbindung</td><td>bei hoher Nutzung teuer, schwer planbar</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Notebook kaufen für 1.200 € oder 36 Monate leasen für 39 € im Monat. Leasing gesamt: 36 × 39 = 1.404 €. Leasing ist 204 € teurer, dafür sind keine 1.200 € auf einmal nötig, und nach 3 Jahren gibt es ein neues Gerät.</div>
<div class="bsp"><b>Alle vier im Vergleich:</b> Ein Server für 3 Jahre (36 Monate).<br>Kauf: <b>3.600 €</b><br>Kredit: 36 Raten zu 108 € = <b>3.888 €</b><br>Leasing: 36 Raten zu 115 € = <b>4.140 €</b>, Service ist enthalten<br>Pay-per-Use: 0,40 € pro Stunde. Bei 100 Stunden im Monat: 36 × 100 × 0,40 = <b>1.440 €</b>. Läuft der Server rund um die Uhr (etwa 730 Stunden im Monat), sind es 36 × 730 × 0,40 = <b>10.512 €</b>.<br><b>Schluss:</b> Bei wenig Nutzung gewinnt Pay-per-Use, bei Dauerbetrieb der Kauf.</div>`,
          check: {
            type: 'num',
            q: 'Ein Kopierer kostet 4.800 € im Kauf. Leasing: 48 Monate zu je 115 €. Wie viel Euro teurer ist Leasing insgesamt?',
            answer: 720,
            tol: 0,
            unit: '€',
            explain: '48 × 115 € = 5.520 €. 5.520 − 4.800 = 720 € Mehrkosten durch Leasing.',
          },
        },
        {
          h: 'Quantitativer und qualitativer Angebotsvergleich',
          body: `<p>Der <b>quantitative</b> Vergleich bewertet Zahlen. Das Schema der Bezugskalkulation:</p>
<table class="t"><thead><tr><th>Schritt</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Listenpreis</td><td>1.000,00 €</td></tr>
<tr><td>− Rabatt (10 %)</td><td>− 100,00 €</td></tr>
<tr><td>= Zieleinkaufspreis</td><td>900,00 €</td></tr>
<tr><td>− Skonto (2 % bei schneller Zahlung)</td><td>− 18,00 €</td></tr>
<tr><td>= Bareinkaufspreis</td><td>882,00 €</td></tr>
<tr><td>+ Bezugskosten (Versand, Verpackung)</td><td>+ 15,00 €</td></tr>
<tr><td>= Bezugspreis (Einstandspreis)</td><td><b>897,00 €</b></td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> Skonto vom Listenpreis berechnen. Skonto wird vom Zieleinkaufspreis, also <i>nach</i> Abzug des Rabatts, berechnet.</div>
<p>Der <b>qualitative</b> Vergleich bewertet, was sich nicht direkt in Euro ausdrücken lässt: Lieferzeit, Garantie, Service und Support, Zuverlässigkeit des Lieferanten, Erfahrungen, Umweltaspekte. Mit dem <b>Preis-Leistungs-Verhältnis</b> setzt man Leistung und Preis ins Verhältnis.</p>
<p><b>Preis-Leistungs-Verhältnis berechnen:</b> Man teilt den Preis durch die Leistung. Der kleinere Wert ist besser.</p>
<div class="formel">Preis pro Leistungseinheit = Preis ÷ Leistung</div>
<div class="bsp"><b>Beispiel:</b> SSD A: 1 TB für 80 € → 80 € pro TB. SSD B: 2 TB für 130 € → 65 € pro TB. B hat das bessere Preis-Leistungs-Verhältnis. Braucht der Kunde aber nur 500 GB, ist A trotzdem die richtige Wahl.</div>`,
          check: {
            type: 'num',
            q: 'Listenpreis 2.000 €, 15 % Rabatt, 3 % Skonto, 25 € Versand. Wie hoch ist der Bezugspreis in Euro?',
            answer: 1674,
            tol: 0.01,
            unit: '€',
            explain:
              '2.000 − 15 % (300) = 1.700 € Zieleinkaufspreis. − 3 % (51) = 1.649 € Bareinkaufspreis. + 25 € = 1.674 € Bezugspreis.',
          },
        },
        {
          h: 'Nutzwertanalyse',
          body: `<p>Mit der <b>Nutzwertanalyse</b> vergleicht man Angebote nach mehreren, auch nicht in Euro messbaren Kriterien.</p>
<ol><li>Kriterien festlegen</li><li>Kriterien gewichten (zusammen 100 %)</li><li>Jedes Angebot pro Kriterium mit Punkten bewerten (z. B. 1 bis 10)</li><li>Punkte × Gewichtung = gewichtete Punkte</li><li>Summe bilden, das Angebot mit dem höchsten Nutzwert gewinnt</li></ol>
<table class="t"><thead><tr><th>Kriterium</th><th>Gewicht</th><th>A Punkte</th><th>A gewichtet</th><th>B Punkte</th><th>B gewichtet</th></tr></thead><tbody>
<tr><td>Preis</td><td>40 %</td><td>8</td><td>3,20</td><td>6</td><td>2,40</td></tr>
<tr><td>Leistung</td><td>35 %</td><td>6</td><td>2,10</td><td>9</td><td>3,15</td></tr>
<tr><td>Service</td><td>25 %</td><td>7</td><td>1,75</td><td>8</td><td>2,00</td></tr>
<tr><td><b>Nutzwert</b></td><td>100 %</td><td></td><td><b>7,05</b></td><td></td><td><b>7,55</b></td></tr></tbody></table>
<p>Angebot B gewinnt, obwohl es teurer ist, weil Leistung und Service stark gewichtet sind.</p>
<div class="fehler"><b>Typischer Fehler:</b> Gewichte, die nicht 100 % ergeben, oder Punkte einfach addieren, ohne zu gewichten.</div>
<p><b>Wertschöpfung</b> ist der Mehrwert, den ein Unternehmen schafft: Wert der erzeugten Leistungen minus Vorleistungen (eingekaufte Waren und Dienste). IT-Systeme erhöhen die Wertschöpfung, wenn sie Abläufe schneller, günstiger oder besser machen.</p>
<div class="bsp"><b>Beispiel Wertschöpfung:</b> Ein Systemhaus verkauft fertig eingerichtete PCs für 1.300 €. Es kauft Gerät und Lizenzen für 950 € ein. Wertschöpfung: 1.300 − 950 = <b>350 €</b> pro PC. Davon werden Löhne, Miete und Gewinn bezahlt. Richtet ein automatisches Image die PCs schneller ein, kosten die 350 € weniger Arbeitszeit, und es bleibt mehr Gewinn.</div>`,
          check: {
            type: 'num',
            q: 'Kriterien: Preis 50 %, Qualität 30 %, Lieferzeit 20 %. Angebot C bekommt 6, 9 und 5 Punkte. Wie hoch ist der Nutzwert?',
            answer: 6.7,
            tol: 0.001,
            unit: '',
            explain: '6 × 0,5 = 3,0. 9 × 0,3 = 2,7. 5 × 0,2 = 1,0. Summe: 6,7.',
          },
        },
      ],
    },
  ],

  // ------------------------------------------------------------ Aufgabenbank
  // level: 1 Grundlagen, 2 Anwendung, 3 Prüfungsniveau
  questions: [
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Kriterien sind ökonomisch? (mehrere richtig)',
      options: ['Kaufpreis', 'Stromkosten im Betrieb', 'Recyclingfähigkeit', 'Wartungskosten'],
      answer: [0, 1, 3],
      explain:
        'Kaufpreis, Stromkosten und Wartung sind Kosten, also ökonomisch. Recyclingfähigkeit ist ein ökologisches Kriterium.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde vergleicht zwei Drucker nur nach dem Kaufpreis. Was rätst du ihm?',
      options: [
        'Den billigsten nehmen',
        'Auch die laufenden Kosten pro Seite über die Nutzungsdauer vergleichen (TCO)',
        'Den teuersten nehmen, der ist sicher besser',
        'Einen gebrauchten kaufen',
      ],
      answer: 1,
      explain:
        'Bei Druckern verursachen Toner oder Tinte oft den größten Teil der Kosten. Erst die Gesamtkosten über die Nutzungsdauer (TCO) zeigen das günstigere Gerät.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die Softwareart dem Beispiel zu.',
      pairs: [
        ['Systemsoftware', 'Betriebssystem'],
        ['Standardsoftware', 'Office-Paket'],
        ['Branchensoftware', 'ERP-System'],
        ['Entwicklungssystem', 'Compiler'],
      ],
      explain:
        'Betriebssystem = Systemsoftware, Office = Standardsoftware, ERP = Branchen- bzw. Unternehmenssoftware, Compiler = Entwicklungswerkzeug.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was macht ein Compiler?',
      options: [
        'Er führt Programme Zeile für Zeile aus',
        'Er übersetzt den gesamten Quelltext vor der Ausführung in Maschinencode',
        'Er sucht Fehler im laufenden Programm',
        'Er verwaltet Datenbanken',
      ],
      answer: 1,
      explain:
        'Der Compiler übersetzt vor der Ausführung. Ein Interpreter übersetzt zur Laufzeit Zeile für Zeile. Fehlersuche macht der Debugger.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Eine Arztpraxis möchte Patientendaten in einer Cloud-Software verwalten. Was muss vorher unbedingt geprüft werden?',
      options: [
        'Die Farbe der Oberfläche',
        'Serverstandort, DSGVO-Konformität und ein Vertrag zur Auftragsverarbeitung',
        'Ob die Software Spiele enthält',
        'Nur der Preis',
      ],
      answer: 1,
      explain:
        'Gesundheitsdaten sind besonders schützenswert (Art. 9 DSGVO). Bei Cloud-Diensten müssen Serverstandort, Sicherheit und ein AV-Vertrag geklärt sein.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne das Cloud-Modell zu.',
      pairs: [
        ['IaaS', 'gemietete virtuelle Server'],
        ['PaaS', 'Plattform zum Entwickeln und Betreiben eigener Apps'],
        ['SaaS', 'fertige Anwendung im Browser'],
        ['DaaS', 'kompletter Desktop aus der Cloud'],
      ],
      explain:
        'Je weiter unten in der Liste, desto mehr übernimmt der Anbieter für die Anwendung. Bei IaaS verwaltest du Betriebssystem und Software selbst.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welcher Arbeitsplatz braucht am ehesten eine dedizierte Grafikkarte?',
      options: [
        'Empfang mit Terminverwaltung',
        'Buchhaltung mit Tabellenkalkulation',
        'Konstruktion mit 3D-CAD',
        'Callcenter mit Headset',
      ],
      answer: 2,
      explain: '3D-CAD berechnet aufwendige Grafik. Für Büroanwendungen reicht integrierte Grafik.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wofür steht TDP bei einer CPU?',
      options: [
        'Total Data Performance',
        'Thermal Design Power: abzuführende Wärmeleistung in Watt',
        'Taktfrequenz pro Kern',
        'Anzahl der Threads',
      ],
      answer: 1,
      explain: 'Die TDP gibt an, wie viel Wärme die Kühlung abführen muss, und ist ein Hinweis auf den Stromverbrauch.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Ein Mitarbeiter hat eine starke Sehschwäche. Welche Maßnahmen helfen? (mehrere richtig)',
      options: ['Größerer Monitor', 'Bildschirmlupe', 'Hoher Kontrast in den Einstellungen', 'Schnellere SSD'],
      answer: [0, 1, 2],
      explain:
        'Größere Darstellung und hoher Kontrast helfen bei Sehschwäche. Eine SSD verbessert die Geschwindigkeit, nicht die Lesbarkeit.',
    },
    {
      id: 'q10',
      tk: 2,
      lv: 1,
      type: 'order',
      q: 'Bringe die OSI-Schichten in die richtige Reihenfolge, von Schicht 1 (unten) nach Schicht 7 (oben).',
      items: ['Bitübertragung', 'Sicherung', 'Vermittlung', 'Transport', 'Sitzung', 'Darstellung', 'Anwendung'],
      explain:
        '1 Bitübertragung, 2 Sicherung, 3 Vermittlung, 4 Transport, 5 Sitzung, 6 Darstellung, 7 Anwendung. Merksatz rückwärts: „Alle deutschen Studenten trinken verschiedene Sorten Bier“.',
    },
    {
      id: 'q11',
      tk: 2,
      lv: 1,
      type: 'match',
      q: 'Ordne Protokoll und Port zu.',
      pairs: [
        ['HTTPS', '443'],
        ['DNS', '53'],
        ['SSH', '22'],
        ['HTTP', '80'],
      ],
      explain: 'HTTPS 443, DNS 53, SSH 22, HTTP 80. Diese vier solltest du auswendig können.',
    },
    {
      id: 'q12',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Ein Benutzer erreicht Webseiten über die IP-Adresse, aber nicht über den Namen (z. B. www.beispiel.de). Welcher Dienst ist vermutlich gestört?',
      options: ['DHCP', 'DNS', 'SMTP', 'FTP'],
      answer: 1,
      explain:
        'DNS übersetzt Namen in IP-Adressen. Klappt die IP, aber nicht der Name, liegt das Problem bei der Namensauflösung. Prüfen z. B. mit nslookup.',
    },
    {
      id: 'q13',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Welche Aufgabe hat DHCP?',
      options: [
        'Webseiten verschlüsseln',
        'Geräten automatisch IP-Adresse, Subnetzmaske, Gateway und DNS-Server zuweisen',
        'E-Mails abrufen',
        'Dateien übertragen',
      ],
      answer: 1,
      explain:
        'DHCP verteilt die Netzwerkkonfiguration automatisch. Ohne DHCP müsste jede Adresse von Hand eingetragen werden.',
    },
    {
      id: 'q14',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne das Gerät der OSI-Schicht zu.',
      pairs: [
        ['Hub', 'Schicht 1'],
        ['Switch', 'Schicht 2'],
        ['Router', 'Schicht 3'],
        ['Access Point', 'Schicht 2 (WLAN zu LAN)'],
      ],
      explain:
        'Hub: Bits (1). Switch und Access Point: Frames mit MAC-Adressen (2). Router: Pakete mit IP-Adressen (3).',
    },
    {
      id: 'q15',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Was ist ein Vorteil von TCP gegenüber UDP?',
      options: [
        'Geringere Verzögerung',
        'Zuverlässige, bestätigte Übertragung mit erneutem Senden verlorener Daten',
        'Kein Verbindungsaufbau nötig',
        'Kleinere Header',
      ],
      answer: 1,
      explain:
        'TCP bestätigt den Empfang und sendet Verlorenes neu. Das kostet etwas Zeit, sichert aber vollständige Daten.',
    },
    {
      id: 'q16',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Was regelt man in einer Windows-Domäne mit Gruppenrichtlinien (GPO)?',
      options: [
        'Den Strompreis',
        'Zentrale Einstellungen wie Passwortregeln oder Softwareverteilung für viele Rechner',
        'Die Farbe der Netzwerkkabel',
        'Die WLAN-Frequenz der Nachbarn',
      ],
      answer: 1,
      explain: 'Gruppenrichtlinien setzen Einstellungen zentral für Benutzer und Computer der Domäne.',
    },
    {
      id: 'q17',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Ein Unternehmen mit 25 Mitarbeitenden arbeitet bisher im Peer-to-Peer-Netz. Dateien liegen verteilt auf einzelnen PCs. Welche Lösung empfiehlst du und warum?',
      options: [
        'So lassen, weil es kostenlos ist',
        'Client-Server mit zentralem Dateiserver und Domäne: zentrale Rechte, Datensicherung und Verwaltung',
        'Alle Dateien per E-Mail verschicken',
        'Jeder bekommt einen USB-Stick',
      ],
      answer: 1,
      explain:
        'Ab dieser Größe ist ein zentraler Server sinnvoll: eine Stelle für Datensicherung und Rechte, zentrale Benutzerverwaltung, weniger Datenchaos.',
    },
    {
      id: 'q18',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was bedeutet BYOD?',
      options: [
        'Build Your Own Database',
        'Bring Your Own Device: private Geräte werden dienstlich genutzt',
        'Backup Your Own Data',
        'Ein Dateisystem',
      ],
      answer: 1,
      explain:
        'Bei BYOD nutzen Beschäftigte private Geräte für die Arbeit. Das erfordert klare Regeln und Trennung der Daten, z. B. per MDM.',
    },
    {
      id: 'q19',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Welches Dateisystem erlaubt keine Dateien größer als 4 GB?',
      options: ['NTFS', 'exFAT', 'FAT32', 'ext4'],
      answer: 2,
      explain: 'FAT32 begrenzt Dateien auf 4 GB minus 1 Byte.',
    },
    {
      id: 'q20',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Welche Einstellung musst du im UEFI aktivieren, damit auf einem PC virtuelle Maschinen schnell laufen?',
      options: [
        'Secure Boot',
        'Hardware-Virtualisierung (Intel VT-x bzw. AMD-V)',
        'Legacy-Boot (CSM)',
        'Lüftersteuerung',
      ],
      answer: 1,
      explain: 'Hypervisoren nutzen die Virtualisierungsfunktionen der CPU. Sie sind oft ab Werk ausgeschaltet.',
    },
    {
      id: 'q21',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Welche Partitionstabelle brauchst du für ein 3-TB-Bootlaufwerk?',
      options: ['MBR', 'GPT', 'FAT32', 'Keine'],
      answer: 1,
      explain: 'MBR verwaltet höchstens 2 TiB. Für größere Datenträger braucht man GPT.',
    },
    {
      id: 'q22',
      tk: 3,
      lv: 1,
      type: 'match',
      q: 'Ordne das Dateisystem dem Betriebssystem zu, für das es typisch ist.',
      pairs: [
        ['NTFS', 'Windows'],
        ['APFS', 'macOS'],
        ['ext4', 'Linux'],
        ['exFAT', 'USB-Stick für alle Systeme'],
      ],
      explain:
        'NTFS ist Windows-Standard, APFS Apple-Standard, ext4 bei vielen Linux-Distributionen. exFAT ist der gemeinsame Nenner für Wechseldatenträger.',
    },
    {
      id: 'q23',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Welcher WLAN-Standard heißt Wi-Fi 6?',
      options: ['802.11n', '802.11ac', '802.11ax', '802.11be'],
      answer: 2,
      explain: '802.11n = Wi-Fi 4, 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6, 802.11be = Wi-Fi 7.',
    },
    {
      id: 'q24',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Firmen-WLAN soll jedem Mitarbeitenden eine eigene Anmeldung geben. Welche Lösung passt?',
      options: [
        'WPA2/WPA3-Personal mit einem gemeinsamen Passwort',
        'WPA2/WPA3-Enterprise mit RADIUS-Server (802.1X)',
        'Offenes WLAN',
        'WEP',
      ],
      answer: 1,
      explain:
        'Enterprise authentifiziert jeden Benutzer einzeln über einen RADIUS-Server. Bei PSK teilen sich alle ein Passwort. WEP ist unsicher.',
    },
    {
      id: 'q25',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Welches Kabel brauchst du mindestens für 10GBASE-T über 90 m?',
      options: ['Cat 5', 'Cat 5e', 'Cat 6', 'Cat 6A'],
      answer: 3,
      explain: 'Cat 6A schafft 10 Gbit/s über die vollen 100 m. Cat 6 nur bis etwa 55 m.',
    },
    {
      id: 'q26',
      tk: 3,
      lv: 1,
      type: 'multi',
      q: 'Welche Vorteile hat Glasfaser gegenüber Kupfer? (mehrere richtig)',
      options: [
        'unempfindlich gegen elektromagnetische Störungen',
        'größere Reichweite',
        'galvanische Trennung zwischen Gebäuden',
        'immer billiger in der Verlegung',
      ],
      answer: [0, 1, 2],
      explain:
        'Glasfaser ist störsicher, reicht weiter und trennt elektrisch. Sie ist aber meist teurer in Verlegung und Technik.',
    },
    {
      id: 'q27',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Wie viele Sekunden dauert es, 1,5 GB über eine 1-Gbit/s-Leitung zu übertragen (dezimal, ohne Overhead)?',
      answer: 12,
      tol: 0.01,
      unit: 's',
      explain:
        '1,5 GB = 1.500.000.000 Byte × 8 = 12.000.000.000 Bit. 1 Gbit/s = 1.000.000.000 Bit/s. 12.000.000.000 ÷ 1.000.000.000 = 12 s.',
    },
    {
      id: 'q28',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Ein Backup von 120 GB soll über 250 Mbit/s übertragen werden. Wie viele Minuten dauert das (dezimal, ohne Overhead)?',
      answer: 64,
      tol: 0.05,
      unit: 'min',
      explain: '120 GB × 8 = 960.000.000.000 Bit. ÷ 250.000.000 Bit/s = 3.840 s. 3.840 ÷ 60 = 64 min.',
    },
    {
      id: 'q29',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Eine 4,5-GiB-Datei wird über 100 Mbit/s übertragen. Wie viele Sekunden dauert das? (auf ganze Sekunden runden)',
      answer: 387,
      tol: 1,
      unit: 's',
      explain:
        '4,5 GiB = 4,5 × 1.073.741.824 = 4.831.838.208 Byte × 8 = 38.654.705.664 Bit. ÷ 100.000.000 = 386,5 s ≈ 387 s. Achtung: GiB ist binär, die Datenrate dezimal.',
    },
    {
      id: 'q30',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Wie viele MB (dezimal) braucht ein unkomprimiertes Bild mit 3840 × 2160 Pixeln und 24 Bit Farbtiefe? (2 Nachkommastellen)',
      answer: 24.88,
      tol: 0.01,
      unit: 'MB',
      explain: '3840 × 2160 × 24 = 199.065.600 Bit ÷ 8 = 24.883.200 Byte ≈ 24,88 MB.',
    },
    {
      id: 'q31',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Ein unkomprimiertes Video: 1280 × 720 Pixel, 24 Bit, 30 fps, 60 Sekunden. Wie viele GB (dezimal) sind das? (2 Nachkommastellen)',
      answer: 4.98,
      tol: 0.01,
      unit: 'GB',
      explain: 'Ein Bild: 1280 × 720 × 24 ÷ 8 = 2.764.800 Byte. × 30 fps × 60 s = 4.976.640.000 Byte ≈ 4,98 GB.',
    },
    {
      id: 'q32',
      tk: 3,
      lv: 1,
      type: 'num',
      q: 'Wie viele Byte sind 1 KiB?',
      answer: 1024,
      tol: 0,
      unit: 'Byte',
      explain: 'KiB ist binär: 2¹⁰ = 1.024 Byte. 1 kB (dezimal) wären 1.000 Byte.',
    },
    {
      id: 'q33',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Ein Kunde wundert sich: Seine 2-TB-Festplatte zeigt Windows mit weniger Speicher an. Wie viele GiB sind 2 TB? (1 Nachkommastelle)',
      answer: 1862.6,
      tol: 0.1,
      unit: 'GiB',
      explain:
        '2 TB = 2.000.000.000.000 Byte. ÷ 1.073.741.824 = 1.862,6 GiB. Windows schreibt dafür „1,81 TB“ bzw. „1862 GB“.',
    },
    {
      id: 'q34',
      tk: 3,
      lv: 1,
      type: 'num',
      q: 'Ein Gerät nimmt an 230 V eine Leistung von 69 W auf. Wie groß ist der Strom in Ampere?',
      answer: 0.3,
      tol: 0.001,
      unit: 'A',
      explain: 'I = P ÷ U = 69 W ÷ 230 V = 0,3 A.',
    },
    {
      id: 'q35',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Ein Server läuft 24 h an 365 Tagen mit durchschnittlich 250 W. Wie viele kWh braucht er pro Jahr?',
      answer: 2190,
      tol: 0.5,
      unit: 'kWh',
      explain: '24 × 365 = 8.760 h. 0,25 kW × 8.760 h = 2.190 kWh.',
    },
    {
      id: 'q36',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Ein Büro hat 12 PCs mit je 90 W, Betrieb 8 h an 230 Tagen. Wie viel kostet der Strom im Jahr bei 0,30 €/kWh?',
      answer: 596.16,
      tol: 0.01,
      unit: '€',
      explain: '12 × 90 W = 1.080 W = 1,08 kW. 8 × 230 = 1.840 h. 1,08 × 1.840 = 1.987,2 kWh. × 0,30 € = 596,16 €.',
    },
    {
      id: 'q37',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Alter PC: 180 W, neuer PC: 60 W. Beide laufen 2.000 h im Jahr. Wie viel Euro spart der neue PC pro Jahr bei 0,30 €/kWh?',
      answer: 72,
      tol: 0.01,
      unit: '€',
      explain: 'Differenz 120 W = 0,12 kW. 0,12 × 2.000 h = 240 kWh. 240 × 0,30 € = 72 € Ersparnis pro Jahr.',
    },
    {
      id: 'q38',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Neuer PC kostet 600 € und spart 75 € Strom pro Jahr gegenüber dem alten. Nach wie vielen Jahren hat sich die Anschaffung allein durch Stromersparnis amortisiert?',
      answer: 8,
      tol: 0.01,
      unit: 'Jahre',
      explain:
        'Amortisationszeit = Investition ÷ jährliche Ersparnis = 600 ÷ 75 = 8 Jahre. Allein wegen Strom lohnt sich der Tausch also kaum, wohl aber wegen Leistung und Sicherheit.',
    },
    {
      id: 'q39',
      tk: 3,
      lv: 2,
      type: 'num',
      q: 'Die Komponenten brauchen 400 W. Das Netzteil hat 88 % Wirkungsgrad. Wie viele Watt nimmt es aus der Steckdose auf? (1 Nachkommastelle)',
      answer: 454.5,
      tol: 0.1,
      unit: 'W',
      explain: 'P_zu = P_ab ÷ η = 400 ÷ 0,88 = 454,5 W.',
    },
    {
      id: 'q40',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Wie hoch ist die Verlustleistung eines Netzteils, das 500 W abgibt und einen Wirkungsgrad von 80 % hat?',
      answer: 125,
      tol: 0.1,
      unit: 'W',
      explain: 'P_zu = 500 ÷ 0,8 = 625 W. Verlust = 625 − 500 = 125 W.',
    },
    {
      id: 'q41',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was sagt das CE-Zeichen aus?',
      options: [
        'Das Produkt ist besonders umweltfreundlich',
        'Der Hersteller erklärt, dass das Produkt die EU-Vorschriften erfüllt',
        'Das Produkt wurde vom TÜV geprüft',
        'Das Produkt ist besonders sparsam',
      ],
      answer: 1,
      explain: 'CE ist eine Konformitätserklärung des Herstellers, kein Qualitäts- oder Umweltsiegel.',
    },
    {
      id: 'q42',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Welche Siegel beziehen sich auf Umwelt oder Energieeffizienz? (mehrere richtig)',
      options: ['Blauer Engel', 'TCO Certified', 'EU-Energielabel', 'CE'],
      answer: [0, 1, 2],
      explain:
        'Blauer Engel, TCO Certified und EU-Energielabel bewerten Umwelt bzw. Energie. CE ist nur eine Herstellererklärung.',
    },
    {
      id: 'q43',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne die Kosten zu.',
      pairs: [
        ['Leasingrate', 'fixe Kosten'],
        ['Tonerkosten pro Seite', 'variable Kosten'],
        ['Kreditzinsen', 'Finanzierungskosten'],
        ['Office-Abo', 'Lizenzkosten'],
      ],
      explain:
        'Die Leasingrate bleibt gleich (fix), Toner wächst mit der Menge (variabel), Zinsen sind Finanzierungskosten, ein Software-Abo ist Lizenzkosten.',
    },
    {
      id: 'q44',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Kopierer X: 2.000 € Kauf, 0,01 € pro Seite. Kopierer Y: 800 € Kauf, 0,025 € pro Seite. Ab wie vielen Seiten ist X günstiger?',
      answer: 80000,
      tol: 0,
      unit: 'Seiten',
      explain: '(2.000 − 800) ÷ (0,025 − 0,01) = 1.200 ÷ 0,015 = 80.000 Seiten. Darüber ist X günstiger.',
    },
    {
      id: 'q45',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Listenpreis 850 €, 5 % Rabatt, 2 % Skonto, 12 € Versand. Bezugspreis in Euro? (2 Nachkommastellen)',
      answer: 803.35,
      tol: 0.01,
      unit: '€',
      explain: '850 − 42,50 = 807,50 €. − 2 % (16,15) = 791,35 €. + 12 € = 803,35 €.',
    },
    {
      id: 'q46',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Nutzwertanalyse: Preis 30 %, Leistung 50 %, Service 20 %. Angebot D erhält 9, 6 und 7 Punkte. Nutzwert? (2 Nachkommastellen)',
      answer: 7.1,
      tol: 0.001,
      unit: '',
      explain: '9 × 0,3 = 2,7. 6 × 0,5 = 3,0. 7 × 0,2 = 1,4. Summe 7,10.',
    },
    {
      id: 'q47',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Welcher Vorteil spricht für Leasing?',
      options: [
        'Man wird sofort Eigentümer',
        'Es schont die Liquidität, weil keine hohe Einmalzahlung nötig ist',
        'Es ist immer am billigsten',
        'Es gibt keine Vertragsbindung',
      ],
      answer: 1,
      explain:
        'Leasing verteilt die Kosten auf monatliche Raten. Insgesamt ist es meist teurer als Kauf, und man bleibt an den Vertrag gebunden.',
    },
    {
      id: 'q48',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Für welches Szenario passt Pay-per-Use am besten?',
      options: [
        'Ein Server, der rund um die Uhr gleichmäßig voll ausgelastet ist',
        'Rechenleistung, die nur zum Monatsabschluss stark gebraucht wird',
        'Ein Bürostuhl',
        'Ein Monitor am festen Arbeitsplatz',
      ],
      answer: 1,
      explain:
        'Bei stark schwankender Nutzung zahlt man nur, was man braucht. Bei gleichmäßig hoher Nutzung sind Kauf oder feste Verträge meist günstiger.',
    },
    {
      id: 'q49',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Ein Notebook kostet 1.500 € und wird linear über 3 Jahre abgeschrieben. Wie hoch ist der jährliche Abschreibungsbetrag?',
      answer: 500,
      tol: 0,
      unit: '€',
      explain: 'Lineare Abschreibung: 1.500 € ÷ 3 Jahre = 500 € pro Jahr.',
    },
    {
      id: 'q50',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Welche Kriterien gehören zum qualitativen Angebotsvergleich? (mehrere richtig)',
      options: ['Lieferzeit', 'Garantie und Service', 'Skonto', 'Zuverlässigkeit des Lieferanten'],
      answer: [0, 1, 3],
      explain:
        'Skonto ist ein Zahlenwert und gehört zum quantitativen Vergleich. Lieferzeit, Service und Zuverlässigkeit sind qualitative Kriterien.',
    },
    {
      id: 'q51',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'In einer Nutzwertanalyse ergeben die Gewichte 40 %, 30 % und 20 %. Was ist falsch?',
      options: [
        'Nichts',
        'Die Gewichte ergeben nur 90 %, sie müssen zusammen 100 % ergeben',
        'Es dürfen nur zwei Kriterien sein',
        'Gewichte gibt es nicht',
      ],
      answer: 1,
      explain: 'Die Gewichtungen müssen zusammen 100 % (bzw. 1,0) ergeben, sonst ist der Vergleich verzerrt.',
    },
    {
      id: 'q52',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Cloud-Speicher kostet 4 € pro Nutzer und Monat für 15 Nutzer. Ein eigenes NAS kostet 1.800 € plus 15 € Strom pro Monat. Nach wie vielen Monaten ist das NAS günstiger? (ganze Monate, erster Monat, in dem NAS günstiger ist)',
      answer: 41,
      tol: 0,
      unit: 'Monate',
      explain:
        'Cloud: 15 × 4 = 60 € pro Monat. NAS: 1.800 € + 15 € pro Monat. Gleich bei 1.800 ÷ (60 − 15) = 40 Monaten. Ab Monat 41 ist das NAS günstiger. Nicht vergessen: Wartung und Backup des NAS kosten zusätzlich Zeit.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Welcher Drucker passt am besten?',
      pairs: [
        ['Büro druckt täglich Hunderte Textseiten', 'Laserdrucker'],
        ['Fotostudio druckt einzelne Farbfotos', 'Tintenstrahldrucker'],
        ['Versand druckt Paketetiketten', 'Thermodrucker'],
        ['Lieferschein mit Durchschlag', 'Nadeldrucker'],
      ],
      explain:
        'Laser: schnell und günstig bei viel Text. Tinte: gute Fotos. Thermo: Etiketten und Bons. Nadeldrucker schlagen mechanisch auf das Papier und schaffen deshalb Durchschläge.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Ein PC braucht: CPU 95 W, Grafikkarte 165 W, alle übrigen Teile 60 W. Das Netzteil soll 25 % Reserve haben. Wie viel Watt muss es mindestens leisten?',
      answer: 400,
      tol: 0.5,
      unit: 'W',
      explain: '95 + 165 + 60 = 320 W. 320 × 1,25 = 400 W.',
    },
    {
      id: 'qx3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Notebook hat einen USB-C-Anschluss. Was weißt du dadurch sicher?',
      options: [
        'Es überträgt 40 Gbit/s',
        'Nur die Form des Steckers, alles andere steht im Datenblatt',
        'Man kann immer einen Monitor anschließen',
        'Es lädt immer mit 240 W',
      ],
      answer: 1,
      explain: 'USB-C beschreibt nur die Bauform. Geschwindigkeit, Bildausgabe und Laden stehen im Datenblatt.',
    },
    {
      id: 'qx4',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Eine Firma mietet einen virtuellen Server (IaaS). Wer muss die Sicherheitsupdates des Betriebssystems einspielen?',
      options: [
        'Der Cloud-Anbieter',
        'Die Firma selbst',
        'Niemand, in der Cloud sind Updates unnötig',
        'Der Internetanbieter',
      ],
      answer: 1,
      explain:
        'Bei IaaS liefert der Anbieter nur die Infrastruktur. Betriebssystem, Updates, Anwendungen und Daten sind Sache des Kunden. Bei PaaS und SaaS macht der Anbieter die Updates des Betriebssystems.',
    },
    {
      id: 'qx5',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne dem unverschlüsselten Protokoll die sichere Alternative zu.',
      pairs: [
        ['HTTP', 'HTTPS'],
        ['Telnet', 'SSH'],
        ['FTP', 'SFTP'],
        ['IMAP', 'IMAPS'],
      ],
      explain: 'Unverschlüsselte Protokolle übertragen Passwörter lesbar. Deshalb nutzt man die sicheren Varianten.',
    },
    {
      id: 'qx6',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde beschwert sich öffentlich auf der Social-Media-Seite deiner Firma und nennt dabei seine Vertragsnummer. Was ist richtig?',
      options: [
        'Den Vertrag öffentlich im Kommentar besprechen',
        'Freundlich antworten und das Gespräch in eine private Nachricht oder ans Telefon verlegen',
        'Den Kommentar ohne Antwort stehen lassen',
        'Mit dem privaten Konto zurückschreiben',
      ],
      answer: 1,
      explain: 'Freundlich und schnell reagieren, aber persönliche Daten nicht öffentlich besprechen.',
    },
    {
      id: 'qx7',
      tk: 3,
      lv: 2,
      type: 'order',
      q: 'Was passiert beim Start eines PCs? Bringe die Schritte in die richtige Reihenfolge.',
      items: [
        'PC einschalten',
        'Selbsttest der Hardware (POST)',
        'Startlaufwerk nach Bootreihenfolge suchen',
        'Bootloader laden',
        'Betriebssystem starten',
      ],
      explain:
        'Erst prüft die Firmware die Hardware (POST), dann sucht sie das Startlaufwerk, lädt den Bootloader, und dieser startet das Betriebssystem.',
    },
    {
      id: 'qx8',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Drei Access Points stehen in einem Flur und nutzen 2,4 GHz. Welche Kanäle wählst du?',
      options: ['1, 2 und 3', '1, 6 und 11', 'alle auf Kanal 6', '5, 6 und 7'],
      answer: 1,
      explain:
        'Nur die Kanäle 1, 6 und 11 überlappen sich bei 2,4 GHz nicht. Gleiche oder benachbarte Kanäle stören sich.',
    },
    {
      id: 'qx9',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Eine Leitung hat 50 Mbit/s, davon sind 80 % für Nutzdaten verfügbar. Wie viele Sekunden dauert die Übertragung von 600 MB (dezimal)?',
      answer: 120,
      tol: 0.5,
      unit: 's',
      explain:
        'Netto: 50 × 0,8 = 40 Mbit/s = 40.000.000 Bit/s. 600.000.000 Byte × 8 = 4.800.000.000 Bit. ÷ 40.000.000 = 120 s.',
    },
    {
      id: 'qx10',
      tk: 3,
      lv: 3,
      type: 'num',
      q: 'Eine Datensicherung mit 90 GB (dezimal) muss in 2 Stunden übertragen sein. Welche Datenrate in Mbit/s ist mindestens nötig (ohne Overhead)?',
      answer: 100,
      tol: 0.1,
      unit: 'Mbit/s',
      explain:
        '90.000.000.000 × 8 = 720.000.000.000 Bit. 2 h = 7.200 s. 720.000.000.000 ÷ 7.200 = 100.000.000 Bit/s = 100 Mbit/s.',
    },
    {
      id: 'qx11',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Eine Firma leiht 8.000 € für ein Jahr und zahlt 4,5 % Zinsen pro Jahr. Rückzahlung am Ende des Jahres. Wie hoch sind die Finanzierungskosten in Euro?',
      answer: 360,
      tol: 0.01,
      unit: '€',
      explain: '8.000 × 0,045 = 360 €.',
    },
    {
      id: 'qx12',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Festplatte A: 4 TB für 100 €. Festplatte B: 8 TB für 168 €. Welche hat das bessere Preis-Leistungs-Verhältnis?',
      options: ['A mit 25 € pro TB', 'B mit 21 € pro TB', 'Beide sind gleich', 'A, weil sie weniger kostet'],
      answer: 1,
      explain: 'A: 100 ÷ 4 = 25 € pro TB. B: 168 ÷ 8 = 21 € pro TB. Der kleinere Preis pro TB ist besser.',
    },
    {
      id: 'qx13',
      tk: 4,
      lv: 2,
      type: 'num',
      q: 'Ein Systemhaus verkauft ein eingerichtetes Notebook für 1.150 €. Gerät und Lizenz wurden für 870 € eingekauft. Wie hoch ist die Wertschöpfung in Euro?',
      answer: 280,
      tol: 0,
      unit: '€',
      explain: 'Wertschöpfung = Wert der Leistung − Vorleistungen = 1.150 − 870 = 280 €.',
    },
  ],

  // ------------------------------------------------------------ Karteikarten
  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Drei Kriteriengruppen für die Auswahl von IT-Systemen?',
      b: 'Funktional (kann es die Aufgabe?), ökonomisch (was kostet es über die Nutzungsdauer?), ökologisch (wie belastet es die Umwelt?).',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Was ist TCO?',
      b: 'Total Cost of Ownership: alle einmaligen und laufenden Kosten eines Systems über die gesamte Nutzungsdauer.',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Rechtsgrundlage für Bildschirmarbeitsplätze?',
      b: 'Arbeitsstättenverordnung (ArbStättV), Anhang 6. Normen: DIN EN ISO 9241.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Was ist Barrierefreiheit bei IT?',
      b: 'Menschen mit Behinderungen können das System ohne fremde Hilfe nutzen. Regeln: BFSG (seit 28.06.2025), BITV 2.0, WCAG.',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'Threads bei Hyper-Threading/SMT?',
      b: 'Ein Kern bearbeitet zwei Befehlsströme. Threads = Kerne × 2.',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'Warum ist RAM flüchtig?',
      b: 'Er hält Daten nur mit Stromversorgung. Ohne Strom ist der Inhalt verloren.',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'HDD vs. SSD: drei Unterschiede?',
      b: 'SSD: viel schneller, keine Mechanik (stoßfest, leise), teurer pro TB. HDD: günstig pro TB, empfindlich, langsamer.',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'Was zeigt 80 PLUS?',
      b: 'Effizienzsiegel für Netzteile: mindestens 80 % Wirkungsgrad bei 20, 50 und 100 % Last. Stufen Bronze bis Titanium.',
    },
    {
      id: 'c9',
      tk: 1,
      f: 'Compiler vs. Interpreter?',
      b: 'Compiler übersetzt den ganzen Quelltext vor der Ausführung. Interpreter übersetzt und führt zur Laufzeit Zeile für Zeile aus.',
    },
    {
      id: 'c10',
      tk: 1,
      f: 'ERP, SCM, CRM?',
      b: 'ERP: Unternehmensressourcen (Einkauf, Lager, Finanzen). SCM: Lieferkette. CRM: Kundenbeziehungen.',
    },
    {
      id: 'c11',
      tk: 1,
      f: 'IaaS, PaaS, SaaS, DaaS?',
      b: 'IaaS: virtuelle Infrastruktur. PaaS: Plattform für eigene Apps. SaaS: fertige Anwendung. DaaS: Desktop aus der Cloud.',
    },
    {
      id: 'c12',
      tk: 1,
      f: 'Was ist ein Thin Client?',
      b: 'Einfaches Endgerät mit wenig Rechenleistung, das einen virtuellen Desktop vom Server anzeigt.',
    },
    {
      id: 'c13',
      tk: 2,
      f: 'Die 7 OSI-Schichten von unten?',
      b: '1 Bitübertragung, 2 Sicherung, 3 Vermittlung, 4 Transport, 5 Sitzung, 6 Darstellung, 7 Anwendung.',
    },
    {
      id: 'c14',
      tk: 2,
      f: 'TCP vs. UDP?',
      b: 'TCP: verbindungsorientiert, zuverlässig, mit Bestätigung (Web, Mail). UDP: verbindungslos, schnell, ohne Bestätigung (Video, VoIP, DNS).',
    },
    { id: 'c15', tk: 2, f: 'Ports: HTTP, HTTPS, DNS, SSH?', b: 'HTTP 80, HTTPS 443, DNS 53, SSH 22.' },
    { id: 'c16', tk: 2, f: 'Ports: SMTP, IMAP, POP3, RDP?', b: 'SMTP 25 (587), IMAP 143, POP3 110, RDP 3389.' },
    { id: 'c17', tk: 2, f: 'Aufgabe von DNS?', b: 'Übersetzt Namen (www.beispiel.de) in IP-Adressen.' },
    {
      id: 'c18',
      tk: 2,
      f: 'Aufgabe von DHCP?',
      b: 'Vergibt automatisch IP-Adresse, Subnetzmaske, Standardgateway und DNS-Server.',
    },
    {
      id: 'c19',
      tk: 2,
      f: 'Was ist eine Domäne (Windows)?',
      b: 'Zentral verwaltetes Netz von Benutzern und Computern, Verwaltung durch Active Directory auf dem Domänencontroller.',
    },
    {
      id: 'c20',
      tk: 2,
      f: 'Client-Server: Vor- und Nachteil?',
      b: 'Vorteil: zentrale Verwaltung und Sicherung. Nachteil: Server ist Single Point of Failure.',
    },
    {
      id: 'c21',
      tk: 2,
      f: 'Was ist MDM?',
      b: 'Mobile Device Management: zentrale Verwaltung mobiler Geräte (Apps, Richtlinien, Sperren, Fernlöschen).',
    },
    {
      id: 'c22',
      tk: 3,
      f: 'Switch vs. Router?',
      b: 'Switch: Schicht 2, MAC-Adressen, innerhalb eines Netzes. Router: Schicht 3, IP-Adressen, verbindet Netze.',
    },
    { id: 'c23', tk: 3, f: 'Maximale Länge eines Kupfer-Ethernet-Segments?', b: '100 m.' },
    {
      id: 'c24',
      tk: 3,
      f: 'Multimode vs. Singlemode?',
      b: 'Multimode: dicker Kern, einige hundert Meter, im Gebäude. Singlemode: ca. 9 µm, viele Kilometer.',
    },
    { id: 'c25', tk: 3, f: 'Wi-Fi 4, 5, 6, 7 = welche Standards?', b: '802.11n, 802.11ac, 802.11ax, 802.11be.' },
    {
      id: 'c26',
      tk: 3,
      f: '2,4 GHz vs. 5 GHz?',
      b: '2,4 GHz: mehr Reichweite, mehr Störungen. 5 GHz: höhere Datenrate, weniger Reichweite.',
    },
    {
      id: 'c27',
      tk: 3,
      f: 'WPA-Personal vs. WPA-Enterprise?',
      b: 'Personal: ein gemeinsames Passwort (PSK). Enterprise: individuelle Anmeldung über RADIUS (802.1X).',
    },
    {
      id: 'c28',
      tk: 3,
      f: 'BIOS vs. UEFI: drei Unterschiede?',
      b: 'UEFI: GPT-Boot über 2 TiB, Secure Boot, grafische Oberfläche, schnellerer Start.',
    },
    {
      id: 'c29',
      tk: 3,
      f: 'MBR vs. GPT?',
      b: 'MBR: max. 2 TiB, 4 primäre Partitionen. GPT: sehr große Datenträger, bis 128 Partitionen (Windows), Sicherungskopie.',
    },
    { id: 'c30', tk: 3, f: 'Grenze von FAT32?', b: 'Maximal 4 GB pro Datei, keine Zugriffsrechte.' },
    {
      id: 'c31',
      tk: 3,
      f: 'Was ist Journaling?',
      b: 'Änderungen werden zuerst protokolliert, damit das Dateisystem nach einem Absturz schnell konsistent ist (NTFS, ext4).',
    },
    {
      id: 'c32',
      tk: 3,
      f: 'Formel Übertragungszeit?',
      b: 't = Datenmenge in Bit ÷ Datenrate in Bit/s. Byte × 8 nicht vergessen.',
    },
    {
      id: 'c33',
      tk: 3,
      f: '1 MB vs. 1 MiB?',
      b: '1 MB = 1.000.000 Byte (dezimal). 1 MiB = 1.048.576 Byte (binär, 1.024²).',
    },
    {
      id: 'c34',
      tk: 3,
      f: 'Formel Bildgröße unkomprimiert?',
      b: 'Breite × Höhe × Farbtiefe (Bit). Für Byte durch 8 teilen.',
    },
    { id: 'c35', tk: 3, f: 'Formel elektrische Leistung?', b: 'P = U × I (Watt = Volt × Ampere).' },
    {
      id: 'c36',
      tk: 3,
      f: 'Formel Energie und Kosten?',
      b: 'Energie (kWh) = Leistung (kW) × Zeit (h). Kosten = kWh × Preis pro kWh.',
    },
    { id: 'c37', tk: 3, f: 'Formel Wirkungsgrad?', b: 'η = P_ab ÷ P_zu. Aufgenommene Leistung P_zu = P_ab ÷ η.' },
    {
      id: 'c38',
      tk: 3,
      f: 'Ist CE ein Gütesiegel?',
      b: 'Nein. CE ist eine Erklärung des Herstellers, dass EU-Vorschriften erfüllt sind.',
    },
    {
      id: 'c39',
      tk: 4,
      f: 'Fixe vs. variable Kosten?',
      b: 'Fix: unabhängig von der Menge (Miete, Leasingrate). Variabel: steigen mit der Menge (Kosten pro Seite).',
    },
    {
      id: 'c40',
      tk: 4,
      f: 'Formel kritische Menge?',
      b: '(Fixkosten A − Fixkosten B) ÷ (variable Kosten B − variable Kosten A).',
    },
    {
      id: 'c41',
      tk: 4,
      f: 'Schema Bezugskalkulation?',
      b: 'Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.',
    },
    {
      id: 'c42',
      tk: 4,
      f: 'Kauf vs. Leasing?',
      b: 'Kauf: Eigentum, insgesamt meist günstiger, bindet Kapital. Leasing: schont Liquidität, planbar, oft teurer, kein Eigentum.',
    },
    {
      id: 'c43',
      tk: 4,
      f: 'Schritte der Nutzwertanalyse?',
      b: 'Kriterien festlegen, gewichten (100 %), Punkte vergeben, Punkte × Gewicht, summieren, höchster Nutzwert gewinnt.',
    },
    { id: 'c44', tk: 4, f: 'Was ist Wertschöpfung?', b: 'Wert der erzeugten Leistungen minus Vorleistungen.' },
    {
      id: 'c45',
      tk: 3,
      f: 'Kenngrößen einer Netzwerkkarte?',
      b: 'Datenrate (1/2,5/10 Gbit/s), Anschluss (RJ45, SFP+), Bauform (onboard, PCIe, USB), MAC-Adresse, Wake-on-LAN.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Laser-, Tintenstrahl-, Thermo-, Nadeldrucker?',
      b: 'Laser: viel Text, schnell. Tinte: Fotos, günstig im Kauf. Thermo: Etiketten, Bons. Nadel: Durchschläge.',
    },
    {
      id: 'cx2',
      tk: 1,
      f: 'Was sagt USB-C aus?',
      b: 'Nur die Form des Steckers. Datenrate, Bild und Ladeleistung stehen im Datenblatt.',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Vier Risikostufen im EU AI Act?',
      b: 'Unannehmbar (verboten), hoch (strenge Pflichten), begrenzt (Transparenz), minimal (keine besonderen Pflichten).',
    },
    {
      id: 'cx4',
      tk: 2,
      f: 'Wie findet DNS eine Adresse?',
      b: 'Eigener Cache, dann der eingetragene DNS-Server, dann weitere DNS-Server im Internet. Ergebnis ist die IP-Adresse.',
    },
    {
      id: 'cx5',
      tk: 3,
      f: 'POST?',
      b: 'Power-On Self-Test: Selbsttest der Hardware direkt nach dem Einschalten, vor dem Laden des Betriebssystems.',
    },
    { id: 'cx6', tk: 3, f: 'Überlappungsfreie Kanäle bei 2,4 GHz?', b: '1, 6 und 11.' },
    {
      id: 'cx7',
      tk: 3,
      f: 'Datenrate mit Overhead?',
      b: 'Nettodatenrate = Bruttodatenrate × nutzbarer Anteil. Beispiel: 100 Mbit/s × 0,8 = 80 Mbit/s.',
    },
    {
      id: 'cx8',
      tk: 4,
      f: 'Preis-Leistungs-Verhältnis berechnen?',
      b: 'Preis ÷ Leistung, zum Beispiel Euro pro Terabyte. Der kleinere Wert ist besser.',
    },
  ],

  // Zu welcher Lektion gehört welche Karte und Aufgabe (für „nur Gelerntes üben“)
  map: {
    l1: ['c1', 'c2', 'c3', 'c4', 'q1', 'q2', 'q9'],
    l2: ['c5', 'c6', 'c7', 'c8', 'c22', 'q7', 'q8', 'qx1', 'qx2', 'qx3', 'cx1', 'cx2'],
    l3: ['c23', 'c24', 'c25', 'c26', 'c27', 'c45', 'q23', 'q24', 'q25', 'q26', 'qx8', 'cx6'],
    l4: [
      'c13',
      'c14',
      'c15',
      'c16',
      'c17',
      'c18',
      'c19',
      'c20',
      'c21',
      'q18',
      'q10',
      'q11',
      'q12',
      'q13',
      'q14',
      'q15',
      'q16',
      'q17',
      'qx5',
      'qx6',
      'cx4',
    ],
    l5: ['c9', 'c10', 'c11', 'c12', 'q3', 'q4', 'q5', 'q6', 'qx4', 'cx3'],
    l6: ['c28', 'c29', 'c30', 'c31', 'q19', 'q20', 'q21', 'q22', 'qx7', 'cx5'],
    l7: ['c32', 'c33', 'c34', 'q27', 'q28', 'q29', 'q30', 'q31', 'q32', 'q33', 'qx9', 'qx10', 'cx7'],
    l8: ['c35', 'c36', 'c37', 'c38', 'q34', 'q35', 'q36', 'q37', 'q38', 'q39', 'q40', 'q41', 'q42'],
    l9: [
      'c39',
      'c40',
      'c41',
      'c42',
      'c43',
      'c44',
      'q43',
      'q44',
      'q45',
      'q46',
      'q47',
      'q48',
      'q49',
      'q50',
      'q51',
      'q52',
      'qx11',
      'qx12',
      'qx13',
      'cx8',
    ],
  },
};

export default fk03;
