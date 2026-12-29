// Fragenkomplex 01: Planen, Vorbereiten und Durchführen von Arbeitsaufgaben in Abstimmung mit den
// kundenspezifischen Geschäfts- und Leistungsprozessen (IHK-Prüfungskatalog AP1, LF 1, 2, 3, 5, 6).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk01: FkContent = {
  id: 'fk01',
  nr: '01',
  tks: {
    1: 'Merkmale und Methoden des Projektmanagements',
    2: 'Machbarkeit und Wirtschaftlichkeit von Projekten',
    3: 'Arbeitsaufgaben in Geschäfts- und Leistungsprozessen',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Was ist ein Projekt? Ziele, Phasen, Wasserfall und Scrum',
      min: 45,
      goal: 'Du kannst die Merkmale eines Projekts nennen, Ziele nach SMART formulieren, Meilensteine setzen und Wasserfallmodell und Scrum unterscheiden.',
      sum: [
        'Ein Projekt ist einmalig, hat ein klares Ziel, ist zeitlich, finanziell und personell begrenzt und hat eine eigene Organisation.',
        'Magisches Dreieck: Zeit, Kosten und Qualität beeinflussen sich gegenseitig.',
        'SMART: spezifisch, messbar, attraktiv, realistisch, terminiert.',
        'Meilensteine sind überprüfbare Zwischenergebnisse zu einem festen Termin, sie haben keine Dauer.',
        'Wasserfall: Phasen nacheinander, gut bei festen Anforderungen. Scrum: kurze Sprints, gut bei sich ändernden Anforderungen.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, wann du Scrum und wann das Wasserfallmodell empfehlen würdest.',
        a: 'Das Wasserfallmodell passt, wenn die Anforderungen von Anfang an klar und stabil sind, zum Beispiel beim Austausch von 20 Arbeitsplatz-PCs nach festem Pflichtenheft. Die Phasen laufen nacheinander ab, das ist gut planbar. Scrum passt, wenn sich Anforderungen noch ändern oder der Kunde früh Ergebnisse sehen will, zum Beispiel bei einer neuen App. In kurzen Sprints entsteht jeweils ein nutzbares Teilergebnis, und der Kunde gibt regelmäßig Rückmeldung.',
      },
      sections: [
        {
          h: 'Merkmale eines Projekts',
          body: `<p>Nicht jede Aufgabe ist ein Projekt. Ein <b>Projekt</b> ist nach DIN 69901 ein Vorhaben, das im Wesentlichen durch die <b>Einmaligkeit der Bedingungen</b> gekennzeichnet ist. Typische Merkmale:</p>
<ul><li><b>Einmaligkeit:</b> so noch nicht durchgeführt (keine Routine)</li>
<li><b>Klare Zielvorgabe:</b> ein definiertes Ergebnis</li>
<li><b>Begrenzung:</b> zeitlich (Start und Ende), finanziell (Budget), personell (Team)</li>
<li><b>Eigene Projektorganisation:</b> Projektleitung, Team, Rollen</li>
<li><b>Komplexität und Risiko:</b> mehrere Beteiligte, Unsicherheit</li></ul>
<div class="bsp"><b>Projekt:</b> Ein Büro mit 25 Arbeitsplätzen wird auf neue Hardware und Windows 11 umgestellt.<br><b>Kein Projekt:</b> Der tägliche Druckerpapier-Nachschub. Das ist Routine.</div>
<p>Das <b>magische Dreieck</b> zeigt die drei Größen, die sich gegenseitig beeinflussen: <b>Zeit</b>, <b>Kosten</b> und <b>Qualität</b> (Leistungsumfang). Soll ein Projekt schneller fertig werden, steigen meist die Kosten oder die Qualität sinkt.</p>`,
          check: {
            type: 'multi',
            q: 'Welche Merkmale hat ein Projekt? (mehrere richtig)',
            options: ['Einmaligkeit', 'zeitliche Begrenzung', 'tägliche Wiederholung', 'klares Ziel'],
            answer: [0, 1, 3],
            explain:
              'Projekte sind einmalig, zeitlich begrenzt und haben ein klares Ziel. Tägliche Wiederholung ist das Gegenteil: Routine.',
          },
        },
        {
          h: 'Ziele nach SMART und Meilensteine',
          body: `<p>Ein Projektziel muss so formuliert sein, dass man am Ende eindeutig prüfen kann, ob es erreicht ist. Dafür gibt es die <b>SMART-Regel</b>:</p>
<table class="t"><thead><tr><th>Buchstabe</th><th>Bedeutung</th><th>Frage</th></tr></thead><tbody>
<tr><td>S</td><td>spezifisch</td><td>Was genau soll erreicht werden?</td></tr>
<tr><td>M</td><td>messbar</td><td>Woran erkenne ich, dass es erreicht ist?</td></tr>
<tr><td>A</td><td>attraktiv bzw. akzeptiert</td><td>Wollen und tragen die Beteiligten das Ziel?</td></tr>
<tr><td>R</td><td>realistisch</td><td>Ist es mit den Mitteln erreichbar?</td></tr>
<tr><td>T</td><td>terminiert</td><td>Bis wann?</td></tr></tbody></table>
<div class="bsp"><b>Nicht SMART:</b> „Die IT soll moderner werden.“<br><b>SMART:</b> „Bis zum 31.03. sind alle 25 Arbeitsplätze mit neuen Notebooks und Windows 11 ausgestattet und von den Mitarbeitenden abgenommen.“</div>
<p>Ein <b>Meilenstein</b> ist ein wichtiges, überprüfbares Zwischenergebnis zu einem festen Termin, z. B. „Hardware geliefert“ oder „Testphase abgeschlossen“. Meilensteine haben <b>keine Dauer</b>. An ihnen prüft man, ob das Projekt im Plan liegt.</p>
<div class="fehler"><b>Typischer Fehler:</b> Ein Ziel ohne Termin oder ohne Messgröße als SMART bezeichnen. Fehlt T oder M, ist es nicht SMART.</div>`,
          check: {
            type: 'mc',
            q: 'Welches Ziel ist SMART formuliert?',
            options: [
              'Wir verbessern das WLAN.',
              'Bis 15.02. erreicht das WLAN in allen 6 Büroräumen mindestens 200 Mbit/s.',
              'Das WLAN soll schneller werden, wenn möglich.',
              'Wir kaufen gute Access Points.',
            ],
            answer: 1,
            explain:
              'Nur dieses Ziel ist spezifisch (WLAN in 6 Räumen), messbar (200 Mbit/s), realistisch und terminiert (15.02.).',
          },
        },
        {
          h: 'Projektphasen und das Wasserfallmodell',
          body: `<p>Nach DIN 69901 durchläuft ein Projekt fünf Phasen. Das gilt für jedes Projekt, egal ob Software oder Umzug:</p>
<table class="t"><thead><tr><th>Phase</th><th>Was passiert?</th><th>Beispiel „25 neue Arbeitsplätze“</th></tr></thead><tbody>
<tr><td>1 Initialisierung</td><td>Idee prüfen, Zuständige bestimmen, grob das Ziel skizzieren</td><td>Geräte sind veraltet, die Geschäftsführung will ein Projekt</td></tr>
<tr><td>2 Definition</td><td>Ziele (SMART), Machbarkeit, Kosten grob schätzen, Projektauftrag</td><td>Budget 40.000 €, fertig bis 31.03., Auftrag unterschrieben</td></tr>
<tr><td>3 Planung</td><td>Projektstrukturplan, Zeitplan, Kosten, Personal, Risiken</td><td>Arbeitspakete, Netzplan, Liefertermine</td></tr>
<tr><td>4 Steuerung</td><td>Arbeiten durchführen, Soll und Ist vergleichen, bei Abweichung eingreifen</td><td>PCs einrichten, jede Woche den Stand prüfen</td></tr>
<tr><td>5 Abschluss</td><td>Abnahme, Nachkalkulation, Lessons Learned, Team auflösen</td><td>Kunde unterschreibt das Abnahmeprotokoll</td></tr></tbody></table>
<p>Das <b>Wasserfallmodell</b> ist ein klassisches Vorgehen, vor allem in der Softwareentwicklung. Die Phasen laufen <b>nacheinander</b> ab, jede Phase endet mit einem Ergebnis, bevor die nächste beginnt:</p>
<ol><li><b>Analyse:</b> Anforderungen aufnehmen (Lastenheft vom Kunden)</li><li><b>Entwurf:</b> Lösung planen (Pflichtenheft vom Auftragnehmer)</li><li><b>Umsetzung:</b> realisieren, programmieren, installieren</li><li><b>Test:</b> prüfen, ob alle Anforderungen erfüllt sind</li><li><b>Einführung und Betrieb:</b> übergeben, schulen, warten</li></ol>
<ul><li><b>Vorteile:</b> klar strukturiert, gut planbar, gut dokumentiert</li>
<li><b>Nachteile:</b> Änderungen spät im Projekt sind teuer, der Kunde sieht das Ergebnis erst am Ende</li></ul>`,
          check: {
            type: 'mc',
            q: 'Was ist ein Nachteil des Wasserfallmodells?',
            options: [
              'Es ist schlecht dokumentiert',
              'Spät erkannte Änderungen sind aufwendig und teuer',
              'Es hat keine Phasen',
              'Der Kunde ist ständig eingebunden',
            ],
            answer: 1,
            explain:
              'Weil die Phasen nacheinander ablaufen, fallen Fehler in den Anforderungen oft erst beim Test auf. Dann muss viel zurückgebaut werden.',
          },
        },
        {
          h: 'Scrum: agiles Vorgehen',
          body: `<p><b>Scrum</b> ist ein agiles Vorgehensmodell. Gearbeitet wird in kurzen, festen Zeitabschnitten, den <b>Sprints</b> (höchstens ein Monat, oft 2 Wochen). Am Ende jedes Sprints steht ein nutzbares Teilergebnis, das <b>Inkrement</b>.</p>
<table class="t"><thead><tr><th>Bereich</th><th>Inhalt</th></tr></thead><tbody>
<tr><td>Verantwortlichkeiten (Rollen)</td><td><b>Product Owner:</b> verantwortet das Produkt und priorisiert das Product Backlog.<br><b>Scrum Master:</b> sorgt dafür, dass Scrum funktioniert, beseitigt Hindernisse.<br><b>Developers:</b> setzen die Aufgaben im Sprint um, organisieren sich selbst.</td></tr>
<tr><td>Ereignisse</td><td>Sprint Planning, Daily Scrum (täglich, 15 Minuten), Sprint Review (Ergebnis mit Kunde ansehen), Sprint Retrospektive (Zusammenarbeit verbessern)</td></tr>
<tr><td>Artefakte</td><td>Product Backlog (alle Anforderungen), Sprint Backlog (Aufgaben dieses Sprints), Inkrement (fertiges Teilergebnis)</td></tr></tbody></table>
<ul><li><b>Vorteile:</b> flexibel bei Änderungen, Kunde sieht früh Ergebnisse, Fehler fallen früh auf</li>
<li><b>Nachteile:</b> Gesamtkosten und Endtermin schwerer vorherzusagen, braucht ständige Mitarbeit des Kunden</li></ul>
<div class="tipp"><b>Prüfungstipp:</b> Der Scrum Master ist <i>kein</i> Projektleiter, der Aufgaben verteilt. Er unterstützt das Team und den Prozess.</div>
<p><b>So läuft ein Sprint ab:</b></p>
<ol><li>Der Product Owner sortiert die Wünsche im Product Backlog, das Wichtigste oben. Wünsche schreibt man oft als <b>User Story</b>: „Als Sachbearbeiterin möchte ich Rechnungen filtern, damit ich offene schneller finde.“</li>
<li><b>Sprint Planning:</b> Das Team legt das Sprint-Ziel fest und wählt Einträge aus dem Product Backlog. Sie bilden den Sprint Backlog.</li>
<li>Das Team arbeitet und stimmt sich täglich im <b>Daily Scrum</b> ab.</li>
<li>Fertig ist ein Eintrag erst, wenn er die <b>Definition of Done</b> erfüllt, zum Beispiel „getestet und dokumentiert“.</li>
<li>Im <b>Review</b> sieht der Kunde das Inkrement. In der <b>Retrospektive</b> verbessert das Team seine Arbeitsweise. Dann beginnt der nächste Sprint.</li></ol>
<table class="t"><thead><tr><th>Vergleich</th><th>Wasserfall (klassisch)</th><th>Scrum (agil)</th></tr></thead><tbody>
<tr><td>Anforderungen</td><td>stehen am Anfang fest</td><td>dürfen sich ändern</td></tr>
<tr><td>Ablauf</td><td>eine Phase nach der anderen</td><td>kurze Sprints, die sich wiederholen</td></tr>
<tr><td>Ergebnis</td><td>einmal am Ende</td><td>nach jedem Sprint ein nutzbares Stück</td></tr>
<tr><td>Kunde</td><td>vor allem am Anfang und am Ende beteiligt</td><td>regelmäßig beteiligt</td></tr>
<tr><td>Passt zu</td><td>klarer Auftrag, z. B. 20 PCs austauschen</td><td>Neuentwicklung, z. B. eine App</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Wer priorisiert in Scrum das Product Backlog?',
            options: ['Scrum Master', 'Product Owner', 'Developers', 'Der Geschäftsführer'],
            answer: 1,
            explain:
              'Der Product Owner ist für das Product Backlog verantwortlich und entscheidet über die Reihenfolge der Anforderungen.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Projektstrukturplan und Gantt-Diagramm',
      min: 30,
      goal: 'Du kannst ein Projekt in Arbeitspakete zerlegen und einen Zeitplan als Gantt-Diagramm lesen und erstellen.',
      sum: [
        'Der Projektstrukturplan (PSP) zerlegt das Projekt in Teilaufgaben bis zu Arbeitspaketen.',
        'Ein Arbeitspaket ist die kleinste Einheit: mit Verantwortlichem, Dauer, Kosten und Ergebnis.',
        'Gliederung: objektorientiert, funktionsorientiert oder phasenorientiert.',
        'Das Gantt-Diagramm zeigt Vorgänge als Balken auf einer Zeitachse, Abhängigkeiten und Meilensteine.',
      ],
      feyn: {
        q: 'Erkläre, warum man einen Projektstrukturplan erstellt, bevor man Termine plant.',
        a: 'Der Projektstrukturplan zeigt, welche Arbeit überhaupt anfällt. Erst wenn alle Arbeitspakete bekannt sind, kann man für jedes Paket Dauer, Kosten und Verantwortliche festlegen und daraus den Zeitplan (Gantt oder Netzplan) erstellen. Ohne PSP vergisst man leicht Aufgaben, und Termine und Kosten stimmen nicht.',
      },
      sections: [
        {
          h: 'Der Projektstrukturplan (PSP)',
          body: `<p>Der <b>Projektstrukturplan</b> zerlegt das Gesamtprojekt hierarchisch in Teilprojekte, Teilaufgaben und schließlich <b>Arbeitspakete</b>. Er beantwortet die Frage: <i>Was</i> muss alles getan werden? (Noch nicht: wann?)</p>
<p>Ein <b>Arbeitspaket</b> ist die kleinste Einheit im PSP. Es hat einen Verantwortlichen, eine Dauer, Kosten und ein prüfbares Ergebnis.</p>
<p><b>Gliederungsarten:</b></p>
<ul><li><b>objektorientiert:</b> nach Bestandteilen (Hardware, Software, Netzwerk)</li>
<li><b>funktionsorientiert:</b> nach Tätigkeiten (beschaffen, installieren, testen)</li>
<li><b>phasenorientiert:</b> nach Projektphasen (Analyse, Planung, Umsetzung, Abschluss)</li></ul>
<div class="bsp"><b>Beispiel (phasenorientiert), Projekt „Neue Arbeitsplätze“:</b><br>1 Analyse: 1.1 Ist-Aufnahme, 1.2 Anforderungen klären<br>2 Beschaffung: 2.1 Angebote einholen, 2.2 Hardware bestellen<br>3 Umsetzung: 3.1 Installation, 3.2 Netzwerk einrichten<br>4 Abschluss: 4.1 Test, 4.2 Übergabe und Einweisung</div>
<p><b>So erstellst du einen PSP:</b></p>
<ol><li>Projektname ganz oben hinschreiben.</li><li>Eine Gliederungsart wählen und 3 bis 5 Teilaufgaben bilden.</li><li>Jede Teilaufgabe in Arbeitspakete zerlegen.</li><li>Nummern vergeben (1, 1.1, 1.2, 2, 2.1 …).</li><li>Prüfen: Fehlt etwas? Sind auch Projektleitung, Test und Einweisung dabei?</li></ol>
<div class="fehler"><b>Typischer Fehler:</b> Termine oder Pfeile in den PSP eintragen. Der PSP zeigt nur die Gliederung der Arbeit. Reihenfolge und Termine stehen erst im Gantt-Diagramm oder Netzplan.</div>`,
          check: {
            type: 'mc',
            q: 'Was ist ein Arbeitspaket?',
            options: [
              'Das gesamte Projekt',
              'Die kleinste Planungseinheit im PSP mit Verantwortlichem, Dauer und Kosten',
              'Ein Paket, das geliefert wird',
              'Der Endtermin',
            ],
            answer: 1,
            explain:
              'Arbeitspakete sind die unterste Ebene des PSP. Für sie werden Dauer, Kosten und Verantwortliche festgelegt.',
          },
        },
        {
          h: 'Das Gantt-Diagramm',
          body: `<p>Im <b>Gantt-Diagramm</b> (Balkendiagramm) steht jeder Vorgang in einer Zeile. Ein Balken zeigt Beginn, Dauer und Ende auf einer Zeitachse. Pfeile zeigen Abhängigkeiten, Rauten zeigen Meilensteine.</p>
<p>Das Beispielprojekt „Neue Arbeitsplätze“ (Dauer in Tagen):</p>
<div class="widget" data-w="gantt"></div>
<ul><li><b>Vorteile:</b> sehr anschaulich, Fortschritt gut sichtbar, gut für Kundengespräche</li>
<li><b>Nachteile:</b> Abhängigkeiten und Pufferzeiten sind bei vielen Vorgängen schwer zu erkennen, dafür ist der Netzplan besser</li></ul>
<div class="tipp"><b>Prüfungstipp:</b> Wenn du ein Gantt-Diagramm zeichnen sollst: Zeitachse beschriften, jeden Vorgang erst starten, wenn alle Vorgänger fertig sind, kritische Vorgänge markieren.</div>`,
          check: {
            type: 'mc',
            q: 'Im Beispiel: Wann kann die Installation (E) frühestens beginnen?',
            options: ['Nach Tag 2', 'Nach Tag 5', 'Nach Tag 7', 'Nach Tag 11'],
            answer: 2,
            explain:
              'E braucht B (endet Tag 7) und C (endet Tag 5). Ein Vorgang beginnt erst, wenn alle Vorgänger fertig sind, also nach Tag 7.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 1,
      title: 'Netzplan: kritischer Weg und Pufferzeiten',
      min: 55,
      goal: 'Du kannst einen Netzplan mit Vorwärts- und Rückwärtsrechnung berechnen, Gesamtpuffer und freien Puffer bestimmen, den kritischen Weg finden und Terminprobleme lösen.',
      sum: [
        'Vorwärtsrechnung: FAZ = größter FEZ aller Vorgänger, FEZ = FAZ + Dauer.',
        'Rückwärtsrechnung: SEZ = kleinster SAZ aller Nachfolger, SAZ = SEZ − Dauer.',
        'Gesamtpuffer GP = SAZ − FAZ. Freier Puffer FP = kleinster FAZ der Nachfolger − eigener FEZ.',
        'Kritischer Weg: alle Vorgänge mit GP = 0. Jede Verzögerung dort verschiebt das Projektende.',
        'Terminprobleme: kritische Vorgänge verkürzen (mehr Ressourcen), parallelisieren, Umfang reduzieren, mit Kunde abstimmen.',
      ],
      feyn: {
        q: 'Erkläre einem Kollegen, was der kritische Weg ist und warum er so wichtig ist.',
        a: 'Der kritische Weg ist die längste Kette von Vorgängen vom Start bis zum Ende des Projekts. Alle Vorgänge darauf haben keinen Puffer (Gesamtpuffer 0). Verzögert sich einer davon um einen Tag, verschiebt sich das ganze Projektende um einen Tag. Deshalb überwacht man diese Vorgänge besonders genau, und wenn man das Projekt beschleunigen will, muss man genau dort ansetzen.',
      },
      sections: [
        {
          h: 'Aufbau eines Netzplans',
          body: `<p>Ein <b>Netzplan</b> zeigt Vorgänge als Kästen (Knoten) und ihre Abhängigkeiten als Pfeile. Daraus berechnet man die frühesten und spätesten Termine, die Puffer und den <b>kritischen Weg</b>.</p>
<p>In jedem Knoten stehen diese Werte:</p>
<table class="t"><thead><tr><th>Kürzel</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>D</td><td>Dauer des Vorgangs</td></tr>
<tr><td>FAZ</td><td>frühester Anfangszeitpunkt</td></tr>
<tr><td>FEZ</td><td>frühester Endzeitpunkt</td></tr>
<tr><td>SAZ</td><td>spätester Anfangszeitpunkt</td></tr>
<tr><td>SEZ</td><td>spätester Endzeitpunkt</td></tr>
<tr><td>GP</td><td>Gesamtpuffer</td></tr>
<tr><td>FP</td><td>freier Puffer</td></tr></tbody></table>
<p>Unser Beispiel: Projekt „Neue Arbeitsplätze“.</p>
<table class="t"><thead><tr><th>Vorgang</th><th>Beschreibung</th><th>Dauer (Tage)</th><th>Vorgänger</th></tr></thead><tbody>
<tr><td>A</td><td>Anforderungen aufnehmen</td><td>2</td><td>–</td></tr>
<tr><td>B</td><td>Hardware bestellen und liefern</td><td>5</td><td>A</td></tr>
<tr><td>C</td><td>Softwarelizenzen beschaffen</td><td>3</td><td>A</td></tr>
<tr><td>D</td><td>Arbeitsplätze vorbereiten</td><td>2</td><td>A</td></tr>
<tr><td>E</td><td>Installation</td><td>4</td><td>B, C</td></tr>
<tr><td>F</td><td>Netzwerk einrichten</td><td>3</td><td>D</td></tr>
<tr><td>G</td><td>Test und Übergabe</td><td>2</td><td>E, F</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Was bedeutet SAZ?',
            options: [
              'Summe aller Zeiten',
              'Spätester Anfangszeitpunkt',
              'Start-Abschluss-Zeit',
              'Sofortiger Arbeitszeitpunkt',
            ],
            answer: 1,
            explain:
              'SAZ ist der späteste Zeitpunkt, an dem ein Vorgang beginnen darf, ohne das Projektende zu gefährden.',
          },
        },
        {
          h: 'Vorwärtsrechnung: früheste Zeiten',
          body: `<p>Man rechnet vom Start zum Ende. Der erste Vorgang beginnt bei 0.</p>
<div class="formel">FEZ = FAZ + Dauer &nbsp;&nbsp;&nbsp; FAZ = größter FEZ aller Vorgänger</div>
<p>Klicke dich Schritt für Schritt durch das Beispiel:</p>
<div class="widget" data-w="netzplan"></div>
<div class="bsp"><b>Rechenweg:</b> A: 0 bis 2. B: 2 bis 7. C: 2 bis 5. D: 2 bis 4. E hat zwei Vorgänger (B endet 7, C endet 5): FAZ = <b>7</b> (der größere Wert), FEZ = 11. F: 4 bis 7. G hat Vorgänger E (11) und F (7): FAZ = 11, FEZ = 13. <b>Projektdauer: 13 Tage.</b></div>
<div class="fehler"><b>Typischer Fehler:</b> Bei mehreren Vorgängern den kleinsten FEZ nehmen. Ein Vorgang kann erst starten, wenn <i>alle</i> Vorgänger fertig sind, also gilt der <b>größte</b> FEZ.</div>
<div class="tipp"><b>Hinweis:</b> Manche Aufgaben zählen ab Tag 1 statt ab 0. Halte dich immer an die Vorgabe in der Aufgabe.</div>`,
          check: {
            type: 'num',
            q: 'Ein Vorgang hat zwei Vorgänger mit FEZ 6 und FEZ 9. Seine Dauer ist 4. Wie groß ist sein FEZ?',
            answer: 13,
            tol: 0,
            unit: '',
            explain: 'FAZ = größter FEZ der Vorgänger = 9. FEZ = 9 + 4 = 13.',
          },
        },
        {
          h: 'Rückwärtsrechnung: späteste Zeiten',
          body: `<p>Man rechnet vom Ende zum Start. Der letzte Vorgang bekommt als SEZ das Projektende (hier 13).</p>
<div class="formel">SAZ = SEZ − Dauer &nbsp;&nbsp;&nbsp; SEZ = kleinster SAZ aller Nachfolger</div>
<div class="bsp"><b>Rechenweg:</b> G: SEZ 13, SAZ 11. E: SEZ 11, SAZ 7. F: SEZ 11, SAZ 8. B: SEZ 7, SAZ 2. C: SEZ 7, SAZ 4. D: Nachfolger F (SAZ 8): SEZ 8, SAZ 6. A hat drei Nachfolger (SAZ 2, 4, 6): SEZ = <b>2</b> (der kleinste), SAZ 0.</div>
<div class="fehler"><b>Typischer Fehler:</b> Bei mehreren Nachfolgern den größten SAZ nehmen. Ein Vorgang muss fertig sein, bevor der <i>früheste</i> Nachfolger spätestens beginnen muss, also gilt der <b>kleinste</b> SAZ.</div>
<p>Im Rechner oben siehst du die Rückwärtsrechnung in Schritt 2.</p>`,
          check: {
            type: 'num',
            q: 'Ein Vorgang hat Dauer 3 und zwei Nachfolger mit SAZ 10 und SAZ 8. Wie groß ist sein SAZ?',
            answer: 5,
            tol: 0,
            unit: '',
            explain: 'SEZ = kleinster SAZ der Nachfolger = 8. SAZ = 8 − 3 = 5.',
          },
        },
        {
          h: 'Pufferzeiten und kritischer Weg',
          body: `<div class="formel">Gesamtpuffer GP = SAZ − FAZ (= SEZ − FEZ)</div>
<p>Der <b>Gesamtpuffer</b> sagt, um wie viel sich ein Vorgang verschieben darf, <b>ohne das Projektende</b> zu gefährden.</p>
<div class="formel">freier Puffer FP = kleinster FAZ der Nachfolger − eigener FEZ</div>
<p>Der <b>freie Puffer</b> sagt, um wie viel sich ein Vorgang verschieben darf, <b>ohne den frühesten Beginn eines Nachfolgers</b> zu verschieben.</p>
<table class="t"><thead><tr><th>Vorgang</th><th>FAZ</th><th>FEZ</th><th>SAZ</th><th>SEZ</th><th>GP</th><th>FP</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>0</td><td>2</td><td>0</td><td>2</td><td><b>0</b></td><td>0</td></tr>
<tr><td><b>B</b></td><td>2</td><td>7</td><td>2</td><td>7</td><td><b>0</b></td><td>0</td></tr>
<tr><td>C</td><td>2</td><td>5</td><td>4</td><td>7</td><td>2</td><td>2</td></tr>
<tr><td>D</td><td>2</td><td>4</td><td>6</td><td>8</td><td>4</td><td>0</td></tr>
<tr><td><b>E</b></td><td>7</td><td>11</td><td>7</td><td>11</td><td><b>0</b></td><td>0</td></tr>
<tr><td>F</td><td>4</td><td>7</td><td>8</td><td>11</td><td>4</td><td>4</td></tr>
<tr><td><b>G</b></td><td>11</td><td>13</td><td>11</td><td>13</td><td><b>0</b></td><td>0</td></tr></tbody></table>
<p>Der <b>kritische Weg</b> verbindet alle Vorgänge mit GP = 0: <b>A → B → E → G</b> (2 + 5 + 4 + 2 = 13 Tage). Er ist die längste Kette im Netzplan.</p>
<div class="merke"><b>Merke:</b> D hat GP 4, aber FP 0. Verschiebt sich D, verschiebt sich sofort auch F, aber das Projektende noch nicht. Erst wenn D mehr als 4 Tage zu spät ist, wird das Projekt später fertig.</div>`,
          check: {
            type: 'num',
            q: 'Ein Vorgang hat FAZ 5, FEZ 9, SAZ 8, SEZ 12. Wie groß ist der Gesamtpuffer?',
            answer: 3,
            tol: 0,
            unit: 'Tage',
            explain: 'GP = SAZ − FAZ = 8 − 5 = 3 (oder SEZ − FEZ = 12 − 9 = 3).',
          },
        },
        {
          h: 'Terminprobleme lösen',
          body: `<p>Droht ein Projekt zu spät fertig zu werden, gibt es diese Möglichkeiten. Wirksam sind sie nur auf dem <b>kritischen Weg</b>:</p>
<ul><li><b>Ressourcen erhöhen:</b> mehr Personal, Überstunden, externe Dienstleister (kostet Geld)</li>
<li><b>Vorgänge parallelisieren:</b> Arbeiten gleichzeitig statt nacheinander erledigen, wo es fachlich möglich ist</li>
<li><b>Vorgänge überlappen:</b> den Nachfolger schon beginnen, bevor der Vorgänger ganz fertig ist</li>
<li><b>Umfang reduzieren:</b> weniger wichtige Leistungen später liefern (mit dem Kunden abstimmen)</li>
<li><b>Puffer nutzen:</b> Personal von Vorgängen mit Puffer auf kritische Vorgänge umsetzen</li>
<li><b>Termin verschieben:</b> frühzeitig und offen mit dem Kunden abstimmen</li></ul>
<div class="fehler"><b>Typischer Fehler:</b> Einen Vorgang mit Puffer beschleunigen. Das bringt für das Projektende nichts. Beschleunige nur kritische Vorgänge.</div>
<div class="bsp"><b>Beispiel:</b> Der Kunde will die Arbeitsplätze nach 11 statt 13 Tagen. Kritisch sind A, B, E, G. Lösung: Bei B einen Lieferanten mit 3 statt 5 Tagen Lieferzeit wählen. Neue Dauer: 2 + 3 + 4 + 2 = 11. Aber prüfen: Wird jetzt ein anderer Weg kritisch? A → C → E → G = 2 + 3 + 4 + 2 = 11. Also sind jetzt zwei Wege kritisch.</div>
<p><b>Jede Lösung hat einen Nachteil.</b> Den fragt die Prüfung gern mit ab:</p>
<table class="t"><thead><tr><th>Maßnahme</th><th>Nachteil</th></tr></thead><tbody>
<tr><td>mehr Personal, Überstunden</td><td>höhere Kosten, neue Leute brauchen Einarbeitung, Überlastung</td></tr>
<tr><td>externe Dienstleister</td><td>teuer, weniger Kontrolle, Datenschutz klären</td></tr>
<tr><td>parallelisieren oder überlappen</td><td>mehr Abstimmung, höheres Fehlerrisiko</td></tr>
<tr><td>Umfang reduzieren</td><td>Kunde bekommt weniger oder später, Zustimmung nötig</td></tr>
<tr><td>Termin verschieben</td><td>Kunde ist unzufrieden, vielleicht Vertragsstrafe</td></tr></tbody></table>
<p><b>Fristgerecht terminieren:</b> Es gibt zwei Richtungen.</p>
<ul><li><b>Vorwärtsterminierung:</b> Der Starttermin ist bekannt. Frage: Wann sind wir <i>frühestens fertig</i>?</li>
<li><b>Rückwärtsterminierung:</b> Der Endtermin ist fest, z. B. ein Umzug. Frage: Wann müssen wir <i>spätestens anfangen</i>?</li></ul>
<div class="bsp"><b>Beispiel rückwärts:</b> Das Projekt dauert 13 Arbeitstage und muss am Mittwoch, 30.06., abends fertig sein. Eine Woche hat 5 Arbeitstage. Vom 30.06. zählt man 13 Arbeitstage zurück, der 30.06. zählt mit: 3 Tage in dieser Woche (Mo bis Mi), 5 Tage in der Woche davor, noch einmal 5 Tage in der Woche davor. Spätester Start ist also <b>Montag, der 14.06.</b></div>
<p><b>Terminüberwachung:</b> Während des Projekts vergleichst du regelmäßig den geplanten mit dem tatsächlichen Stand (Soll-Ist-Vergleich), am besten an jedem Meilenstein. Bei einer Abweichung prüfst du zuerst, ob der Vorgang Puffer hat. Ohne Puffer musst du sofort handeln und die Beteiligten informieren.</p>
<div class="fehler"><b>Typischer Fehler:</b> Wochenenden und Feiertage nicht beachten, wenn in der Aufgabe <i>Arbeitstage</i> stehen.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Projekt droht zu spät fertig zu werden. Wo setzt du zuerst an?',
            options: [
              'Bei Vorgängen mit großem Puffer',
              'Bei Vorgängen auf dem kritischen Weg',
              'Beim kürzesten Vorgang',
              'Beim letzten Meilenstein',
            ],
            answer: 1,
            explain:
              'Nur eine Verkürzung auf dem kritischen Weg verkürzt die Projektdauer. Vorgänge mit Puffer verschieben das Ende ohnehin nicht.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 1,
      title: 'Teamentwicklung, Feedback und Lessons Learned',
      min: 30,
      goal: 'Du kennst die Phasen der Teambildung, gibst Feedback nach Regeln und kannst Lessons Learned als Reflexionsmethode erklären.',
      sum: [
        'Teamphasen nach Tuckman: Forming, Storming, Norming, Performing, Adjourning.',
        'Feedback geben: Ich-Botschaften, konkret, zeitnah, beschreibend statt wertend, mit Vorschlag.',
        'Feedback nehmen: zuhören, nachfragen, nicht rechtfertigen, bedanken.',
        'Lessons Learned: Erfahrungen aus dem Projekt festhalten, damit spätere Projekte besser laufen. In Scrum: Retrospektive.',
      ],
      feyn: {
        q: 'Erkläre, warum ein Team in der Storming-Phase nicht schlecht ist, und was die Projektleitung dort tun sollte.',
        a: 'In der Storming-Phase treffen unterschiedliche Meinungen und Arbeitsweisen aufeinander, es gibt Konflikte um Rollen und Vorgehen. Das ist normal und nötig, damit das Team danach eigene Regeln findet. Die Projektleitung sollte Konflikte offen ansprechen, moderieren, Rollen und Ziele klären und gemeinsam Regeln für die Zusammenarbeit festlegen, damit das Team in die Norming-Phase kommt.',
      },
      sections: [
        {
          h: 'Phasen der Teambildung',
          body: `<p>Nach dem Modell von <b>Bruce Tuckman</b> durchläuft jedes neue Team typische Phasen:</p>
<table class="t"><thead><tr><th>Phase</th><th>Was passiert</th><th>Aufgabe der Leitung</th></tr></thead><tbody>
<tr><td>1 Forming (Orientierung)</td><td>Man lernt sich kennen, ist höflich und vorsichtig, Ziele sind noch unklar</td><td>Ziele und Rollen erklären, Kennenlernen ermöglichen</td></tr>
<tr><td>2 Storming (Konflikt)</td><td>Meinungsverschiedenheiten, Machtkämpfe, Konflikte um Rollen</td><td>Konflikte ansprechen und moderieren</td></tr>
<tr><td>3 Norming (Regeln)</td><td>Team vereinbart Regeln, Vertrauen wächst, Zusammenarbeit klappt</td><td>Regeln festhalten, Verantwortung übergeben</td></tr>
<tr><td>4 Performing (Leistung)</td><td>Team arbeitet selbstständig und effektiv</td><td>Freiraum geben, unterstützen</td></tr>
<tr><td>5 Adjourning (Auflösung)</td><td>Projekt endet, Team löst sich auf</td><td>Erfolge würdigen, Erfahrungen sichern</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Forming, Storming, Norming, Performing, Adjourning. Die Reihenfolge ist prüfungsrelevant.</div>`,
          check: {
            type: 'mc',
            q: 'In welcher Phase streitet das Team über Zuständigkeiten?',
            options: ['Forming', 'Storming', 'Norming', 'Performing'],
            answer: 1,
            explain:
              'In der Storming-Phase treffen unterschiedliche Vorstellungen aufeinander. Konflikte um Rollen sind typisch.',
          },
        },
        {
          h: 'Feedback-Kultur',
          body: `<p><b>Feedback</b> ist eine Rückmeldung zu Verhalten oder Arbeitsergebnis. Eine gute Feedback-Kultur heißt: Feedback ist normal, erwünscht und respektvoll.</p>
<p><b>Regeln für den Feedback-Geber:</b></p>
<ul><li><b>Ich-Botschaften:</b> „Mir ist aufgefallen …“ statt „Du machst immer …“</li><li><b>konkret</b> und an einem Beispiel</li><li><b>zeitnah</b>, nicht Wochen später</li><li><b>beschreibend</b> statt bewertend</li><li>mit einem <b>Vorschlag</b> oder Wunsch für die Zukunft</li><li>Positives auch benennen</li></ul>
<p><b>Regeln für den Feedback-Nehmer:</b> zuhören, ausreden lassen, nachfragen, nicht rechtfertigen, sich bedanken, selbst entscheiden, was man annimmt.</p>
<div class="bsp"><b>Schlecht:</b> „Deine Doku ist chaotisch.“<br><b>Gut:</b> „Mir ist bei der Doku zum Druckerserver aufgefallen, dass die IP-Adressen fehlen. Ich musste sie suchen. Kannst du sie beim nächsten Mal mit aufnehmen?“</div>
<p>Ein einfacher Aufbau für Feedback ist <b>WWW: Wahrnehmung, Wirkung, Wunsch</b>. Im guten Beispiel oben: Die IP-Adressen fehlen (Wahrnehmung), ich musste sie suchen (Wirkung), bitte nimm sie auf (Wunsch).</p>`,
          check: {
            type: 'mc',
            q: 'Welche Aussage ist gutes Feedback?',
            options: [
              'Du bist immer zu spät.',
              'Mir ist aufgefallen, dass das Meeting heute 15 Minuten später begann. Kannst du nächstes Mal kurz Bescheid geben?',
              'Das war schlecht.',
              'Alle finden deine Arbeit schlecht.',
            ],
            answer: 1,
            explain:
              'Ich-Botschaft, konkret, beschreibend und mit Wunsch für die Zukunft. Die anderen sind pauschal oder verletzend.',
          },
        },
        {
          h: 'Reflexion: Lessons Learned und Retrospektive',
          body: `<p><b>Lessons Learned</b> heißt: Erfahrungen aus einem Projekt systematisch sammeln und festhalten, damit spätere Projekte besser laufen.</p>
<ul><li>Was lief gut und sollte beibehalten werden?</li><li>Was lief schlecht, und was war die Ursache?</li><li>Was machen wir beim nächsten Mal anders?</li></ul>
<p>Die Ergebnisse werden dokumentiert, z. B. in einer Wissensdatenbank, und vor dem nächsten ähnlichen Projekt gelesen. Lessons Learned sind nicht nur am Ende sinnvoll, sondern auch nach Meilensteinen.</p>
<p>In Scrum gibt es dafür die <b>Sprint Retrospektive</b> am Ende jedes Sprints: Das Team bespricht, wie es seine Zusammenarbeit verbessern kann.</p>
<div class="fehler"><b>Typischer Fehler:</b> Lessons Learned als Schuldsuche verstehen. Es geht um Verbesserung, nicht um Schuldige.</div>
<p><b>Weitere Methoden, um die eigene Arbeit zu reflektieren:</b></p>
<table class="t"><thead><tr><th>Methode</th><th>So geht sie</th><th>Gut für</th></tr></thead><tbody>
<tr><td>Blitzlicht</td><td>Jeder sagt reihum einen kurzen Satz, niemand kommentiert</td><td>schnelles Stimmungsbild nach einem Treffen</td></tr>
<tr><td>Start, Stop, Continue</td><td>Was fangen wir an? Was lassen wir? Was behalten wir bei?</td><td>Retrospektive, konkrete Änderungen</td></tr>
<tr><td>360-Grad-Feedback</td><td>Rückmeldung von Vorgesetzten, Kollegen, Mitarbeitenden und Kunden</td><td>persönliche Entwicklung</td></tr>
<tr><td>Fragebogen</td><td>schriftlich, auf Wunsch anonym</td><td>große Gruppen, ehrliche Kritik</td></tr></tbody></table>
<div class="bsp"><b>Beispiel für einen Eintrag:</b><br>Problem: Die Monitore kamen eine Woche zu spät.<br>Ursache: Der Liefertermin wurde nie schriftlich bestätigt.<br>Beim nächsten Mal: Termin schriftlich bestätigen lassen und 5 Tage vorher nachfragen.</div>`,
          check: {
            type: 'mc',
            q: 'Was ist das Ziel von Lessons Learned?',
            options: [
              'Den Schuldigen finden',
              'Erfahrungen festhalten, damit künftige Projekte besser laufen',
              'Die Rechnung schreiben',
              'Das Team auflösen',
            ],
            answer: 1,
            explain: 'Lessons Learned sichern Wissen aus dem Projekt für die Zukunft.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 2,
      title: 'Machbarkeit, Kalkulation, Stakeholder und Risiken',
      min: 50,
      goal: 'Du kannst die Machbarkeit eines Projekts prüfen, Vor- und Nachkalkulation unterscheiden und berechnen, Stakeholder bewerten und eine Risikoanalyse durchführen.',
      sum: [
        'Machbarkeit: technisch, wirtschaftlich, personell, zeitlich, rechtlich und ökologisch prüfen, vor allem gegen das Budget.',
        'Vorkalkulation vor dem Projekt (Angebot, Budget), Nachkalkulation danach (Ist-Kosten, Abweichungen).',
        'Abweichung in % = (Ist − Plan) ÷ Plan × 100.',
        'Stakeholder nach Einfluss und Interesse einordnen und passend einbinden.',
        'Risikowert = Eintrittswahrscheinlichkeit × Schadenshöhe. Maßnahmen: vermeiden, vermindern, übertragen, akzeptieren.',
      ],
      feyn: {
        q: 'Erkläre, warum eine Nachkalkulation auch nach einem erfolgreichen Projekt sinnvoll ist.',
        a: 'Die Nachkalkulation vergleicht die tatsächlichen Kosten mit der Vorkalkulation. So sieht man, ob das Projekt wirtschaftlich war und wo man sich verschätzt hat, zum Beispiel bei den Arbeitsstunden. Mit diesen Erkenntnissen kann man künftige Angebote genauer kalkulieren und vermeidet Verluste.',
      },
      sections: [
        {
          h: 'Machbarkeitsanalyse',
          body: `<p>Bevor ein Projekt startet, prüft man in einer <b>Machbarkeitsanalyse</b>, ob es überhaupt sinnvoll umsetzbar ist:</p>
<table class="t"><thead><tr><th>Bereich</th><th>Prüffrage</th></tr></thead><tbody>
<tr><td>technisch</td><td>Gibt es die nötige Technik, passt sie zur vorhandenen Infrastruktur?</td></tr>
<tr><td>wirtschaftlich</td><td>Reicht das <b>Budget</b>? Lohnt sich der Nutzen im Verhältnis zu den Kosten?</td></tr>
<tr><td>personell</td><td>Gibt es genug Mitarbeitende mit dem nötigen Wissen?</td></tr>
<tr><td>zeitlich</td><td>Ist der Termin realistisch?</td></tr>
<tr><td>rechtlich</td><td>Werden Gesetze eingehalten, z. B. Datenschutz, Lizenzrecht?</td></tr>
<tr><td>ökologisch</td><td>Werden Ressourcen sparsam eingesetzt, z. B. energieeffiziente Geräte, Weiterverwendung vorhandener Hardware, Recycling?</td></tr></tbody></table>
<p>Grundlage sind die <b>Auftragsunterlagen</b> (Anfrage, Lastenheft, Vertrag). Prüfe sie vor dem Start auf Vollständigkeit und auf rechtliche, terminliche und budgetäre Vorgaben. Unklare Punkte klärst du mit dem Kunden, bevor du planst.</p>
<div class="bsp"><b>Beispiel mit Budgetvorgabe:</b> Budget 20.000 €. Geplant: 10 Notebooks à 1.250 €, Software 2.800 €, Arbeitszeit 40 h à 65 €. Summe: 12.500 + 2.800 + 2.600 = 17.900 €. Das Projekt ist wirtschaftlich machbar, Reserve 2.100 € (10,5 %).</div>
<div class="bsp"><b>Beispiel mit Überschreitung:</b> Budget 16.000 €, Kosten ebenfalls 17.900 €. Es fehlen 1.900 €. So ist das Projekt <b>nicht</b> wirtschaftlich machbar.</div>
<p><b>Was tun, wenn das Budget nicht reicht?</b></p>
<ul><li>günstigere Geräte wählen oder andere Angebote einholen</li><li>vorhandene Hardware weiter nutzen, z. B. die Monitore</li><li>Umfang kürzen oder in zwei Schritten umsetzen</li><li>leasen statt kaufen</li><li>mit dem Kunden über ein höheres Budget sprechen</li></ul>
<div class="merke"><b>Merke:</b> Antworte immer mit Rechnung <i>und</i> Urteil: „Die Kosten liegen 1.900 € über dem Budget. Das Projekt ist so nicht machbar. Ich schlage vor, …“</div>`,
          check: {
            type: 'num',
            q: 'Budget 15.000 €. Kosten: 8 PCs à 950 €, Lizenzen 2.400 €, 50 h Arbeit à 70 €. Wie viele Euro bleiben vom Budget übrig?',
            answer: 1500,
            tol: 0,
            unit: '€',
            explain:
              '8 × 950 = 7.600 €. 50 × 70 = 3.500 €. Summe 7.600 + 2.400 + 3.500 = 13.500 €. 15.000 − 13.500 = 1.500 € Reserve.',
          },
        },
        {
          h: 'Vor- und Nachkalkulation',
          body: `<p>Die <b>Vorkalkulation</b> wird vor dem Projekt erstellt. Sie schätzt die Kosten und ist Grundlage für Angebot, Preis und Budget.</p>
<p>Die <b>Nachkalkulation</b> wird nach dem Projekt erstellt. Sie ermittelt die tatsächlichen Kosten (Ist) und vergleicht sie mit der Vorkalkulation (Plan, Soll).</p>
<div class="formel">Abweichung = Ist − Plan &nbsp;&nbsp;&nbsp; Abweichung in % = (Ist − Plan) ÷ Plan × 100</div>
<div class="bsp"><b>Beispiel:</b> Geplant waren 40 Arbeitsstunden, gebraucht wurden 46. Abweichung: 6 h = 6 ÷ 40 × 100 = <b>15 %</b> mehr. Bei 65 € pro Stunde sind das 390 € Mehrkosten.</div>
<div class="bsp"><b>Beispiel in die andere Richtung:</b> Geplant waren 40 Stunden, gebraucht wurden 36. Abweichung: −4 h = −4 ÷ 40 × 100 = <b>−10 %</b>. Das Minus heißt: weniger als geplant. Das spart 260 €.</div>
<div class="fehler"><b>Typischer Fehler:</b> Durch den Ist-Wert teilen. Der Plan ist immer die Grundlage, also 100 %.</div>
<table class="t"><thead><tr><th></th><th>Vorkalkulation</th><th>Nachkalkulation</th></tr></thead><tbody>
<tr><td>Zeitpunkt</td><td>vor dem Auftrag</td><td>nach dem Auftrag</td></tr>
<tr><td>Werte</td><td>geschätzt (Soll)</td><td>tatsächlich (Ist): Stundenzettel, Rechnungen</td></tr>
<tr><td>Zweck</td><td>Preis und Budget festlegen</td><td>Gewinn oder Verlust sehen, künftige Angebote verbessern</td></tr></tbody></table>
<p>Aus der Nachkalkulation zieht man Lehren für künftige Angebote: Warum wurde mehr gebraucht? War die Schätzung zu optimistisch, gab es unvorhergesehene Probleme?</p>`,
          check: {
            type: 'num',
            q: 'Plankosten 8.000 €, Istkosten 8.600 €. Wie groß ist die Abweichung in Prozent?',
            answer: 7.5,
            tol: 0.01,
            unit: '%',
            explain: '(8.600 − 8.000) ÷ 8.000 × 100 = 600 ÷ 8.000 × 100 = 7,5 %.',
          },
        },
        {
          h: 'Stakeholder beurteilen',
          body: `<p><b>Stakeholder</b> sind alle Personen oder Gruppen, die vom Projekt betroffen sind oder es beeinflussen können: intern (Geschäftsführung, Mitarbeitende, IT-Abteilung, Betriebsrat) und extern (Kunde, Lieferanten, Behörden).</p>
<p>In der <b>Stakeholder-Analyse</b> ermittelt man sie, bewertet ihren <b>Einfluss</b> und ihr <b>Interesse</b> (auch: positive oder negative Einstellung) und plant den Umgang:</p>
<table class="t"><thead><tr><th></th><th>geringes Interesse</th><th>hohes Interesse</th></tr></thead><tbody>
<tr><td><b>hoher Einfluss</b></td><td>zufriedenstellen</td><td>eng einbinden, aktiv steuern</td></tr>
<tr><td><b>geringer Einfluss</b></td><td>beobachten</td><td>regelmäßig informieren</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Der Betriebsrat hat bei der Einführung neuer Software mit Leistungskontrolle ein Mitbestimmungsrecht, also hohen Einfluss. Er sollte früh eingebunden werden.</div>
<p><b>Ein Beispiel für jedes Feld</b> (neues Ticketsystem):</p>
<ul><li><b>hoher Einfluss, hohes Interesse:</b> Geschäftsführung, die das System bezahlt und nutzen will</li>
<li><b>hoher Einfluss, geringes Interesse:</b> Leitung der Finanzabteilung, sie gibt nur das Geld frei</li>
<li><b>geringer Einfluss, hohes Interesse:</b> Mitarbeitende, die täglich damit arbeiten</li>
<li><b>geringer Einfluss, geringes Interesse:</b> eine Abteilung, die selten Tickets schreibt</li></ul>
<p>Stakeholder können <b>dafür</b> oder <b>dagegen</b> sein. Wer viel Einfluss hat und dagegen ist, kann das Projekt stoppen. Sprich früh mit dieser Person, frage nach den Gründen und zeige den Nutzen.</p>`,
          check: {
            type: 'mc',
            q: 'Die Geschäftsführung hat hohen Einfluss und hohes Interesse am Projekt. Wie gehst du mit ihr um?',
            options: [
              'Ignorieren',
              'Nur beobachten',
              'Eng einbinden und regelmäßig abstimmen',
              'Nur am Ende informieren',
            ],
            answer: 2,
            explain:
              'Stakeholder mit hohem Einfluss und hohem Interesse sind die wichtigsten. Sie werden eng eingebunden.',
          },
        },
        {
          h: 'Risikoanalyse',
          body: `<p>Mit der <b>Risikoanalyse</b> erkennt man mögliche Probleme früh:</p>
<ol><li>Risiken <b>identifizieren</b> (z. B. Lieferverzug, Ausfall eines Mitarbeiters, Datenverlust)</li><li>Risiken <b>bewerten</b>: Eintrittswahrscheinlichkeit und Schadenshöhe</li><li><b>Maßnahmen</b> festlegen</li><li>Risiken im Projekt <b>überwachen</b></li></ol>
<div class="formel">Risikowert = Eintrittswahrscheinlichkeit × Schadenshöhe</div>
<div class="bsp"><b>Beispiel:</b> Lieferverzug der Hardware: Wahrscheinlichkeit 30 %, Schaden 4.000 € (Vertragsstrafe und Mehrarbeit). Risikowert = 0,3 × 4.000 € = <b>1.200 €</b>.</div>
<p><b>Strategien:</b></p>
<ul><li><b>vermeiden:</b> riskante Tätigkeit nicht durchführen (z. B. anderen Lieferanten wählen)</li><li><b>vermindern:</b> Wahrscheinlichkeit oder Schaden senken (z. B. früher bestellen, Backup)</li><li><b>übertragen:</b> Risiko an andere abgeben (z. B. Versicherung, Vertragsstrafe im Liefervertrag)</li><li><b>akzeptieren:</b> bewusst tragen, wenn es klein ist</li></ul>
<p>In einer <b>Risikomatrix</b> trägt man Wahrscheinlichkeit und Schaden als Achsen ein. Je weiter ein Risiko rechts oben steht, desto dringender braucht es Maßnahmen:</p>
<table class="t"><thead><tr><th>Wahrscheinlichkeit</th><th>Schaden gering</th><th>Schaden mittel</th><th>Schaden hoch</th></tr></thead><tbody>
<tr><td><b>hoch</b></td><td>mittel</td><td>hoch</td><td>sehr hoch</td></tr>
<tr><td><b>mittel</b></td><td>gering</td><td>mittel</td><td>hoch</td></tr>
<tr><td><b>gering</b></td><td>gering</td><td>gering</td><td>mittel</td></tr></tbody></table>
<div class="bsp"><b>Lohnt sich die Maßnahme?</b> Der Lieferverzug hat einen Risikowert von 1.200 €. Bestellt man früher, kostet die Lagerung 200 €, und die Wahrscheinlichkeit sinkt von 30 % auf 5 %. Neuer Risikowert: 0,05 × 4.000 € = 200 €. Zusammen 400 € statt 1.200 €. Die Maßnahme lohnt sich.</div>`,
          check: {
            type: 'num',
            q: 'Ein Risiko hat eine Eintrittswahrscheinlichkeit von 20 % und einen möglichen Schaden von 7.500 €. Wie hoch ist der Risikowert in Euro?',
            answer: 1500,
            tol: 0,
            unit: '€',
            explain: '0,2 × 7.500 € = 1.500 €.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 3,
      title: 'Support, Ticketsystem und Störungsmanagement',
      min: 40,
      goal: 'Du kannst Supportanfragen professionell bearbeiten: Support-Level, Ticketstatus, Priorisierung, Störungs- und Fehlermanagement, Kundenkommunikation und KI-Unterstützung.',
      sum: [
        'First Level: erste Anlaufstelle, nimmt auf, löst einfache Fälle. Second Level: Spezialisten. Third Level: Hersteller oder Entwickler.',
        'Funktionale Eskalation geht an mehr Fachwissen, hierarchische an mehr Entscheidungsbefugnis.',
        'Ticketstatus z. B. neu, zugewiesen, in Bearbeitung, wartend, gelöst, geschlossen.',
        'Priorität ergibt sich aus Auswirkung und Dringlichkeit.',
        'Incident = Störung schnell beheben. Problem = Ursache dauerhaft beseitigen.',
        'KI hilft beim Kategorisieren und Vorschlagen, Menschen prüfen und entscheiden.',
      ],
      feyn: {
        q: 'Ein Kunde ruft an: „Mein Drucker geht nicht!“ Erkläre, wie du die Anfrage im First Level bearbeitest.',
        a: 'Ich nehme die Anfrage freundlich an und lege ein Ticket an. Mit offenen und geschlossenen Fragen kläre ich, was genau nicht geht, seit wann, welche Fehlermeldung kommt und ob andere betroffen sind. Ich prüfe die Wissensdatenbank und einfache Lösungen, zum Beispiel Papier, Verbindung, Druckwarteschlange. Ich dokumentiere alles im Ticket und setze Priorität und Status. Kann ich es nicht lösen, eskaliere ich funktional an den Second Level und sage dem Kunden, wie es weitergeht und wann er Rückmeldung bekommt.',
      },
      sections: [
        {
          h: 'Support-Level und Eskalation',
          body: `<table class="t"><thead><tr><th>Level</th><th>Wer</th><th>Aufgaben</th></tr></thead><tbody>
<tr><td>First Level</td><td>Service Desk, Hotline</td><td>erste Anlaufstelle (Single Point of Contact), nimmt Anfragen an, erfasst Tickets, löst Standardfälle (z. B. Passwort zurücksetzen) mit der Wissensdatenbank, leitet weiter</td></tr>
<tr><td>Second Level</td><td>IT-Spezialisten, Fachabteilung</td><td>komplexere Fälle, die Fachwissen oder Zugriff auf Systeme brauchen</td></tr>
<tr><td>Third Level</td><td>Hersteller, Entwickler, externe Dienstleister</td><td>Fehler in Produkt oder Software, Updates, Patches</td></tr></tbody></table>
<p><b>Eskalation</b> heißt: Ein Fall wird weitergegeben, wenn er nicht gelöst werden kann.</p>
<ul><li><b>Funktionale Eskalation:</b> an eine Stelle mit mehr <b>Fachwissen</b> (First → Second → Third Level)</li>
<li><b>Hierarchische Eskalation:</b> an eine Stelle mit mehr <b>Entscheidungsbefugnis</b> (z. B. Teamleitung), etwa wenn Zeitvorgaben aus dem SLA nicht einzuhalten sind oder Kosten freigegeben werden müssen</li></ul>`,
          check: {
            type: 'mc',
            q: 'Ein First-Level-Mitarbeiter gibt ein Datenbankproblem an den Datenbank-Spezialisten weiter. Welche Eskalation ist das?',
            options: [
              'Hierarchische Eskalation',
              'Funktionale Eskalation',
              'Keine Eskalation',
              'Third-Level-Eskalation',
            ],
            answer: 1,
            explain:
              'Es geht um mehr Fachwissen, also funktionale Eskalation. Hierarchisch wäre die Weitergabe an Vorgesetzte.',
          },
        },
        {
          h: 'Ticketsystem und Bearbeitungsstatus',
          body: `<p>Ein <b>Ticketsystem</b> erfasst jede Anfrage als Ticket mit Nummer. So geht nichts verloren, jeder sieht den Stand, und man kann auswerten, welche Probleme häufig auftreten.</p>
<p><b>Inhalt eines Tickets:</b> Ticketnummer, Kunde und Kontakt, Datum und Uhrzeit, Beschreibung, Kategorie, Priorität, Status, Bearbeiter, Lösungsschritte, Lösung.</p>
<p><b>Typischer Ablauf der Status:</b></p>
<ol><li><b>neu</b> (erfasst)</li><li><b>zugewiesen</b> (Bearbeiter steht fest)</li><li><b>in Bearbeitung</b></li><li><b>wartend</b> (z. B. auf Rückmeldung des Kunden oder auf ein Ersatzteil)</li><li><b>gelöst</b> (Lösung umgesetzt)</li><li><b>geschlossen</b> (Kunde hat bestätigt oder Frist ist abgelaufen)</li></ol>
<p>Die <b>Priorität</b> ergibt sich aus <b>Auswirkung</b> (wie viele sind betroffen, wie wichtig ist der Dienst) und <b>Dringlichkeit</b> (wie schnell wird es gebraucht).</p>
<table class="t"><thead><tr><th></th><th>Dringlichkeit hoch</th><th>Dringlichkeit niedrig</th></tr></thead><tbody>
<tr><td><b>Auswirkung hoch</b></td><td>Priorität 1 (kritisch)</td><td>Priorität 2 (hoch)</td></tr>
<tr><td><b>Auswirkung niedrig</b></td><td>Priorität 2 (hoch) bis 3</td><td>Priorität 3 bis 4 (niedrig)</td></tr></tbody></table>
<div class="bsp"><b>Beispiel für ein gutes Ticket:</b> „Ticket 4711, Frau Kaya, Buchhaltung, 14.01., 09:20 Uhr. Drucker im Raum 2.04 druckt seit heute früh nicht. Meldung: Papierstau, Fach 2. Alle 6 Personen der Abteilung betroffen, Mahnungen müssen bis 12 Uhr raus. Papier entfernt, Neustart ohne Erfolg. Priorität 2, an Second Level.“<br><b>Schlecht:</b> „Drucker kaputt.“ Es fehlen Person, Ort, Meldung und was schon versucht wurde.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Ticketstatus in die typische Reihenfolge.',
            items: ['neu', 'zugewiesen', 'in Bearbeitung', 'gelöst', 'geschlossen'],
            explain: 'Neu erfasst, einem Bearbeiter zugewiesen, bearbeitet, gelöst und nach Bestätigung geschlossen.',
          },
        },
        {
          h: 'Störungs- und Fehlermanagement',
          body: `<p>Im Service-Management (nach ITIL) unterscheidet man:</p>
<ul><li><b>Incident (Störung):</b> eine ungeplante Unterbrechung eines Dienstes. Ziel: <b>so schnell wie möglich</b> wiederherstellen, notfalls mit einer Übergangslösung (Workaround).</li>
<li><b>Problem:</b> die <b>Ursache</b> einer oder mehrerer Störungen. Ziel: Ursache finden und dauerhaft beseitigen.</li>
<li><b>Service Request:</b> eine normale Anfrage, keine Störung (z. B. „Ich brauche Zugriff auf Laufwerk X“).</li></ul>
<p><b>Ablauf im Störungsmanagement:</b></p>
<ol><li>Störung annehmen und erfassen (Ticket)</li><li>klassifizieren und priorisieren</li><li>diagnostizieren (Fragen stellen, eingrenzen)</li><li>lösen oder Workaround, sonst eskalieren</li><li>dokumentieren</li><li>mit dem Kunden abschließen</li></ol>
<p><b>Fehlermanagement</b> heißt: Fehler systematisch erfassen, Ursachen analysieren, beheben und künftig vermeiden, z. B. durch Einträge in der Wissensdatenbank oder geänderte Abläufe.</p>
<div class="bsp"><b>Ein Fall, drei Begriffe:</b> Der Mailserver ist weg (<b>Incident</b>). Ein Neustart hilft sofort (<b>Workaround</b>). Danach findet das Team heraus, dass die Festplatte wegen alter Protokolldateien voll läuft (<b>Problem</b>), und richtet ein automatisches Aufräumen ein (dauerhafte Lösung).</div>
<p><b>Ein Problem sauber lösen:</b> Problem genau beschreiben (was, wo, seit wann, wie oft?) → Ursache suchen → mehrere Lösungen sammeln → nach Kosten, Zeit und Wirkung vergleichen → beste Lösung umsetzen → prüfen, ob sie wirkt.</p>`,
          check: {
            type: 'mc',
            q: 'Seit Wochen fällt jeden Montag das WLAN aus. Jeder Ausfall wird per Neustart behoben. Was fehlt?',
            options: [
              'Nichts, die Störungen werden ja behoben',
              'Ein Problemmanagement, das die Ursache sucht und dauerhaft beseitigt',
              'Ein neues Ticketsystem',
              'Mehr First-Level-Mitarbeiter',
            ],
            answer: 1,
            explain:
              'Der Neustart ist ein Workaround für jeden Incident. Weil die Störung wiederkehrt, muss als Problem die Ursache gefunden werden.',
          },
        },
        {
          h: 'Kundenkommunikation und KI-Unterstützung',
          body: `<p><b>Kommunikation mit Kunden im Support:</b></p>
<ul><li>freundlich, ruhig, mit Namen ansprechen</li><li><b>aktiv zuhören</b>, ausreden lassen, Gehörtes zusammenfassen</li><li><b>offene Fragen</b> zum Verstehen („Was genau passiert, wenn …?“), <b>geschlossene Fragen</b> zum Eingrenzen („Leuchtet die grüne Lampe?“)</li><li>verständlich erklären, Fachbegriffe vermeiden oder erklären</li><li>Erwartungen klären: Was passiert als Nächstes, wann gibt es Rückmeldung?</li></ul>
<p><b>KI-Unterstützung im Support:</b></p>
<ul><li>Chatbots beantworten Standardfragen im First Level rund um die Uhr</li><li>automatische Kategorisierung und Priorisierung von Tickets</li><li>Lösungsvorschläge aus der Wissensdatenbank, Zusammenfassungen langer Tickets</li></ul>
<p><b>Grenzen:</b> KI kann falsche Antworten geben, darf keine personenbezogenen Daten ungeprüft an fremde Dienste senden (DSGVO), und bei komplexen oder emotionalen Fällen braucht es einen Menschen. Ergebnisse müssen geprüft werden.</p>`,
          check: {
            type: 'mc',
            q: 'Welche Frage ist eine offene Frage?',
            options: [
              'Ist das Gerät eingeschaltet?',
              'Was passiert genau, wenn Sie drucken?',
              'Haben Sie neu gestartet?',
              'Ist das Kabel eingesteckt?',
            ],
            answer: 1,
            explain:
              'Offene Fragen beginnen mit W-Wörtern und lassen ausführliche Antworten zu. Die anderen kann man mit Ja oder Nein beantworten.',
          },
        },
      ],
    },
  ],

  questions: [
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Vorhaben sind Projekte? (mehrere richtig)',
      options: [
        'Umstellung aller 40 PCs auf ein neues Betriebssystem',
        'Tägliche Datensicherung',
        'Einführung eines neuen Ticketsystems',
        'Wöchentliches Leeren des Papierkorbs',
      ],
      answer: [0, 2],
      explain:
        'Umstellung und Einführung sind einmalig, zeitlich begrenzt und zielgerichtet. Tägliche Sicherung und wöchentliche Aufgaben sind Routine.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die SMART-Buchstaben zu.',
      pairs: [
        ['S', 'spezifisch'],
        ['M', 'messbar'],
        ['R', 'realistisch'],
        ['T', 'terminiert'],
      ],
      explain: 'SMART: spezifisch, messbar, attraktiv bzw. akzeptiert, realistisch, terminiert.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Welche Größen bilden das magische Dreieck des Projektmanagements?',
      options: ['Zeit, Kosten, Qualität', 'Team, Kunde, Lieferant', 'Analyse, Entwurf, Test', 'Plan, Do, Check'],
      answer: 0,
      explain:
        'Zeit, Kosten und Qualität (Leistungsumfang) hängen zusammen. Ändert man eine Größe, wirkt das auf die anderen.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Meilenstein?',
      options: [
        'Ein Vorgang mit langer Dauer',
        'Ein überprüfbares Zwischenergebnis zu einem festen Termin ohne Dauer',
        'Das Budget',
        'Ein Teammitglied',
      ],
      answer: 1,
      explain: 'Meilensteine markieren wichtige Ereignisse und haben keine Dauer.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 1,
      type: 'order',
      q: 'Bringe die Phasen des Wasserfallmodells in die richtige Reihenfolge.',
      items: ['Analyse', 'Entwurf', 'Umsetzung', 'Test', 'Einführung und Betrieb'],
      explain: 'Erst Anforderungen analysieren, dann entwerfen, umsetzen, testen und einführen.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die Scrum-Rolle ihrer Aufgabe zu.',
      pairs: [
        ['Product Owner', 'priorisiert das Product Backlog'],
        ['Scrum Master', 'beseitigt Hindernisse, unterstützt den Prozess'],
        ['Developers', 'setzen die Sprint-Aufgaben um'],
      ],
      explain: 'Product Owner: Was wird gebaut? Scrum Master: Wie arbeitet das Team gut? Developers: Umsetzung.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde möchte eine neue App, weiß aber noch nicht genau, welche Funktionen er braucht. Welches Vorgehen empfiehlst du?',
      options: ['Wasserfallmodell', 'Scrum', 'Gar kein Vorgehensmodell', 'Erst alles programmieren, dann fragen'],
      answer: 1,
      explain:
        'Bei unklaren oder sich ändernden Anforderungen ist Scrum geeignet: kurze Sprints, frühe Ergebnisse, regelmäßige Rückmeldung.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wie lange dauert ein Daily Scrum höchstens?',
      options: ['5 Minuten', '15 Minuten', '1 Stunde', 'einen Tag'],
      answer: 1,
      explain: 'Das Daily Scrum ist auf 15 Minuten begrenzt.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die PSP-Gliederung zu.',
      pairs: [
        ['objektorientiert', 'Hardware, Software, Netzwerk'],
        ['funktionsorientiert', 'beschaffen, installieren, testen'],
        ['phasenorientiert', 'Analyse, Planung, Umsetzung, Abschluss'],
      ],
      explain: 'Objekte sind Bestandteile, Funktionen sind Tätigkeiten, Phasen sind Abschnitte im Zeitablauf.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welcher Vorteil spricht für den Netzplan gegenüber dem Gantt-Diagramm?',
      options: [
        'Er ist bunter',
        'Abhängigkeiten, Puffer und kritischer Weg sind genau berechenbar',
        'Er braucht keine Dauern',
        'Er zeigt keine Termine',
      ],
      answer: 1,
      explain:
        'Der Netzplan berechnet Puffer und kritischen Weg genau. Das Gantt-Diagramm ist anschaulicher, zeigt diese Werte aber nicht direkt.',
    },
    {
      id: 'q11',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Vorgang X hat Dauer 5 und die Vorgänger P (FEZ 4) und Q (FEZ 7). Wie groß ist der FEZ von X?',
      answer: 12,
      tol: 0,
      unit: '',
      explain: 'FAZ = größter FEZ der Vorgänger = 7. FEZ = 7 + 5 = 12.',
    },
    {
      id: 'q12',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Vorgang Y hat Dauer 2 und die Nachfolger R (SAZ 9) und S (SAZ 12). Wie groß ist der SAZ von Y?',
      answer: 7,
      tol: 0,
      unit: '',
      explain: 'SEZ = kleinster SAZ der Nachfolger = 9. SAZ = 9 − 2 = 7.',
    },
    {
      id: 'q13',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Ein Vorgang hat FAZ 3, FEZ 8, SAZ 6, SEZ 11. Wie groß ist der Gesamtpuffer?',
      answer: 3,
      tol: 0,
      unit: 'Tage',
      explain: 'GP = SAZ − FAZ = 6 − 3 = 3.',
    },
    {
      id: 'q14',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Vorgang K: FEZ 10. Seine Nachfolger haben FAZ 12 und FAZ 14. Wie groß ist der freie Puffer von K?',
      answer: 2,
      tol: 0,
      unit: 'Tage',
      explain: 'FP = kleinster FAZ der Nachfolger − eigener FEZ = 12 − 10 = 2.',
    },
    {
      id: 'q15',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Netzplan: A (3 Tage, Start), B (4, nach A), C (6, nach A), D (2, nach B und C). Wie lange dauert das Projekt?',
      answer: 11,
      tol: 0,
      unit: 'Tage',
      explain:
        'A: 0–3. B: 3–7. C: 3–9. D: FAZ = max(7, 9) = 9, FEZ 11. Projektdauer 11 Tage, kritischer Weg A → C → D.',
    },
    {
      id: 'q16',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Im gleichen Netzplan (A 3, B 4 nach A, C 6 nach A, D 2 nach B und C): Wie groß ist der Gesamtpuffer von B?',
      answer: 2,
      tol: 0,
      unit: 'Tage',
      explain: 'Rückwärts: D SEZ 11, SAZ 9. B: SEZ 9, SAZ 9 − 4 = 5. GP = SAZ − FAZ = 5 − 3 = 2.',
    },
    {
      id: 'q17',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Im Netzplan A (3), B (4, nach A), C (6, nach A), D (2, nach B und C): Welcher ist der kritische Weg?',
      options: ['A → B → D', 'A → C → D', 'A → B → C → D', 'B → C'],
      answer: 1,
      explain: 'A → C → D dauert 3 + 6 + 2 = 11 Tage und ist die längste Kette. B hat 2 Tage Puffer.',
    },
    {
      id: 'q18',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welche Maßnahme verkürzt die Projektdauer?',
      options: [
        'Einen Vorgang mit 5 Tagen Gesamtpuffer beschleunigen',
        'Einen Vorgang auf dem kritischen Weg durch mehr Personal verkürzen',
        'Einen weiteren Meilenstein einfügen',
        'Das Gantt-Diagramm neu zeichnen',
      ],
      answer: 1,
      explain: 'Nur die Verkürzung kritischer Vorgänge verkürzt das Projekt. Puffer-Vorgänge bestimmen das Ende nicht.',
    },
    {
      id: 'q19',
      tk: 1,
      lv: 1,
      type: 'order',
      q: 'Bringe die Teamphasen nach Tuckman in die richtige Reihenfolge.',
      items: ['Forming', 'Storming', 'Norming', 'Performing', 'Adjourning'],
      explain: 'Orientierung, Konflikt, Regeln, Leistung, Auflösung.',
    },
    {
      id: 'q20',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Team hat gemeinsam Regeln für Meetings und Code-Reviews vereinbart. In welcher Phase ist es?',
      options: ['Forming', 'Storming', 'Norming', 'Adjourning'],
      answer: 2,
      explain: 'In der Norming-Phase einigt sich das Team auf Regeln und Abläufe.',
    },
    {
      id: 'q21',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Regeln gelten für gutes Feedback? (mehrere richtig)',
      options: [
        'Ich-Botschaften verwenden',
        'konkret und zeitnah',
        'pauschal bewerten',
        'mit Vorschlag für die Zukunft',
      ],
      answer: [0, 1, 3],
      explain:
        'Gutes Feedback ist eine Ich-Botschaft, konkret, zeitnah und zukunftsgerichtet. Pauschale Bewertungen verletzen und helfen nicht.',
    },
    {
      id: 'q22',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wie heißt in Scrum das Ereignis, in dem das Team seine Zusammenarbeit reflektiert?',
      options: ['Sprint Review', 'Sprint Retrospektive', 'Daily Scrum', 'Sprint Planning'],
      answer: 1,
      explain:
        'In der Retrospektive geht es um das Wie der Zusammenarbeit. Im Review geht es um das Ergebnis mit dem Kunden.',
    },
    {
      id: 'q23',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Wann wird die Nachkalkulation erstellt?',
      options: ['Vor dem Angebot', 'Nach Abschluss des Projekts', 'Nur bei Verlusten', 'Nie'],
      answer: 1,
      explain:
        'Die Nachkalkulation ermittelt nach dem Projekt die tatsächlichen Kosten und vergleicht sie mit der Vorkalkulation.',
    },
    {
      id: 'q24',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Geplant: 32 Stunden. Tatsächlich: 40 Stunden. Wie groß ist die Abweichung in Prozent?',
      answer: 25,
      tol: 0.01,
      unit: '%',
      explain: '(40 − 32) ÷ 32 × 100 = 8 ÷ 32 × 100 = 25 %.',
    },
    {
      id: 'q25',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Vorkalkulation: 24 h à 60 € plus 1.800 € Material. Wie hoch sind die geplanten Kosten in Euro?',
      answer: 3240,
      tol: 0,
      unit: '€',
      explain: '24 × 60 € = 1.440 €. 1.440 + 1.800 = 3.240 €.',
    },
    {
      id: 'q26',
      tk: 2,
      lv: 3,
      type: 'num',
      q: 'Budget 25.000 €. Kosten: 12 Notebooks à 1.150 €, Dockingstationen 12 à 180 €, Software 3.500 €, 60 h Arbeit à 75 €. Wie viele Euro bleiben vom Budget übrig?',
      answer: 1040,
      tol: 0,
      unit: '€',
      explain:
        '12 × 1.150 = 13.800 €. 12 × 180 = 2.160 €. 60 × 75 = 4.500 €. Summe: 13.800 + 2.160 + 3.500 + 4.500 = 23.960 €. 25.000 − 23.960 = 1.040 € Reserve. Das Projekt ist wirtschaftlich machbar.',
    },
    {
      id: 'q27',
      tk: 2,
      lv: 1,
      type: 'multi',
      q: 'Was prüft man in einer Machbarkeitsanalyse? (mehrere richtig)',
      options: [
        'technische Machbarkeit',
        'wirtschaftliche Machbarkeit (Budget)',
        'Lieblingsfarbe des Kunden',
        'rechtliche Machbarkeit',
      ],
      answer: [0, 1, 3],
      explain:
        'Technisch, wirtschaftlich, personell, zeitlich, rechtlich und ökologisch. Die Lieblingsfarbe gehört nicht dazu.',
    },
    {
      id: 'q28',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne der Stakeholder-Gruppe den passenden Umgang zu.',
      pairs: [
        ['hoher Einfluss, hohes Interesse', 'eng einbinden'],
        ['hoher Einfluss, geringes Interesse', 'zufriedenstellen'],
        ['geringer Einfluss, hohes Interesse', 'regelmäßig informieren'],
        ['geringer Einfluss, geringes Interesse', 'beobachten'],
      ],
      explain: 'Je höher Einfluss und Interesse, desto enger die Einbindung.',
    },
    {
      id: 'q29',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Risiko: Wahrscheinlichkeit 15 %, Schaden 12.000 €. Risikowert in Euro?',
      answer: 1800,
      tol: 0,
      unit: '€',
      explain: '0,15 × 12.000 € = 1.800 €.',
    },
    {
      id: 'q30',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne die Risikostrategie dem Beispiel zu.',
      pairs: [
        ['vermeiden', 'unzuverlässigen Lieferanten nicht beauftragen'],
        ['vermindern', 'Hardware zwei Wochen früher bestellen'],
        ['übertragen', 'Versicherung abschließen'],
        ['akzeptieren', 'kleines Risiko bewusst tragen'],
      ],
      explain:
        'Vermeiden: Risiko gar nicht eingehen. Vermindern: Wahrscheinlichkeit oder Schaden senken. Übertragen: an Dritte abgeben. Akzeptieren: bewusst tragen.',
    },
    {
      id: 'q31',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Zwei Risiken: R1 = 50 % × 2.000 €, R2 = 10 % × 15.000 €. Welches hat den höheren Risikowert?',
      options: ['R1 mit 1.000 €', 'R2 mit 1.500 €', 'Beide gleich', 'Man kann es nicht berechnen'],
      answer: 1,
      explain: 'R1 = 0,5 × 2.000 = 1.000 €. R2 = 0,1 × 15.000 = 1.500 €. R2 ist höher, obwohl es seltener eintritt.',
    },
    {
      id: 'q32',
      tk: 3,
      lv: 1,
      type: 'match',
      q: 'Ordne das Support-Level zu.',
      pairs: [
        ['First Level', 'nimmt Anfragen an, löst Standardfälle'],
        ['Second Level', 'Spezialisten für komplexere Fälle'],
        ['Third Level', 'Hersteller oder Entwickler'],
      ],
      explain: 'Mit jedem Level steigt das Fachwissen.',
    },
    {
      id: 'q33',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Die zugesagte Reaktionszeit aus dem SLA kann nicht eingehalten werden. Die Technikerin informiert ihre Teamleitung. Welche Eskalation ist das?',
      options: ['funktional', 'hierarchisch', 'technisch', 'keine'],
      answer: 1,
      explain: 'Weitergabe an eine Stelle mit mehr Entscheidungsbefugnis ist hierarchische Eskalation.',
    },
    {
      id: 'q34',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Der Server für die Warenwirtschaft ist für alle 80 Mitarbeitenden ausgefallen. Welche Priorität bekommt das Ticket?',
      options: ['niedrig', 'mittel', 'hoch oder kritisch (Priorität 1)', 'keine'],
      answer: 2,
      explain:
        'Große Auswirkung (alle betroffen, wichtiger Dienst) und hohe Dringlichkeit ergeben die höchste Priorität.',
    },
    {
      id: 'q35',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Workaround?',
      options: [
        'Die dauerhafte Beseitigung der Ursache',
        'Eine Übergangslösung, die den Betrieb schnell wiederherstellt',
        'Ein Ticketstatus',
        'Ein Support-Level',
      ],
      answer: 1,
      explain:
        'Ein Workaround umgeht die Störung vorübergehend. Die Ursache bleibt und wird im Problemmanagement gesucht.',
    },
    {
      id: 'q36',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Ordne zu: Incident, Problem oder Service Request?',
      pairs: [
        ['Outlook startet bei einer Nutzerin nicht', 'Incident'],
        ['Ursache für wiederkehrende WLAN-Ausfälle suchen', 'Problem'],
        ['Neuer Mitarbeiter braucht ein Benutzerkonto', 'Service Request'],
      ],
      explain: 'Incident = Störung, Problem = Ursache, Service Request = normale Anfrage ohne Störung.',
    },
    {
      id: 'q37',
      tk: 3,
      lv: 1,
      type: 'multi',
      q: 'Was gehört in ein Ticket? (mehrere richtig)',
      options: [
        'Ticketnummer',
        'Beschreibung des Problems',
        'Priorität und Status',
        'Private Telefonnummer des Technikers',
      ],
      answer: [0, 1, 2],
      explain:
        'Nummer, Beschreibung, Priorität, Status, Bearbeiter und Lösung gehören hinein. Private Daten des Technikers nicht.',
    },
    {
      id: 'q38',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde ist verärgert, weil sein Ticket seit zwei Tagen offen ist. Was tust du zuerst?',
      options: [
        'Sagen, dass andere Kunden wichtiger sind',
        'Aktiv zuhören, Verständnis zeigen, Stand erklären und nächsten Schritt mit Termin nennen',
        'Das Ticket schließen',
        'Auflegen',
      ],
      answer: 1,
      explain:
        'Professionelle Kommunikation: zuhören, ernst nehmen, transparent informieren und einen verbindlichen nächsten Schritt nennen.',
    },
    {
      id: 'q39',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Wobei kann KI im Support sinnvoll helfen? (mehrere richtig)',
      options: [
        'Tickets automatisch kategorisieren',
        'Lösungsvorschläge aus der Wissensdatenbank anzeigen',
        'Ohne Prüfung Kundendaten an beliebige Online-Dienste senden',
        'Standardfragen per Chatbot beantworten',
      ],
      answer: [0, 1, 3],
      explain:
        'KI unterstützt beim Sortieren, Vorschlagen und Beantworten einfacher Fragen. Personenbezogene Daten dürfen nicht ungeprüft weitergegeben werden (DSGVO).',
    },
    {
      id: 'q40',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was ist der Vorteil einer Wissensdatenbank im Support?',
      options: [
        'Sie ersetzt alle Mitarbeitenden',
        'Bekannte Lösungen sind schnell auffindbar, Wissen geht nicht verloren',
        'Sie ist gesetzlich vorgeschrieben',
        'Sie macht Tickets überflüssig',
      ],
      answer: 1,
      explain:
        'Gelöste Fälle werden dokumentiert. Beim nächsten gleichen Problem findet der First Level die Lösung schnell.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 1,
      type: 'order',
      q: 'Bringe die Projektphasen nach DIN 69901 in die richtige Reihenfolge.',
      items: ['Initialisierung', 'Definition', 'Planung', 'Steuerung', 'Abschluss'],
      explain:
        'Erst die Idee prüfen (Initialisierung), dann Ziele und Auftrag klären (Definition), planen, durchführen und steuern, zum Schluss abschließen.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Wasserfallmodell oder Scrum? Ordne die Aussage zu.',
      pairs: [
        ['Der Kunde sieht das Ergebnis erst am Ende', 'Wasserfallmodell'],
        ['Nach jedem Sprint gibt es ein nutzbares Teilergebnis', 'Scrum'],
        ['Regel, wann eine Aufgabe wirklich fertig ist', 'Definition of Done'],
      ],
      explain:
        'Im Wasserfallmodell steht alles am Anfang fest und das Ergebnis kommt am Ende. Scrum liefert nach jedem Sprint ein nutzbares Stück. Die Definition of Done sagt, wann ein Eintrag fertig ist.',
    },
    {
      id: 'qx3',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein Projekt dauert 8 Arbeitstage und muss am Freitagabend fertig sein. Gearbeitet wird Montag bis Freitag. An welchem Tag muss es spätestens beginnen?',
      options: ['Montag derselben Woche', 'Mittwoch der Vorwoche', 'Donnerstag der Vorwoche', 'Montag der Vorwoche'],
      answer: 1,
      explain:
        'Rückwärtsterminierung: In der letzten Woche liegen 5 Arbeitstage (Montag bis Freitag). Es fehlen noch 3 Tage in der Woche davor: Freitag, Donnerstag, Mittwoch. Spätester Start ist der Mittwoch der Vorwoche.',
    },
    {
      id: 'qx4',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne der Maßnahme bei Terminproblemen ihren typischen Nachteil zu.',
      pairs: [
        ['Überstunden anordnen', 'höhere Kosten und Überlastung'],
        ['Vorgänge parallel ausführen', 'mehr Abstimmung, höheres Fehlerrisiko'],
        ['Umfang reduzieren', 'Kunde bekommt weniger, Zustimmung nötig'],
      ],
      explain:
        'Keine Maßnahme ist umsonst: Überstunden kosten Geld, paralleles Arbeiten macht mehr Abstimmung nötig, und weniger Umfang muss der Kunde akzeptieren.',
    },
    {
      id: 'qx5',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Jedes Teammitglied sagt am Ende eines Treffens reihum einen kurzen Satz zur Stimmung, ohne dass jemand kommentiert. Wie heißt die Methode?',
      options: ['Blitzlicht', '360-Grad-Feedback', 'Risikoanalyse', 'Daily Scrum'],
      answer: 0,
      explain: 'Beim Blitzlicht äußert sich jeder kurz und ohne Diskussion. So entsteht schnell ein Stimmungsbild.',
    },
    {
      id: 'qx6',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Budget 10.000 €. Kosten laut Plan: 6 Notebooks à 1.300 €, Lizenzen 1.200 €, 20 h Arbeit à 70 €. Wie beurteilst du die wirtschaftliche Machbarkeit?',
      options: [
        'Machbar, es bleiben 400 € übrig',
        'Nicht machbar, es fehlen 400 €',
        'Machbar, es bleiben 1.000 € übrig',
        'Nicht machbar, es fehlen 1.400 €',
      ],
      answer: 1,
      explain:
        '6 × 1.300 = 7.800 €. 20 × 70 = 1.400 €. Summe: 7.800 + 1.200 + 1.400 = 10.400 €. Das sind 400 € mehr als das Budget. Man muss Kosten senken oder über das Budget sprechen.',
    },
    {
      id: 'qx7',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Geplante Kosten 5.000 €, tatsächliche Kosten 4.600 €. Um wie viel Prozent liegen die tatsächlichen Kosten unter dem Plan?',
      answer: 8,
      tol: 0.01,
      unit: '%',
      explain:
        '(4.600 − 5.000) ÷ 5.000 × 100 = −400 ÷ 5.000 × 100 = −8 %. Das Minus heißt: Das Projekt war 8 % günstiger als geplant.',
    },
    {
      id: 'qx8',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Ticket enthält nur den Text „PC geht nicht“. Was fehlt am dringendsten, damit der Second Level arbeiten kann?',
      options: [
        'Der Kaufpreis des PCs',
        'Genaue Beschreibung, Fehlermeldung, betroffene Person und bisherige Lösungsversuche',
        'Der Name des Herstellers der Tastatur',
        'Eine Entschuldigung des Nutzers',
      ],
      answer: 1,
      explain:
        'Ohne genaue Beschreibung, Fehlermeldung, betroffene Person und die schon versuchten Schritte muss der Second Level alles noch einmal erfragen.',
    },
  ],

  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Merkmale eines Projekts?',
      b: 'Einmaligkeit, klares Ziel, zeitliche, finanzielle und personelle Begrenzung, eigene Organisation, Komplexität und Risiko.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Magisches Dreieck?',
      b: 'Zeit, Kosten, Qualität (Leistungsumfang). Ändert sich eine Größe, wirkt das auf die anderen.',
    },
    { id: 'c3', tk: 1, f: 'SMART?', b: 'spezifisch, messbar, attraktiv bzw. akzeptiert, realistisch, terminiert.' },
    { id: 'c4', tk: 1, f: 'Meilenstein?', b: 'Überprüfbares Zwischenergebnis zu einem festen Termin, ohne Dauer.' },
    {
      id: 'c5',
      tk: 1,
      f: 'Projektphasen nach DIN 69901?',
      b: 'Initialisierung, Definition, Planung, Steuerung, Abschluss.',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'Wasserfall: Phasen, Vor- und Nachteil?',
      b: 'Analyse, Entwurf, Umsetzung, Test, Einführung. Vorteil: planbar. Nachteil: späte Änderungen teuer.',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'Scrum-Rollen?',
      b: 'Product Owner (Backlog, Prioritäten), Scrum Master (Prozess, Hindernisse), Developers (Umsetzung).',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'Scrum-Ereignisse?',
      b: 'Sprint, Sprint Planning, Daily Scrum (15 min), Sprint Review, Sprint Retrospektive.',
    },
    { id: 'c9', tk: 1, f: 'Scrum-Artefakte?', b: 'Product Backlog, Sprint Backlog, Inkrement.' },
    {
      id: 'c10',
      tk: 1,
      f: 'Projektstrukturplan (PSP)?',
      b: 'Hierarchische Zerlegung des Projekts bis zu Arbeitspaketen. Zeigt was, noch nicht wann.',
    },
    {
      id: 'c11',
      tk: 1,
      f: 'Arbeitspaket?',
      b: 'Kleinste Einheit im PSP mit Verantwortlichem, Dauer, Kosten und Ergebnis.',
    },
    {
      id: 'c12',
      tk: 1,
      f: 'Gantt-Diagramm?',
      b: 'Balkendiagramm: Vorgänge als Balken auf einer Zeitachse, mit Abhängigkeiten und Meilensteinen.',
    },
    { id: 'c13', tk: 1, f: 'Vorwärtsrechnung im Netzplan?', b: 'FAZ = größter FEZ der Vorgänger. FEZ = FAZ + Dauer.' },
    {
      id: 'c14',
      tk: 1,
      f: 'Rückwärtsrechnung im Netzplan?',
      b: 'SEZ = kleinster SAZ der Nachfolger. SAZ = SEZ − Dauer.',
    },
    {
      id: 'c15',
      tk: 1,
      f: 'Gesamtpuffer?',
      b: 'GP = SAZ − FAZ. So weit darf sich ein Vorgang verschieben, ohne das Projektende zu gefährden.',
    },
    {
      id: 'c16',
      tk: 1,
      f: 'Freier Puffer?',
      b: 'FP = kleinster FAZ der Nachfolger − eigener FEZ. Verschiebung ohne Einfluss auf Nachfolger.',
    },
    {
      id: 'c17',
      tk: 1,
      f: 'Kritischer Weg?',
      b: 'Kette aller Vorgänge mit GP = 0, längster Weg im Netzplan. Verzögerung dort verschiebt das Projektende.',
    },
    {
      id: 'c18',
      tk: 1,
      f: 'Terminprobleme lösen?',
      b: 'Kritische Vorgänge verkürzen (mehr Ressourcen), parallelisieren, überlappen, Umfang reduzieren, mit Kunde abstimmen.',
    },
    { id: 'c19', tk: 1, f: 'Teamphasen nach Tuckman?', b: 'Forming, Storming, Norming, Performing, Adjourning.' },
    {
      id: 'c20',
      tk: 1,
      f: 'Regeln für Feedback geben?',
      b: 'Ich-Botschaft, konkret, zeitnah, beschreibend statt wertend, mit Vorschlag.',
    },
    {
      id: 'c21',
      tk: 1,
      f: 'Lessons Learned?',
      b: 'Erfahrungen aus dem Projekt dokumentieren, damit künftige Projekte besser laufen. Keine Schuldsuche.',
    },
    {
      id: 'c22',
      tk: 2,
      f: 'Bereiche der Machbarkeitsanalyse?',
      b: 'technisch, wirtschaftlich (Budget), personell, zeitlich, rechtlich, ökologisch.',
    },
    {
      id: 'c23',
      tk: 2,
      f: 'Vor- vs. Nachkalkulation?',
      b: 'Vorkalkulation vor dem Projekt (Angebot, Budget). Nachkalkulation danach (Ist-Kosten, Abweichungen).',
    },
    { id: 'c24', tk: 2, f: 'Abweichung in Prozent?', b: '(Ist − Plan) ÷ Plan × 100.' },
    {
      id: 'c25',
      tk: 2,
      f: 'Stakeholder-Matrix?',
      b: 'Einfluss und Interesse hoch: eng einbinden. Einfluss hoch: zufriedenstellen. Interesse hoch: informieren. Beides gering: beobachten.',
    },
    { id: 'c26', tk: 2, f: 'Risikowert?', b: 'Eintrittswahrscheinlichkeit × Schadenshöhe.' },
    {
      id: 'c27',
      tk: 2,
      f: 'Risikostrategien?',
      b: 'vermeiden, vermindern, übertragen (z. B. Versicherung), akzeptieren.',
    },
    {
      id: 'c28',
      tk: 3,
      f: 'First, Second, Third Level?',
      b: 'First: Anlaufstelle, Standardfälle. Second: Spezialisten. Third: Hersteller oder Entwickler.',
    },
    {
      id: 'c29',
      tk: 3,
      f: 'Funktionale vs. hierarchische Eskalation?',
      b: 'Funktional: an mehr Fachwissen. Hierarchisch: an mehr Entscheidungsbefugnis.',
    },
    { id: 'c30', tk: 3, f: 'Ticketstatus?', b: 'neu, zugewiesen, in Bearbeitung, wartend, gelöst, geschlossen.' },
    { id: 'c31', tk: 3, f: 'Priorität eines Tickets?', b: 'Ergibt sich aus Auswirkung und Dringlichkeit.' },
    {
      id: 'c32',
      tk: 3,
      f: 'Incident vs. Problem?',
      b: 'Incident: Störung schnell beheben (ggf. Workaround). Problem: Ursache finden und dauerhaft beseitigen.',
    },
    {
      id: 'c33',
      tk: 3,
      f: 'Offene vs. geschlossene Fragen?',
      b: 'Offen (W-Fragen): verstehen. Geschlossen (Ja/Nein): eingrenzen.',
    },
    {
      id: 'c34',
      tk: 3,
      f: 'KI im Support: Nutzen und Grenze?',
      b: 'Nutzen: Kategorisieren, Vorschläge, Chatbot. Grenze: Fehler möglich, Datenschutz, Mensch prüft.',
    },
    {
      id: 'c35',
      tk: 2,
      f: 'Ökologische Machbarkeit?',
      b: 'Ressourcen sparsam einsetzen: energieeffiziente Geräte, vorhandene Hardware weiter nutzen, Recycling.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'User Story und Definition of Done?',
      b: 'User Story: Wunsch aus Sicht des Nutzers („Als … möchte ich …, damit …“). Definition of Done: gemeinsame Regel, wann etwas wirklich fertig ist.',
    },
    {
      id: 'cx2',
      tk: 1,
      f: 'Vorwärts- und Rückwärtsterminierung?',
      b: 'Vorwärts: Start bekannt, wann frühestens fertig? Rückwärts: Endtermin fest, wann spätestens anfangen?',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Feedback nach WWW?',
      b: 'Wahrnehmung (was ist mir aufgefallen?), Wirkung (was hat es ausgelöst?), Wunsch (was soll sich ändern?).',
    },
    {
      id: 'cx4',
      tk: 2,
      f: 'Budget reicht nicht: was tun?',
      b: 'Günstigere Geräte, Vorhandenes weiter nutzen, Umfang kürzen oder aufteilen, leasen, über das Budget verhandeln.',
    },
  ],

  map: {
    l1: [
      'c1',
      'c2',
      'c3',
      'c4',
      'c5',
      'c6',
      'c7',
      'c8',
      'c9',
      'q1',
      'q2',
      'q3',
      'q4',
      'q5',
      'q6',
      'q7',
      'q8',
      'qx1',
      'qx2',
      'cx1',
    ],
    l2: ['c10', 'c11', 'c12', 'q9', 'q10'],
    l3: [
      'c13',
      'c14',
      'c15',
      'c16',
      'c17',
      'c18',
      'q11',
      'q12',
      'q13',
      'q14',
      'q15',
      'q16',
      'q17',
      'q18',
      'qx3',
      'qx4',
      'cx2',
    ],
    l4: ['c19', 'c20', 'c21', 'q19', 'q20', 'q21', 'q22', 'qx5', 'cx3'],
    l5: [
      'c22',
      'c23',
      'c24',
      'c25',
      'c26',
      'c27',
      'c35',
      'q23',
      'q24',
      'q25',
      'q26',
      'q27',
      'q28',
      'q29',
      'q30',
      'q31',
      'qx6',
      'qx7',
      'cx4',
    ],
    l6: [
      'c28',
      'c29',
      'c30',
      'c31',
      'c32',
      'c33',
      'c34',
      'q32',
      'q33',
      'q34',
      'q35',
      'q36',
      'q37',
      'q38',
      'q39',
      'q40',
      'qx8',
    ],
  },
};

export default fk01;
