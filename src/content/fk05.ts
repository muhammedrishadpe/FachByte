// Fragenkomplex 05: Durchführen und Dokumentieren von qualitätssichernden Maßnahmen
// (IHK-Prüfungskatalog AP1, LF 3, 5, 6).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk05: FkContent = {
  id: 'fk05',
  nr: '05',
  tks: {
    1: 'Grundverständnis: QM-Systeme, QS-Normen, Zertifizierung',
    2: 'Maßnahmen des Qualitätsmanagements planen und anwenden',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Qualität, Qualitätsmanagement und Qualitätssicherung',
      min: 30,
      goal: 'Du kannst erklären, was Qualität ist, wie sich Qualitätsmanagement (QM) und Qualitätssicherung (QS) unterscheiden und warum Fehler früh gefunden werden müssen.',
      sum: [
        'Qualität heißt: Ein Produkt oder eine Dienstleistung erfüllt die Anforderungen des Kunden. Nicht „so gut wie möglich“, sondern „so wie vereinbart“.',
        'Qualitätsmanagement (QM) sind alle Tätigkeiten, mit denen ein Unternehmen Qualität plant, lenkt, sichert und verbessert.',
        'Qualitätssicherung (QS) ist ein Teil des QM. Sie soll Vertrauen schaffen, dass die Anforderungen erfüllt werden, zum Beispiel durch Tests und Prüfungen.',
        'Die Teile des QM: Qualitätsplanung, Qualitätslenkung, Qualitätssicherung, Qualitätsverbesserung.',
        'Zehnerregel: Je später ein Fehler gefunden wird, desto teurer wird er, etwa zehnmal pro Phase.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, warum ein Notebook für 400 € die „bessere Qualität“ haben kann als eins für 2.000 €.',
        a: 'Qualität bedeutet, dass die Anforderungen erfüllt werden. Braucht der Kunde nur Office und E-Mail, erfüllt das günstige Notebook genau seine Anforderungen. Das teure Gerät hat zwar mehr Leistung, aber die braucht er nicht, und es sprengt das Budget. Für diesen Kunden ist das günstige Gerät also die bessere Qualität.',
      },
      sections: [
        {
          h: 'Was ist Qualität?',
          body: `<p>Im Alltag heißt „Qualität“ oft „hochwertig“ oder „teuer“. Im Qualitätsmanagement ist das anders. Die Norm <b>DIN EN ISO 9000</b> beschreibt Qualität als den <b>Grad, in dem ein Produkt oder eine Leistung die Anforderungen erfüllt</b>.</p>
<p>Anforderungen kommen von:</p>
<ul><li>dem <b>Kunden</b> (zum Beispiel im Lastenheft: „Arbeitsplatz für CAD mit zwei Monitoren“),</li>
<li><b>Gesetzen und Normen</b> (zum Beispiel Datenschutz, Arbeitsschutz, Ergonomie),</li>
<li>dem eigenen <b>Unternehmen</b> (zum Beispiel interne Standards für alle Arbeitsplätze).</li></ul>
<p>Qualität hat <b>Merkmale</b>, die man prüfen kann. Für einen eingerichteten Arbeitsplatz zum Beispiel:</p>
<table class="t"><thead><tr><th>Qualitätsmerkmal</th><th>prüfbar durch</th></tr></thead><tbody>
<tr><td>Funktion</td><td>alle Programme starten, Drucker druckt, Netzwerk geht</td></tr>
<tr><td>Zuverlässigkeit</td><td>keine Abstürze, Backup läuft</td></tr>
<tr><td>Sicherheit</td><td>Updates installiert, Virenschutz aktiv, nur nötige Rechte</td></tr>
<tr><td>Benutzbarkeit</td><td>Nutzer findet sich zurecht, ergonomisch aufgestellt</td></tr>
<tr><td>Leistung</td><td>Start- und Antwortzeiten im vereinbarten Rahmen</td></tr>
<tr><td>Termin und Kosten</td><td>pünktlich fertig, im Budget</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Qualität = Anforderungen erfüllt. Mehr als gefordert ist nicht „mehr Qualität“, sondern oft nur teurer.</div>`,
          check: {
            type: 'mc',
            q: 'Was bedeutet Qualität im Sinne der Norm DIN EN ISO 9000?',
            options: [
              'Das Produkt ist das teuerste am Markt',
              'Das Produkt erfüllt die festgelegten Anforderungen',
              'Das Produkt hat ein Prüfsiegel',
              'Das Produkt wurde in Deutschland hergestellt',
            ],
            answer: 1,
            explain:
              'Qualität ist der Grad, in dem die Anforderungen erfüllt werden. Preis oder Herkunft sagen darüber nichts aus.',
          },
        },
        {
          h: 'Qualitätsmanagement und Qualitätssicherung',
          body: `<p><b>Qualitätsmanagement (QM)</b> umfasst alle <b>geplanten und gesteuerten Tätigkeiten</b>, mit denen ein Unternehmen Qualität erreicht. QM ist eine Aufgabe der <b>Unternehmensleitung</b> und betrifft <b>alle Mitarbeitenden</b>.</p>
<p>Zum QM gehören vier Teile:</p>
<table class="t"><thead><tr><th>Teil</th><th>Frage</th><th>Beispiel Arbeitsplatz-Rollout</th></tr></thead><tbody>
<tr><td><b>Qualitätsplanung</b></td><td>Was wollen wir erreichen?</td><td>Ist-Zustand aufnehmen, Qualitätsziele festlegen: „Alle 20 PCs bestehen das Testprotokoll ohne Mangel.“</td></tr>
<tr><td><b>Qualitätslenkung</b></td><td>Wie setzen wir das Geplante um und steuern es?</td><td>Checkliste, einheitliches Image, Schulung der Techniker, Zwischenkontrollen</td></tr>
<tr><td><b>Qualitätssicherung</b></td><td>Wie zeigen wir, dass die Anforderungen erfüllt sind?</td><td>Tests nach Testprotokoll, Dokumentation, Abnahme</td></tr>
<tr><td><b>Qualitätsverbesserung</b></td><td>Wie werden wir besser?</td><td>Fehler auswerten, Checkliste ergänzen, beim nächsten Rollout anwenden</td></tr></tbody></table>
<p><b>Qualitätssicherung (QS)</b> ist also ein <b>Teil</b> des QM. Sie soll <b>Vertrauen schaffen</b>, dass die Anforderungen erfüllt werden. Typische QS-Maßnahmen sind Tests, Prüfungen, Reviews, Vier-Augen-Prinzip und Dokumentation.</p>
<div class="fehler"><b>Typischer Fehler:</b> QM und QS gleichsetzen. QM ist das Ganze (Planen, Lenken, Sichern, Verbessern). QS ist nur der Teil, der die Erfüllung nachweist.</div>
<p>Es gibt zwei Wege, Qualität zu sichern:</p>
<table class="t"><thead><tr><th>Art</th><th>Idee</th><th>Beispiele</th></tr></thead><tbody>
<tr><td><b>konstruktiv</b> (vorbeugend)</td><td>Fehler sollen gar nicht erst entstehen</td><td>Checkliste, Schulung, Standard-Image, Programmierregeln</td></tr>
<tr><td><b>analytisch</b> (prüfend)</td><td>vorhandene Fehler finden</td><td>Test, Review, Messung, Audit</td></tr></tbody></table>`,
          check: {
            type: 'match',
            q: 'Ordne den Teil des Qualitätsmanagements der passenden Frage zu.',
            pairs: [
              ['Qualitätsplanung', 'Was wollen wir erreichen?'],
              ['Qualitätslenkung', 'Wie setzen wir es um und steuern es?'],
              ['Qualitätssicherung', 'Wie weisen wir die Erfüllung nach?'],
              ['Qualitätsverbesserung', 'Wie werden wir besser?'],
            ],
            explain: 'Planen, Lenken, Sichern und Verbessern sind zusammen das Qualitätsmanagement.',
          },
        },
        {
          h: 'Warum QM? Fehlerkosten und die Zehnerregel',
          body: `<p>Fehler kosten Geld. Je <b>später</b> ein Fehler gefunden wird, desto <b>teurer</b> wird er. Die <b>Zehnerregel</b> (auch 1-10-100-Regel) sagt: Die Kosten steigen pro Phase etwa um den Faktor 10.</p>
<table class="t"><thead><tr><th>Fehler entdeckt bei …</th><th>Kosten (Beispiel)</th><th>Was ist zu tun?</th></tr></thead><tbody>
<tr><td>Planung</td><td>1 €</td><td>Liste korrigieren</td></tr>
<tr><td>Einrichtung (vor Übergabe)</td><td>10 €</td><td>Einstellung am PC ändern</td></tr>
<tr><td>beim Kunden im Betrieb</td><td>100 €</td><td>Anfahrt, Ausfallzeit des Mitarbeiters, Reklamation, Imageschaden</td></tr></tbody></table>
<p>Ziele des QM sind deshalb:</p>
<ul><li><b>Kundenzufriedenheit</b> und Kundenbindung,</li>
<li><b>Fehler vermeiden</b> statt Fehler suchen,</li>
<li><b>Kosten senken</b> (weniger Nacharbeit, Reklamationen, Garantiefälle),</li>
<li><b>gleichbleibende</b> Ergebnisse, egal wer die Arbeit macht,</li>
<li>Nachweis gegenüber Kunden und Behörden (zum Beispiel bei Ausschreibungen).</li></ul>
<div class="bsp"><b>Beispiel:</b> Ein Techniker vergisst bei 20 PCs, die Bildschirmsperre einzustellen. Fällt es beim Test vor der Übergabe auf, kostet es eine Stunde. Fällt es erst nach einem Datenschutzvorfall auf, wird es sehr teuer.</div>
<p><b>Welche Kosten hat Qualität?</b></p>
<table class="t"><thead><tr><th>Kostenart</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Fehlerverhütungskosten</td><td>Schulung, Checklisten erstellen</td></tr>
<tr><td>Prüfkosten</td><td>Zeit für Tests, Messgeräte</td></tr>
<tr><td>interne Fehlerkosten (vor der Übergabe)</td><td>Nacharbeit, PC neu installieren</td></tr>
<tr><td>externe Fehlerkosten (beim Kunden)</td><td>Anfahrt, Garantie, Vertragsstrafe, verlorene Kunden</td></tr></tbody></table>
<p>Wer mehr für Verhütung ausgibt, spart meist viel mehr bei den Fehlerkosten.</p>`,
          check: {
            type: 'mc',
            q: 'Was sagt die Zehnerregel der Fehlerkosten?',
            options: [
              'Jeder zehnte Fehler ist kostenlos',
              'Je später ein Fehler entdeckt wird, desto teurer wird er, etwa um den Faktor 10 pro Phase',
              'Fehler dürfen höchstens 10 % der Projektkosten ausmachen',
              'Nach zehn Fehlern muss ein Projekt abgebrochen werden',
            ],
            answer: 1,
            explain: 'Fehler früh finden spart Geld. Die Kosten steigen von Phase zu Phase etwa um das Zehnfache.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Betriebliche QM-Systeme: ISO 9001, TQM, KVP',
      min: 40,
      goal: 'Du kannst erklären, was ein betriebliches QM-System ist, die Grundsätze und den Aufbau nach ISO 9001 nennen und TQM, KVP und EFQM einordnen.',
      sum: [
        'Ein QM-System legt fest, wer im Unternehmen was wie macht, damit Qualität gleichbleibend erreicht wird. Es ist dokumentiert und wird ständig verbessert.',
        'Das bekannteste QM-System ist das nach DIN EN ISO 9001. Es ist prozessorientiert und zertifizierbar.',
        'Sieben QM-Grundsätze: Kundenorientierung, Führung, Engagement der Personen, prozessorientierter Ansatz, Verbesserung, faktengestützte Entscheidungen, Beziehungsmanagement.',
        'TQM (Total Quality Management): Qualität als Aufgabe aller Mitarbeitenden in allen Bereichen, mit dem Kunden im Mittelpunkt.',
        'KVP (Kaizen): ständige Verbesserung in kleinen Schritten.',
        'EFQM-Modell: Modell zur Selbstbewertung für Excellence, mit Auszeichnungen statt eines klassischen Zertifikats.',
      ],
      feyn: {
        q: 'Erkläre einem neuen Azubi, was ihm das QM-System im Alltag bringt.',
        a: 'Im QM-System steht, wie wir Arbeiten machen: zum Beispiel eine Checkliste und ein Testprotokoll zum Einrichten eines Arbeitsplatzes. Daran hältst du dich, dann ist dein Ergebnis genauso gut wie das der erfahrenen Kollegen. Wenn dir ein Fehler oder eine bessere Lösung auffällt, meldest du das. Dann wird die Anweisung verbessert, und alle profitieren.',
      },
      sections: [
        {
          h: 'Was ist ein betriebliches QM-System?',
          body: `<p>Ein <b>QM-System</b> (Qualitätsmanagementsystem) ist die <b>Organisation</b> des Qualitätsmanagements im Unternehmen. Es legt fest:</p>
<ul><li><b>Prozesse:</b> Welche Abläufe gibt es, zum Beispiel „Arbeitsplatz einrichten“, „Störung bearbeiten“, „Hardware beschaffen“?</li>
<li><b>Verantwortung:</b> Wer ist zuständig? Die Leitung trägt die Gesamtverantwortung, oft gibt es einen <b>QM-Beauftragten</b>.</li>
<li><b>Vorgaben:</b> Arbeitsanweisungen, Checklisten, Formulare (zum Beispiel Testprotokoll, Abnahmeprotokoll).</li>
<li><b>Nachweise:</b> Aufzeichnungen, dass die Vorgaben eingehalten wurden (ausgefüllte Protokolle, Tickets).</li>
<li><b>Überprüfung und Verbesserung:</b> interne Audits, Kennzahlen, Kundenfeedback, Korrekturmaßnahmen.</li></ul>
<p>Die Vorgaben werden oft in einem <b>QM-Handbuch</b> oder in einem Wiki gesammelt. Die ISO 9001 verlangt heute kein Handbuch mehr, aber eine <b>dokumentierte Information</b> über die wichtigen Abläufe.</p>
<div class="bsp"><b>Beispiel im eigenen Arbeitsbereich:</b> Für das Einrichten eines Arbeitsplatzes gibt es eine Arbeitsanweisung, eine Checkliste und ein Testprotokoll. Jeder Techniker arbeitet danach und legt das ausgefüllte Protokoll im Ticket ab.</div>`,
          check: {
            type: 'multi',
            q: 'Was legt ein betriebliches QM-System fest? (mehrere Antworten)',
            options: [
              'Abläufe (Prozesse) im Unternehmen',
              'Zuständigkeiten und Verantwortung',
              'Vorgaben wie Checklisten und Arbeitsanweisungen',
              'Die privaten Hobbys der Mitarbeitenden',
            ],
            answer: [0, 1, 2],
            explain:
              'Ein QM-System regelt Prozesse, Verantwortung, Vorgaben, Nachweise und Verbesserung, nicht das Privatleben.',
          },
        },
        {
          h: 'DIN EN ISO 9001: Grundsätze und Aufbau',
          body: `<p>Die <b>DIN EN ISO 9001</b> ist die weltweit wichtigste Norm für QM-Systeme. Sie beschreibt <b>Anforderungen</b>, die ein QM-System erfüllen muss, egal ob Bäckerei oder IT-Dienstleister. Ein Unternehmen kann sich danach <b>zertifizieren</b> lassen.</p>
<p>Grundlage sind die <b>sieben QM-Grundsätze</b>:</p>
<table class="t"><thead><tr><th>Grundsatz</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Kundenorientierung</td><td>Anforderungen der Kunden erfüllen und ihre Erwartungen übertreffen wollen</td></tr>
<tr><td>Führung</td><td>Die Leitung gibt Ziele und Richtung vor und lebt Qualität vor</td></tr>
<tr><td>Engagement von Personen</td><td>Mitarbeitende sind kompetent, beteiligt und dürfen Probleme ansprechen</td></tr>
<tr><td>Prozessorientierter Ansatz</td><td>Arbeit wird als zusammenhängende Abläufe gesteuert, nicht als Einzelaufgaben</td></tr>
<tr><td>Verbesserung</td><td>ständig besser werden (KVP)</td></tr>
<tr><td>Faktengestützte Entscheidungsfindung</td><td>Entscheidungen auf Daten und Kennzahlen stützen, nicht auf Bauchgefühl</td></tr>
<tr><td>Beziehungsmanagement</td><td>gute Zusammenarbeit mit Lieferanten und Partnern</td></tr></tbody></table>
<p>Die Norm ist nach der <b>Harmonized Structure</b> (früher High Level Structure) aufgebaut (Kapitel 4 bis 10) und folgt dem <b>PDCA-Zyklus</b>: Kontext und Führung, Planung, Unterstützung und Betrieb (Do), Bewertung der Leistung (Check), Verbesserung (Act). Wichtig ist auch das <b>risikobasierte Denken</b>: Risiken und Chancen früh erkennen.</p>
<p><b>Welche Fassung gilt?</b> Seit Oktober 2026 gibt es die neue Fassung <b>DIN EN ISO 9001:2026</b>. Sie betont stärker Qualitätskultur, Chancen und Klimawandel. Zertifikate nach der alten Fassung von 2015 müssen bis zum 30. September 2029 umgestellt sein. Die Grundideen (Kunde, Prozesse, PDCA) bleiben gleich.</p>
<div class="tipp"><b>Eselsbrücke:</b> „<b>K</b>unden <b>f</b>ühren <b>e</b>ngagierte <b>P</b>rozesse zur <b>V</b>erbesserung mit <b>F</b>akten und <b>B</b>eziehungen.“</div>`,
          check: {
            type: 'mc',
            q: 'Welcher ist ein QM-Grundsatz nach ISO 9000/9001?',
            options: [
              'Gewinnmaximierung',
              'Kundenorientierung',
              'Geheimhaltung aller Abläufe',
              'Arbeit ohne Dokumentation',
            ],
            answer: 1,
            explain: 'Kundenorientierung ist der erste der sieben QM-Grundsätze.',
          },
        },
        {
          h: 'Prozessorientierung',
          body: `<p>Ein <b>Prozess</b> ist eine Folge von Tätigkeiten, die aus einer <b>Eingabe</b> ein <b>Ergebnis</b> macht. Jeder Prozess hat einen Verantwortlichen (Prozesseigner), Ressourcen und Kennzahlen.</p>
<pre>Eingabe                 Prozess                         Ergebnis
Bestellung  ──▶  Arbeitsplatz einrichten  ──▶  getesteter, übergebener PC
(neuer Mitarbeiter)   (Checkliste, Image,        (Testprotokoll unterschrieben)
                       Testprotokoll)</pre>
<p>Man unterscheidet:</p>
<ul><li><b>Kernprozesse:</b> schaffen direkt Wert für den Kunden (Arbeitsplätze einrichten, Support leisten).</li>
<li><b>Unterstützungsprozesse:</b> helfen den Kernprozessen (Einkauf, Lager, Personal).</li>
<li><b>Führungsprozesse:</b> steuern das Unternehmen (Ziele, Planung, Managementbewertung).</li></ul>
<div class="merke"><b>Merke:</b> Prozessorientiert heißt: Man schaut auf den ganzen Ablauf bis zum Kunden, nicht nur auf die eigene Abteilung.</div>
<div class="bsp"><b>Warum das hilft:</b> Der Einkauf bestellt schnell, die Technik richtet schnell ein. Trotzdem wartet der neue Mitarbeiter drei Tage, weil niemand die Technik über die Lieferung informiert. Jede Abteilung war gut, der <i>Prozess</i> war schlecht. Lösung: Beim Wareneingang entsteht automatisch ein Ticket für die Technik.</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Prozessart zu.',
            pairs: [
              ['Arbeitsplätze für Kunden einrichten', 'Kernprozess'],
              ['Hardware einkaufen und lagern', 'Unterstützungsprozess'],
              ['Jahresziele festlegen', 'Führungsprozess'],
            ],
            explain:
              'Kernprozesse schaffen Kundennutzen, Unterstützungsprozesse helfen dabei, Führungsprozesse steuern.',
          },
        },
        {
          h: 'TQM, KVP und EFQM',
          body: `<table class="t"><thead><tr><th>Begriff</th><th>Idee</th></tr></thead><tbody>
<tr><td><b>TQM</b> (Total Quality Management)</td><td>Qualität ist Aufgabe <b>aller</b> Mitarbeitenden in <b>allen</b> Bereichen. Der Kunde steht im Mittelpunkt, auch der interne Kunde (die nächste Abteilung). TQM ist eine Unternehmensphilosophie, kein Zertifikat.</td></tr>
<tr><td><b>KVP</b> (kontinuierlicher Verbesserungsprozess), japanisch <b>Kaizen</b></td><td>Ständige Verbesserung in <b>kleinen Schritten</b>. Jeder Mitarbeitende darf und soll Vorschläge machen. Werkzeug ist der PDCA-Zyklus.</td></tr>
<tr><td><b>EFQM-Modell</b></td><td>Europäisches Modell für Excellence. Unternehmen bewerten sich selbst nach Kriterien wie Führung, Mitarbeitende, Ergebnisse. Statt eines Zertifikats gibt es Anerkennungen und Preise.</td></tr>
<tr><td><b>Six Sigma</b></td><td>Datengetriebene Methode, um Fehler fast vollständig zu vermeiden. Vorgehen DMAIC: Define, Measure, Analyze, Improve, Control.</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> Sagen „Wir haben TQM, also sind wir zertifiziert.“ Zertifiziert wird ein QM-System nach einer Norm wie ISO 9001, nicht eine Philosophie wie TQM.</div>`,
          check: {
            type: 'mc',
            q: 'Was beschreibt KVP (Kaizen) am besten?',
            options: [
              'Eine einmalige große Umstellung aller Prozesse',
              'Ständige Verbesserung in kleinen Schritten unter Beteiligung aller',
              'Eine Prüfung durch den TÜV',
              'Ein Programm zur Virenabwehr',
            ],
            answer: 1,
            explain: 'KVP oder Kaizen heißt: ständig, in kleinen Schritten, alle machen mit.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 1,
      title: 'QS-Normen und Zertifizierung',
      min: 35,
      goal: 'Du kannst DIN, EN und ISO unterscheiden, die wichtigen Normen für IT-Unternehmen nennen und den Ablauf einer Zertifizierung mit Audits erklären.',
      sum: [
        'Normen sind anerkannte Regeln. DIN = deutsch, EN = europäisch, ISO = international. DIN EN ISO 9001 gilt in allen drei Ebenen.',
        'ISO 9000: Grundlagen und Begriffe. ISO 9001: Anforderungen, zertifizierbar. ISO 9004: Anleitung zum nachhaltigen Erfolg.',
        'Weitere wichtige Normen: ISO/IEC 27001 (Informationssicherheit), ISO/IEC 20000-1 (IT-Service-Management), ISO/IEC 25010 (Softwarequalität), ISO 14001 (Umwelt), ISO 50001 (Energie).',
        'Zertifizierung: Eine unabhängige, akkreditierte Stelle bestätigt nach einem Audit, dass das Managementsystem die Norm erfüllt.',
        'Das Zertifikat gilt 3 Jahre, mit jährlichen Überwachungsaudits und danach einer Rezertifizierung.',
        'Audits: intern (1. Partei), beim Lieferanten (2. Partei), durch die Zertifizierungsstelle (3. Partei).',
      ],
      feyn: {
        q: 'Ein Kunde fragt: „Ihr seid ISO-9001-zertifiziert. Heißt das, eure PCs sind fehlerfrei?“ Was antwortest du?',
        a: 'Nein. Das Zertifikat bestätigt nicht, dass jedes Produkt perfekt ist. Es bestätigt, dass wir ein funktionierendes QM-System haben: Wir arbeiten nach festgelegten Abläufen, prüfen unsere Arbeit mit Tests und Protokollen, werten Fehler aus und verbessern uns ständig. Das wird jedes Jahr von einer unabhängigen Stelle überprüft. Dadurch ist das Risiko von Fehlern geringer und Fehler werden schneller behoben.',
      },
      sections: [
        {
          h: 'Normen: DIN, EN, ISO',
          body: `<p>Eine <b>Norm</b> ist eine anerkannte Regel, die von Fachleuten gemeinsam erarbeitet wird. Normen sind grundsätzlich <b>freiwillig</b>. Sie werden verbindlich, wenn ein Gesetz oder ein Vertrag auf sie verweist.</p>
<table class="t"><thead><tr><th>Kürzel</th><th>Herausgeber</th><th>gilt</th></tr></thead><tbody>
<tr><td><b>DIN</b></td><td>Deutsches Institut für Normung</td><td>Deutschland</td></tr>
<tr><td><b>EN</b></td><td>Europäische Normungsorganisationen (CEN, CENELEC)</td><td>Europa</td></tr>
<tr><td><b>ISO</b></td><td>International Organization for Standardization</td><td>international</td></tr>
<tr><td><b>IEC</b></td><td>International Electrotechnical Commission</td><td>international, Elektrotechnik</td></tr></tbody></table>
<p>Der Name zeigt, wo eine Norm übernommen wurde: <b>DIN EN ISO 9001</b> ist eine internationale ISO-Norm, die als europäische Norm (EN) und als deutsche Norm (DIN) übernommen wurde. <b>ISO/IEC 27001</b> wurde von ISO und IEC gemeinsam herausgegeben.</p>`,
          check: {
            type: 'mc',
            q: 'Was bedeutet die Bezeichnung „DIN EN ISO 9001“?',
            options: [
              'Eine rein deutsche Norm ohne internationale Gültigkeit',
              'Eine internationale Norm, die als europäische und als deutsche Norm übernommen wurde',
              'Ein Gesetz der EU',
              'Ein Prüfsiegel für einzelne Geräte',
            ],
            answer: 1,
            explain: 'ISO = international, EN = als europäische Norm übernommen, DIN = als deutsche Norm übernommen.',
          },
        },
        {
          h: 'Wichtige QS-Normen für IT-Unternehmen',
          body: `<table class="t"><thead><tr><th>Norm</th><th>Thema</th><th>zertifizierbar?</th></tr></thead><tbody>
<tr><td><b>ISO 9000</b></td><td>QM-Grundlagen und Begriffe</td><td>nein</td></tr>
<tr><td><b>ISO 9001</b></td><td>Anforderungen an ein QM-System</td><td><b>ja</b></td></tr>
<tr><td><b>ISO 9004</b></td><td>Anleitung für nachhaltigen Erfolg, geht über 9001 hinaus</td><td>nein</td></tr>
<tr><td><b>ISO 19011</b></td><td>Leitfaden für Audits</td><td>nein</td></tr>
<tr><td><b>ISO/IEC 27001</b></td><td>Informationssicherheits-Managementsystem (ISMS), siehe FK 06</td><td>ja</td></tr>
<tr><td><b>ISO/IEC 20000-1</b></td><td>IT-Service-Management (passt zu ITIL)</td><td>ja</td></tr>
<tr><td><b>ISO/IEC 25010</b></td><td>Qualitätsmerkmale von Software, zum Beispiel Funktionalität, Zuverlässigkeit, Benutzbarkeit, Effizienz, Wartbarkeit, Sicherheit</td><td>nein (Modell)</td></tr>
<tr><td><b>ISO 14001</b></td><td>Umweltmanagement</td><td>ja</td></tr>
<tr><td><b>ISO 50001</b></td><td>Energiemanagement</td><td>ja</td></tr>
<tr><td><b>ISO 45001</b></td><td>Arbeitsschutzmanagement</td><td>ja</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> Die drei Normen der 9000er-Familie auseinanderhalten: 9000 = <b>Begriffe</b>, 9001 = <b>Anforderungen</b> (nur diese wird zertifiziert), 9004 = <b>Erfolg</b>.</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Norm ihrem Thema zu.',
            pairs: [
              ['ISO 9001', 'Anforderungen an ein QM-System'],
              ['ISO/IEC 27001', 'Informationssicherheit'],
              ['ISO 14001', 'Umweltmanagement'],
              ['ISO/IEC 20000-1', 'IT-Service-Management'],
            ],
            explain: '9001 Qualität, 27001 Informationssicherheit, 14001 Umwelt, 20000 IT-Services.',
          },
        },
        {
          h: 'Zertifizierung: Ablauf',
          body: `<p>Bei einer <b>Zertifizierung</b> bestätigt eine <b>unabhängige Zertifizierungsstelle</b> (zum Beispiel TÜV, DEKRA, DQS), dass das Managementsystem eines Unternehmens die Norm erfüllt. Die Zertifizierungsstelle selbst muss <b>akkreditiert</b> sein, in Deutschland durch die <b>DAkkS</b> (Deutsche Akkreditierungsstelle).</p>
<ol><li><b>Vorbereitung:</b> Prozesse beschreiben, Dokumentation erstellen, Mitarbeitende schulen, interne Audits durchführen.</li>
<li><b>Voraudit</b> (freiwillig): Probelauf, um Lücken zu finden.</li>
<li><b>Zertifizierungsaudit Stufe 1:</b> Der Auditor prüft die Dokumentation und ob das Unternehmen bereit ist.</li>
<li><b>Zertifizierungsaudit Stufe 2:</b> Der Auditor prüft vor Ort, ob wirklich so gearbeitet wird: Gespräche, Stichproben, Nachweise.</li>
<li><b>Abweichungen beheben:</b> Gefundene Abweichungen werden mit Korrekturmaßnahmen beseitigt.</li>
<li><b>Zertifikat:</b> gültig <b>3 Jahre</b>.</li>
<li><b>Überwachungsaudits:</b> <b>jährlich</b>, kleiner als das Erstaudit.</li>
<li><b>Rezertifizierung:</b> nach 3 Jahren ein neues vollständiges Audit.</li></ol>
<p><b>Vorteile:</b> Vertrauen bei Kunden, Voraussetzung bei vielen Ausschreibungen, klare Abläufe, weniger Fehler. <b>Nachteile:</b> Kosten, Zeitaufwand, Gefahr von zu viel Bürokratie.</p>
<div class="fehler"><b>Typischer Fehler:</b> Zertifizierung mit dem <b>CE-Zeichen</b> verwechseln. CE ist eine <b>Selbsterklärung</b> des Herstellers für ein Produkt. Eine Zertifizierung macht eine <b>unabhängige</b> Stelle für ein <b>Managementsystem</b>.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Schritte einer Erstzertifizierung nach ISO 9001 in die richtige Reihenfolge.',
            items: [
              'QM-System aufbauen und intern auditieren',
              'Audit Stufe 1: Dokumentation prüfen',
              'Audit Stufe 2: Umsetzung vor Ort prüfen',
              'Abweichungen beheben',
              'Zertifikat erhalten',
              'Jährliches Überwachungsaudit',
            ],
            explain:
              'Erst aufbauen, dann prüft der Auditor Dokumente und Praxis. Nach behobenen Abweichungen gibt es das Zertifikat, danach jährliche Überwachung.',
          },
        },
        {
          h: 'Audits',
          body: `<p>Ein <b>Audit</b> ist eine <b>systematische, unabhängige Prüfung</b>, ob Vorgaben eingehalten werden und wirksam sind. Grundlage ist die ISO 19011.</p>
<table class="t"><thead><tr><th>Art</th><th>Wer prüft wen?</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Erstparteien-Audit</b> (internes Audit)</td><td>das Unternehmen sich selbst</td><td>QM-Beauftragte prüft, ob das Testprotokoll überall genutzt wird</td></tr>
<tr><td><b>Zweitparteien-Audit</b> (Lieferantenaudit)</td><td>ein Kunde seinen Lieferanten</td><td>Großkunde prüft seinen IT-Dienstleister</td></tr>
<tr><td><b>Drittparteien-Audit</b> (Zertifizierungsaudit)</td><td>eine unabhängige Zertifizierungsstelle</td><td>TÜV-Audit für ISO 9001</td></tr></tbody></table>
<p>Ergebnisse eines Audits: <b>Konformität</b> (erfüllt), <b>Abweichung</b> (nicht erfüllt, Haupt- oder Nebenabweichung) und <b>Verbesserungspotenzial</b> (Empfehlung). Bei einer Hauptabweichung wird das Zertifikat erst erteilt, wenn sie behoben ist.</p>`,
          check: {
            type: 'mc',
            q: 'Ein Großkunde schickt einen Auditor zu seinem IT-Dienstleister. Welche Auditart ist das?',
            options: ['Erstparteien-Audit', 'Zweitparteien-Audit', 'Drittparteien-Audit', 'Selbstbewertung'],
            answer: 1,
            explain: 'Ein Kunde prüft seinen Lieferanten: Zweitparteien-Audit (Lieferantenaudit).',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 2,
      title: 'Qualitätsplanung: Ist-Zustand ermitteln und Qualitätsziele festlegen',
      min: 35,
      goal: 'Du kannst für deinen Arbeitsbereich den Ist-Zustand ermitteln, Qualitätsziele SMART mit Kennzahlen formulieren und den Soll-Zustand festlegen.',
      sum: [
        'Qualitätsplanung: Ist-Zustand ermitteln, Soll-Zustand (Qualitätsziele) festlegen, Maßnahmen und Prüfungen planen.',
        'Methoden für den Ist-Zustand: Befragung, Beobachtung, Messung, Auswertung vorhandener Daten (Tickets, Logs), Inventur.',
        'Qualitätsziele sind SMART und messbar, zum Beispiel mit Kennzahlen wie Erstlösungsquote, Ausfallzeit oder Fehlerquote.',
        'Ein Qualitätsziel braucht: Merkmal, Kennzahl, Zielwert, Termin, Verantwortlichen.',
        'Soll-Ist-Vergleich: Die Lücke zwischen Ist und Soll zeigt, welche Maßnahmen nötig sind.',
      ],
      feyn: {
        q: 'Erkläre, warum „Die Kunden sollen zufriedener sein“ kein gutes Qualitätsziel ist, und verbessere es.',
        a: 'Das Ziel ist nicht messbar und hat keinen Termin. Man kann nie sagen, ob es erreicht ist. Besser: „Bis 30.06. sollen mindestens 90 % der neuen Arbeitsplätze beim ersten Test ohne Mangel abgenommen werden (Ist: 75 %). Verantwortlich: Teamleitung Rollout. Gemessen über die Testprotokolle.“',
      },
      sections: [
        {
          h: 'Der Ablauf der Qualitätsplanung',
          body: `<p>Die <b>Qualitätsplanung</b> ist der erste Teil des QM. Sie beantwortet: <b>Wo stehen wir, wo wollen wir hin, und wie prüfen wir das?</b></p>
<ol><li><b>Ist-Zustand ermitteln:</b> Wie gut ist die Qualität heute?</li>
<li><b>Anforderungen sammeln:</b> Was erwartet der Kunde, was verlangen Gesetze und interne Vorgaben?</li>
<li><b>Qualitätsziele festlegen</b> (Soll-Zustand): messbar, mit Termin.</li>
<li><b>Soll-Ist-Vergleich:</b> Wo ist die Lücke?</li>
<li><b>Maßnahmen und Prüfungen planen:</b> Was tun wir, um die Lücke zu schließen? Wie und wann prüfen wir (zum Beispiel Testprotokoll)?</li>
<li><b>Ressourcen und Verantwortung</b> festlegen: Wer, mit welcher Zeit und welchem Budget?</li></ol>`,
          check: {
            type: 'order',
            q: 'Bringe die Schritte der Qualitätsplanung in eine sinnvolle Reihenfolge.',
            items: [
              'Ist-Zustand ermitteln',
              'Anforderungen sammeln',
              'Qualitätsziele festlegen',
              'Soll-Ist-Vergleich',
              'Maßnahmen und Prüfungen planen',
            ],
            explain:
              'Erst wissen, wo man steht und was gefordert ist, dann Ziele setzen, die Lücke bestimmen und Maßnahmen planen.',
          },
        },
        {
          h: 'Den Ist-Zustand ermitteln',
          body: `<table class="t"><thead><tr><th>Methode</th><th>Beispiel im IT-Bereich</th><th>Vorteil</th><th>Nachteil</th></tr></thead><tbody>
<tr><td><b>Befragung</b> (Interview, Fragebogen)</td><td>Nutzer nach Problemen mit ihren Arbeitsplätzen fragen</td><td>erfasst Meinungen und Wünsche</td><td>subjektiv, Aufwand</td></tr>
<tr><td><b>Beobachtung</b></td><td>einem Techniker beim Einrichten zusehen</td><td>zeigt, wie wirklich gearbeitet wird</td><td>zeitaufwendig, Verhalten ändert sich beim Beobachten</td></tr>
<tr><td><b>Messung</b></td><td>Bootzeit, Netzwerkgeschwindigkeit, Ausfallzeiten messen</td><td>objektiv, vergleichbar</td><td>nur messbare Merkmale</td></tr>
<tr><td><b>Auswertung vorhandener Daten</b></td><td>Tickets, Logdateien, Testprotokolle, Reklamationen</td><td>schnell, viele Daten</td><td>Daten oft unvollständig</td></tr>
<tr><td><b>Inventur / Bestandsaufnahme</b></td><td>Hardware, Software und Lizenzen erfassen</td><td>vollständiges Bild</td><td>Aufwand</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Auswertung der letzten 50 Testprotokolle: Bei 12 Arbeitsplätzen fehlte nach der Übergabe der Netzwerkdrucker. Ist-Zustand: 76 % ohne Mangel.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Methode zur Ermittlung des Ist-Zustands liefert objektive, vergleichbare Werte?',
            options: [
              'Befragung der Nutzer',
              'Messung, zum Beispiel der Ausfallzeiten',
              'Bauchgefühl der Teamleitung',
              'Werbeprospekte des Herstellers',
            ],
            answer: 1,
            explain: 'Messungen sind objektiv und vergleichbar. Befragungen erfassen subjektive Eindrücke.',
          },
        },
        {
          h: 'Qualitätsziele und Kennzahlen',
          body: `<p>Ein <b>Qualitätsziel</b> beschreibt den gewünschten <b>Soll-Zustand</b>. Es muss <b>SMART</b> sein (spezifisch, messbar, attraktiv, realistisch, terminiert, siehe FK 01). Messbar wird es mit einer <b>Kennzahl</b> (KPI, Key Performance Indicator):</p>
<table class="t"><thead><tr><th>Kennzahl</th><th>Berechnung</th></tr></thead><tbody>
<tr><td>Fehlerquote bei der Übergabe</td><td>Arbeitsplätze mit Mangel ÷ alle Arbeitsplätze × 100 %</td></tr>
<tr><td>Erstlösungsquote (First Level Resolution)</td><td>beim ersten Kontakt gelöste Tickets ÷ alle Tickets × 100 %</td></tr>
<tr><td>Verfügbarkeit</td><td>(Gesamtzeit − Ausfallzeit) ÷ Gesamtzeit × 100 %</td></tr>
<tr><td>mittlere Reaktionszeit</td><td>Summe der Reaktionszeiten ÷ Zahl der Tickets</td></tr>
<tr><td>Kundenzufriedenheit</td><td>Durchschnitt der Bewertungen (zum Beispiel 1 bis 5 Sterne)</td></tr>
<tr><td>Termintreue</td><td>pünktlich übergebene Arbeitsplätze ÷ alle × 100 %</td></tr></tbody></table>
<p>Ein vollständiges Qualitätsziel enthält: <b>Merkmal</b>, <b>Kennzahl</b>, <b>Zielwert</b>, <b>Termin</b>, <b>Verantwortlichen</b>.</p>
<div class="bsp"><b>Beispiel:</b> „Ab dem 01.03. werden mindestens 95 % der neuen Arbeitsplätze ohne Mangel übergeben (Ist: 76 %). Kennzahl: Fehlerquote laut Testprotokoll, monatlich ausgewertet. Verantwortlich: Teamleitung Client-Service.“</div>
<div class="bsp"><b>Weitere Kennzahlen gerechnet:</b><br>
<b>Verfügbarkeit:</b> Ein Server soll 500 Stunden laufen und fällt 5 Stunden aus. (500 − 5) ÷ 500 × 100 = <b>99 %</b>.<br>
<b>Mittlere Reaktionszeit:</b> Vier Tickets mit 10, 20, 30 und 60 Minuten. 120 ÷ 4 = <b>30 Minuten</b>.<br>
<b>Erstlösungsquote:</b> 63 von 90 Tickets beim ersten Kontakt gelöst. 63 ÷ 90 × 100 = <b>70 %</b>.</div>`,
          check: {
            type: 'num',
            q: 'Von 40 eingerichteten Arbeitsplätzen hatten 6 bei der Übergabe einen Mangel. Wie hoch ist die Fehlerquote in Prozent?',
            answer: 15,
            tol: 0.01,
            unit: '%',
            explain: '6 ÷ 40 × 100 % = 15 %.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 2,
      title: 'Qualitätslenkung: die Planung umsetzen',
      min: 40,
      goal: 'Du kannst Maßnahmen der Qualitätslenkung für deinen Arbeitsbereich nennen und anwenden und mit einfachen Werkzeugen Fehlerursachen finden.',
      sum: [
        'Qualitätslenkung setzt die Planung um: Vorgaben einführen, die Arbeit überwachen und bei Abweichungen eingreifen.',
        'Typische Maßnahmen: Arbeitsanweisungen, Checklisten, Standard-Images, Schulungen, Vier-Augen-Prinzip, Zwischenprüfungen.',
        'Korrektur beseitigt den Fehler. Korrekturmaßnahme beseitigt die Ursache. Vorbeugemaßnahme verhindert einen möglichen Fehler, bevor er auftritt.',
        'Werkzeuge: Fehlersammelliste, Pareto-Diagramm (80/20), Ursache-Wirkungs-Diagramm (Ishikawa) mit den Ursachen Mensch, Maschine, Methode, Material, Milieu, Messung.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Korrektur und Korrekturmaßnahme an einem Beispiel.',
        a: 'Bei einem neuen PC fehlt der Netzwerkdrucker. Die Korrektur ist: Drucker jetzt installieren, der Fehler ist weg. Die Korrekturmaßnahme fragt nach der Ursache: Der Drucker fehlt, weil er im Standard-Image nicht enthalten ist und nicht auf der Checkliste steht. Wir nehmen ihn in die Checkliste und in das Testprotokoll auf. Dann passiert der Fehler auch bei den nächsten PCs nicht mehr.',
      },
      sections: [
        {
          h: 'Was ist Qualitätslenkung?',
          body: `<p><b>Qualitätslenkung</b> ist die <b>Umsetzung der Planphase</b>. Sie sorgt dafür, dass während der Arbeit die Qualitätsziele erreicht werden. Dazu gehören drei Aufgaben:</p>
<ol><li><b>Vorgeben:</b> Die geplanten Maßnahmen einführen.</li>
<li><b>Überwachen:</b> Prüfen, ob nach den Vorgaben gearbeitet wird und die Ergebnisse stimmen.</li>
<li><b>Eingreifen:</b> Bei Abweichungen korrigieren und die Ursache beseitigen.</li></ol>
<table class="t"><thead><tr><th>Maßnahme</th><th>Beispiel beim Einrichten von Arbeitsplätzen</th></tr></thead><tbody>
<tr><td>Arbeitsanweisung</td><td>Schritt-für-Schritt-Anleitung „Arbeitsplatz einrichten“</td></tr>
<tr><td>Checkliste</td><td>Liste zum Abhaken: Hardware, Software, Benutzerkonto, Drucker, Updates, Virenschutz</td></tr>
<tr><td>Standardisierung</td><td>einheitliches, getestetes Image für alle PCs, gleiche Hardware-Modelle</td></tr>
<tr><td>Schulung</td><td>neue Techniker werden in Ablauf und Testprotokoll eingewiesen</td></tr>
<tr><td>Vier-Augen-Prinzip</td><td>ein zweiter Techniker prüft vor der Übergabe</td></tr>
<tr><td>Zwischenprüfung</td><td>nach jedem fünften PC Stichprobe durch die Teamleitung</td></tr>
<tr><td>Dokumentation</td><td>Testprotokoll und Ticket mit allen Ergebnissen</td></tr></tbody></table>
<p><b>Qualität in jeder Projektphase sichern</b> (projektbegleitend), nicht erst am Ende:</p>
<table class="t"><thead><tr><th>Phase</th><th>Maßnahme</th></tr></thead><tbody>
<tr><td>Anforderungen klären</td><td>Lastenheft mit dem Kunden durchgehen, Unklares nachfragen</td></tr>
<tr><td>Planung</td><td>Plan von einer zweiten Person prüfen lassen (Review)</td></tr>
<tr><td>Umsetzung</td><td>ersten PC als Muster einrichten und prüfen, danach die anderen</td></tr>
<tr><td>Test</td><td>jeden PC nach Testprotokoll prüfen</td></tr>
<tr><td>Übergabe</td><td>Abnahme, Rückmeldung des Kunden festhalten</td></tr></tbody></table>`,
          check: {
            type: 'multi',
            q: 'Welche sind Maßnahmen der Qualitätslenkung beim Einrichten von Arbeitsplätzen? (mehrere Antworten)',
            options: [
              'Checkliste zum Abhaken verwenden',
              'Einheitliches, getestetes Image einsetzen',
              'Vier-Augen-Prinzip vor der Übergabe',
              'Auf Tests verzichten, um Zeit zu sparen',
            ],
            answer: [0, 1, 2],
            explain:
              'Checklisten, Standardisierung und Vier-Augen-Prinzip lenken die Qualität. Ohne Tests fehlt die Überwachung.',
          },
        },
        {
          h: 'Korrektur, Korrekturmaßnahme, Vorbeugemaßnahme',
          body: `<table class="t"><thead><tr><th>Begriff</th><th>Was wird beseitigt?</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Korrektur</b> (Sofortmaßnahme)</td><td>der <b>Fehler</b> selbst</td><td>fehlenden Drucker jetzt installieren</td></tr>
<tr><td><b>Korrekturmaßnahme</b></td><td>die <b>Ursache</b> eines aufgetretenen Fehlers, damit er nicht wieder vorkommt</td><td>Drucker in Checkliste und Testprotokoll aufnehmen</td></tr>
<tr><td><b>Vorbeugemaßnahme</b></td><td>die Ursache eines <b>möglichen</b> Fehlers, bevor er überhaupt auftritt</td><td>vor dem Windows-Upgrade prüfen, ob alle Programme kompatibel sind</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Nur korrigieren heißt: Der Fehler kommt wieder. Erst die Korrekturmaßnahme an der Ursache verbessert die Qualität dauerhaft.</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Maßnahme richtig zu.',
            pairs: [
              ['Fehlenden Treiber sofort nachinstallieren', 'Korrektur'],
              ['Treiber fest ins Standard-Image aufnehmen, weil er mehrfach fehlte', 'Korrekturmaßnahme'],
              ['Vor dem Update testen, ob die Fachsoftware läuft', 'Vorbeugemaßnahme'],
            ],
            explain:
              'Korrektur: Fehler beheben. Korrekturmaßnahme: Ursache eines aufgetretenen Fehlers beseitigen. Vorbeugemaßnahme: möglichen Fehler verhindern.',
          },
        },
        {
          h: 'Werkzeuge: Fehlersammelliste, Pareto, Ishikawa',
          body: `<p><b>Fehlersammelliste:</b> Man zählt mit Strichlisten, welche Fehler wie oft auftreten. Einfach und schnell.</p>
<p><b>Pareto-Diagramm</b> (80/20-Regel): Die Fehlerarten werden nach Häufigkeit sortiert als Balken dargestellt. Meist verursachen <b>wenige Ursachen (etwa 20 %) die meisten Fehler (etwa 80 %)</b>. Diese packt man zuerst an.</p>
<table class="t"><thead><tr><th>Fehler bei der Übergabe (50 Arbeitsplätze)</th><th>Anzahl</th></tr></thead><tbody>
<tr><td>Netzwerkdrucker fehlt</td><td>12</td></tr>
<tr><td>Updates nicht vollständig</td><td>6</td></tr>
<tr><td>falsches Tastaturlayout</td><td>2</td></tr>
<tr><td>Monitor falsch angeschlossen</td><td>1</td></tr></tbody></table>
<p>Hier verursachen die ersten beiden Fehlerarten 18 von 21 Fehlern (etwa 86 %). Diese zwei zuerst beheben.</p>
<p><b>Ursache-Wirkungs-Diagramm</b> (Ishikawa, Fischgräten-Diagramm): Am „Kopf“ steht das Problem, an den „Gräten“ mögliche Ursachen, sortiert nach den <b>6 M</b>:</p>
<pre>Mensch ──────┐    Maschine ────┐    Methode ─────┐
 (Schulung)  │    (alte HW)    │    (keine Liste)│
             ▼                 ▼                 ▼
 ─────────────────────────────────────────────────▶ Drucker fehlt
             ▲                 ▲                 ▲
Material ────┘    Milieu ──────┘    Messung ─────┘
 (Image alt)      (Zeitdruck)       (kein Test)</pre>
<p><b>So rechnest du ein Pareto-Diagramm:</b> Anteile berechnen, der Größe nach sortieren und Schritt für Schritt addieren (kumulieren).</p>
<table class="t"><thead><tr><th>Fehler</th><th>Anzahl</th><th>Anteil</th><th>zusammen (kumuliert)</th></tr></thead><tbody>
<tr><td>Netzwerkdrucker fehlt</td><td>12</td><td>57,1 %</td><td>57,1 %</td></tr>
<tr><td>Updates nicht vollständig</td><td>6</td><td>28,6 %</td><td>85,7 %</td></tr>
<tr><td>falsches Tastaturlayout</td><td>2</td><td>9,5 %</td><td>95,2 %</td></tr>
<tr><td>Monitor falsch angeschlossen</td><td>1</td><td>4,8 %</td><td>100 %</td></tr></tbody></table>
<p><b>5-Why-Methode:</b> Man fragt so lange „Warum?“, bis man bei der echten Ursache ist. Fünfmal ist ein Richtwert.</p>
<div class="bsp">Der Drucker fehlt. <b>Warum?</b> Er wurde nicht installiert.<br><b>Warum?</b> Der Techniker hat es vergessen.<br><b>Warum?</b> Er stand nicht auf der Checkliste.<br><b>Warum?</b> Die Liste ist zwei Jahre alt.<br><b>Warum?</b> Niemand ist dafür zuständig.<br><b>Lösung:</b> Eine Person bestimmen, die die Checkliste pflegt.</div>`,
          check: {
            type: 'mc',
            q: 'Wozu dient ein Pareto-Diagramm im Qualitätsmanagement?',
            options: [
              'Es zeigt den Zeitplan eines Projekts',
              'Es sortiert Fehlerarten nach Häufigkeit, damit man die wichtigsten zuerst angeht',
              'Es zeigt die Netzwerktopologie',
              'Es berechnet den Verkaufspreis',
            ],
            answer: 1,
            explain:
              'Nach der 80/20-Regel verursachen wenige Ursachen die meisten Fehler. Das Pareto-Diagramm macht sie sichtbar.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 2,
      title: 'PDCA: Plan, Do, Check, Act',
      min: 25,
      goal: 'Du kannst die vier Phasen des PDCA-Zyklus erklären, einer Tätigkeit die richtige Phase zuordnen und PDCA auf deinen Arbeitsbereich anwenden.',
      sum: [
        'Der PDCA-Zyklus (Deming-Kreis) ist der Qualitätsmanagementzyklus für ständige Verbesserung.',
        'Plan: Ist-Zustand analysieren, Ziel und Maßnahme planen.',
        'Do: Maßnahme umsetzen, zuerst im Kleinen (Test, Pilot).',
        'Check: Ergebnis messen und mit dem Ziel vergleichen.',
        'Act: Bei Erfolg als Standard einführen, sonst anpassen. Dann beginnt der nächste Zyklus.',
      ],
      feyn: {
        q: 'Erkläre, warum man bei PDCA im Schritt „Do“ nicht gleich alle 200 PCs umstellt.',
        a: 'Im Do-Schritt testet man die Maßnahme erst im Kleinen, zum Beispiel an 10 PCs. Wenn die Idee nicht funktioniert, ist der Schaden klein. Im Check-Schritt misst man, ob das Ziel erreicht ist. Erst im Act-Schritt, wenn es geklappt hat, wird die Maßnahme Standard und auf alle PCs übertragen.',
      },
      sections: [
        {
          h: 'Die vier Phasen',
          body: `<p>Der <b>PDCA-Zyklus</b> wurde durch W. Edwards Deming bekannt und heißt deshalb auch <b>Deming-Kreis</b>. Er ist der Kreislauf für ständige Verbesserung (KVP) und die Grundlage der ISO 9001.</p>
<svg class="uml pdca" viewBox="0 0 320 220" role="img" aria-label="PDCA-Kreis im Uhrzeigersinn: Plan, Do, Check, Act">
<circle cx="160" cy="110" r="90" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="160" y1="20" x2="160" y2="200" stroke="currentColor"/><line x1="70" y1="110" x2="250" y2="110" stroke="currentColor"/>
<text x="205" y="72" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">1 Plan</text>
<text x="205" y="158" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">2 Do</text>
<text x="120" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">3 Check</text>
<text x="115" y="72" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">4 Act</text>
<polygon points="244,104 256,104 250,116" fill="currentColor"/>
<polygon points="166,194 166,206 154,200" fill="currentColor"/>
<polygon points="64,116 76,116 70,104" fill="currentColor"/>
<polygon points="154,14 154,26 166,20" fill="currentColor"/>
</svg>
<table class="t"><thead><tr><th>Phase</th><th>Was passiert?</th></tr></thead><tbody>
<tr><td><b>Plan</b> (planen)</td><td>Problem und Ist-Zustand analysieren, Ursachen suchen, Ziel festlegen, Maßnahme planen</td></tr>
<tr><td><b>Do</b> (umsetzen)</td><td>Maßnahme umsetzen, zuerst im <b>kleinen Rahmen</b> (Test, Pilot)</td></tr>
<tr><td><b>Check</b> (prüfen)</td><td>Ergebnisse messen und mit dem Ziel vergleichen (Soll-Ist-Vergleich)</td></tr>
<tr><td><b>Act</b> (handeln)</td><td>Erfolgreiche Maßnahme als <b>Standard</b> einführen und dokumentieren, sonst anpassen. Dann startet der nächste Zyklus.</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> Check und Act verwechseln. <b>Check</b> = messen und vergleichen. <b>Act</b> = aus dem Ergebnis eine Entscheidung machen (standardisieren oder anpassen).</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Phasen des PDCA-Zyklus in die richtige Reihenfolge.',
            items: ['Plan', 'Do', 'Check', 'Act'],
            explain: 'Planen, umsetzen, prüfen, handeln. Danach beginnt der Zyklus von vorn.',
          },
        },
        {
          h: 'PDCA im eigenen Arbeitsbereich',
          body: `<p>Beispiel: Bei 24 % der neuen Arbeitsplätze fehlte nach der Übergabe etwas (siehe Lektion zur Qualitätsplanung).</p>
<table class="t"><thead><tr><th>Phase</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Plan</b></td><td>Testprotokolle auswerten: Meist fehlt der Netzwerkdrucker. Ursache: steht nicht auf der Checkliste. Ziel: Fehlerquote unter 5 % bis Ende März. Maßnahme: Drucker in Checkliste und Testprotokoll aufnehmen, per Gruppenrichtlinie verteilen.</td></tr>
<tr><td><b>Do</b></td><td>Neue Checkliste und Richtlinie im Team Nord einen Monat lang testen.</td></tr>
<tr><td><b>Check</b></td><td>Testprotokolle von Team Nord auswerten: Fehlerquote 3 %. Ziel erreicht.</td></tr>
<tr><td><b>Act</b></td><td>Neue Checkliste für alle Teams verbindlich machen, Arbeitsanweisung ändern, Techniker schulen. Nächster Zyklus: zweithäufigster Fehler „Updates unvollständig“.</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> In Aufgaben wird oft eine Tätigkeit beschrieben, und du sollst die Phase nennen. Frage dich: Wird geplant, ausprobiert, gemessen oder festgeschrieben?</div>`,
          check: {
            type: 'mc',
            q: 'Ein Team vergleicht nach einem Monat die gemessene Ausfallzeit mit dem Ziel. In welcher PDCA-Phase ist es?',
            options: ['Plan', 'Do', 'Check', 'Act'],
            answer: 2,
            explain: 'Messen und mit dem Ziel vergleichen ist die Check-Phase.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 2,
      title: 'Testprotokoll für das Einrichten eines Arbeitsplatzes',
      min: 35,
      goal: 'Du kannst ein vollständiges Testprotokoll für einen neuen IT-Arbeitsplatz erstellen, Testfälle formulieren, Ergebnisse dokumentieren und mit Mängeln richtig umgehen.',
      sum: [
        'Ein Testprotokoll dokumentiert, welche Tests an einem Arbeitsplatz gemacht wurden und mit welchem Ergebnis. Es ist ein Qualitätsnachweis.',
        'Kopf: Projekt oder Auftrag, Arbeitsplatz (Inventar-Nr., Standort, Nutzer), Prüfer, Datum, Version des Images.',
        'Jeder Testfall hat: Nummer, was geprüft wird, Voraussetzung, Testschritte, erwartetes Ergebnis, tatsächliches Ergebnis, Status, Bemerkung.',
        'Getestet wird: Hardware, Betriebssystem, Netzwerk, Anmeldung, Software, Drucker, Sicherheit, Datensicherung, Ergonomie.',
        'Ein Mangel wird dokumentiert, behoben und erneut getestet (Nachtest). Am Ende unterschreiben Prüfer und gegebenenfalls Nutzer.',
      ],
      feyn: {
        q: 'Erkläre, warum im Testprotokoll „erwartetes Ergebnis“ und „tatsächliches Ergebnis“ getrennt stehen.',
        a: 'Das erwartete Ergebnis wird vor dem Test festgelegt. So ist klar, was „bestanden“ bedeutet, und niemand entscheidet nach Gefühl. Beim Test trägt man ein, was wirklich passiert ist. Stimmen beide überein, ist der Test bestanden. Weichen sie ab, ist es ein Mangel. Das macht das Ergebnis für andere nachvollziehbar und prüfbar.',
      },
      sections: [
        {
          h: 'Wozu ein Testprotokoll?',
          body: `<p>Ein <b>Testprotokoll</b> ist ein Dokument, in dem man festhält, <b>was</b> an einem neuen oder geänderten Arbeitsplatz getestet wurde, <b>wie</b> und mit <b>welchem Ergebnis</b>. Es ist eine typische <b>Maßnahme der Qualitätssicherung</b> und gehört zur Dokumentation.</p>
<ul><li><b>Nachweis:</b> Der Arbeitsplatz wurde vollständig geprüft, bevor er übergeben wird.</li>
<li><b>Einheitlichkeit:</b> Jeder Techniker prüft dasselbe, egal wer den PC einrichtet.</li>
<li><b>Nachvollziehbarkeit:</b> Bei späteren Fehlern sieht man, was getestet wurde.</li>
<li><b>Grundlage für die Abnahme:</b> Das Testprotokoll ist die Basis für das Abnahmeprotokoll mit dem Kunden (siehe FK 07).</li>
<li><b>Verbesserung:</b> Ausgewertete Testprotokolle zeigen, welche Fehler häufig sind (Pareto, PDCA).</li></ul>
<div class="merke"><b>Merke:</b> Checkliste = Was ist zu tun? Testprotokoll = Was wurde geprüft und mit welchem Ergebnis?</div>`,
          check: {
            type: 'mc',
            q: 'Was ist der Hauptzweck eines Testprotokolls beim Einrichten eines Arbeitsplatzes?',
            options: [
              'Die Arbeitszeit des Technikers abrechnen',
              'Nachweisen und nachvollziehbar machen, was mit welchem Ergebnis geprüft wurde',
              'Den Nutzer über neue Produkte informieren',
              'Die Lizenzschlüssel geheim halten',
            ],
            answer: 1,
            explain: 'Das Testprotokoll ist ein Qualitätsnachweis: Was wurde geprüft, wie, mit welchem Ergebnis.',
          },
        },
        {
          h: 'Aufbau eines Testprotokolls',
          body: `<p><b>Kopfdaten:</b> Auftrag oder Ticket-Nr., Arbeitsplatz (Inventar-Nr., Seriennummer, Standort, Raum), Nutzer bzw. Abteilung, Image- oder Konfigurationsversion, Prüfer, Datum.</p>
<p><b>Testfälle</b> als Tabelle:</p>
<table class="t"><thead><tr><th>Nr.</th><th>Prüfpunkt</th><th>Testschritte</th><th>erwartetes Ergebnis</th><th>tatsächliches Ergebnis</th><th>Status</th></tr></thead><tbody>
<tr><td>T01</td><td>Einschalten</td><td>PC einschalten</td><td>System startet ohne Fehlermeldung in unter 60 s</td><td>Start in 25 s</td><td>bestanden</td></tr>
<tr><td>T02</td><td>Netzwerk</td><td><code>ping</code> auf Gateway und <code>nslookup intranet</code></td><td>Antwort, Name wird aufgelöst</td><td>Antwort, aufgelöst</td><td>bestanden</td></tr>
<tr><td>T03</td><td>Anmeldung</td><td>mit Testkonto an der Domäne anmelden</td><td>Anmeldung erfolgreich, Netzlaufwerke verbunden</td><td>Laufwerk H: fehlt</td><td><b>nicht bestanden</b></td></tr>
<tr><td>T04</td><td>Drucker</td><td>Testseite auf Abteilungsdrucker</td><td>Seite wird gedruckt</td><td>gedruckt</td><td>bestanden</td></tr></tbody></table>
<p><b>Abschluss:</b> Zusammenfassung (alle bestanden oder offene Mängel), Bemerkungen, <b>Unterschrift</b> des Prüfers, gegebenenfalls Unterschrift des Nutzers bei der Übergabe.</p>
<div class="fehler"><b>Typischer Fehler:</b> Als erwartetes Ergebnis „funktioniert“ schreiben. Das ist nicht prüfbar. Besser konkret: „Testseite wird gedruckt“, „Anmeldung in unter 30 s“.</div>`,
          check: {
            type: 'multi',
            q: 'Welche Angaben gehören zu einem Testfall im Testprotokoll? (mehrere Antworten)',
            options: [
              'Erwartetes Ergebnis',
              'Tatsächliches Ergebnis',
              'Status (bestanden / nicht bestanden)',
              'Das private Passwort des Nutzers',
            ],
            answer: [0, 1, 2],
            explain:
              'Ein Testfall hat erwartetes und tatsächliches Ergebnis und einen Status. Passwörter gehören niemals ins Protokoll.',
          },
        },
        {
          h: 'Was wird an einem Arbeitsplatz getestet?',
          body: `<table class="t"><thead><tr><th>Bereich</th><th>Prüfpunkte (Beispiele)</th></tr></thead><tbody>
<tr><td><b>Sichtprüfung und Hardware</b></td><td>Gerät unbeschädigt, Kabel ordentlich, Inventaraufkleber, alle Komponenten erkannt (Geräte-Manager), Monitore mit richtiger Auflösung, Tastatur, Maus, Headset, Webcam</td></tr>
<tr><td><b>Betriebssystem</b></td><td>richtige Version und Edition, aktiviert, alle Updates installiert, Rechnername nach Namenskonvention</td></tr>
<tr><td><b>Netzwerk</b></td><td>IP-Konfiguration (DHCP), Gateway und DNS erreichbar, Internet, WLAN falls nötig</td></tr>
<tr><td><b>Anmeldung und Rechte</b></td><td>Domänenanmeldung, Netzlaufwerke, Nutzer hat <b>keine</b> Administratorrechte</td></tr>
<tr><td><b>Software</b></td><td>alle bestellten Programme starten, lizenziert, Fachanwendungen erreichen ihre Server</td></tr>
<tr><td><b>Peripherie</b></td><td>Drucker, Scanner, Dockingstation</td></tr>
<tr><td><b>Sicherheit</b></td><td>Virenschutz aktiv und aktuell, Firewall an, Festplattenverschlüsselung aktiv, Bildschirmsperre nach Vorgabe</td></tr>
<tr><td><b>Datensicherung</b></td><td>Backup oder Synchronisation eingerichtet, Test-Wiederherstellung einer Datei</td></tr>
<tr><td><b>Ergonomie und Arbeitsschutz</b></td><td>Monitorhöhe und Abstand, Blendfreiheit, Stolperfallen beseitigt</td></tr></tbody></table>
<p>Je nach Auftrag kommen hinzu: <b>Funktionstest</b> der Fachsoftware mit dem Nutzer, <b>Regressionstest</b> (funktioniert nach einer Änderung noch alles, was vorher ging?) und <b>Abnahmetest</b> mit dem Kunden.</p>`,
          check: {
            type: 'mc',
            q: 'Welcher Prüfpunkt gehört in den Bereich Sicherheit des Testprotokolls?',
            options: [
              'Monitorhöhe ist eingestellt',
              'Virenschutz ist aktiv und aktuell',
              'Inventaraufkleber ist angebracht',
              'Testseite wird gedruckt',
            ],
            answer: 1,
            explain: 'Virenschutz, Firewall, Verschlüsselung und Bildschirmsperre sind Sicherheitsprüfpunkte.',
          },
        },
        {
          h: 'Mängel dokumentieren und nachtesten',
          body: `<p>Ist ein Test <b>nicht bestanden</b>, geht man so vor:</p>
<ol><li><b>Mangel dokumentieren:</b> Was genau ist passiert? Fehlermeldung, Screenshot, Zeitpunkt.</li>
<li><b>Mangel bewerten:</b> Ist der Arbeitsplatz trotzdem nutzbar (geringer Mangel) oder nicht (schwerer Mangel)?</li>
<li><b>Mangel beheben</b> (Korrektur) und die Ursache klären (Korrekturmaßnahme).</li>
<li><b>Nachtest:</b> Den Testfall erneut durchführen und das neue Ergebnis mit Datum eintragen.</li>
<li><b>Übergabe</b> erst, wenn alle wichtigen Tests bestanden sind. Offene, geringe Mängel werden mit Termin im Protokoll festgehalten.</li></ol>
<div class="bsp"><b>Beispiel:</b> T03 nicht bestanden, Laufwerk H: fehlt. Ursache: Nutzer war noch nicht in der richtigen AD-Gruppe. Gruppe ergänzt, Nachtest am 12.03. um 10:15 bestanden.</div>
<div class="merke"><b>Datenschutz:</b> Ins Testprotokoll gehören keine Passwörter und keine persönlichen Daten des Nutzers, die für den Test nicht nötig sind. Getestet wird mit einem <b>Testkonto</b> oder im Beisein des Nutzers.</div>`,
          check: {
            type: 'order',
            q: 'Ein Testfall ist nicht bestanden. Bringe die Schritte in die richtige Reihenfolge.',
            items: [
              'Mangel dokumentieren',
              'Mangel bewerten',
              'Mangel beheben',
              'Nachtest durchführen und eintragen',
              'Arbeitsplatz übergeben',
            ],
            explain: 'Erst festhalten und bewerten, dann beheben und erneut testen. Übergeben wird erst danach.',
          },
        },
      ],
    },
  ],
  questions: [
    // ---------------- TK 1: Grundverständnis
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wie ist Qualität im Qualitätsmanagement definiert?',
      options: [
        'So hochwertig wie technisch möglich',
        'Grad, in dem die Anforderungen erfüllt werden',
        'Immer das neueste Modell',
        'Das, was der Techniker für gut hält',
      ],
      answer: 1,
      explain: 'Qualität = Anforderungen erfüllt. Nicht mehr und nicht weniger.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wie verhalten sich Qualitätsmanagement (QM) und Qualitätssicherung (QS) zueinander?',
      options: [
        'QS ist ein Teil des QM',
        'QM ist ein Teil der QS',
        'Beide bedeuten genau dasselbe',
        'Sie haben nichts miteinander zu tun',
      ],
      answer: 0,
      explain: 'QM umfasst Planung, Lenkung, Sicherung und Verbesserung. QS ist der Teil, der die Erfüllung nachweist.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Fehler in der Konfiguration kostet in der Planung 5 €. Was kostet er nach der Zehnerregel etwa, wenn er erst beim Kunden im Betrieb auffällt (zwei Phasen später)?',
      options: ['10 €', '50 €', '500 €', '5.000 €'],
      answer: 2,
      explain: 'Pro Phase etwa Faktor 10: 5 € → 50 € → 500 €.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Welche Norm enthält die Anforderungen an ein QM-System und ist zertifizierbar?',
      options: ['ISO 9000', 'ISO 9001', 'ISO 9004', 'ISO 19011'],
      answer: 1,
      explain:
        'Nur die ISO 9001 enthält Anforderungen und wird zertifiziert. 9000 = Begriffe, 9004 = Erfolg, 19011 = Audits.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne das Kürzel der Normungsebene zu.',
      pairs: [
        ['DIN', 'deutsch'],
        ['EN', 'europäisch'],
        ['ISO', 'international'],
      ],
      explain:
        'DIN = Deutsches Institut für Normung, EN = Europäische Norm, ISO = International Organization for Standardization.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche gehören zu den sieben QM-Grundsätzen der ISO 9000? (mehrere Antworten)',
      options: [
        'Kundenorientierung',
        'Prozessorientierter Ansatz',
        'Faktengestützte Entscheidungsfindung',
        'Kostenminimierung um jeden Preis',
        'Verbesserung',
      ],
      answer: [0, 1, 2, 4],
      explain:
        'Die sieben Grundsätze: Kundenorientierung, Führung, Engagement von Personen, prozessorientierter Ansatz, Verbesserung, faktengestützte Entscheidungsfindung, Beziehungsmanagement.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wie lange ist ein Zertifikat nach ISO 9001 in der Regel gültig?',
      options: ['1 Jahr', '3 Jahre', '10 Jahre', 'unbegrenzt'],
      answer: 1,
      explain: '3 Jahre, mit jährlichen Überwachungsaudits. Danach folgt die Rezertifizierung.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Auditart zu.',
      pairs: [
        ['Unternehmen prüft sich selbst', 'Erstparteien-Audit'],
        ['Kunde prüft seinen Lieferanten', 'Zweitparteien-Audit'],
        ['Zertifizierungsstelle prüft das Unternehmen', 'Drittparteien-Audit'],
      ],
      explain: 'Intern = 1. Partei, Lieferantenaudit = 2. Partei, Zertifizierungsaudit = 3. Partei.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Wer darf in Deutschland ein Unternehmen nach ISO 9001 zertifizieren?',
      options: [
        'Jeder IT-Mitarbeiter des Unternehmens',
        'Eine unabhängige, akkreditierte Zertifizierungsstelle',
        'Der Hersteller der verwendeten Hardware',
        'Das Finanzamt',
      ],
      answer: 1,
      explain:
        'Zertifizieren darf eine unabhängige Zertifizierungsstelle (zum Beispiel TÜV, DEKRA, DQS), die von der DAkkS akkreditiert ist.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Was ist der Unterschied zwischen dem CE-Zeichen und einer ISO-9001-Zertifizierung?',
      options: [
        'Es gibt keinen Unterschied',
        'CE ist eine Selbsterklärung des Herstellers für ein Produkt, ISO 9001 bestätigt eine unabhängige Stelle für ein Managementsystem',
        'CE wird vom TÜV für das ganze Unternehmen vergeben',
        'ISO 9001 gilt nur für Elektrogeräte',
      ],
      answer: 1,
      explain:
        'CE: Hersteller erklärt selbst, dass ein Produkt EU-Vorschriften erfüllt. ISO 9001: unabhängige Prüfung des QM-Systems.',
    },
    {
      id: 'q11',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was bedeutet TQM?',
      options: [
        'Technisches Qualitätsmodul',
        'Total Quality Management: Qualität als Aufgabe aller Mitarbeitenden in allen Bereichen',
        'Test- und Qualitätsmessung',
        'Eine Norm für Netzwerkkabel',
      ],
      answer: 1,
      explain: 'TQM ist eine ganzheitliche Unternehmensphilosophie mit dem Kunden im Mittelpunkt.',
    },
    {
      id: 'q12',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Norm dem passenden Managementsystem zu.',
      pairs: [
        ['ISO 50001', 'Energiemanagement'],
        ['ISO 45001', 'Arbeitsschutzmanagement'],
        ['ISO 9001', 'Qualitätsmanagement'],
      ],
      explain: '50001 Energie, 45001 Arbeitsschutz, 9001 Qualität.',
    },
    {
      id: 'q13',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welche Norm beschreibt Qualitätsmerkmale von Software wie Zuverlässigkeit, Benutzbarkeit und Wartbarkeit?',
      options: ['ISO 14001', 'ISO/IEC 25010', 'ISO 50001', 'DIN 5008'],
      answer: 1,
      explain: 'ISO/IEC 25010 ist das Qualitätsmodell für Software- und Systemqualität.',
    },
    {
      id: 'q14',
      tk: 1,
      lv: 3,
      type: 'multi',
      q: 'Ein IT-Dienstleister überlegt, sich nach ISO 9001 zertifizieren zu lassen. Welche Argumente sprechen dafür? (mehrere Antworten)',
      options: [
        'Viele öffentliche Ausschreibungen verlangen ein Zertifikat',
        'Klar beschriebene Abläufe senken die Fehlerquote',
        'Kunden gewinnen Vertrauen in die Arbeitsweise',
        'Das Zertifikat garantiert, dass nie wieder Fehler passieren',
      ],
      answer: [0, 1, 2],
      explain: 'Ein Zertifikat schafft Vertrauen und Ordnung, garantiert aber keine Fehlerfreiheit.',
    },
    {
      id: 'q15',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Bei einem Zertifizierungsaudit stellt der Auditor fest, dass Testprotokolle nur in der Hälfte der Fälle ausgefüllt werden. Wie nennt man dieses Ergebnis?',
      options: ['Konformität', 'Abweichung', 'Rezertifizierung', 'Akkreditierung'],
      answer: 1,
      explain: 'Eine Vorgabe wird nicht erfüllt: Abweichung. Sie muss mit einer Korrekturmaßnahme beseitigt werden.',
    },
    {
      id: 'q16',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Audit?',
      options: [
        'Eine systematische, unabhängige Prüfung, ob Vorgaben eingehalten werden und wirksam sind',
        'Ein Werbegespräch mit einem Kunden',
        'Ein Software-Update',
        'Eine Gehaltsverhandlung',
      ],
      answer: 0,
      explain: 'Ein Audit prüft systematisch und unabhängig, ob nach den Vorgaben gearbeitet wird.',
    },
    {
      id: 'q17',
      tk: 1,
      lv: 3,
      type: 'order',
      q: 'Bringe den Lebenszyklus eines ISO-9001-Zertifikats in die richtige Reihenfolge.',
      items: [
        'Zertifizierungsaudit',
        'Zertifikat für 3 Jahre',
        '1. Überwachungsaudit',
        '2. Überwachungsaudit',
        'Rezertifizierungsaudit',
      ],
      explain: 'Nach dem Erstaudit folgen zwei jährliche Überwachungsaudits, im dritten Jahr die Rezertifizierung.',
    },
    {
      id: 'q18',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne den QM-Begriff zu.',
      pairs: [
        ['KVP / Kaizen', 'ständige Verbesserung in kleinen Schritten'],
        ['EFQM-Modell', 'Selbstbewertung für Excellence mit Auszeichnungen'],
        ['Six Sigma', 'datengetriebene Fehlervermeidung nach DMAIC'],
      ],
      explain: 'KVP verbessert in kleinen Schritten, EFQM bewertet Excellence, Six Sigma arbeitet mit Daten und DMAIC.',
    },
    {
      id: 'q19',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Prozessart dem Beispiel aus einem IT-Systemhaus zu.',
      pairs: [
        ['Störungen beim Kunden beheben', 'Kernprozess'],
        ['Mitarbeitende einstellen', 'Unterstützungsprozess'],
        ['Managementbewertung durchführen', 'Führungsprozess'],
      ],
      explain:
        'Kernprozesse bringen dem Kunden direkt Nutzen, Unterstützungsprozesse helfen, Führungsprozesse steuern.',
    },
    {
      id: 'q20',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Was zählt zur dokumentierten Information in einem QM-System im IT-Bereich?',
      options: [
        'Arbeitsanweisungen, Checklisten und ausgefüllte Testprotokolle',
        'Private Chatnachrichten der Mitarbeitenden',
        'Werbeplakate',
        'Die Kantinenspeisekarte',
      ],
      answer: 0,
      explain:
        'Vorgaben (Anweisungen, Checklisten) und Nachweise (ausgefüllte Protokolle) sind die dokumentierte Information.',
    },
    // ---------------- TK 2: Maßnahmen
    {
      id: 'q21',
      tk: 2,
      lv: 1,
      type: 'order',
      q: 'Bringe die Phasen des Deming-Kreises in die richtige Reihenfolge, beginnend mit der Planung.',
      items: ['Plan: planen', 'Do: umsetzen', 'Check: prüfen', 'Act: standardisieren oder anpassen'],
      explain: 'PDCA: Plan, Do, Check, Act, und dann wieder von vorn.',
    },
    {
      id: 'q22',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne die Tätigkeit der PDCA-Phase zu.',
      pairs: [
        ['Fehlerursachen analysieren und Ziel festlegen', 'Plan'],
        ['Neue Checkliste in einem Team ausprobieren', 'Do'],
        ['Fehlerquote messen und mit dem Ziel vergleichen', 'Check'],
        ['Checkliste für alle Teams verbindlich machen', 'Act'],
      ],
      explain: 'Planen, im Kleinen umsetzen, messen, als Standard festschreiben.',
    },
    {
      id: 'q23',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Im Check-Schritt zeigt sich, dass die neue Maßnahme das Ziel nicht erreicht hat. Was passiert im Act-Schritt?',
      options: [
        'Die Maßnahme wird trotzdem für alle eingeführt',
        'Die Maßnahme wird angepasst, und ein neuer Zyklus beginnt',
        'Das Qualitätsziel wird gestrichen',
        'Man wartet einfach ab',
      ],
      answer: 1,
      explain: 'Act: Erfolgreiches standardisieren, Erfolgloses anpassen. Dann folgt der nächste PDCA-Zyklus.',
    },
    {
      id: 'q24',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was gehört zur Qualitätsplanung?',
      options: [
        'Ist-Zustand ermitteln und Qualitätsziele festlegen',
        'Den Arbeitsplatz an den Nutzer übergeben',
        'Rechnung schreiben',
        'Altgeräte entsorgen',
      ],
      answer: 0,
      explain:
        'Qualitätsplanung: Ist ermitteln, Anforderungen sammeln, Ziele (Soll) festlegen, Maßnahmen und Prüfungen planen.',
    },
    {
      id: 'q25',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Welches Qualitätsziel ist am besten formuliert?',
      options: [
        'Die Arbeitsplätze sollen besser werden.',
        'Wir geben uns mehr Mühe beim Einrichten.',
        'Bis 30.06. werden mindestens 95 % der neuen Arbeitsplätze ohne Mangel laut Testprotokoll übergeben.',
        'Es sollen möglichst wenig Fehler passieren.',
      ],
      answer: 2,
      explain: 'Nur dieses Ziel ist messbar (95 %, Testprotokoll) und terminiert (30.06.).',
    },
    {
      id: 'q26',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Im Monat gingen 240 Tickets ein, 180 wurden beim ersten Kontakt gelöst. Wie hoch ist die Erstlösungsquote in Prozent?',
      answer: 75,
      tol: 0.01,
      unit: '%',
      explain: '180 ÷ 240 × 100 % = 75 %.',
    },
    {
      id: 'q27',
      tk: 2,
      lv: 3,
      type: 'num',
      q: 'Ein Server sollte im Monat 720 Stunden laufen und war 3,6 Stunden ausgefallen. Wie hoch war die Verfügbarkeit in Prozent?',
      answer: 99.5,
      tol: 0.01,
      unit: '%',
      explain: '(720 − 3,6) ÷ 720 × 100 % = 716,4 ÷ 720 × 100 % = 99,5 %.',
    },
    {
      id: 'q28',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was versteht man unter Qualitätslenkung?',
      options: [
        'Die Umsetzung der Planung: Vorgaben einführen, Arbeit überwachen, bei Abweichungen eingreifen',
        'Das Festlegen der Unternehmensziele für zehn Jahre',
        'Die Werbung für ein neues Produkt',
        'Die Auswahl eines Lieferanten nur nach Preis',
      ],
      answer: 0,
      explain: 'Qualitätslenkung ist die Umsetzung der Planphase: vorgeben, überwachen, eingreifen.',
    },
    {
      id: 'q29',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne die Maßnahme zu: Korrektur, Korrekturmaßnahme oder Vorbeugemaßnahme?',
      pairs: [
        ['Abgestürzten Dienst neu starten', 'Korrektur'],
        ['Speicherleck finden und Update einspielen, damit der Dienst nicht mehr abstürzt', 'Korrekturmaßnahme'],
        ['Vor dem Rollout neue Treiber in einer Testumgebung prüfen', 'Vorbeugemaßnahme'],
      ],
      explain:
        'Korrektur behebt den Fehler, Korrekturmaßnahme die Ursache, Vorbeugemaßnahme verhindert mögliche Fehler.',
    },
    {
      id: 'q30',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Welches Werkzeug stellt mögliche Ursachen eines Problems nach Mensch, Maschine, Methode, Material, Milieu und Messung dar?',
      options: ['Pareto-Diagramm', 'Ishikawa-Diagramm', 'Gantt-Diagramm', 'Netzplan'],
      answer: 1,
      explain: 'Das Ishikawa- oder Fischgräten-Diagramm sortiert Ursachen nach den 6 M.',
    },
    {
      id: 'q31',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Fehlersammelliste nach 100 Übergaben: Drucker fehlt 30, Updates fehlen 15, Laufwerk fehlt 3, Monitor falsch 2. Welche Fehlerarten sollte man nach dem Pareto-Prinzip zuerst angehen?',
      options: [
        'Monitor falsch und Laufwerk fehlt',
        'Drucker fehlt und Updates fehlen',
        'Alle gleichzeitig mit gleichem Aufwand',
        'Keine, weil die Fehlerquote unter 100 % liegt',
      ],
      answer: 1,
      explain: 'Drucker und Updates sind 45 von 50 Fehlern (90 %). Diese wenigen Ursachen bringen den größten Effekt.',
    },
    {
      id: 'q32',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Mit welchen Methoden kann man den Ist-Zustand der Qualität im eigenen Arbeitsbereich ermitteln? (mehrere Antworten)',
      options: [
        'Tickets und Testprotokolle auswerten',
        'Nutzer befragen',
        'Ausfallzeiten messen',
        'Einfach das Soll als Ist annehmen',
      ],
      answer: [0, 1, 2],
      explain: 'Auswertung vorhandener Daten, Befragung und Messung sind typische Methoden. Das Soll ist kein Ist.',
    },
    {
      id: 'q33',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was ist der Unterschied zwischen einer Checkliste und einem Testprotokoll?',
      options: [
        'Es gibt keinen Unterschied',
        'Die Checkliste sagt, was zu tun ist. Das Testprotokoll hält fest, was geprüft wurde und mit welchem Ergebnis.',
        'Das Testprotokoll wird vor der Arbeit geschrieben, die Checkliste danach',
        'Checklisten sind nur für Server',
      ],
      answer: 1,
      explain: 'Checkliste = Vorgabe. Testprotokoll = Nachweis mit Ergebnissen.',
    },
    {
      id: 'q34',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Welche Kopfdaten gehören in ein Testprotokoll für einen neuen Arbeitsplatz? (mehrere Antworten)',
      options: [
        'Inventar-Nummer des Geräts',
        'Name des Prüfers',
        'Datum der Prüfung',
        'Passwort des Nutzers',
        'Version des Images',
      ],
      answer: [0, 1, 2, 4],
      explain:
        'Gerät, Prüfer, Datum und Konfigurationsstand machen das Protokoll eindeutig. Passwörter gehören nie hinein.',
    },
    {
      id: 'q35',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Welches erwartete Ergebnis ist für einen Testfall „Drucker“ am besten formuliert?',
      options: [
        'Drucker geht',
        'passt schon',
        'Testseite wird auf dem Abteilungsdrucker vollständig gedruckt',
        'Drucker ist da',
      ],
      answer: 2,
      explain: 'Ein erwartetes Ergebnis muss konkret und prüfbar sein.',
    },
    {
      id: 'q36',
      tk: 2,
      lv: 2,
      type: 'order',
      q: 'Bei einem Test fehlt ein Netzlaufwerk. Bringe die Schritte in die richtige Reihenfolge.',
      items: [
        'Mangel im Testprotokoll dokumentieren',
        'Ursache suchen und beheben',
        'Testfall erneut durchführen',
        'Ergebnis des Nachtests mit Datum eintragen',
        'Arbeitsplatz übergeben',
      ],
      explain: 'Dokumentieren, beheben, nachtesten, eintragen, erst dann übergeben.',
    },
    {
      id: 'q37',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne den Prüfpunkt dem Bereich im Testprotokoll zu.',
      pairs: [
        ['Bildschirmsperre nach 5 Minuten aktiv', 'Sicherheit'],
        ['Gateway und DNS-Server erreichbar', 'Netzwerk'],
        ['Monitoroberkante auf Augenhöhe', 'Ergonomie'],
        ['Test-Wiederherstellung einer Datei erfolgreich', 'Datensicherung'],
      ],
      explain: 'Jeder Prüfpunkt gehört zu einem Bereich. So wird nichts vergessen.',
    },
    {
      id: 'q38',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Im Testprotokoll steht bei „Nutzerrechte“: erwartet „Standardbenutzer“, tatsächlich „lokaler Administrator“. Wie bewertest du das?',
      options: [
        'Bestanden, weil der Nutzer mehr kann',
        'Nicht bestanden: Sicherheitsmangel, vor der Übergabe beheben und nachtesten',
        'Egal, das prüft sowieso niemand',
        'Bestanden mit Bemerkung „sehr gut“',
      ],
      answer: 1,
      explain:
        'Erwartet und tatsächlich weichen ab, also nicht bestanden. Admin-Rechte sind ein Sicherheitsrisiko (Prinzip der minimalen Rechte).',
    },
    {
      id: 'q39',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Nach einem Update der Fachsoftware wird geprüft, ob alle bisherigen Funktionen noch gehen. Wie heißt dieser Test?',
      options: ['Regressionstest', 'Lasttest', 'Sichtprüfung', 'Voraudit'],
      answer: 0,
      explain: 'Ein Regressionstest prüft, ob nach einer Änderung noch alles funktioniert, was vorher ging.',
    },
    {
      id: 'q40',
      tk: 2,
      lv: 3,
      type: 'multi',
      q: 'Welche Maßnahmen schützen beim Testen eines Arbeitsplatzes den Datenschutz? (mehrere Antworten)',
      options: [
        'Mit einem Testkonto statt mit dem Konto des Nutzers testen',
        'Keine Passwörter ins Testprotokoll schreiben',
        'Nur die Daten aufnehmen, die für den Test nötig sind',
        'Screenshots mit privaten E-Mails des Nutzers anhängen',
      ],
      answer: [0, 1, 2],
      explain: 'Testkonto, keine Passwörter und Datensparsamkeit schützen die Daten des Nutzers.',
    },
    {
      id: 'q41',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Ein Team richtet 30 PCs ein. Welche Maßnahme ist eine Maßnahme der Qualitätssicherung und nicht der Qualitätsplanung?',
      options: [
        'Qualitätsziel „0 Mängel bei Übergabe“ festlegen',
        'Jeden PC nach Testprotokoll prüfen und das Ergebnis dokumentieren',
        'Ist-Zustand der alten Arbeitsplätze erheben',
        'Budget für die Schulung planen',
      ],
      answer: 1,
      explain:
        'Prüfen und dokumentieren weist die Erfüllung nach: Qualitätssicherung. Ziele und Ist-Analyse gehören zur Planung.',
    },
    {
      id: 'q42',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Wozu dient das Vier-Augen-Prinzip beim Einrichten eines Arbeitsplatzes?',
      options: [
        'Damit die Arbeit doppelt so schnell geht',
        'Ein zweiter Techniker prüft die Arbeit und findet Fehler, die der erste übersehen hat',
        'Damit der Nutzer zwei Monitore bekommt',
        'Es ersetzt das Testprotokoll',
      ],
      answer: 1,
      explain:
        'Eine zweite Person sieht Fehler, die man selbst übersieht. Das Ergebnis wird trotzdem im Testprotokoll festgehalten.',
    },
    {
      id: 'q43',
      tk: 2,
      lv: 3,
      type: 'num',
      q: 'Vorher hatten 18 von 60 Arbeitsplätzen einen Mangel, nach der Einführung der neuen Checkliste 3 von 60. Um wie viele Prozentpunkte ist die Fehlerquote gesunken?',
      answer: 25,
      tol: 0.01,
      unit: 'Prozentpunkte',
      explain: 'Vorher 18 ÷ 60 = 30 %, nachher 3 ÷ 60 = 5 %. 30 % − 5 % = 25 Prozentpunkte.',
    },
    {
      id: 'q44',
      tk: 2,
      lv: 1,
      type: 'match',
      q: 'Ordne die englische PDCA-Phase der deutschen Bedeutung zu.',
      pairs: [
        ['Plan', 'planen'],
        ['Do', 'umsetzen'],
        ['Check', 'prüfen'],
        ['Act', 'handeln, standardisieren'],
      ],
      explain: 'Plan = planen, Do = umsetzen, Check = prüfen, Act = handeln.',
    },
    {
      id: 'q45',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Von 25 bestellten Arbeitsplätzen wurden 23 zum vereinbarten Termin übergeben. Wie hoch ist die Termintreue in Prozent?',
      answer: 92,
      tol: 0.01,
      unit: '%',
      explain: '23 ÷ 25 × 100 % = 92 %.',
    },
    {
      id: 'q46',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Ein Fehler wird beim Einrichten gefunden und kostet dort 40 € Nacharbeit. Wie viel Euro würde er nach der Zehnerregel kosten, wenn er erst eine Phase später beim Kunden auffällt?',
      answer: 400,
      tol: 0.01,
      unit: '€',
      explain: 'Eine Phase später etwa Faktor 10: 40 € × 10 = 400 €.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Qualitätskosten zu.',
      pairs: [
        ['Techniker schulen', 'Fehlerverhütungskosten'],
        ['Jeden PC nach Testprotokoll prüfen', 'Prüfkosten'],
        ['PC vor der Übergabe neu installieren', 'interne Fehlerkosten'],
        ['Zum Kunden fahren und reparieren', 'externe Fehlerkosten'],
      ],
      explain:
        'Verhütung und Prüfung kosten vorher Geld. Interne Fehlerkosten entstehen vor der Übergabe, externe beim Kunden.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welche Maßnahme der Qualitätssicherung ist konstruktiv, verhindert Fehler also schon vor dem Entstehen?',
      options: [
        'Fertigen PC testen',
        'Techniker vor dem Rollout schulen',
        'Antwortzeiten messen',
        'Internes Audit durchführen',
      ],
      answer: 1,
      explain:
        'Schulung und Checklisten beugen vor (konstruktiv). Test, Messung und Audit finden Fehler, die schon da sind (analytisch).',
    },
    {
      id: 'qx3',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Ein Team fragt bei einem Fehler immer wieder „Warum?“, bis es die eigentliche Ursache gefunden hat. Wie heißt diese Methode?',
      options: ['5-Why-Methode', 'Nutzwertanalyse', 'Blitzlicht', 'Netzplantechnik'],
      answer: 0,
      explain: 'Die 5-Why-Methode führt von der sichtbaren Störung bis zur Ursache.',
    },
    {
      id: 'qx4',
      tk: 2,
      lv: 3,
      type: 'num',
      q: 'Fehlersammelliste: Kabel falsch 20, Software fehlt 15, Tastatur defekt 10, Aufkleber fehlt 5. Wie viel Prozent aller Fehler machen die zwei häufigsten Arten zusammen aus?',
      answer: 70,
      tol: 0.01,
      unit: '%',
      explain: 'Alle Fehler: 20 + 15 + 10 + 5 = 50. Die zwei häufigsten: 20 + 15 = 35. 35 ÷ 50 × 100 = 70 %.',
    },
  ],
  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Qualität (nach ISO 9000)?',
      b: 'Grad, in dem die Anforderungen erfüllt werden. Nicht „möglichst teuer“, sondern „wie vereinbart“.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'QM und QS?',
      b: 'QM = alle Tätigkeiten für Qualität (planen, lenken, sichern, verbessern). QS = Teil des QM, der die Erfüllung nachweist.',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Vier Teile des Qualitätsmanagements?',
      b: 'Qualitätsplanung, Qualitätslenkung, Qualitätssicherung, Qualitätsverbesserung.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Zehnerregel der Fehlerkosten?',
      b: 'Je später ein Fehler gefunden wird, desto teurer: etwa Faktor 10 pro Phase.',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'Betriebliches QM-System?',
      b: 'Organisation des QM: Prozesse, Verantwortung, Vorgaben (Anweisungen, Checklisten), Nachweise, Überprüfung und Verbesserung.',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'Sieben QM-Grundsätze?',
      b: 'Kundenorientierung, Führung, Engagement von Personen, prozessorientierter Ansatz, Verbesserung, faktengestützte Entscheidungen, Beziehungsmanagement.',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'Kern-, Unterstützungs-, Führungsprozess?',
      b: 'Kern: schafft Kundennutzen. Unterstützung: hilft den Kernprozessen. Führung: steuert das Unternehmen.',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'TQM?',
      b: 'Total Quality Management: Qualität als Aufgabe aller in allen Bereichen, Kunde im Mittelpunkt. Philosophie, kein Zertifikat.',
    },
    {
      id: 'c9',
      tk: 1,
      f: 'KVP / Kaizen?',
      b: 'Kontinuierlicher Verbesserungsprozess: ständig in kleinen Schritten besser werden, alle machen mit.',
    },
    {
      id: 'c10',
      tk: 1,
      f: 'EFQM-Modell?',
      b: 'Europäisches Excellence-Modell zur Selbstbewertung. Anerkennungen und Preise statt klassischem Zertifikat.',
    },
    {
      id: 'c11',
      tk: 1,
      f: 'DIN, EN, ISO?',
      b: 'DIN = deutsche Norm, EN = europäische Norm, ISO = internationale Norm.',
    },
    {
      id: 'c12',
      tk: 1,
      f: 'ISO 9000, 9001, 9004?',
      b: '9000: Begriffe und Grundlagen. 9001: Anforderungen, zertifizierbar. 9004: Anleitung für nachhaltigen Erfolg.',
    },
    {
      id: 'c13',
      tk: 1,
      f: 'ISO/IEC 27001 und ISO/IEC 20000-1?',
      b: '27001: Informationssicherheits-Managementsystem (ISMS). 20000-1: IT-Service-Management.',
    },
    {
      id: 'c14',
      tk: 1,
      f: 'ISO/IEC 25010?',
      b: 'Qualitätsmodell für Software: zum Beispiel Funktionalität, Zuverlässigkeit, Benutzbarkeit, Effizienz, Sicherheit, Wartbarkeit.',
    },
    {
      id: 'c15',
      tk: 1,
      f: 'ISO 14001, 50001, 45001?',
      b: '14001: Umweltmanagement. 50001: Energiemanagement. 45001: Arbeitsschutzmanagement.',
    },
    {
      id: 'c16',
      tk: 1,
      f: 'Zertifizierung?',
      b: 'Unabhängige, akkreditierte Stelle (zum Beispiel TÜV) bestätigt nach Audit, dass das Managementsystem die Norm erfüllt.',
    },
    {
      id: 'c17',
      tk: 1,
      f: 'Gültigkeit eines ISO-9001-Zertifikats?',
      b: '3 Jahre, jährliche Überwachungsaudits, danach Rezertifizierung.',
    },
    {
      id: 'c18',
      tk: 1,
      f: 'Audit Stufe 1 und Stufe 2?',
      b: 'Stufe 1: Dokumentation und Bereitschaft prüfen. Stufe 2: Umsetzung vor Ort prüfen.',
    },
    {
      id: 'c19',
      tk: 1,
      f: 'Erst-, Zweit-, Drittparteien-Audit?',
      b: '1.: intern. 2.: Kunde prüft Lieferanten. 3.: Zertifizierungsstelle prüft.',
    },
    { id: 'c20', tk: 1, f: 'DAkkS?', b: 'Deutsche Akkreditierungsstelle. Akkreditiert die Zertifizierungsstellen.' },
    {
      id: 'c21',
      tk: 1,
      f: 'CE-Zeichen vs. Zertifizierung?',
      b: 'CE: Selbsterklärung des Herstellers für ein Produkt. Zertifizierung: unabhängige Prüfung eines Managementsystems.',
    },
    {
      id: 'c22',
      tk: 2,
      f: 'Schritte der Qualitätsplanung?',
      b: 'Ist ermitteln, Anforderungen sammeln, Ziele (Soll) festlegen, Soll-Ist-Vergleich, Maßnahmen und Prüfungen planen.',
    },
    {
      id: 'c23',
      tk: 2,
      f: 'Methoden für den Ist-Zustand?',
      b: 'Befragung, Beobachtung, Messung, Auswertung vorhandener Daten (Tickets, Logs, Protokolle), Inventur.',
    },
    {
      id: 'c24',
      tk: 2,
      f: 'Vollständiges Qualitätsziel?',
      b: 'Merkmal, Kennzahl, Zielwert, Termin, Verantwortlicher. SMART formuliert.',
    },
    {
      id: 'c25',
      tk: 2,
      f: 'Fehlerquote? Erstlösungsquote?',
      b: 'Fehlerquote = Fälle mit Mangel ÷ alle × 100 %. Erstlösungsquote = beim ersten Kontakt gelöst ÷ alle Tickets × 100 %.',
    },
    {
      id: 'c26',
      tk: 2,
      f: 'Qualitätslenkung?',
      b: 'Umsetzung der Planung: Vorgaben einführen, Arbeit überwachen, bei Abweichungen eingreifen.',
    },
    {
      id: 'c27',
      tk: 2,
      f: 'Korrektur, Korrekturmaßnahme, Vorbeugemaßnahme?',
      b: 'Korrektur: Fehler beheben. Korrekturmaßnahme: Ursache beseitigen. Vorbeugemaßnahme: möglichen Fehler verhindern.',
    },
    {
      id: 'c28',
      tk: 2,
      f: 'Pareto-Prinzip?',
      b: '80/20: Wenige Ursachen (etwa 20 %) verursachen die meisten Fehler (etwa 80 %). Diese zuerst angehen.',
    },
    {
      id: 'c29',
      tk: 2,
      f: 'Ishikawa-Diagramm?',
      b: 'Ursache-Wirkungs-Diagramm (Fischgräte). Ursachen nach 6 M: Mensch, Maschine, Methode, Material, Milieu, Messung.',
    },
    {
      id: 'c30',
      tk: 2,
      f: 'PDCA?',
      b: 'Plan (planen), Do (im Kleinen umsetzen), Check (messen, vergleichen), Act (standardisieren oder anpassen). Deming-Kreis.',
    },
    {
      id: 'c31',
      tk: 2,
      f: 'Check vs. Act?',
      b: 'Check: Ergebnis messen und mit dem Ziel vergleichen. Act: daraus handeln, als Standard einführen oder anpassen.',
    },
    {
      id: 'c32',
      tk: 2,
      f: 'Testprotokoll?',
      b: 'Nachweis, was an einem Arbeitsplatz wie geprüft wurde und mit welchem Ergebnis. Maßnahme der Qualitätssicherung.',
    },
    {
      id: 'c33',
      tk: 2,
      f: 'Spalten eines Testfalls?',
      b: 'Nr., Prüfpunkt, Testschritte, erwartetes Ergebnis, tatsächliches Ergebnis, Status, Bemerkung.',
    },
    {
      id: 'c34',
      tk: 2,
      f: 'Bereiche im Testprotokoll Arbeitsplatz?',
      b: 'Hardware, Betriebssystem, Netzwerk, Anmeldung und Rechte, Software, Peripherie, Sicherheit, Datensicherung, Ergonomie.',
    },
    {
      id: 'c35',
      tk: 2,
      f: 'Umgang mit einem Mangel im Test?',
      b: 'Dokumentieren, bewerten, beheben, Nachtest durchführen und eintragen, erst dann übergeben.',
    },
    {
      id: 'c36',
      tk: 2,
      f: 'Regressionstest?',
      b: 'Prüft nach einer Änderung, ob alles, was vorher funktioniert hat, noch funktioniert.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Konstruktive und analytische Qualitätssicherung?',
      b: 'Konstruktiv: Fehler verhindern (Schulung, Checkliste). Analytisch: Fehler finden (Test, Review, Messung).',
    },
    {
      id: 'cx2',
      tk: 2,
      f: '5-Why-Methode?',
      b: 'So lange „Warum?“ fragen, bis die eigentliche Ursache gefunden ist. Etwa fünfmal.',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Aktuelle Fassung der ISO 9001?',
      b: 'DIN EN ISO 9001:2026, seit Oktober 2026. Zertifikate nach der Fassung von 2015 müssen bis 30.09.2029 umgestellt sein.',
    },
  ],
  map: {
    l1: ['c1', 'c2', 'c3', 'c4', 'q1', 'q2', 'q3', 'q46', 'qx1', 'qx2', 'cx1'],
    l2: ['c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'q6', 'q11', 'q18', 'q19', 'q20', 'cx3'],
    l3: [
      'c11',
      'c12',
      'c13',
      'c14',
      'c15',
      'c16',
      'c17',
      'c18',
      'c19',
      'c20',
      'c21',
      'q4',
      'q5',
      'q7',
      'q8',
      'q9',
      'q10',
      'q12',
      'q13',
      'q14',
      'q15',
      'q16',
      'q17',
    ],
    l4: ['c22', 'c23', 'c24', 'c25', 'q24', 'q25', 'q26', 'q27', 'q32', 'q45'],
    l5: ['c26', 'c27', 'c28', 'c29', 'q28', 'q29', 'q30', 'q31', 'q42', 'qx3', 'qx4', 'cx2'],
    l6: ['c30', 'c31', 'q21', 'q22', 'q23', 'q43', 'q44'],
    l7: ['c32', 'c33', 'c34', 'c35', 'c36', 'q33', 'q34', 'q35', 'q36', 'q37', 'q38', 'q39', 'q40', 'q41'],
  },
};

export default fk05;
