// Fragenkomplex 07: Erbringen der Leistungen und Auftragsabschluss
// (IHK-Prüfungskatalog AP1, LF 2, 3, 6, 7).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.
// Rechtliche Angaben vereinfacht für die Prüfung, Stand BGB/HGB 2026.

import type { FkContent } from './types';

const fk07: FkContent = {
  id: 'fk07',
  nr: '07',
  tks: {
    1: 'Vertragsarten, Vertragsbestandteile und Vertragsstörungen',
    2: 'Zielsetzungen des Unternehmens aus dem Leitbild',
    3: 'Umsetzungsvarianten der Leistungserbringung',
    4: 'Leistungserbringung gemäß der Aufbauorganisation abstimmen',
    5: 'Veränderungsprozesse begleiten und unterstützen',
    6: 'Leistungsübergabe und Einweisungen planen und dokumentieren',
    7: 'Leistungserbringung bewerten und dokumentieren',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Kaufvertrag, Mietvertrag und Leasing',
      min: 41,
      goal: 'Du kannst erklären, wie ein Vertrag zustande kommt, die Pflichten aus Kauf-, Miet- und Leasingvertrag nennen und für einen Kunden entscheiden, ob Kauf, Miete oder Leasing besser passt.',
      sum: [
        'Ein Vertrag entsteht durch zwei übereinstimmende Willenserklärungen: Antrag (Angebot) und Annahme.',
        'Kaufvertrag (§ 433 BGB): Verkäufer übergibt die Sache mangelfrei und verschafft das Eigentum, Käufer zahlt und nimmt ab.',
        'Mietvertrag (§ 535 BGB): Vermieter überlässt die Sache auf Zeit und hält sie in Ordnung, Mieter zahlt Miete und gibt sie zurück. Eigentum bleibt beim Vermieter.',
        'Leasing: Mischform aus Miete und Finanzierung. Leasingnehmer nutzt, Leasinggeber bleibt Eigentümer. Feste Raten, oft mit Kaufoption am Ende, Instandhaltung meist beim Leasingnehmer.',
        'Kauf bindet Kapital, Miete und Leasing schonen die Liquidität und erlauben regelmäßige Erneuerung, sind aber über die Laufzeit meist teurer.',
      ],
      feyn: {
        q: 'Ein Kunde fragt: „Soll ich die 20 neuen Notebooks kaufen oder leasen?“ Erkläre die Entscheidung.',
        a: 'Beim Kauf zahlen Sie einmal viel Geld, die Geräte gehören Ihnen, und über die ganze Nutzungsdauer ist das meist am günstigsten. Beim Leasing zahlen Sie monatliche Raten, Ihr Geld bleibt frei für andere Dinge, und nach drei Jahren bekommen Sie einfach neue Geräte. Dafür ist Leasing insgesamt meist etwas teurer, und Sie sind an die Laufzeit gebunden. Wenn Sie wenig Kapital binden und immer aktuelle Technik wollen, passt Leasing. Wenn Sie genug Geld haben und die Geräte lange nutzen, passt Kauf.',
      },
      sections: [
        {
          h: 'Wie ein Vertrag zustande kommt',
          body: `<p>Ein Vertrag entsteht durch <b>zwei übereinstimmende Willenserklärungen</b>:</p>
<ol><li><b>Antrag</b> (Angebot): Eine Seite sagt verbindlich, was sie zu welchen Bedingungen leisten oder kaufen will.</li>
<li><b>Annahme</b>: Die andere Seite stimmt ohne Änderung zu.</li></ol>
<div class="bsp"><b>Beispiel:</b> Die IT-Firma schickt ein Angebot über 5 Monitore zu je 180 € (Antrag). Der Kunde bestellt genau so (Annahme). Der Kaufvertrag ist geschlossen.</div>
<ul><li>Werbung, Kataloge und Onlineshops sind meist nur eine <b>Aufforderung, ein Angebot abzugeben</b>. Den Antrag macht dann der Kunde mit der Bestellung, der Händler nimmt mit der Auftragsbestätigung an.</li>
<li>Bestellt der Kunde mit Änderungen (anderer Preis, andere Menge), ist das ein <b>neuer Antrag</b>, der wieder angenommen werden muss.</li>
<li>Angebote sind verbindlich, außer sie enthalten eine <b>Freizeichnungsklausel</b> wie „freibleibend“ oder „solange der Vorrat reicht“.</li>
<li>Verträge sind grundsätzlich <b>formfrei</b> (auch mündlich). In der IT schließt man sie trotzdem schriftlich oder in Textform, damit man sie beweisen kann.</li></ul>
<table class="t"><thead><tr><th>Situation</th><th>Vertrag geschlossen?</th></tr></thead><tbody>
<tr><td>Angebot über 10 PCs, Kunde bestellt genau so</td><td>ja, mit Eingang der Bestellung</td></tr>
<tr><td>Kunde bestellt ohne vorheriges Angebot</td><td>erst wenn der Händler annimmt, zum Beispiel mit Auftragsbestätigung oder Lieferung</td></tr>
<tr><td>Angebot „freibleibend“, Kunde bestellt</td><td>erst wenn der Händler die Bestellung annimmt</td></tr>
<tr><td>Angebot gilt bis 10. Mai, Bestellung kommt am 14. Mai</td><td>nein, die späte Annahme ist ein neuer Antrag</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Ein Kunde bestellt auf ein Angebot hin, ändert aber die Menge von 10 auf 12 Geräte. Was liegt rechtlich vor?',
            options: [
              'Der Vertrag ist über 10 Geräte geschlossen',
              'Ein neuer Antrag, den der Lieferant noch annehmen muss',
              'Der Vertrag ist über 12 Geräte geschlossen',
              'Ein Werkvertrag',
            ],
            answer: 1,
            explain: 'Eine Annahme mit Änderungen gilt als Ablehnung verbunden mit einem neuen Antrag.',
          },
        },
        {
          h: 'Kaufvertrag und Mietvertrag',
          body: `<table class="t"><thead><tr><th></th><th>Kaufvertrag (§ 433 BGB)</th><th>Mietvertrag (§ 535 BGB)</th></tr></thead><tbody>
<tr><td>Gegenstand</td><td>Übertragung einer Sache oder eines Rechts gegen Geld</td><td>Überlassung einer Sache zum Gebrauch auf Zeit</td></tr>
<tr><td>Pflichten Anbieter</td><td>Sache <b>übergeben</b>, <b>Eigentum verschaffen</b>, frei von Mängeln</td><td>Sache überlassen und während der Mietzeit in <b>gebrauchsfähigem Zustand halten</b> (Reparaturen)</td></tr>
<tr><td>Pflichten Kunde</td><td>Kaufpreis <b>zahlen</b>, Sache <b>abnehmen</b></td><td>Miete zahlen, Sache sorgfältig behandeln und zurückgeben</td></tr>
<tr><td>Eigentum</td><td>geht auf den Käufer über</td><td>bleibt beim Vermieter</td></tr>
<tr><td>IT-Beispiel</td><td>20 Notebooks kaufen</td><td>Beamer für eine Messe mieten, Server im Rechenzentrum mieten</td></tr></tbody></table>
<p><b>Besitz</b> ist die tatsächliche Herrschaft (ich habe es in der Hand), <b>Eigentum</b> die rechtliche (es gehört mir). Der Mieter ist Besitzer, der Vermieter Eigentümer.</p>
<p>Beim Kauf auf Rechnung wird oft ein <b>Eigentumsvorbehalt</b> vereinbart: Die Ware gehört dem Verkäufer, bis sie vollständig bezahlt ist.</p>`,
          check: {
            type: 'mc',
            q: 'Wer muss bei einem gemieteten Drucker eine defekte Bildtrommel bezahlen, wenn sie durch normale Nutzung verschlissen ist?',
            options: [
              'Der Mieter',
              'Der Vermieter, weil er die Sache gebrauchsfähig halten muss',
              'Der Hersteller immer',
              'Niemand',
            ],
            answer: 1,
            explain:
              'Der Vermieter muss die Mietsache während der Mietzeit in gebrauchsfähigem Zustand erhalten (§ 535 BGB), soweit nichts anderes vereinbart ist.',
          },
        },
        {
          h: 'Leasing und der Vergleich',
          body: `<p><b>Leasing</b> ist im BGB nicht eigens geregelt. Es ist eine Mischung aus Miete und Finanzierung:</p>
<ul><li>Der <b>Leasinggeber</b> (Leasinggesellschaft) kauft das Gerät und bleibt <b>Eigentümer</b>.</li>
<li>Der <b>Leasingnehmer</b> nutzt es für eine feste <b>Grundmietzeit</b> (zum Beispiel 36 Monate) und zahlt feste <b>Leasingraten</b>.</li>
<li>Anders als bei der Miete trägt der Leasingnehmer meist Wartung, Reparatur und das Risiko von Verlust (Versicherung).</li>
<li>Am Ende: Rückgabe, Verlängerung oder Kauf zum Restwert (<b>Kaufoption</b>).</li>
<li>Ähnlich ist <b>Device as a Service</b>: Geräte plus Service gegen eine monatliche Gebühr.</li></ul>
<table class="t"><thead><tr><th></th><th>Kauf</th><th>Miete</th><th>Leasing</th></tr></thead><tbody>
<tr><td>Kapitalbindung</td><td>hoch, sofort</td><td>keine</td><td>keine, feste Raten</td></tr>
<tr><td>Kosten über die Laufzeit</td><td>meist am günstigsten</td><td>bei kurzer Nutzung günstig, bei langer teuer</td><td>meist höher als Kauf (Zinsen, Gewinn des Leasinggebers)</td></tr>
<tr><td>Eigentum</td><td>Käufer</td><td>Vermieter</td><td>Leasinggeber</td></tr>
<tr><td>Bindung</td><td>keine</td><td>kurz, oft kündbar</td><td>feste Laufzeit, kaum kündbar</td></tr>
<tr><td>Aktuelle Technik</td><td>nur bei Neukauf</td><td>ja</td><td>ja, nach der Laufzeit neue Geräte</td></tr>
<tr><td>passt für</td><td>lange Nutzung, genug Kapital</td><td>kurzfristiger Bedarf</td><td>planbare Kosten, regelmäßige Erneuerung</td></tr></tbody></table>
<div class="bsp"><b>Welcher Vertrag passt?</b> Eine Agentur braucht 15 Notebooks für 3 Jahre und will danach neue.<br>
Kauf: 15 × 1.100 € = <b>16.500 €</b> sofort.<br>
Leasing: 15 × 36 × 34 € = <b>18.360 €</b>, verteilt auf 510 € im Monat.<br>
Leasing kostet 1.860 € mehr. Dafür bleibt das Geld frei, und nach 3 Jahren gibt es neue Geräte. Hat die Agentur wenig Geld auf dem Konto, ist Leasing gut begründet. Hat sie genug, ist der Kauf günstiger.</div>`,
          check: {
            type: 'num',
            q: 'Ein Notebook kostet im Kauf 1.200 €. Beim Leasing zahlt man 36 Monate je 38 € und am Ende 50 € Restwert für die Kaufoption. Wie viel Euro kostet das Leasing insgesamt mehr als der Kauf?',
            answer: 218,
            tol: 0.01,
            unit: '€',
            explain: '36 × 38 € = 1.368 €, plus 50 € = 1.418 €. 1.418 € − 1.200 € = 218 € mehr.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Lizenzvertrag, Servicevertrag und SLA',
      min: 45,
      goal: 'Du kannst Lizenzarten unterscheiden, die passende Lizenz für einen Kunden auswählen und die Inhalte eines Servicevertrags mit Service Level Agreement erklären und berechnen.',
      sum: [
        'Ein Lizenzvertrag erlaubt die Nutzung von Software. Man kauft das Nutzungsrecht, nicht die Software selbst. Die Bedingungen stehen in der EULA.',
        'Lizenzmodelle: Einzelplatz, Mehrplatz/Volumen, pro Benutzer (Named User), pro Gerät, gleichzeitige Nutzer (Concurrent/Floating), Abonnement, OEM, Open Source, Freeware.',
        'Ein Servicevertrag regelt laufende Leistungen wie Wartung, Support und Betrieb.',
        'Das SLA legt messbare Servicequalität fest: Servicezeit, Reaktionszeit, Wiederherstellungszeit, Verfügbarkeit, Prioritäten, Berichte und Sanktionen.',
        'Verfügbarkeit: Ausfallzeit = Gesamtzeit × (100 % − Verfügbarkeit).',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Reaktionszeit und Wiederherstellungszeit in einem SLA.',
        a: 'Die Reaktionszeit ist die Zeit, bis sich der Dienstleister nach meiner Meldung kümmert, zum Beispiel ein Techniker zurückruft. Dann ist das Problem aber noch nicht gelöst. Die Wiederherstellungszeit ist die Zeit, bis alles wieder funktioniert. Für mich als Kunde ist die Wiederherstellungszeit meist wichtiger.',
      },
      sections: [
        {
          h: 'Lizenzvertrag und Lizenzarten',
          body: `<p>Wer Software „kauft“, erwirbt meist nur ein <b>Nutzungsrecht</b> (Lizenz). Das Urheberrecht bleibt beim Hersteller. Die Bedingungen stehen im Lizenzvertrag bzw. in der <b>EULA</b> (End User License Agreement).</p>
<table class="t"><thead><tr><th>Lizenzart</th><th>Bedeutung</th><th>passt, wenn …</th></tr></thead><tbody>
<tr><td><b>Einzelplatzlizenz</b></td><td>Nutzung auf einem Gerät</td><td>einzelner Arbeitsplatz</td></tr>
<tr><td><b>Volumenlizenz / Mehrplatz</b></td><td>viele Lizenzen in einem Vertrag, oft mit Rabatt und zentralem Schlüssel</td><td>viele gleiche Arbeitsplätze</td></tr>
<tr><td><b>Named User</b> (pro Benutzer)</td><td>eine bestimmte Person darf auf mehreren Geräten nutzen</td><td>Mitarbeitende mit PC, Notebook und Handy</td></tr>
<tr><td><b>pro Gerät</b> (Device)</td><td>ein Gerät, beliebig viele Personen</td><td>Schichtbetrieb, Schulungsraum</td></tr>
<tr><td><b>Concurrent / Floating</b></td><td>nur eine Höchstzahl <b>gleichzeitiger</b> Nutzer, über einen Lizenzserver</td><td>teure Spezialsoftware, die nicht alle gleichzeitig brauchen</td></tr>
<tr><td><b>Abonnement</b> (Subscription, SaaS)</td><td>Nutzung gegen laufende Gebühr, Updates inklusive, endet mit dem Abo</td><td>planbare Kosten, immer aktuell</td></tr>
<tr><td><b>Kauflizenz</b> (perpetual)</td><td>einmal zahlen, dauerhaft nutzen</td><td>lange Nutzung derselben Version</td></tr>
<tr><td><b>OEM-Lizenz</b></td><td>mit einem neuen Gerät verkauft, an dieses Gerät gebunden</td><td>vorinstalliertes Betriebssystem</td></tr>
<tr><td><b>Open Source</b></td><td>Quellcode offen, Nutzung, Änderung, Weitergabe erlaubt, Bedingungen je nach Lizenz (GPL: Änderungen wieder offen; MIT/Apache: sehr frei)</td><td>Linux, LibreOffice, Firefox</td></tr>
<tr><td><b>Freeware / Shareware</b></td><td>kostenlos nutzbar (Quellcode nicht offen) / kostenlos testen, dann zahlen</td><td>kleine Hilfsprogramme, oft nur privat kostenlos</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> „Freeware darf ich in der Firma einsetzen.“ Oft ist sie nur für private Nutzung kostenlos. Immer die Lizenzbedingungen prüfen. Unterlizenzierung kann teure Nachforderungen und Strafen bringen.</div>`,
          check: {
            type: 'mc',
            q: 'Eine CAD-Software ist auf 30 PCs installiert, aber höchstens 8 Konstrukteure arbeiten gleichzeitig damit. Welches Lizenzmodell ist am wirtschaftlichsten?',
            options: [
              '30 Einzelplatzlizenzen',
              'Concurrent-/Floating-Lizenz für 8 gleichzeitige Nutzer',
              '30 OEM-Lizenzen',
              'Freeware',
            ],
            answer: 1,
            explain: 'Floating-Lizenzen zählen nur gleichzeitige Nutzer. Es werden 8 statt 30 Lizenzen gebraucht.',
          },
        },
        {
          h: 'Servicevertrag und Service Level Agreement',
          body: `<p>Ein <b>Servicevertrag</b> regelt <b>laufende Leistungen</b>: Wartung, Hotline, Störungsbehebung, Betrieb eines Servers, Updates. Rechtlich ist er meist ein <b>Dienstvertrag</b> oder eine Mischung mit Werkvertragsteilen (siehe nächste Lektion).</p>
<p>Das <b>SLA</b> (Service Level Agreement) ist der Teil, der die <b>Qualität der Leistung messbar</b> macht:</p>
<table class="t"><thead><tr><th>Kennzahl</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Servicezeit</td><td>wann der Dienstleister erreichbar ist</td><td>Mo–Fr 8–17 Uhr („5 × 9“) oder rund um die Uhr („24 × 7“)</td></tr>
<tr><td><b>Reaktionszeit</b></td><td>Zeit von der Meldung bis zur ersten qualifizierten Reaktion</td><td>Priorität 1: 30 Minuten</td></tr>
<tr><td><b>Wiederherstellungszeit</b> (Lösungszeit)</td><td>Zeit bis die Störung behoben ist</td><td>Priorität 1: 4 Stunden</td></tr>
<tr><td><b>Verfügbarkeit</b></td><td>Anteil der Zeit, in der der Dienst nutzbar ist</td><td>99,5 % pro Monat</td></tr>
<tr><td>Prioritäten</td><td>Einstufung von Störungen nach Auswirkung und Dringlichkeit</td><td>P1 kritisch … P4 gering</td></tr>
<tr><td>Berichte</td><td>regelmäßiger Nachweis der Kennzahlen</td><td>monatlicher SLA-Report</td></tr>
<tr><td>Sanktionen</td><td>Folgen bei Nichteinhaltung</td><td>Gutschrift (Pönale) von 5 % der Monatsgebühr</td></tr></tbody></table>
<div class="formel">Erlaubte Ausfallzeit = Gesamtzeit × (100 % − Verfügbarkeit)</div>
<div class="bsp"><b>Beispiel:</b> 99,5 % Verfügbarkeit im Monat mit 30 Tagen (720 h): 720 h × 0,5 % = <b>3,6 h</b> erlaubte Ausfallzeit. Die Rechenart findest du auch auf der Seite „Rechnen“.</div>
<p>Achtung: Bezieht sich die Verfügbarkeit nur auf die Servicezeit (zum Beispiel Mo–Fr 8–17 Uhr), rechnet man mit diesen Stunden, nicht mit 24 × 7.</p>
<div class="bsp"><b>Reaktionszeit richtig rechnen:</b> Servicezeit Mo–Fr 8–17 Uhr, Reaktionszeit 4 Stunden. Die Meldung kommt am Freitag um 15 Uhr.<br>
Freitag 15 bis 17 Uhr: 2 Stunden. Es fehlen noch 2 Stunden.<br>
Samstag und Sonntag zählen nicht. Montag 8 bis 10 Uhr: 2 Stunden.<br>
Spätestens am <b>Montag um 10 Uhr</b> muss eine Reaktion kommen.</div>
<table class="t"><thead><tr><th>Verfügbarkeit (24 × 7)</th><th>erlaubter Ausfall im Monat (30 Tage)</th><th>im Jahr</th></tr></thead><tbody>
<tr><td>99 %</td><td>7,2 h</td><td>87,6 h</td></tr>
<tr><td>99,5 %</td><td>3,6 h</td><td>43,8 h</td></tr>
<tr><td>99,9 %</td><td>43,2 min</td><td>8,76 h</td></tr></tbody></table>`,
          check: {
            type: 'num',
            q: 'Ein SLA sichert 99,9 % Verfügbarkeit bezogen auf ein Jahr mit 365 Tagen zu (24 × 7). Wie viele Stunden Ausfall sind im Jahr höchstens erlaubt?',
            answer: 8.76,
            tol: 0.01,
            unit: 'h',
            explain: '365 × 24 h = 8.760 h. 8.760 h × 0,1 % = 8,76 h.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 1,
      title: 'Werkvertrag, Dienstvertrag und Vertragsbestandteile',
      min: 40,
      goal: 'Du kannst Werkvertrag und Dienstvertrag unterscheiden, IT-Leistungen richtig zuordnen und die wichtigen Bestandteile eines Vertrags nennen, auch Sanktionen wie die Konventionalstrafe.',
      sum: [
        'Werkvertrag (§ 631 BGB): geschuldet ist ein Erfolg (ein fertiges Werk). Der Kunde nimmt das Werk ab, erst dann ist die Vergütung fällig. Bei Mängeln gibt es Gewährleistung.',
        'Dienstvertrag (§ 611 BGB): geschuldet ist die Tätigkeit, nicht der Erfolg. Vergütung meist nach Zeit. Keine Abnahme.',
        'Vertragsbestandteile: Vertragspartner, Leistungsbeschreibung, Termine, Entgelt und Zahlungsbedingungen, Abnahme, Gewährleistung, Haftung, Sanktionen, Laufzeit und Kündigung, Datenschutz, Gerichtsstand.',
        'Konventionalstrafe (Vertragsstrafe): vorher vereinbarter Betrag, der bei Pflichtverletzung (zum Beispiel Terminüberschreitung) zu zahlen ist, ohne dass der Schaden bewiesen werden muss.',
      ],
      feyn: {
        q: 'Erkläre, warum die Einrichtung eines Netzwerks meist ein Werkvertrag und eine IT-Schulung ein Dienstvertrag ist.',
        a: 'Beim Netzwerk will der Kunde ein Ergebnis: Am Ende muss das Netz funktionieren. Die Firma schuldet diesen Erfolg, der Kunde nimmt ab und zahlt dann. Bei einer Schulung schuldet der Trainer, dass er gut unterrichtet. Ob jeder Teilnehmer danach alles kann, kann er nicht garantieren. Deshalb wird die Tätigkeit bezahlt, nicht der Lernerfolg.',
      },
      sections: [
        {
          h: 'Werkvertrag und Dienstvertrag',
          body: `<table class="t"><thead><tr><th></th><th>Werkvertrag (§ 631 BGB)</th><th>Dienstvertrag (§ 611 BGB)</th></tr></thead><tbody>
<tr><td>geschuldet</td><td>ein <b>Erfolg</b>, ein fertiges Werk</td><td>eine <b>Tätigkeit</b>, das Bemühen</td></tr>
<tr><td>Vergütung</td><td>oft Festpreis, fällig nach <b>Abnahme</b></td><td>meist nach Zeit (Stundensatz), fällig nach der Leistung</td></tr>
<tr><td>Abnahme</td><td><b>ja</b>, mit Abnahmeprotokoll</td><td>nein</td></tr>
<tr><td>bei Fehlern</td><td><b>Gewährleistung</b>: Nacherfüllung, Rücktritt, Minderung, Schadensersatz, Selbstvornahme</td><td>keine Gewährleistung für den Erfolg, nur Schadensersatz bei schlechter Arbeit</td></tr>
<tr><td>IT-Beispiele</td><td>Netzwerk einrichten, Software programmieren, 20 Arbeitsplätze installieren und übergeben, Website erstellen</td><td>Hotline, Schulung, Beratung, Administration auf Stundenbasis, Mitarbeit im Projekt nach Aufwand</td></tr></tbody></table>
<p>Bei einem Werkvertrag trägt der Auftragnehmer das <b>Risiko</b>, dass die Arbeit länger dauert. Bei einem Dienstvertrag trägt es der Auftraggeber.</p>
<div class="tipp"><b>Prüfungsfrage:</b> „Wird ein Ergebnis geschuldet?“ Ja: Werkvertrag. Nur Arbeit oder Zeit: Dienstvertrag.</div>
<p>Weitere Begriffe: <b>Werklieferungsvertrag</b> (der Unternehmer stellt eine bewegliche Sache her und liefert sie, dafür gilt Kaufrecht) und <b>Arbeitsvertrag</b> (besonderer Dienstvertrag mit Weisungsrecht).</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Leistung dem Vertragstyp zu.',
            pairs: [
              ['Programmierung einer Lagerverwaltung zum Festpreis', 'Werkvertrag'],
              ['Telefon-Hotline für Anwenderfragen, abgerechnet pro Stunde', 'Dienstvertrag'],
              ['Kauf von 10 Monitoren', 'Kaufvertrag'],
              ['Überlassung eines Beamers für eine Woche gegen Entgelt', 'Mietvertrag'],
            ],
            explain:
              'Erfolg = Werkvertrag, Tätigkeit = Dienstvertrag, Eigentum gegen Geld = Kauf, Gebrauch auf Zeit = Miete.',
          },
        },
        {
          h: 'Vertragsbestandteile',
          body: `<p>Ein guter IT-Vertrag regelt mindestens:</p>
<table class="t"><thead><tr><th>Bestandteil</th><th>Inhalt</th></tr></thead><tbody>
<tr><td>Vertragspartner</td><td>genaue Namen, Anschriften, Ansprechpartner</td></tr>
<tr><td><b>Leistungsbeschreibung</b></td><td>was genau geliefert oder getan wird (oft Pflichtenheft als Anlage), Menge, Qualität, Erfüllungsort</td></tr>
<tr><td><b>Termine</b></td><td>Liefertermin, Meilensteine, Fertigstellung, Abnahmetermin</td></tr>
<tr><td><b>Entgelt</b></td><td>Preis (Festpreis oder Stundensatz), Nebenkosten (Fahrt, Material), Umsatzsteuer</td></tr>
<tr><td>Zahlungsbedingungen</td><td>Fälligkeit, Zahlungsziel, Skonto, Abschlagszahlungen</td></tr>
<tr><td>Abnahme</td><td>wie und wann abgenommen wird, Abnahmekriterien</td></tr>
<tr><td>Gewährleistung und Haftung</td><td>Fristen, Rechte bei Mängeln, Haftungsgrenzen</td></tr>
<tr><td><b>Sanktionen / Konventionalstrafen</b></td><td>Folgen bei Pflichtverletzung, zum Beispiel 0,2 % des Auftragswerts pro Verzugstag, höchstens 5 %</td></tr>
<tr><td>Laufzeit und Kündigung</td><td>bei Service- und Mietverträgen</td></tr>
<tr><td>Datenschutz, Geheimhaltung</td><td>Vertraulichkeit, Auftragsverarbeitungsvertrag (AVV) bei personenbezogenen Daten</td></tr>
<tr><td>Nutzungsrechte</td><td>bei Software: wer darf was mit dem Code</td></tr>
<tr><td>Gerichtsstand, AGB</td><td>wo bei Streit verhandelt wird, welche AGB gelten</td></tr></tbody></table>
<p>Eine <b>Konventionalstrafe</b> (Vertragsstrafe, §§ 339 ff. BGB) ist ein vorher vereinbarter Betrag. Er ist bei der Pflichtverletzung fällig, <b>ohne dass ein Schaden nachgewiesen werden muss</b>. Sie setzt den Auftragnehmer unter Druck, Termine einzuhalten.</p>
<p><b>Ungenau oder klar?</b> Eine unklare Leistungsbeschreibung ist der häufigste Grund für Streit.</p>
<table class="t"><thead><tr><th>Unklar</th><th>Klar</th></tr></thead><tbody>
<tr><td>„PCs einrichten“</td><td>„12 PCs mit Windows 11 Pro installieren, in die Domäne aufnehmen, Office und Drucker einrichten“</td></tr>
<tr><td>„so bald wie möglich“</td><td>„Fertigstellung bis 30. April, 16 Uhr“</td></tr>
<tr><td>„nach Aufwand“</td><td>„85 € netto pro Stunde, höchstens 40 Stunden, Mehraufwand nur nach schriftlicher Freigabe“</td></tr></tbody></table>`,
          check: {
            type: 'num',
            q: 'Ein Vertrag über 40.000 € vereinbart eine Konventionalstrafe von 0,25 % des Auftragswerts pro Werktag Verzug, höchstens 5 %. Die Firma liefert 6 Werktage zu spät. Wie hoch ist die Strafe in Euro?',
            answer: 600,
            tol: 0.01,
            unit: '€',
            explain: '0,25 % × 6 = 1,5 % (unter der Grenze von 5 %). 40.000 € × 1,5 % = 600 €.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 1,
      title: 'Vertragsstörungen',
      min: 42,
      goal: 'Du kannst die Vertragsstörungen Lieferungsverzug, mangelhafte Lieferung, Annahmeverzug und Zahlungsverzug erkennen, ihre Voraussetzungen nennen und die Rechte der anderen Seite erklären.',
      sum: [
        'Vertragsstörungen beim Verkäufer: Lieferungsverzug (zu spät) und mangelhafte Lieferung (Schlechtleistung, Falschlieferung, Minderlieferung).',
        'Vertragsstörungen beim Käufer: Annahmeverzug (nimmt nicht an) und Zahlungsverzug (zahlt nicht).',
        'Verzug setzt in der Regel Fälligkeit, Mahnung und Verschulden voraus. Ohne Mahnung bei festem Kalendertermin.',
        'Rechte bei Mängeln: zuerst Nacherfüllung (Reparatur oder Ersatz), dann Rücktritt oder Minderung, dazu Schadensersatz bei Verschulden.',
        'Gewährleistung: gesetzlich, in der Regel 2 Jahre. Garantie: freiwilliges Versprechen des Herstellers oder Händlers. Zwischen Kaufleuten: sofort prüfen und rügen (§ 377 HGB).',
        'Zahlungsverzug: spätestens 30 Tage nach Rechnung. Verzugszinsen 9 Prozentpunkte über dem Basiszinssatz zwischen Unternehmen, 5 bei Verbrauchern.',
      ],
      feyn: {
        q: 'Ein Kunde ruft an: „Der neue Monitor hat einen Pixelfehler, ich will mein Geld zurück.“ Erkläre ihm seine Rechte.',
        a: 'Ein Pixelfehler kann ein Mangel sein. Zuerst haben wir das Recht auf Nacherfüllung: Sie können wählen, ob wir reparieren oder einen neuen Monitor liefern. Erst wenn das nicht klappt, zum Beispiel nach zwei Versuchen, oder wir es verweigern, können Sie vom Vertrag zurücktreten und Ihr Geld zurückbekommen oder den Preis mindern. Das Geld gibt es also nicht sofort, sondern zuerst einen funktionierenden Monitor.',
      },
      sections: [
        {
          h: 'Überblick: Wer stört den Vertrag?',
          body: `<table class="t"><thead><tr><th>Störung</th><th>wer?</th><th>was passiert</th></tr></thead><tbody>
<tr><td><b>Lieferungsverzug</b> (Nicht-rechtzeitig-Lieferung)</td><td>Verkäufer / Auftragnehmer</td><td>liefert nicht oder zu spät</td></tr>
<tr><td><b>mangelhafte Lieferung</b> (Schlechtleistung)</td><td>Verkäufer / Auftragnehmer</td><td>liefert, aber mit Mangel: falsche Qualität, falsche Ware, zu wenig (Mängelarten siehe TK 6)</td></tr>
<tr><td><b>Annahmeverzug</b></td><td>Käufer / Auftraggeber</td><td>nimmt die ordnungsgemäß angebotene Ware oder Leistung nicht an</td></tr>
<tr><td><b>Zahlungsverzug</b> (Nicht-rechtzeitig-Zahlung)</td><td>Käufer / Auftraggeber</td><td>zahlt nicht oder zu spät</td></tr></tbody></table>`,
          check: {
            type: 'match',
            q: 'Ordne die Situation der Vertragsstörung zu.',
            pairs: [
              ['Die Server kommen drei Wochen nach dem fest vereinbarten Termin', 'Lieferungsverzug'],
              [
                'Der Kunde ist am vereinbarten Installationstag nicht da und lässt niemanden ins Gebäude',
                'Annahmeverzug',
              ],
              ['Die Rechnung ist seit 45 Tagen offen', 'Zahlungsverzug'],
              ['Ein gelieferter Switch startet nicht', 'mangelhafte Lieferung'],
            ],
            explain: 'Zu spät geliefert, nicht angenommen, nicht gezahlt, mit Mangel geliefert.',
          },
        },
        {
          h: 'Lieferungsverzug und mangelhafte Lieferung',
          body: `<p><b>Lieferungsverzug</b> liegt vor, wenn:</p>
<ul><li>die Lieferung <b>fällig</b> ist,</li>
<li>der Käufer <b>gemahnt</b> hat (keine Mahnung nötig bei einem kalendermäßig festen Termin wie „Lieferung am 15.03.“ oder wenn der Verkäufer endgültig verweigert),</li>
<li>der Verkäufer es zu <b>vertreten</b> hat (Verschulden).</li></ul>
<p><b>Rechte des Käufers:</b> weiterhin Lieferung verlangen (plus Ersatz des Verzugsschadens), oder nach einer angemessenen <b>Nachfrist</b> vom Vertrag zurücktreten und/oder Schadensersatz statt der Leistung verlangen (zum Beispiel Mehrkosten beim teureren Ersatzlieferanten). Bei einem <b>Fixgeschäft</b> (Termin ist wesentlich, „Lieferung fix zum 01.04.“) ist Rücktritt ohne Nachfrist möglich.</p>
<p><b>Mangelhafte Lieferung, Rechte des Käufers (§ 437 BGB), in dieser Reihenfolge:</b></p>
<ol><li><b>Nacherfüllung</b> (vorrangig): Der Käufer wählt <b>Nachbesserung</b> (Reparatur) oder <b>Ersatzlieferung</b>. Beim Werkvertrag wählt der Unternehmer.</li>
<li>Wenn die Nacherfüllung scheitert (in der Regel nach dem zweiten erfolglosen Versuch), verweigert wird oder unzumutbar ist: <b>Rücktritt</b> (Geld zurück, bei erheblichem Mangel) oder <b>Minderung</b> (Preis herabsetzen).</li>
<li>Zusätzlich <b>Schadensersatz</b>, wenn der Verkäufer den Mangel zu vertreten hat.</li></ol>
<table class="t"><thead><tr><th></th><th>Gewährleistung</th><th>Garantie</th></tr></thead><tbody>
<tr><td>Grundlage</td><td>Gesetz (BGB), Pflicht</td><td>freiwilliges Versprechen</td></tr>
<tr><td>wer</td><td>Verkäufer</td><td>meist Hersteller</td></tr>
<tr><td>Dauer</td><td>in der Regel <b>2 Jahre</b> ab Übergabe (bei Gebrauchtwaren zwischen Unternehmen oft ausgeschlossen oder verkürzt)</td><td>wie versprochen, zum Beispiel 3 Jahre Vor-Ort-Service</td></tr>
<tr><td>Mangel</td><td>muss schon bei Übergabe vorhanden gewesen sein</td><td>gilt für die zugesagten Fälle</td></tr></tbody></table>
<div class="merke"><b>Zwischen Kaufleuten (§ 377 HGB):</b> Ware <b>unverzüglich prüfen</b> und offene Mängel sofort <b>rügen</b>, versteckte sofort nach Entdeckung. Sonst gehen die Rechte verloren.</div>
<div class="bsp"><b>Fall Lieferungsverzug:</b> Vereinbart sind 5 Server „bis 15. März“. Am 20. März ist nichts da.<br>
1. <b>Fällig?</b> Ja, der 15. März ist vorbei.<br>
2. <b>Mahnung nötig?</b> Nein, der Termin steht fest im Kalender.<br>
3. <b>Verschulden?</b> Der Händler hat zu spät bestellt, also ja.<br>
<b>Ergebnis:</b> Lieferungsverzug. Der Käufer setzt eine Nachfrist von 7 Tagen. Kommt nichts, tritt er zurück und kauft woanders. Kostet der Ersatz 600 € mehr, verlangt er diese 600 € als Schadensersatz.</div>
<div class="tipp"><b>Kauft ein Verbraucher</b> bei einem Unternehmen, wird in den ersten <b>12 Monaten</b> vermutet, dass der Mangel schon bei der Übergabe da war (§ 477 BGB). Der Händler muss dann das Gegenteil beweisen.</div>`,
          check: {
            type: 'mc',
            q: 'Ein gekaufter Server hat einen Defekt am RAID-Controller. Welches Recht muss der Käufer zuerst geltend machen?',
            options: [
              'Sofortiger Rücktritt vom Vertrag',
              'Nacherfüllung (Reparatur oder Ersatzlieferung)',
              'Minderung um 50 %',
              'Konventionalstrafe',
            ],
            answer: 1,
            explain: 'Die Nacherfüllung hat Vorrang. Erst wenn sie scheitert, kommen Rücktritt oder Minderung.',
          },
        },
        {
          h: 'Annahmeverzug und Zahlungsverzug',
          body: `<p><b>Annahmeverzug:</b> Der Verkäufer bietet die Leistung richtig an (am richtigen Ort, zur richtigen Zeit, in richtiger Art), der Käufer nimmt sie nicht an. Verschulden ist <b>nicht</b> nötig.</p>
<p>Rechte des Verkäufers: Ware auf Kosten des Käufers <b>einlagern</b>, auf Abnahme bestehen oder nach Androhung <b>verkaufen</b> (Selbsthilfeverkauf). Die Haftung des Verkäufers sinkt auf Vorsatz und grobe Fahrlässigkeit, das Risiko des zufälligen Untergangs geht auf den Käufer über. Mehrkosten (zweite Anfahrt des Technikers) zahlt der Käufer.</p>
<p><b>Zahlungsverzug:</b></p>
<ul><li>tritt ein durch <b>Mahnung</b> nach Fälligkeit, bei festem Zahlungstermin ohne Mahnung,</li>
<li>spätestens <b>30 Tage</b> nach Fälligkeit und Zugang der Rechnung (bei Verbrauchern nur, wenn auf der Rechnung darauf hingewiesen wurde).</li></ul>
<p>Rechte des Verkäufers: Zahlung verlangen, <b>Verzugszinsen</b> (zwischen Unternehmen <b>9 Prozentpunkte</b> über dem Basiszinssatz, mit Verbrauchern <b>5</b>), bei Unternehmen 40 € Verzugspauschale, Ersatz weiterer Schäden (Mahnkosten, Inkasso), nach Nachfrist Rücktritt (bei Eigentumsvorbehalt Ware zurückholen).</p>
<p><b>Kaufmännisches Mahnverfahren:</b> Zahlungserinnerung → 1. Mahnung → 2. Mahnung mit Fristsetzung → letzte Mahnung → gerichtliches Mahnverfahren (Mahnbescheid, Vollstreckungsbescheid).</p>`,
          check: {
            type: 'num',
            q: 'Ein Unternehmen zahlt eine Rechnung über 12.000 € an ein anderes Unternehmen 73 Tage zu spät. Der Basiszinssatz beträgt 1 %. Wie hoch sind die Verzugszinsen in Euro? (Zinstage ÷ 365)',
            answer: 240,
            tol: 0.01,
            unit: '€',
            explain: 'Zinssatz 1 % + 9 Prozentpunkte = 10 %. 12.000 € × 10 % × 73 ÷ 365 = 240 €.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 2,
      title: 'Unternehmensziele aus dem Leitbild',
      min: 34,
      goal: 'Du kannst aus einem Leitbild ökonomische, ökologische und soziale Ziele ableiten, Zielbeziehungen erkennen und die Kennzahlen Produktivität, Wirtschaftlichkeit und Rentabilität berechnen.',
      sum: [
        'Das Leitbild beschreibt, wofür ein Unternehmen steht (Vision, Mission, Werte). Daraus werden konkrete Ziele abgeleitet.',
        'Ökonomische Ziele: Umsatz, Gewinn, Marktanteil, Liquidität, Kostensenkung.',
        'Ökologische Ziele: Ressourcen schonen, Energie sparen, Abfall vermeiden, Nachhaltigkeit (Green IT).',
        'Soziale Ziele: gute Arbeitsbedingungen, sichere Arbeitsplätze, faire Bezahlung, Weiterbildung, Gesundheit.',
        'Zielbeziehungen: komplementär (fördern sich), konkurrierend (behindern sich), indifferent (neutral).',
        'Kennzahlen: Produktivität = Ausbringung ÷ Einsatz, Wirtschaftlichkeit = Ertrag ÷ Aufwand, Rentabilität = Gewinn ÷ Kapital × 100.',
      ],
      feyn: {
        q: 'Erkläre an einem Beispiel aus der IT, wie ein ökologisches und ein ökonomisches Ziel sich gegenseitig unterstützen können.',
        a: 'Wenn ein Unternehmen alte Server durch sparsame neue ersetzt und virtualisiert, sinkt der Stromverbrauch. Das ist gut für die Umwelt, also ökologisch. Gleichzeitig sinken die Stromkosten, und das ist gut für den Gewinn, also ökonomisch. Beide Ziele fördern sich: Sie sind komplementär.',
      },
      sections: [
        {
          h: 'Leitbild und Zieldimensionen',
          body: `<p>Das <b>Leitbild</b> beschreibt in wenigen Sätzen, wofür ein Unternehmen steht: <b>Vision</b> (wo wollen wir hin?), <b>Mission</b> (was tun wir für wen?) und <b>Werte</b> (wie arbeiten wir?). Aus dem Leitbild leitet die Leitung konkrete, messbare Ziele ab. Diese Ziele beeinflussen auch, wie du als Fachinformatiker Leistungen erbringst.</p>
<table class="t"><thead><tr><th>Dimension</th><th>Beispiele für Ziele</th><th>Bezug zu deiner Arbeit</th></tr></thead><tbody>
<tr><td><b>ökonomisch</b> (wirtschaftlich)</td><td>Umsatz steigern, Gewinn erhöhen, Kosten senken, Marktanteil ausbauen, Liquidität sichern</td><td>Budget einhalten, Stunden genau erfassen, Folgeaufträge gewinnen</td></tr>
<tr><td><b>ökologisch</b></td><td>Ressourcen schonen, Energie sparen, CO₂ senken, Elektroschrott vermeiden, Nachhaltigkeit</td><td>energieeffiziente Geräte (Energielabel, Siegel wie Blauer Engel), Geräte länger nutzen und reparieren, Altgeräte fachgerecht entsorgen, Fahrten durch Fernwartung sparen</td></tr>
<tr><td><b>sozial</b></td><td>gute Arbeitsbedingungen, sichere Arbeitsplätze, faire Bezahlung, Weiterbildung, Gesundheitsschutz, Vielfalt</td><td>ergonomische Arbeitsplätze einrichten, Schulungen, faire Arbeitszeiten auch in Projekten</td></tr></tbody></table>
<div class="bsp"><b>Beispiel Leitbild:</b> „Wir sind der verlässliche IT-Partner für den Mittelstand in der Region. Wir arbeiten nachhaltig und fördern unsere Mitarbeitenden.“<br>
Abgeleitete Ziele: Kundenzufriedenheit über 90 % (ökonomisch), Stromverbrauch des Rechenzentrums bis 2028 um 20 % senken (ökologisch), jede Fachkraft 5 Weiterbildungstage pro Jahr (sozial).</div>
<div class="bsp"><b>So gehst du in der Prüfung vor:</b> Im Leitbild steht: „Wir reparieren statt wegzuwerfen, bilden junge Menschen aus und wachsen aus eigener Kraft.“<br>
„reparieren statt wegzuwerfen“ → <b>ökologisch</b>. Ziel: Die Hälfte der Altgeräte wird repariert und weitergenutzt.<br>
„bilden junge Menschen aus“ → <b>sozial</b>. Ziel: jedes Jahr 3 Ausbildungsplätze.<br>
„wachsen aus eigener Kraft“ → <b>ökonomisch</b>. Ziel: 5 % mehr Umsatz pro Jahr ohne neue Kredite.</div>`,
          check: {
            type: 'match',
            q: 'Ordne das Ziel der Dimension zu.',
            pairs: [
              ['Umsatz im Bereich Managed Services um 15 % steigern', 'ökonomisch'],
              ['Alte Notebooks aufbereiten und spenden statt verschrotten', 'ökologisch'],
              ['Allen Auszubildenden einen höhenverstellbaren Schreibtisch geben', 'sozial'],
            ],
            explain:
              'Geld und Markt = ökonomisch, Umwelt und Ressourcen = ökologisch, Menschen und Arbeitsbedingungen = sozial.',
          },
        },
        {
          h: 'Zielbeziehungen',
          body: `<table class="t"><thead><tr><th>Beziehung</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>komplementär</b> (Zielharmonie)</td><td>Das Erreichen eines Ziels fördert das andere</td><td>Stromsparende Server: weniger CO₂ <b>und</b> weniger Kosten</td></tr>
<tr><td><b>konkurrierend</b> (Zielkonflikt)</td><td>Das Erreichen eines Ziels behindert das andere</td><td>Mehr Weiterbildung (sozial) kostet Geld und senkt kurzfristig den Gewinn (ökonomisch). Billigste Hardware (ökonomisch) gegen langlebige, reparierbare Hardware (ökologisch).</td></tr>
<tr><td><b>indifferent</b> (Zielneutralität)</td><td>Die Ziele beeinflussen sich nicht</td><td>Neues Logo und Senkung der Druckkosten</td></tr></tbody></table>
<p>Bei Zielkonflikten muss die Leitung <b>Prioritäten</b> setzen. Das Leitbild hilft dabei.</p>`,
          check: {
            type: 'mc',
            q: 'Ein Unternehmen will die Kosten senken und kauft deshalb die billigsten Monitore, die schnell kaputtgehen. Gleichzeitig will es Elektroschrott vermeiden. Welche Zielbeziehung liegt vor?',
            options: ['komplementär', 'konkurrierend', 'indifferent', 'identisch'],
            answer: 1,
            explain: 'Das Kostenziel behindert hier das ökologische Ziel: Zielkonflikt.',
          },
        },
        {
          h: 'Ökonomische Kennzahlen',
          body: `<p>Ob ökonomische Ziele erreicht werden, misst man mit Kennzahlen:</p>
<div class="formel">Produktivität = Ausbringungsmenge ÷ Einsatzmenge</div>
<p>Mengenverhältnis, zum Beispiel 120 installierte PCs ÷ 40 Arbeitsstunden = 3 PCs pro Stunde.</p>
<div class="formel">Wirtschaftlichkeit = Ertrag ÷ Aufwand</div>
<p>Wertverhältnis. Über 1 heißt: wirtschaftlich (mehr eingenommen als ausgegeben). Beispiel: 250.000 € ÷ 200.000 € = 1,25.</p>
<div class="formel">Rentabilität (Eigenkapitalrentabilität) = Gewinn ÷ Eigenkapital × 100 %</div>
<p>Wie gut verzinst sich das eingesetzte Kapital? Beispiel: 30.000 € Gewinn ÷ 200.000 € Eigenkapital × 100 % = 15 %.</p>
<p>Weitere: <b>Umsatzrentabilität</b> = Gewinn ÷ Umsatz × 100 %.</p>`,
          check: {
            type: 'num',
            q: 'Ein IT-Dienstleister hat im Jahr Erträge von 540.000 € und Aufwendungen von 450.000 €. Wie hoch ist die Wirtschaftlichkeit?',
            answer: 1.2,
            tol: 0.001,
            unit: '',
            explain: 'Wirtschaftlichkeit = Ertrag ÷ Aufwand = 540.000 € ÷ 450.000 € = 1,2.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 3,
      title: 'Umsetzungsvarianten: vor Ort, Remote, Ticketsystem, Kundenvorgaben',
      min: 40,
      goal: 'Du kannst entscheiden, ob eine Leistung vor Ort oder per Fernwartung erbracht wird, den Ablauf in einem Ticketsystem erklären und Kundenvorgaben zu Termin, Erfüllungsort, Technik und Budget berücksichtigen.',
      sum: [
        'Vor Ort: nötig bei Hardware, Verkabelung, Einweisung am Gerät. Persönlicher Kontakt, aber Fahrtzeit und Kosten.',
        'Remote (Fernwartung): schnell, günstig, umweltfreundlich. Braucht Netzverbindung, Zustimmung des Nutzers, sichere Software, Protokollierung und eine Datenschutzvereinbarung.',
        'Ticketsystem: jede Anfrage bekommt eine Nummer, wird kategorisiert, priorisiert, zugewiesen, bearbeitet, dokumentiert und geschlossen.',
        'Priorität = Auswirkung × Dringlichkeit. Support-Stufen: 1st, 2nd, 3rd Level.',
        'Kundenvorgaben: Termin und Erfüllungsort, technische Voraussetzungen (Betriebssystem, Hersteller, vorhandene Systeme) und das Budget.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, warum seine Störung zuerst ein Ticket bekommt, bevor jemand vorbeikommt.',
        a: 'Mit dem Ticket geht Ihre Meldung nicht verloren. Wir sehen, wie dringend es ist und wer sich am besten auskennt. Oft können wir das Problem sofort per Fernwartung lösen, dann muss niemand fahren und Sie sind schneller wieder arbeitsfähig. Alles, was wir tun, wird im Ticket dokumentiert, und Sie sehen jederzeit den Stand.',
      },
      sections: [
        {
          h: 'Leistungserbringung vor Ort oder Remote',
          body: `<table class="t"><thead><tr><th></th><th>vor Ort</th><th>Remote (Fernwartung)</th></tr></thead><tbody>
<tr><td>geeignet für</td><td>Hardware tauschen, Verkabelung, Aufbau neuer Arbeitsplätze, Einweisung am Gerät, Netzwerk ausgefallen</td><td>Softwarefehler, Konfiguration, Updates, Benutzerfragen, Kontoentsperrung, Überwachung</td></tr>
<tr><td>Vorteile</td><td>persönlicher Kontakt, alles sehen und anfassen, auch ohne Netzwerk möglich</td><td>sehr schnell, keine Fahrtkosten und -zeit, weniger CO₂, auch außerhalb der Arbeitszeit</td></tr>
<tr><td>Nachteile</td><td>Anfahrt kostet Zeit und Geld, Termin nötig</td><td>braucht funktionierende Verbindung, keine Hardware-Arbeiten, Sicherheits- und Datenschutzrisiken</td></tr></tbody></table>
<p><b>Sichere Fernwartung:</b></p>
<ul><li><b>Zustimmung</b> des Nutzers für jede Sitzung (er sieht, was passiert, und kann abbrechen),</li>
<li>verschlüsselte Verbindung, sichere und aktuelle Software, Zwei-Faktor-Anmeldung des Technikers,</li>
<li><b>Protokollierung</b> der Sitzungen,</li>
<li>Kann der Techniker personenbezogene Daten sehen, braucht es einen <b>Auftragsverarbeitungsvertrag (AVV)</b> nach Art. 28 DSGVO,</li>
<li>Bildschirm mit vertraulichen Inhalten vorher schließen lassen.</li></ul>`,
          check: {
            type: 'mc',
            q: 'Bei einem Kunden ist das Netzteil eines PCs defekt. Wie wird die Leistung erbracht?',
            options: [
              'Per Fernwartung',
              'Vor Ort, weil Hardware getauscht werden muss',
              'Per E-Mail-Anleitung an den Kunden',
              'Über das Ticketsystem allein',
            ],
            answer: 1,
            explain:
              'Hardware-Tausch geht nur vor Ort (oder per Einsendung). Ein defekter PC ist auch per Fernwartung nicht erreichbar.',
          },
        },
        {
          h: 'Das Ticketsystem',
          body: `<p>Ein <b>Ticketsystem</b> (Helpdesk-Software) erfasst jede Anfrage als <b>Ticket</b> mit eindeutiger Nummer. So geht nichts verloren und alles ist dokumentiert.</p>
<ol><li><b>Erfassen:</b> per Telefon, E-Mail, Portal. Wer, was, wann, welches Gerät?</li>
<li><b>Kategorisieren:</b> Störung (Incident, etwas funktioniert nicht) oder Serviceanfrage (Service Request, zum Beispiel neues Konto, neue Software).</li>
<li><b>Priorisieren:</b> Priorität ergibt sich aus <b>Auswirkung</b> (wie viele betroffen?) und <b>Dringlichkeit</b> (wie schnell nötig?).</li>
<li><b>Zuweisen</b> an die richtige Stelle (1st, 2nd, 3rd Level).</li>
<li><b>Bearbeiten und dokumentieren:</b> jeder Schritt mit Zeit (Grundlage für Abrechnung und Nachkalkulation).</li>
<li><b>Lösen und mit dem Kunden bestätigen</b>, dann <b>schließen</b>.</li></ol>
<table class="t"><thead><tr><th>Stufe</th><th>Wer</th><th>Aufgabe</th></tr></thead><tbody>
<tr><td>1st Level</td><td>Service Desk (Single Point of Contact)</td><td>annehmen, einfache Probleme sofort lösen (Passwort, bekannte Fehler)</td></tr>
<tr><td>2nd Level</td><td>Fachspezialisten</td><td>schwierige Fälle, Vor-Ort-Einsätze</td></tr>
<tr><td>3rd Level</td><td>Hersteller, Entwickler</td><td>Fehler im Produkt, Programmänderung</td></tr></tbody></table>
<p>Vorteile: Nachvollziehbarkeit, Messung der SLA-Zeiten, Wissensdatenbank aus gelösten Tickets, faire Verteilung der Arbeit, Grundlage für Berichte. Tickets mit Kundendaten sind personenbezogen: Zugriffsrechte und Löschfristen beachten.</p>
<p><b>Prioritätsmatrix:</b> So wird aus Auswirkung und Dringlichkeit eine Priorität.</p>
<table class="t"><thead><tr><th>Auswirkung ↓ / Dringlichkeit →</th><th>hoch</th><th>mittel</th><th>niedrig</th></tr></thead><tbody>
<tr><td><b>ganze Firma</b></td><td>P1</td><td>P2</td><td>P3</td></tr>
<tr><td><b>eine Abteilung</b></td><td>P2</td><td>P3</td><td>P4</td></tr>
<tr><td><b>eine Person</b></td><td>P3</td><td>P4</td><td>P4</td></tr></tbody></table>
<p>(Beispiel, jede Firma legt ihre Matrix selbst fest.)</p>
<div class="bsp"><b>Beispiele:</b> Internet in der ganzen Firma weg, niemand kann arbeiten: <b>P1</b>. Drucker im Vertrieb defekt, ein anderer ist nutzbar: Abteilung und mittel, also <b>P3</b>. Eine Person wünscht eine zweite Maus: <b>P4</b>.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Bearbeitung eines Tickets in die richtige Reihenfolge.',
            items: [
              'Erfassen',
              'Kategorisieren',
              'Priorisieren',
              'Zuweisen',
              'Bearbeiten und dokumentieren',
              'Lösung bestätigen und schließen',
            ],
            explain:
              'Erst erfassen und einordnen, dann priorisieren und zuweisen, dann bearbeiten und mit dem Kunden abschließen.',
          },
        },
        {
          h: 'Kundenvorgaben bei der Leistungserbringung',
          body: `<p>Vor dem Start klärst du die <b>Vorgaben des Kunden</b> und hältst sie fest (Auftrag, Pflichtenheft, Ticket):</p>
<table class="t"><thead><tr><th>Vorgabe</th><th>Was du klärst</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Termin</b></td><td>wann geliefert, installiert, abgenommen wird, ob es Zeitfenster gibt (außerhalb der Arbeitszeit, Wochenende)</td><td>Umstellung nur Samstag 8–14 Uhr, damit der Betrieb nicht steht</td></tr>
<tr><td><b>Erfüllungsort</b></td><td>wo die Leistung erbracht wird (gesetzlich beim Schuldner, oft vertraglich der Kundenstandort), Zugang, Ansprechpartner vor Ort, Parkplatz, Aufzug</td><td>Filiale Hamburg, 3. OG, Zugang nur mit Besucherausweis</td></tr>
<tr><td><b>technische Voraussetzungen</b></td><td>Betriebssystem und Version, Hersteller-Vorgaben (Rahmenvertrag mit einem Hersteller), vorhandene Systeme und Schnittstellen, Netzwerk, Stromversorgung, Domäne</td><td>Nur Windows 11 Enterprise, nur Geräte von Hersteller X wegen einheitlicher Wartung, Anbindung an vorhandenes Active Directory</td></tr>
<tr><td><b>Budget</b></td><td>wie viel Geld zur Verfügung steht, was passiert bei Mehrkosten</td><td>höchstens 25.000 € netto. Mehraufwand nur nach schriftlicher Freigabe (Nachtragsangebot)</td></tr></tbody></table>
<div class="tipp"><b>Merke:</b> Weichst du von einer Vorgabe ab (anderer Termin, teurere Komponente), stimme das <b>vorher</b> mit dem Kunden ab und dokumentiere es. Sonst drohen Streit bei der Abnahme und unbezahlte Mehrkosten.</div>`,
          check: {
            type: 'mc',
            q: 'Während der Installation stellst du fest, dass zusätzlich ein Switch für 900 € nötig ist. Das Budget ist ausgeschöpft. Wie gehst du vor?',
            options: [
              'Switch einbauen und auf die Rechnung setzen',
              'Den Kunden informieren, ein Nachtragsangebot machen und seine schriftliche Freigabe abwarten',
              'Die Installation abbrechen und nichts sagen',
              'Einen gebrauchten Switch aus dem Lager nehmen, ohne zu fragen',
            ],
            answer: 1,
            explain:
              'Mehrkosten über dem Budget brauchen die vorherige Zustimmung des Kunden. So gibt es bei der Abnahme keinen Streit.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 4,
      title: 'Aufbauorganisation und Vollmachten',
      min: 36,
      goal: 'Du kannst Einlinien-, Mehrlinien-, Stablinien- und Matrixorganisation unterscheiden, ihre Vor- und Nachteile nennen und erklären, was du mit welcher Vollmacht entscheiden darfst.',
      sum: [
        'Die Aufbauorganisation legt fest, wer wem unterstellt ist und wer was entscheiden darf. Darstellung im Organigramm.',
        'Einliniensystem: jede Stelle hat genau einen Vorgesetzten. Klar, aber lange Dienstwege.',
        'Mehrliniensystem: mehrere fachliche Vorgesetzte. Kurze Wege, Fachwissen, aber Konflikte möglich.',
        'Stabliniensystem: Einlinie plus beratende Stabsstellen ohne Weisungsrecht (zum Beispiel Datenschutzbeauftragter).',
        'Matrixorganisation: zwei Dimensionen, zum Beispiel Funktion und Projekt. Flexibel, aber Kompetenzkonflikte.',
        'Vollmachten: Prokura (ppa.), Handlungsvollmacht (i. V.) als allgemeine, Art- oder Einzelvollmacht. Ohne Vollmacht: i. A.',
      ],
      feyn: {
        q: 'Du arbeitest in einer Matrixorganisation. Dein Abteilungsleiter und deine Projektleiterin geben dir gleichzeitig dringende Aufgaben. Erkläre, warum das passiert und was du tust.',
        a: 'In der Matrix habe ich zwei Vorgesetzte: den Abteilungsleiter für das Fachliche und die Projektleiterin für das Projekt. Wenn beide gleichzeitig etwas wollen, entsteht ein Konflikt. Ich entscheide das nicht allein, sondern sage beiden Bescheid, damit sie die Priorität miteinander klären. Das Ergebnis lasse ich mir bestätigen.',
      },
      sections: [
        {
          h: 'Organisationsformen',
          body: `<p>Die <b>Aufbauorganisation</b> legt Stellen, Abteilungen, Weisungswege und Zuständigkeiten fest. Man stellt sie im <b>Organigramm</b> dar. (Die <b>Ablauforganisation</b> dagegen regelt, in welcher Reihenfolge Arbeiten erledigt werden.)</p>
<svg class="uml org" viewBox="0 0 420 170" role="img" aria-label="Einliniensystem: Geschäftsführung oben, darunter Vertrieb, IT und Verwaltung, unter IT zwei Stellen Support und Netzwerk"><g fill="none" stroke="currentColor" stroke-width="1.5"><rect x="150" y="8" width="120" height="30" rx="4"/><rect x="20" y="70" width="110" height="30" rx="4"/><rect x="155" y="70" width="110" height="30" rx="4"/><rect x="290" y="70" width="110" height="30" rx="4"/><rect x="120" y="132" width="85" height="30" rx="4"/><rect x="215" y="132" width="85" height="30" rx="4"/><path d="M210 38v16M75 54h270M75 54v16M210 54v16M345 54v16M210 100v16M162 116h96M162 116v16M258 116v16"/></g><g fill="currentColor" font-size="12" text-anchor="middle" font-family="inherit"><text x="210" y="28">Geschäftsführung</text><text x="75" y="90">Vertrieb</text><text x="210" y="90">IT</text><text x="345" y="90">Verwaltung</text><text x="162" y="152">Support</text><text x="258" y="152">Netzwerk</text></g></svg>
<table class="t"><thead><tr><th>Form</th><th>Prinzip</th><th>Vorteile</th><th>Nachteile</th></tr></thead><tbody>
<tr><td><b>Einliniensystem</b></td><td>jede Stelle hat <b>genau einen</b> Vorgesetzten (Einheit der Leitung)</td><td>klare Zuständigkeit, eindeutige Weisungen, einfache Kontrolle</td><td>lange Dienstwege, Überlastung der oberen Ebenen, langsam, wenig Spezialwissen</td></tr>
<tr><td><b>Mehrliniensystem</b></td><td>eine Stelle hat <b>mehrere</b> fachlich zuständige Vorgesetzte</td><td>kurze Wege, Spezialisten entscheiden, schnelle Entscheidungen</td><td>widersprüchliche Weisungen, unklare Verantwortung, Konflikte</td></tr>
<tr><td><b>Stabliniensystem</b></td><td>Einliniensystem plus <b>Stabsstellen</b>, die beraten, aber <b>keine Weisungsbefugnis</b> haben</td><td>Fachwissen für die Leitung, Einheit der Leitung bleibt</td><td>Stab hat Wissen, aber keine Macht, Konflikte zwischen Stab und Linie</td></tr>
<tr><td><b>Matrixorganisation</b></td><td>zwei Dimensionen kreuzen sich, zum Beispiel <b>Funktion</b> (Abteilung) und <b>Projekt</b> oder Produkt</td><td>flexibel, gute Nutzung der Spezialisten, Projekte und Fachwissen zusammen</td><td>Kompetenzkonflikte zwischen den zwei Vorgesetzten, viel Abstimmung</td></tr></tbody></table>
<p><b>So sieht eine Matrix aus:</b> Jede Person gehört zu einer Abteilung (Spalte) und zu einem Projekt (Zeile).</p>
<table class="t"><thead><tr><th></th><th>Abteilung Netzwerk</th><th>Abteilung Entwicklung</th></tr></thead><tbody>
<tr><td><b>Projekt Onlineshop</b></td><td>Frau Arslan</td><td>Herr Krüger</td></tr>
<tr><td><b>Projekt Standort Kiel</b></td><td>Herr Novak</td><td>Frau Lindner</td></tr></tbody></table>
<p>Frau Arslan hat also zwei Vorgesetzte: die Leitung Netzwerk und die Projektleitung Onlineshop.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Beschreibung der Organisationsform zu.',
            pairs: [
              ['Jede Mitarbeiterin bekommt nur von einer Person Weisungen', 'Einliniensystem'],
              ['Der Datenschutzbeauftragte berät die Geschäftsführung, darf aber nichts anweisen', 'Stabliniensystem'],
              [
                'Ein Netzwerktechniker untersteht der Abteilung IT und gleichzeitig einer Projektleitung',
                'Matrixorganisation',
              ],
              [
                'Ein Mitarbeiter erhält Weisungen vom Einkaufsleiter und vom Technikleiter je nach Fachgebiet',
                'Mehrliniensystem',
              ],
            ],
            explain:
              'Ein Vorgesetzter = Einlinie, Beratung ohne Weisung = Stab, Funktion × Projekt = Matrix, mehrere fachliche Vorgesetzte = Mehrlinie.',
          },
        },
        {
          h: 'Handlungs- und Entscheidungsspielräume, Vollmachten',
          body: `<p>Wer was entscheiden darf, steht in der <b>Stellenbeschreibung</b> und in den <b>Vollmachten</b>. Für dich heißt das: Bei Entscheidungen außerhalb deines Spielraums (zum Beispiel Mehrkosten über einer Grenze, Zusagen an Kunden) musst du die zuständige Person fragen.</p>
<table class="t"><thead><tr><th>Vollmacht</th><th>Umfang</th><th>Zeichnung</th></tr></thead><tbody>
<tr><td><b>Prokura</b> (§§ 48 ff. HGB)</td><td>fast alle Geschäfte eines Handelsgewerbes. Nur vom Inhaber erteilt, im Handelsregister eingetragen. <b>Nicht erlaubt:</b> Grundstücke verkaufen oder belasten (ohne besondere Befugnis), Bilanz unterschreiben, Prokura erteilen, Insolvenz anmelden, Geschäft verkaufen</td><td><b>ppa.</b> (per procura)</td></tr>
<tr><td><b>allgemeine Handlungsvollmacht</b> (§ 54 HGB)</td><td>alle <b>gewöhnlichen</b> Geschäfte dieses Betriebs (zum Beispiel Abteilungsleiter)</td><td><b>i. V.</b> (in Vollmacht)</td></tr>
<tr><td><b>Artvollmacht</b></td><td>eine bestimmte <b>Art</b> von Geschäften, immer wieder (zum Beispiel Einkäufer bis 5.000 €, Kassierer)</td><td>i. V.</td></tr>
<tr><td><b>Einzelvollmacht</b></td><td>ein <b>einzelnes</b> Geschäft (zum Beispiel diesen einen Vertrag unterschreiben)</td><td>i. V.</td></tr>
<tr><td>ohne Vollmacht, im Auftrag</td><td>übermittelt nur, entscheidet nichts</td><td><b>i. A.</b> (im Auftrag)</td></tr></tbody></table>
<p>Handlungsvollmacht kann jeder Kaufmann oder Prokurist erteilen, auch mündlich. Sie wird nicht ins Handelsregister eingetragen.</p>
<div class="bsp"><b>Wer darf unterschreiben?</b><br>
Kaufvertrag für neue Server über 80.000 €: die Prokuristin mit <b>ppa.</b><br>
Übliche Bestellung von 20 Monitoren: der Abteilungsleiter mit allgemeiner Handlungsvollmacht, <b>i. V.</b><br>
Brief mit einem Liefertermin, den die Chefin entschieden hat: die Auszubildende, <b>i. A.</b></div>`,
          check: {
            type: 'mc',
            q: 'Was darf eine Prokuristin ohne besondere Befugnis NICHT?',
            options: [
              'Einen Kaufvertrag über neue Server abschließen',
              'Mitarbeitende einstellen',
              'Ein Grundstück des Unternehmens verkaufen',
              'Einen Kredit aufnehmen',
            ],
            answer: 2,
            explain:
              'Für Verkauf und Belastung von Grundstücken braucht der Prokurist eine besondere Befugnis (§ 49 Abs. 2 HGB).',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 8
    {
      id: 'l8',
      tk: 5,
      title: 'Veränderungsprozesse begleiten und unterstützen',
      min: 44,
      goal: 'Du kannst eine Veränderung (zum Beispiel ein neues System) motivierend einführen, die Schritte darstellen, Mitarbeitende einbeziehen und qualifizieren, typische Rollen erkennen und Ursachen von Widerstand behandeln.',
      sum: [
        'Veränderung erzeugt Unsicherheit. Deshalb motivierend einführen: Chancen und Nutzen betonen, ehrlich informieren, früh beteiligen.',
        'Veränderungsschritte darstellen: Ausgangslage, Ziel, Zeitplan mit Meilensteinen, Verantwortliche. Phasen nach Lewin: Auftauen, Verändern, Stabilisieren.',
        'Einbeziehung: Mitarbeitende qualifizieren, zum Beispiel mit Blended Learning (Präsenz plus E-Learning) und Multiplikatoren (Key User schulen Kollegen).',
        'Rollen: Promotoren treiben voran, Bremser verzögern, Skeptiker zweifeln und fragen kritisch, Widerständler lehnen offen oder verdeckt ab.',
        'Ursachen von Widerstand: Angst vor Kompetenzverlust, Wissenslücken, persönliche Historie (schlechte Erfahrungen), Angst um Arbeitsplatz oder Status, Gewohnheit.',
      ],
      feyn: {
        q: 'Eine erfahrene Kollegin wehrt sich gegen das neue Ticketsystem: „Mit meinen Excel-Listen klappt es seit 15 Jahren.“ Erkläre, woher der Widerstand kommen kann und wie du reagierst.',
        a: 'Sie ist Expertin für ihr altes System. Mit dem neuen ist sie erst einmal Anfängerin. Sie hat also Angst, ihren Expertenstatus zu verlieren, und vielleicht auch Wissenslücken. Vielleicht hat sie früher schon eine misslungene Umstellung erlebt. Ich nehme ihre Bedenken ernst, zeige ihr den konkreten Nutzen für ihre Arbeit, biete eine Schulung in ihrem Tempo an und frage sie, ob sie ihr Wissen einbringt, zum Beispiel bei den Kategorien. Wenn sie mitgestalten kann, wird sie vielleicht sogar zur Promotorin.',
      },
      sections: [
        {
          h: 'Motiviert einführen und die Schritte zeigen',
          body: `<p>Neue Software, neue Geräte oder neue Abläufe ändern die tägliche Arbeit. Menschen reagieren darauf oft mit Unsicherheit. Eine IT-Lösung ist erst erfolgreich, wenn die Menschen sie auch nutzen.</p>
<p><b>Mit Motivation einführen und die Chancen zeigen:</b></p>
<ul><li>den <b>Nutzen</b> für die Betroffenen zeigen, nicht nur für die Firma („Sie müssen Kundendaten nicht mehr doppelt eintippen.“),</li>
<li><b>früh und ehrlich</b> informieren, auch über Nachteile und offene Fragen,</li>
<li>selbst positiv und überzeugt auftreten, Fragen und Kritik ernst nehmen,</li>
<li><b>Quick Wins</b>: schnelle sichtbare Erfolge zeigen.</li></ul>
<p><b>Veränderungsschritte erkennen und verständlich darstellen:</b> Was ändert sich für wen und wann? Gut ist ein einfacher Plan mit Ausgangslage, Ziel, Schritten, Terminen und Ansprechpartnern, zum Beispiel als Zeitstrahl oder Gantt-Diagramm.</p>
<table class="t"><thead><tr><th>Phase nach Kurt Lewin</th><th>Was passiert</th><th>Beispiel neues Ticketsystem</th></tr></thead><tbody>
<tr><td>1. <b>Auftauen</b> (Unfreeze)</td><td>Notwendigkeit erklären, Betroffene beteiligen</td><td>zeigen, wie viele E-Mails verloren gehen, Team fragt nach Wünschen</td></tr>
<tr><td>2. <b>Verändern</b> (Change/Move)</td><td>Neues einführen, schulen, unterstützen</td><td>Pilotgruppe, Schulungen, Hilfe vor Ort</td></tr>
<tr><td>3. <b>Stabilisieren</b> (Refreeze)</td><td>Neues festigen, alte Wege abschalten, Erfolge zeigen</td><td>E-Mail-Postfach schließen, Kennzahlen zeigen, Feedback einbauen</td></tr></tbody></table>
<p>Die <b>Veränderungskurve</b> zeigt, wie Menschen emotional reagieren: Schock, Ablehnung, rationale Einsicht, emotionale Akzeptanz, Ausprobieren, Erkenntnis, Integration. Unterwegs sinkt die Leistung vorübergehend, der Tiefpunkt liegt etwa bei rationaler Einsicht und emotionaler Akzeptanz. Das ist normal, und gerade dann braucht es Unterstützung.</p>`,
          check: {
            type: 'order',
            q: 'Bringe die Phasen der Veränderung nach Kurt Lewin in die richtige Reihenfolge.',
            items: ['Auftauen (Unfreeze)', 'Verändern (Change)', 'Stabilisieren (Refreeze)'],
            explain: 'Erst Bereitschaft schaffen, dann verändern, dann das Neue festigen.',
          },
        },
        {
          h: 'Mitarbeitende einbeziehen und qualifizieren',
          body: `<p>Wer beteiligt wird, trägt die Veränderung eher mit. Möglichkeiten: Wünsche abfragen, Pilotgruppen, Key User, regelmäßige Infos, Feedback ernst nehmen.</p>
<p><b>Mitarbeiterqualifizierung:</b></p>
<table class="t"><thead><tr><th>Methode</th><th>Beschreibung</th><th>Vorteil</th></tr></thead><tbody>
<tr><td><b>Blended Learning</b></td><td>Mischung aus <b>Präsenzschulung</b> und <b>E-Learning</b> (Videos, Online-Kurse, Übungen in eigenem Tempo)</td><td>flexibel, jeder lernt im eigenen Tempo, Fragen trotzdem persönlich klärbar, günstiger bei vielen Teilnehmenden</td></tr>
<tr><td><b>Multiplikatoren</b> (Key User)</td><td>einige Mitarbeitende werden zuerst und tief geschult und geben ihr Wissen an ihre Kollegen weiter</td><td>Hilfe direkt im Team, Kollegen fragen leichter einen Kollegen, Wissen bleibt im Haus</td></tr>
<tr><td>Einweisung am Arbeitsplatz</td><td>direkt am echten System</td><td>praxisnah</td></tr>
<tr><td>Handbuch, Kurzanleitung, FAQ</td><td>zum Nachschlagen</td><td>jederzeit verfügbar</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Ein Unternehmen schult fünf Mitarbeitende besonders intensiv im neuen CRM-System. Diese helfen danach ihren Kollegen in den Abteilungen. Wie nennt man diese fünf?',
            options: ['Widerständler', 'Multiplikatoren (Key User)', 'Bremser', 'Stabsstellen'],
            answer: 1,
            explain: 'Multiplikatoren geben ihr Wissen weiter und vervielfachen so die Schulung.',
          },
        },
        {
          h: 'Rollen und Ursachen von Widerstand',
          body: `<p>In jeder Veränderung zeigen Menschen unterschiedliche Haltungen. Du solltest sie <b>erkennen</b> und passend reagieren:</p>
<table class="t"><thead><tr><th>Rolle</th><th>Verhalten</th><th>Umgang</th></tr></thead><tbody>
<tr><td><b>Promotoren</b></td><td>befürworten die Veränderung und treiben sie aktiv voran</td><td>als Multiplikatoren und Vorbilder einsetzen, sichtbar machen</td></tr>
<tr><td><b>Skeptiker</b></td><td>zweifeln, stellen kritische Fragen, wollen überzeugt werden, sind aber offen für Argumente</td><td>Fragen ernst nehmen, Fakten und Nutzen zeigen, ihre Kritik zur Verbesserung nutzen</td></tr>
<tr><td><b>Bremser</b></td><td>stimmen nach außen zu, verzögern aber im Hintergrund, machen „Dienst nach Vorschrift“</td><td>Gründe im Einzelgespräch herausfinden, klare Aufgaben und Termine</td></tr>
<tr><td><b>Widerständler</b> (offene Gegner)</td><td>lehnen die Veränderung offen und aktiv ab</td><td>Ursachen klären, einbeziehen, wenn nötig klare Grenzen durch die Führung</td></tr></tbody></table>
<p>Oft gibt es auch viele <b>Unentschlossene</b> (Mitläufer), die abwarten, wohin es geht. Sie gewinnt man über die Promotoren.</p>
<p><b>Ursachen von Widerständen gegen Veränderungen</b> und was hilft:</p>
<table class="t"><thead><tr><th>Ursache</th><th>Beispiel</th><th>Hilfe</th></tr></thead><tbody>
<tr><td><b>Angst vor Kompetenzverlust</b></td><td>„Im alten System war ich die Expertin, im neuen bin ich Anfängerin.“</td><td>früh schulen, Erfahrung wertschätzen, als Key User einbinden</td></tr>
<tr><td><b>Wissenslücken</b></td><td>versteht nicht, warum und wie es geändert wird</td><td>verständlich informieren, schulen, Fragen zulassen</td></tr>
<tr><td><b>persönliche Historie</b></td><td>hat schon misslungene Umstellungen erlebt („Das hat beim letzten Mal auch nicht geklappt.“)</td><td>Unterschiede zum letzten Mal zeigen, Pilotphase, Erfolge sichtbar machen</td></tr>
<tr><td>Angst um Arbeitsplatz oder Status</td><td>„Automatisierung ersetzt mich.“</td><td>ehrlich über Folgen sprechen, neue Aufgaben aufzeigen</td></tr>
<tr><td>Gewohnheit, Mehrarbeit</td><td>„Das haben wir immer so gemacht.“</td><td>Nutzen zeigen, Übergangszeit und Unterstützung</td></tr></tbody></table>
<div class="bsp"><b>So kann ein Gespräch laufen:</b><br>
Kollege: „Das neue Programm brauche ich nicht. Meine Liste funktioniert.“<br>
Du: „Ihre Liste ist wirklich gut gepflegt. Was stört Sie am neuen Programm am meisten?“<br>
Kollege: „Beim letzten Mal waren danach alle Daten weg.“<br>
Du: „Das verstehe ich. Diesmal testen wir zuerst mit einer Kopie, und Ihre Liste bleibt vier Wochen parallel. Mögen Sie beim Test prüfen, ob alles stimmt?“<br>
<b>Was hier gut ist:</b> Wertschätzung, offene Frage, Ursache gefunden (persönliche Historie), konkrete Lösung, Beteiligung.</div>`,
          check: {
            type: 'match',
            q: 'Ordne das Verhalten der Rolle zu.',
            pairs: [
              ['Stellt viele kritische Fragen, ist aber offen für gute Argumente', 'Skeptiker'],
              ['Sagt im Meeting ja, erledigt aber die Umstellung immer wieder nicht', 'Bremser'],
              ['Begeistert die Kollegen und hilft beim Testen', 'Promotor'],
              ['Erklärt laut, dass er das neue System auf keinen Fall nutzen wird', 'Widerständler'],
            ],
            explain:
              'Promotor treibt, Skeptiker zweifelt offen, Bremser verzögert verdeckt, Widerständler lehnt offen ab.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 9
    {
      id: 'l9',
      tk: 6,
      title: 'Leistungsübergabe, Einweisung, Abnahmeprotokoll und Mängelarten',
      min: 40,
      goal: 'Du kannst eine Einweisung planen, eine Leistung mit Abnahmeprotokoll übergeben und Mängel nach Art und Erkennbarkeit einordnen.',
      sum: [
        'Einweisung planen: Zielgruppe, Ziele, Inhalte, Ort und Zeit, Methode und Medien, Unterlagen, Erfolgskontrolle.',
        'Übergabe: Leistung vorführen, Dokumentation übergeben (Zugangsdaten sicher getrennt), Einweisung, Abnahme mit Protokoll.',
        'Abnahmeprotokoll: Projekt/Auftrag, Beteiligte, Datum und Ort, abgenommene Leistungen, Prüfungen und Ergebnisse, festgestellte Mängel mit Fristen, Vorbehalte, Ergebnis (abgenommen ja/nein), Unterschriften.',
        'Mängelarten: Schlechtleistung (Qualität stimmt nicht), Falschlieferung (andere Ware), Minderlieferung (zu wenig). Dazu Montagefehler und fehlerhafte Anleitung.',
        'Nach Erkennbarkeit: offener, versteckter und arglistig verschwiegener Mangel.',
        'Mit der Abnahme wird die Vergütung fällig, die Gewährleistungsfrist beginnt und die Beweislast für Mängel geht auf den Kunden über.',
      ],
      feyn: {
        q: 'Erkläre, warum ein Kunde die Abnahme nicht verweigern darf, nur weil ein Druckerkabel um 20 Zentimeter zu kurz ist.',
        a: 'Die Abnahme darf nur bei wesentlichen Mängeln verweigert werden. Ein zu kurzes Kabel stört den Betrieb kaum und ist schnell behoben. Es ist ein unwesentlicher Mangel. Der Kunde nimmt also ab, aber der Mangel wird im Abnahmeprotokoll mit einer Frist zur Behebung festgehalten. So behält er seine Rechte, und wir bekommen trotzdem unser Geld.',
      },
      sections: [
        {
          h: 'Einweisung planen und Leistung übergeben',
          body: `<p>Die Leistung ist erst fertig, wenn der Kunde sie <b>nutzen kann</b>. Dazu gehören eine Einweisung und die Übergabe der Dokumentation.</p>
<table class="t"><thead><tr><th>Planungsfrage</th><th>Beispiel: neue Telefonanlage im Büro</th></tr></thead><tbody>
<tr><td><b>Wer?</b> Zielgruppe und Vorwissen</td><td>12 Büro-Mitarbeitende (Anwender) und 1 Admin</td></tr>
<tr><td><b>Was?</b> Ziele und Inhalte</td><td>Anwender: telefonieren, weiterleiten, Mailbox. Admin: Nutzer anlegen, Rufgruppen</td></tr>
<tr><td><b>Wann und wo?</b></td><td>Dienstag 9–10 Uhr Anwender im Besprechungsraum, 10–12 Uhr Admin am System</td></tr>
<tr><td><b>Wie?</b> Methode und Medien</td><td>kurze Vorführung, dann selbst ausprobieren, Beamer, echtes Gerät</td></tr>
<tr><td><b>Unterlagen</b></td><td>Kurzanleitung auf einer Seite, Admin-Handbuch, Dokumentation der Konfiguration</td></tr>
<tr><td><b>Erfolgskontrolle</b></td><td>jeder führt einmal eine Weiterleitung vor, Teilnehmerliste unterschreiben lassen</td></tr></tbody></table>
<p><b>Übergabe der Dokumentation:</b> Netzplan, Konfiguration, Seriennummern, Lizenzen, Garantieunterlagen, Bedienungsanleitung. <b>Zugangsdaten</b> (Admin-Passwörter) getrennt und sicher übergeben, nie im Klartext per E-Mail, und den Kunden bitten, sie zu ändern.</p>`,
          check: {
            type: 'multi',
            q: 'Was gehört zur Planung einer Einweisung? (mehrere Antworten)',
            options: [
              'Zielgruppe und ihr Vorwissen',
              'Inhalte und Lernziele',
              'Methode, Medien und Unterlagen',
              'Die Privatadressen der Teilnehmenden',
            ],
            answer: [0, 1, 2],
            explain: 'Wer, was, wann, wo, wie und womit. Private Adressen braucht man dafür nicht (Datenminimierung).',
          },
        },
        {
          h: 'Abnahme und Abnahmeprotokoll',
          body: `<p>Bei einem Werkvertrag erklärt der Kunde mit der <b>Abnahme</b>, dass die Leistung im Wesentlichen vertragsgemäß ist. Folgen der Abnahme:</p>
<ul><li>Die <b>Vergütung</b> wird fällig.</li>
<li>Die <b>Gewährleistungsfrist</b> beginnt.</li>
<li>Die <b>Gefahr</b> (Risiko des zufälligen Untergangs) geht auf den Kunden über.</li>
<li>Die <b>Beweislast</b> für Mängel liegt danach beim Kunden.</li>
<li>Wer einen <b>bekannten Mangel</b> ohne Vorbehalt abnimmt, verliert dafür Nacherfüllung, Selbstvornahme, Rücktritt und Minderung (§ 640 Abs. 3 BGB). Schadensersatz bleibt möglich.</li></ul>
<p>Der Kunde darf die Abnahme nur bei <b>wesentlichen Mängeln</b> verweigern.</p>
<p><b>Inhalt des Abnahmeprotokolls:</b></p>
<ul><li>Auftrag bzw. Projekt, Vertragsnummer</li>
<li>Auftraggeber und Auftragnehmer, anwesende Personen</li>
<li>Datum, Uhrzeit und Ort der Abnahme</li>
<li>abgenommene Leistungen und Komponenten (mit Seriennummern)</li>
<li>durchgeführte Prüfungen und ihre Ergebnisse (Funktionstest, Abnahmekriterien aus dem Pflichtenheft)</li>
<li><b>festgestellte Mängel</b> mit Beschreibung, Art und <b>Frist zur Beseitigung</b></li>
<li>Vorbehalte (zum Beispiel wegen einer Vertragsstrafe)</li>
<li>übergebene Unterlagen</li>
<li><b>Ergebnis:</b> abgenommen, abgenommen mit Mängeln, nicht abgenommen</li>
<li><b>Unterschriften</b> beider Seiten</li></ul>
<div class="bsp"><b>Beispiel für ein kurzes Abnahmeprotokoll:</b><br>
<b>Auftrag:</b> 2027-018, Einrichtung von 12 Arbeitsplätzen<br>
<b>Ort, Zeit:</b> Büro Hafenstraße, 28. April, 14:00 Uhr<br>
<b>Anwesend:</b> Frau Berger (Kundin), Herr Demir (IT-Firma)<br>
<b>Geprüft:</b> Anmeldung an allen 12 PCs: in Ordnung. Drucken: in Ordnung. Netzlaufwerk: in Ordnung.<br>
<b>Mängel:</b> 1. Eine Maus fehlt (Minderlieferung), Nachlieferung bis 2. Mai. 2. Monitor an Platz 7 flackert (Schlechtleistung), Austausch bis 4. Mai.<br>
<b>Übergeben:</b> Netzplan, Seriennummernliste, Kurzanleitung<br>
<b>Ergebnis:</b> abgenommen mit Mängeln<br>
<b>Unterschriften:</b> beide Seiten</div>`,
          check: {
            type: 'multi',
            q: 'Welche rechtlichen Folgen hat die Abnahme bei einem Werkvertrag? (mehrere Antworten)',
            options: [
              'Die Vergütung wird fällig',
              'Die Gewährleistungsfrist beginnt',
              'Der Auftragnehmer haftet nie mehr für Mängel',
              'Die Beweislast für Mängel geht auf den Kunden über',
            ],
            answer: [0, 1, 3],
            explain: 'Nach der Abnahme gibt es weiter Gewährleistung, aber der Kunde muss einen Mangel beweisen.',
          },
        },
        {
          h: 'Mängel und Mängelarten',
          body: `<p><b>Mängelarten nach der Art</b> (Sachmangel, § 434 BGB):</p>
<table class="t"><thead><tr><th>Mangelart</th><th>Bedeutung</th><th>IT-Beispiel</th></tr></thead><tbody>
<tr><td><b>Schlechtleistung</b> (Mangel in der Beschaffenheit / Qualität)</td><td>die Ware oder Leistung hat nicht die vereinbarte oder übliche Beschaffenheit</td><td>Notebook mit defektem Akku, Monitor mit Pixelfehlern, Netzwerk erreicht nur 100 Mbit/s statt 1 Gbit/s</td></tr>
<tr><td><b>Falschlieferung</b> (Artmangel)</td><td>eine <b>andere</b> Ware als bestellt</td><td>bestellt 27-Zoll-Monitore, geliefert 24-Zoll-Monitore</td></tr>
<tr><td><b>Minderlieferung</b> (Mengenmangel, Quantitätsmangel)</td><td>zu <b>wenig</b> geliefert</td><td>bestellt 20 Tastaturen, geliefert 18</td></tr>
<tr><td>Montagemangel</td><td>falsch montiert oder installiert</td><td>Server falsch im Rack verbaut, Treiber falsch installiert</td></tr>
<tr><td>mangelhafte Montageanleitung</td><td>Anleitung fehlerhaft, deshalb falsch aufgebaut</td><td>Handbuch beschreibt falsche Anschlüsse</td></tr></tbody></table>
<p><b>Mängel nach der Erkennbarkeit:</b></p>
<ul><li><b>offener Mangel:</b> bei der Prüfung sofort sichtbar (Kratzer auf dem Display). Zwischen Kaufleuten sofort rügen.</li>
<li><b>versteckter Mangel:</b> erst später erkennbar (Festplatte fällt nach 3 Wochen aus). Sofort nach Entdeckung rügen.</li>
<li><b>arglistig verschwiegener Mangel:</b> der Verkäufer kannte den Mangel und hat ihn verschwiegen. Es gilt die regelmäßige Verjährung: 3 Jahre ab Ende des Jahres, in dem der Käufer den Mangel entdeckt (§§ 438 Abs. 3, 195, 199 BGB).</li></ul>`,
          check: {
            type: 'match',
            q: 'Ordne den Fall der Mangelart zu.',
            pairs: [
              ['Bestellt: 10 Dockingstationen, geliefert: 8', 'Minderlieferung'],
              ['Bestellt: Switch mit 24 Ports, geliefert: Switch mit 8 Ports', 'Falschlieferung'],
              ['Der gelieferte Drucker zieht das Papier immer schief ein', 'Schlechtleistung'],
            ],
            explain:
              'Zu wenig = Minderlieferung, andere Ware = Falschlieferung, Ware ist fehlerhaft = Schlechtleistung.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 10
    {
      id: 'l10',
      tk: 7,
      title: 'Soll-Ist-Vergleich, Nachkalkulation, Lessons Learned und Folgeaufträge',
      min: 45,
      goal: 'Du kannst eine erbrachte Leistung mit Soll-Ist-Vergleich und Abweichungsanalyse bewerten, eine Nachkalkulation rechnen, Lessons Learned dokumentieren und daraus Nachfolgeaufträge gewinnen.',
      sum: [
        'Soll-Ist-Vergleich: geplante Werte (Kosten, Zeit, Leistung) mit den tatsächlichen vergleichen. Abweichung = Ist − Soll, in Prozent = Abweichung ÷ Soll × 100.',
        'Abweichungsanalyse: Ursachen finden (Planung, Kunde, Lieferant, Technik, eigenes Team) und Maßnahmen ableiten.',
        'Zeitvergleich: dieselbe Kennzahl über mehrere Zeiträume oder Projekte vergleichen.',
        'Nachkalkulation: tatsächliche Kosten nach Abschluss berechnen (Material, Arbeitsstunden × Stundensatz, Fahrtkosten, Gemeinkosten) und mit dem Angebotspreis vergleichen. Zeigt, ob Gewinn erzielt wurde.',
        'Lessons Learned: Was lief gut, was schlecht, was machen wir künftig anders? Dokumentieren und für künftige Projekte nutzen.',
        'Nachfolgeaufträge: Wartungsvertrag, Erweiterung, Schulung, Erneuerung. Aus Gesprächen und Beobachtungen beim Kunden entstehen.',
      ],
      feyn: {
        q: 'Erkläre, warum eine Nachkalkulation auch dann sinnvoll ist, wenn der Kunde den Festpreis schon bezahlt hat.',
        a: 'Der Festpreis sagt nur, was wir bekommen. Die Nachkalkulation zeigt, was uns der Auftrag wirklich gekostet hat. Wenn wir zum Beispiel viel mehr Stunden gebraucht haben als geplant, haben wir vielleicht Verlust gemacht. Dann müssen wir beim nächsten ähnlichen Angebot anders kalkulieren. Ohne Nachkalkulation würden wir denselben Fehler immer wieder machen.',
      },
      sections: [
        {
          h: 'Soll-Ist-Vergleich und Abweichungsanalyse',
          body: `<p>Nach (und auch während) der Leistungserbringung vergleicht man <b>Plan</b> (Soll) und <b>Wirklichkeit</b> (Ist):</p>
<div class="formel">Abweichung = Ist − Soll &nbsp;&nbsp;|&nbsp;&nbsp; Abweichung in % = (Ist − Soll) ÷ Soll × 100</div>
<table class="t"><thead><tr><th>Größe</th><th>Soll</th><th>Ist</th><th>Abweichung</th><th>in %</th></tr></thead><tbody>
<tr><td>Arbeitsstunden</td><td>40 h</td><td>46 h</td><td>+6 h</td><td>+15 %</td></tr>
<tr><td>Materialkosten</td><td>8.000 €</td><td>7.600 €</td><td>−400 €</td><td>−5 %</td></tr>
<tr><td>Fertigstellung</td><td>15.03.</td><td>18.03.</td><td>+3 Tage</td><td></td></tr></tbody></table>
<p><b>Abweichungsanalyse:</b> Warum gab es die Abweichung? Mögliche Ursachen:</p>
<ul><li>Planung: Aufwand zu knapp geschätzt, Risiken übersehen</li>
<li>Kunde: Änderungswünsche, fehlende Mitwirkung, Räume nicht frei</li>
<li>Lieferant: Lieferverzug, Preisänderung</li>
<li>Technik: unerwartete Inkompatibilität, Defekte</li>
<li>Team: Krankheit, fehlendes Know-how</li></ul>
<p>Dann: <b>Maßnahmen</b> ableiten (Nachtrag an den Kunden bei Änderungswünschen, bessere Schätzung beim nächsten Mal) und dokumentieren.</p>
<p><b>Zeitvergleich:</b> Man vergleicht dieselbe Kennzahl über die Zeit, zum Beispiel die durchschnittliche Installationszeit pro Arbeitsplatz in den letzten vier Projekten (2,5 h → 2,2 h → 2,0 h → 2,4 h). So sieht man Trends und Ausreißer.</p>`,
          check: {
            type: 'num',
            q: 'Für einen Auftrag waren 32 Arbeitsstunden geplant, tatsächlich wurden 40 Stunden gebraucht. Wie hoch ist die Abweichung in Prozent?',
            answer: 25,
            tol: 0.01,
            unit: '%',
            explain: '(40 − 32) ÷ 32 × 100 = 8 ÷ 32 × 100 = 25 %.',
          },
        },
        {
          h: 'Nachkalkulation',
          body: `<p>Die <b>Vorkalkulation</b> wird vor dem Angebot gemacht (geplante Kosten, daraus der Preis). Die <b>Nachkalkulation</b> rechnet nach Abschluss mit den <b>tatsächlichen</b> Kosten. Grundlage sind die erfassten Zeiten (Stundenzettel, Ticketsystem), Materialrechnungen und Fahrtkosten.</p>
<div class="bsp"><b>Beispiel:</b> Festpreis an den Kunden (netto): 6.000 €.<br>
Tatsächlich: Material 2.900 €, 30 Arbeitsstunden zu je 65 € interner Stundensatz = 1.950 €, Fahrtkosten 150 €.<br>
Selbstkosten Ist = 2.900 € + 1.950 € + 150 € = <b>5.000 €</b><br>
Gewinn Ist = 6.000 € − 5.000 € = <b>1.000 €</b> (geplant waren vielleicht 1.400 €).</div>
<p>Der interne <b>Stundensatz</b> enthält Lohn, Lohnnebenkosten und Gemeinkosten (Büro, Fahrzeug, Verwaltung). Die Nachkalkulation zeigt:</p>
<ul><li>ob der Auftrag <b>Gewinn oder Verlust</b> gebracht hat,</li>
<li>wo die Kalkulation daneben lag,</li>
<li>wie man künftige Angebote besser kalkuliert.</li></ul>
<p>Bei Aufträgen nach Aufwand (Dienstvertrag) ist die Erfassung der Ist-Stunden zugleich die Grundlage für die <b>Rechnung</b>.</p>
<p><b>Vor- und Nachkalkulation nebeneinander:</b></p>
<table class="t"><thead><tr><th>Position</th><th>Soll</th><th>Ist</th><th>Abweichung</th></tr></thead><tbody>
<tr><td>Material</td><td>2.800 €</td><td>2.900 €</td><td>+100 €</td></tr>
<tr><td>Arbeit (65 €/h)</td><td>26 h = 1.690 €</td><td>30 h = 1.950 €</td><td>+260 €</td></tr>
<tr><td>Fahrt</td><td>110 €</td><td>150 €</td><td>+40 €</td></tr>
<tr><td><b>Selbstkosten</b></td><td><b>4.600 €</b></td><td><b>5.000 €</b></td><td><b>+400 €</b></td></tr>
<tr><td>Preis netto</td><td>6.000 €</td><td>6.000 €</td><td>0 €</td></tr>
<tr><td><b>Gewinn</b></td><td><b>1.400 €</b></td><td><b>1.000 €</b></td><td><b>−400 €</b></td></tr></tbody></table>
<p><b>Auswertung:</b> Der größte Teil der Abweichung kommt von den 4 Mehrstunden. Hier fragt man zuerst nach der Ursache.</p>`,
          check: {
            type: 'num',
            q: 'Ein Auftrag wurde zum Festpreis von 4.800 € netto verkauft. Tatsächliche Kosten: Material 1.900 €, 28 Stunden zu je 70 €, Fahrtkosten 120 €. Wie hoch ist der tatsächliche Gewinn in Euro?',
            answer: 820,
            tol: 0.01,
            unit: '€',
            explain:
              '28 × 70 € = 1.960 €. Kosten = 1.900 € + 1.960 € + 120 € = 3.980 €. Gewinn = 4.800 € − 3.980 € = 820 €.',
          },
        },
        {
          h: 'Lessons Learned und Nachfolgeaufträge',
          body: `<p><b>Lessons Learned</b> heißt: aus Erfahrungen lernen und sie für die Zukunft festhalten. Nach dem Auftrag setzt sich das Team zusammen (auch mit dem Kunden) und fragt:</p>
<ul><li>Was lief <b>gut</b> und soll beibehalten werden?</li>
<li>Was lief <b>schlecht</b> und warum?</li>
<li>Was machen wir beim nächsten Mal <b>anders</b>?</li></ul>
<p>Die Ergebnisse werden <b>dokumentiert</b> (zum Beispiel im Wiki, in Checklisten oder Vorlagen) und bei ähnlichen Aufträgen genutzt. Wichtig: Es geht um Abläufe, nicht um Schuldige.</p>
<div class="bsp"><b>Beispiel:</b> „Die Monitore kamen zwei Tage zu spät, weil wir erst nach Auftragseingang bestellt haben. Künftig bestellen wir lange Lieferzeiten sofort nach Zusage.“</div>
<p><b>Nachfolgeaufträge gewinnen:</b> Ein zufriedener Kunde ist der beste Weg zu neuen Aufträgen. Bei der Übergabe und danach achtest du auf Bedarf und sprichst ihn an:</p>
<ul><li><b>Wartungs- oder Servicevertrag</b> mit SLA für die neuen Systeme</li>
<li><b>Erweiterung</b>: weitere Arbeitsplätze, andere Standorte, WLAN, Backup-Lösung</li>
<li><b>Schulungen</b> für weitere Mitarbeitende</li>
<li><b>Erneuerung</b>: Geräte, deren Garantie bald endet, Betriebssysteme kurz vor Supportende</li>
<li>Beobachtungen vor Ort (veralteter Server, fehlende USV) als Empfehlung im Abschlussbericht</li>
<li>Zufriedenheit abfragen, regelmäßig Kontakt halten, um Empfehlungen bitten</li></ul>`,
          check: {
            type: 'mc',
            q: 'Was ist das Ziel eines Lessons-Learned-Gesprächs nach einem Auftrag?',
            options: [
              'Schuldige für Fehler finden',
              'Erfahrungen auswerten und festhalten, damit künftige Aufträge besser laufen',
              'Den Preis nachträglich erhöhen',
              'Den Kunden von einem Folgeauftrag überzeugen',
            ],
            answer: 1,
            explain:
              'Lessons Learned sammelt, was gut und schlecht lief, damit man daraus lernt. Schuldige zu suchen schadet der offenen Auswertung.',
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
      type: 'mc',
      q: 'Wodurch kommt ein Vertrag zustande?',
      options: [
        'Durch eine Rechnung',
        'Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme',
        'Nur durch einen Notar',
        'Durch die Lieferung allein',
      ],
      answer: 1,
      explain: 'Antrag und Annahme müssen übereinstimmen. Verträge sind grundsätzlich formfrei.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Pflichten hat der Verkäufer aus einem Kaufvertrag? (mehrere Antworten)',
      options: [
        'Die Sache übergeben',
        'Das Eigentum verschaffen',
        'Die Sache frei von Mängeln liefern',
        'Den Kaufpreis zahlen',
      ],
      answer: [0, 1, 2],
      explain: 'Den Kaufpreis zahlt der Käufer. Er muss die Sache auch abnehmen.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Wer ist bei einem geleasten Firmenwagen oder Notebook rechtlich Eigentümer?',
      options: ['Der Leasingnehmer', 'Der Leasinggeber', 'Der Hersteller', 'Die Bank des Leasingnehmers'],
      answer: 1,
      explain: 'Der Leasinggeber bleibt Eigentümer. Der Leasingnehmer ist Besitzer und nutzt die Sache.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde braucht für eine Messe drei Tage lang zwei große Displays. Welche Vertragsart passt am besten?',
      options: ['Kaufvertrag', 'Leasingvertrag über 36 Monate', 'Mietvertrag', 'Werkvertrag'],
      answer: 2,
      explain: 'Für kurzfristigen Bedarf ist Miete am wirtschaftlichsten. Leasing hat lange feste Laufzeiten.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Vorteile hat Leasing gegenüber dem Kauf von IT-Geräten? (mehrere Antworten)',
      options: [
        'Kein großes Kapital wird auf einmal gebunden',
        'Planbare monatliche Kosten',
        'Regelmäßig aktuelle Geräte nach der Laufzeit',
        'Über die Laufzeit immer günstiger als Kauf',
      ],
      answer: [0, 1, 2],
      explain: 'Leasing ist insgesamt meist teurer als ein Kauf, weil der Leasinggeber Zinsen und Gewinn einrechnet.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was erwirbt ein Kunde bei einem Softwarelizenzvertrag?',
      options: [
        'Das Urheberrecht an der Software',
        'Ein Nutzungsrecht nach den Lizenzbedingungen',
        'Den Quellcode',
        'Das Recht, die Software beliebig weiterzuverkaufen',
      ],
      answer: 1,
      explain: 'Das Urheberrecht bleibt beim Hersteller. Der Kunde erhält ein Nutzungsrecht (Lizenz).',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne die Lizenzart der Beschreibung zu.',
      pairs: [
        ['Eine bestimmte Person darf auf allen ihren Geräten nutzen', 'Named User'],
        ['Nur eine Höchstzahl gleichzeitiger Nutzer, verwaltet über einen Lizenzserver', 'Floating-Lizenz'],
        ['Fest an ein neu gekauftes Gerät gebunden', 'OEM-Lizenz'],
        ['Laufende Gebühr, Nutzung endet mit dem Vertrag', 'Abonnement'],
      ],
      explain: 'Named User = Person, Floating = gleichzeitige Nutzer, OEM = Gerät, Abo = laufende Gebühr.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Programm ist als „Freeware für private Nutzung“ gekennzeichnet. Darf eine Firma es auf allen Arbeitsplätzen einsetzen?',
      options: [
        'Ja, Freeware ist immer kostenlos',
        'Nein, nicht ohne gewerbliche Lizenz, die Lizenzbedingungen gelten',
        'Ja, wenn der Quellcode offen ist',
        'Ja, wenn die IT-Abteilung zustimmt',
      ],
      answer: 1,
      explain:
        'Die Lizenzbedingungen schränken die Nutzung auf private Zwecke ein. Gewerblich braucht man eine Lizenz.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was regelt ein Service Level Agreement (SLA)?',
      options: [
        'Den Kaufpreis von Hardware',
        'Messbare Qualität einer Dienstleistung, zum Beispiel Reaktionszeit und Verfügbarkeit',
        'Die Organisationsform des Kunden',
        'Die Lizenzen der Software',
      ],
      answer: 1,
      explain:
        'Ein SLA legt Servicezeiten, Reaktions- und Wiederherstellungszeiten, Verfügbarkeit, Berichte und Sanktionen fest.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne den SLA-Begriff zu.',
      pairs: [
        ['Zeit bis ein Techniker sich nach der Meldung kümmert', 'Reaktionszeit'],
        ['Zeit bis die Störung behoben ist', 'Wiederherstellungszeit'],
        ['Anteil der Zeit, in der der Dienst nutzbar ist', 'Verfügbarkeit'],
        ['Gutschrift bei Nichteinhaltung', 'Pönale'],
      ],
      explain: 'Reaktion = erste Reaktion, Wiederherstellung = gelöst, Verfügbarkeit in %, Pönale = Vertragsstrafe.',
    },
    {
      id: 'q11',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Ein SLA garantiert 98 % Verfügbarkeit während der Servicezeit Mo–Fr 8–18 Uhr. Ein Monat hat 22 Arbeitstage. Wie viele Stunden Ausfall sind in diesem Monat höchstens erlaubt?',
      answer: 4.4,
      tol: 0.01,
      unit: 'h',
      explain: '22 Tage × 10 h = 220 h Servicezeit. 220 h × 2 % = 4,4 h.',
    },
    {
      id: 'q12',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was wird bei einem Werkvertrag geschuldet?',
      options: ['Eine Tätigkeit', 'Ein Erfolg (ein fertiges Werk)', 'Nur die Anwesenheit', 'Ein Nutzungsrecht'],
      answer: 1,
      explain: 'Werkvertrag (§ 631 BGB): Erfolg geschuldet. Dienstvertrag (§ 611 BGB): Tätigkeit geschuldet.',
    },
    {
      id: 'q13',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche IT-Leistungen werden typischerweise als Werkvertrag vereinbart? (mehrere Antworten)',
      options: [
        'Einrichtung eines funktionsfähigen WLANs für das Lager',
        'Zwei Tage Schulung zu Excel',
        'Erstellung einer Firmenwebsite nach Pflichtenheft',
        'IT-Beratung nach Stunden',
      ],
      answer: [0, 2],
      explain:
        'Geschuldetes Ergebnis = Werkvertrag (WLAN, Website). Schulung und Beratung nach Stunden sind Dienstverträge.',
    },
    {
      id: 'q14',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Wann ist beim Werkvertrag die Vergütung fällig?',
      options: [
        'Bei Vertragsschluss',
        'Bei der Abnahme des Werks',
        'Nach Ablauf der Gewährleistung',
        'Nach jeder Arbeitsstunde',
      ],
      answer: 1,
      explain:
        '§ 641 BGB: Die Vergütung ist bei der Abnahme zu entrichten (Abschlagszahlungen können vereinbart werden).',
    },
    {
      id: 'q15',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was ist eine Konventionalstrafe?',
      options: [
        'Eine Strafe vom Gericht',
        'Ein vertraglich vorher vereinbarter Betrag bei Pflichtverletzung, ohne Nachweis des Schadens',
        'Ein Bußgeld der Datenschutzbehörde',
        'Ein Rabatt für frühe Zahlung',
      ],
      answer: 1,
      explain: 'Vertragsstrafe nach §§ 339 ff. BGB. Sie wird fällig, ohne dass ein Schaden bewiesen werden muss.',
    },
    {
      id: 'q16',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Inhalte gehören zu den Vertragsbestandteilen eines IT-Projektvertrags? (mehrere Antworten)',
      options: [
        'Leistungsbeschreibung',
        'Termine und Meilensteine',
        'Entgelt und Zahlungsbedingungen',
        'Sanktionen bei Verzug',
        'Hobbys der Projektleiterin',
      ],
      answer: [0, 1, 2, 3],
      explain:
        'Leistung, Termine, Entgelt, Sanktionen, Abnahme, Gewährleistung, Datenschutz, Gerichtsstand gehören hinein.',
    },
    {
      id: 'q17',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Ein Auftrag über 25.000 € sieht eine Vertragsstrafe von 0,5 % pro Kalendertag Verzug vor, höchstens 5 % des Auftragswerts. Die Fertigstellung verzögert sich um 14 Tage. Wie hoch ist die Vertragsstrafe in Euro?',
      answer: 1250,
      tol: 0.01,
      unit: '€',
      explain: '14 × 0,5 % = 7 %, aber höchstens 5 %. 25.000 € × 5 % = 1.250 €.',
    },
    {
      id: 'q18',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Voraussetzungen hat ein Lieferungsverzug in der Regel? (mehrere Antworten)',
      options: [
        'Fälligkeit der Lieferung',
        'Mahnung durch den Käufer (außer bei festem Kalendertermin)',
        'Verschulden des Lieferanten',
        'Zahlung im Voraus',
      ],
      answer: [0, 1, 2],
      explain: 'Fälligkeit, Mahnung und Verschulden. Bei einem festen Termin ist keine Mahnung nötig.',
    },
    {
      id: 'q19',
      tk: 1,
      lv: 2,
      type: 'order',
      q: 'Bringe die Rechte des Käufers bei einem Sachmangel in die Reihenfolge, in der sie geltend gemacht werden.',
      items: [
        'Nacherfüllung (Reparatur oder Ersatz) verlangen',
        'Bei Scheitern: Rücktritt oder Minderung',
        'Zusätzlich bei Verschulden: Schadensersatz',
      ],
      explain: 'Die Nacherfüllung hat Vorrang. Schadensersatz kann neben Rücktritt oder Minderung verlangt werden.',
    },
    {
      id: 'q20',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Was unterscheidet die Gewährleistung von der Garantie?',
      options: [
        'Es gibt keinen Unterschied',
        'Gewährleistung ist gesetzlich vorgeschrieben (Verkäufer), Garantie ist ein freiwilliges Versprechen (oft Hersteller)',
        'Garantie gilt immer 2 Jahre, Gewährleistung nur 6 Monate',
        'Gewährleistung gilt nur für Software',
      ],
      answer: 1,
      explain:
        'Gewährleistung = Gesetz, 2 Jahre, gegen den Verkäufer. Garantie = freiwillig, Bedingungen wie versprochen.',
    },
    {
      id: 'q21',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein IT-Händler (Kaufmann) erhält eine Lieferung Notebooks, prüft sie aber erst nach sechs Wochen und entdeckt dann gut sichtbare Gehäuseschäden. Was gilt?',
      options: [
        'Er hat volle Gewährleistungsrechte',
        'Er hat seine Rechte wegen dieser offenen Mängel wahrscheinlich verloren, weil er nicht unverzüglich geprüft und gerügt hat',
        'Er kann sofort vom Vertrag zurücktreten',
        'Der Hersteller muss eine Konventionalstrafe zahlen',
      ],
      answer: 1,
      explain:
        '§ 377 HGB: Kaufleute müssen unverzüglich prüfen und offene Mängel sofort rügen, sonst gilt die Ware als genehmigt.',
    },
    {
      id: 'q22',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Der Techniker kommt zum vereinbarten Termin, aber der Kunde lässt ihn nicht in den Serverraum. Welche Vertragsstörung liegt vor?',
      options: ['Lieferungsverzug', 'Annahmeverzug', 'Zahlungsverzug', 'Schlechtleistung'],
      answer: 1,
      explain:
        'Die Leistung wurde ordnungsgemäß angeboten und nicht angenommen: Annahmeverzug. Mehrkosten trägt der Kunde.',
    },
    {
      id: 'q23',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wann kommt ein Unternehmen als Kunde spätestens in Zahlungsverzug, wenn kein Zahlungstermin vereinbart ist?',
      options: [
        'Nach 7 Tagen',
        '30 Tage nach Fälligkeit und Zugang der Rechnung',
        'Nach 6 Monaten',
        'Nie ohne Gerichtsurteil',
      ],
      answer: 1,
      explain: '§ 286 Abs. 3 BGB: spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung.',
    },
    // ---------------- TK 2
    {
      id: 'q24',
      tk: 2,
      lv: 1,
      type: 'match',
      q: 'Ordne das Unternehmensziel seiner Dimension zu.',
      pairs: [
        ['Gewinn um 8 % steigern', 'ökonomisch'],
        ['Stromverbrauch der Server senken', 'ökologisch'],
        ['Flexible Arbeitszeiten und Homeoffice ermöglichen', 'sozial'],
      ],
      explain: 'Umsatz und Gewinn = ökonomisch, Ressourcen = ökologisch, Arbeitsbedingungen = sozial.',
    },
    {
      id: 'q25',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was beschreibt ein Unternehmensleitbild?',
      options: [
        'Die Telefonliste des Unternehmens',
        'Vision, Mission und Werte, also wofür das Unternehmen steht',
        'Den Netzplan des Firmennetzes',
        'Die Bilanz des letzten Jahres',
      ],
      answer: 1,
      explain: 'Aus dem Leitbild werden konkrete Unternehmensziele abgeleitet.',
    },
    {
      id: 'q26',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Durch Fernwartung statt Anfahrt sinken die Fahrtkosten und gleichzeitig der CO₂-Ausstoß. Welche Zielbeziehung liegt vor?',
      options: ['konkurrierend', 'komplementär', 'indifferent', 'antinomisch'],
      answer: 1,
      explain: 'Ökonomisches und ökologisches Ziel fördern sich gegenseitig: komplementär.',
    },
    {
      id: 'q27',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Wie kannst du als Fachinformatiker ökologische Unternehmensziele unterstützen? (mehrere Antworten)',
      options: [
        'Energieeffiziente Geräte mit Umweltsiegel empfehlen',
        'Altgeräte fachgerecht entsorgen oder aufbereiten lassen',
        'Fahrten durch Fernwartung vermeiden',
        'Server dauerhaft ohne Last laufen lassen',
      ],
      answer: [0, 1, 2],
      explain: 'Ungenutzte Server verbrauchen unnötig Strom. Virtualisierung und Abschalten helfen.',
    },
    {
      id: 'q28',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Ein Unternehmen hat 400.000 € Eigenkapital und erzielt 36.000 € Gewinn. Wie hoch ist die Eigenkapitalrentabilität in Prozent?',
      answer: 9,
      tol: 0.01,
      unit: '%',
      explain: '36.000 € ÷ 400.000 € × 100 = 9 %.',
    },
    {
      id: 'q29',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Ein Team installiert in 50 Arbeitsstunden 75 Arbeitsplätze. Wie hoch ist die Produktivität in Arbeitsplätzen pro Stunde?',
      answer: 1.5,
      tol: 0.001,
      unit: 'Arbeitsplätze/h',
      explain: 'Produktivität = Ausbringung ÷ Einsatz = 75 ÷ 50 = 1,5.',
    },
    {
      id: 'q30',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Ein Unternehmen will den Gewinn steigern und gleichzeitig allen Mitarbeitenden mehr bezahlte Weiterbildung geben. Wie hängen die Ziele kurzfristig zusammen und wie löst man das?',
      options: [
        'Sie sind indifferent, es gibt nichts zu tun',
        'Sie konkurrieren kurzfristig (Weiterbildung kostet), die Leitung muss Prioritäten setzen; langfristig kann Weiterbildung den Gewinn sogar fördern',
        'Sie sind immer komplementär',
        'Das soziale Ziel muss gestrichen werden',
      ],
      answer: 1,
      explain:
        'Kurzfristig Zielkonflikt. Das Leitbild hilft beim Abwägen. Langfristig steigen oft Qualität und Produktivität.',
    },
    // ---------------- TK 3
    {
      id: 'q31',
      tk: 3,
      lv: 1,
      type: 'multi',
      q: 'Welche Vorteile hat die Leistungserbringung per Fernwartung? (mehrere Antworten)',
      options: ['Keine Fahrtzeit und Fahrtkosten', 'Schnelle Hilfe', 'Hardware kann getauscht werden', 'Weniger CO₂'],
      answer: [0, 1, 3],
      explain: 'Hardware tauschen geht nur vor Ort.',
    },
    {
      id: 'q32',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Was muss bei einer datenschutzkonformen Fernwartung beachtet werden? (mehrere Antworten)',
      options: [
        'Zustimmung des Nutzers zur Sitzung',
        'Verschlüsselte Verbindung und Protokollierung',
        'Auftragsverarbeitungsvertrag, wenn personenbezogene Daten sichtbar sind',
        'Dauerhafter unbeaufsichtigter Zugriff ohne Protokoll',
      ],
      answer: [0, 1, 2],
      explain:
        'Fernwartung braucht Zustimmung, Sicherheit, Nachvollziehbarkeit und bei personenbezogenen Daten einen AVV.',
    },
    {
      id: 'q33',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was ist der wichtigste Zweck eines Ticketsystems?',
      options: [
        'Tickets für Firmenfeiern verkaufen',
        'Alle Anfragen nachvollziehbar erfassen, priorisieren, zuweisen und dokumentieren',
        'Die Lohnabrechnung erstellen',
        'Das Netzwerk überwachen',
      ],
      answer: 1,
      explain: 'Jede Anfrage bekommt eine Nummer, nichts geht verloren, alles ist dokumentiert und messbar.',
    },
    {
      id: 'q34',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Der E-Mail-Server ist für alle 200 Mitarbeitenden ausgefallen. Welche Priorität bekommt das Ticket?',
      options: [
        'Niedrig, weil es nur E-Mail ist',
        'Höchste Priorität, weil Auswirkung und Dringlichkeit hoch sind',
        'Mittel, weil es ein Server ist',
        'Keine, weil es kein Hardwarefehler ist',
      ],
      answer: 1,
      explain:
        'Priorität = Auswirkung × Dringlichkeit. Viele Betroffene und sofortiger Bedarf ergeben die höchste Priorität.',
    },
    {
      id: 'q35',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Ordne die Support-Stufe zu.',
      pairs: [
        ['Service Desk nimmt die Meldung an und setzt ein Passwort zurück', '1st Level'],
        ['Netzwerkspezialist analysiert einen komplexen Routingfehler', '2nd Level'],
        ['Softwarehersteller korrigiert einen Programmfehler', '3rd Level'],
      ],
      explain: '1st Level = Erstkontakt, 2nd Level = Spezialisten, 3rd Level = Hersteller oder Entwicklung.',
    },
    {
      id: 'q36',
      tk: 3,
      lv: 1,
      type: 'multi',
      q: 'Welche Kundenvorgaben musst du vor einer Leistungserbringung klären? (mehrere Antworten)',
      options: [
        'Termin und Erfüllungsort',
        'Technische Voraussetzungen, zum Beispiel Betriebssystem und Hersteller',
        'Einhaltung des Budgets',
        'Lieblingsessen des Kunden',
      ],
      answer: [0, 1, 2],
      explain: 'Termin, Ort, Technik und Budget bestimmen, wie die Leistung erbracht werden muss.',
    },
    {
      id: 'q37',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde schreibt vor, dass nur Geräte eines bestimmten Herstellers eingesetzt werden. Was ist das?',
      options: ['Eine Vertragsstörung', 'Eine technische Kundenvorgabe', 'Ein Mangel', 'Eine Konventionalstrafe'],
      answer: 1,
      explain:
        'Herstellervorgaben (zum Beispiel wegen Rahmenvertrag oder einheitlicher Wartung) sind technische Voraussetzungen.',
    },
    {
      id: 'q38',
      tk: 3,
      lv: 3,
      type: 'mc',
      q: 'Eine Arztpraxis will, dass die Umstellung auf neue PCs den Praxisbetrieb nicht stört. Wie planst du Termin und Umsetzung?',
      options: [
        'Umstellung montags 8 Uhr während der Sprechstunde',
        'Vorbereitung in der Werkstatt, Austausch außerhalb der Sprechzeiten (zum Beispiel Samstag), Remote-Unterstützung am Montagmorgen',
        'Alle PCs per Post schicken, der Kunde baut selbst auf',
        'Keine Planung, einfach anfangen',
      ],
      answer: 1,
      explain:
        'Kundenvorgabe zum Termin beachten: vorbereiten, außerhalb der Betriebszeit tauschen, danach schnell erreichbar sein.',
    },
    // ---------------- TK 4
    {
      id: 'q39',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Welcher Grundsatz gilt im Einliniensystem?',
      options: [
        'Jede Stelle hat genau einen Vorgesetzten',
        'Jede Stelle hat mehrere fachliche Vorgesetzte',
        'Es gibt keine Vorgesetzten',
        'Nur Stabsstellen dürfen Weisungen geben',
      ],
      answer: 0,
      explain: 'Einheit der Leitung: genau ein Vorgesetzter je Stelle.',
    },
    {
      id: 'q40',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Was ist ein typischer Nachteil der Matrixorganisation?',
      options: [
        'Spezialisten können nicht eingesetzt werden',
        'Konflikte zwischen Fach- und Projektvorgesetzten',
        'Es gibt keine Projekte',
        'Sehr lange Dienstwege wie im Einliniensystem',
      ],
      answer: 1,
      explain: 'Zwei Weisungslinien kreuzen sich. Das führt zu Kompetenz- und Prioritätskonflikten.',
    },
    {
      id: 'q41',
      tk: 4,
      lv: 2,
      type: 'match',
      q: 'Ordne die Unterschrift der Vollmacht zu.',
      pairs: [
        ['ppa. Schneider', 'Prokura'],
        ['i. V. Yilmaz', 'Handlungsvollmacht'],
        ['i. A. Becker', 'ohne eigene Vollmacht, im Auftrag'],
      ],
      explain: 'ppa. = per procura, i. V. = in Vollmacht, i. A. = im Auftrag.',
    },
    {
      id: 'q42',
      tk: 4,
      lv: 2,
      type: 'match',
      q: 'Ordne die Handlungsvollmacht zu.',
      pairs: [
        [
          'Abteilungsleiterin darf alle gewöhnlichen Geschäfte ihres Bereichs abschließen',
          'allgemeine Handlungsvollmacht',
        ],
        ['IT-Einkäufer darf regelmäßig Hardware bis 5.000 € bestellen', 'Artvollmacht'],
        ['Ein Techniker soll einmalig einen bestimmten Wartungsvertrag unterschreiben', 'Einzelvollmacht'],
      ],
      explain: 'Allgemein = alle gewöhnlichen Geschäfte, Art = eine Art von Geschäften, Einzel = ein Geschäft.',
    },
    {
      id: 'q43',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Wo wird die Prokura eingetragen?',
      options: ['Im Grundbuch', 'Im Handelsregister', 'Im Arbeitsvertrag allein', 'Nirgends'],
      answer: 1,
      explain: 'Die Prokura wird vom Inhaber erteilt und im Handelsregister eingetragen.',
    },
    {
      id: 'q44',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'Beim Kunden vor Ort bittet dich der Geschäftsführer, zusätzlich zehn Lizenzen für 3.000 € zu liefern. Du hast keine Vollmacht für Zusagen über 500 €. Wie handelst du?',
      options: [
        'Sofort zusagen, der Kunde ist ja der Chef',
        'Den Wunsch aufnehmen, dem Kunden sagen, dass die zuständige Stelle ein Angebot schickt, und es intern weitergeben',
        'Ablehnen und nicht weitergeben',
        'Die Lizenzen aus einem anderen Projekt nehmen',
      ],
      answer: 1,
      explain:
        'Außerhalb deines Entscheidungsspielraums gibst du keine Zusage, sondern leitest an die zuständige Stelle weiter.',
    },
    {
      id: 'q45',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Welche Stelle ist ein typisches Beispiel für eine Stabsstelle?',
      options: [
        'Leitung Vertrieb',
        'Datenschutzbeauftragter, der die Geschäftsführung berät',
        'Teamleitung Support',
        'Lagerarbeiter',
      ],
      answer: 1,
      explain: 'Stabsstellen beraten und unterstützen die Leitung, haben aber keine Weisungsbefugnis.',
    },
    // ---------------- TK 5
    {
      id: 'q46',
      tk: 5,
      lv: 1,
      type: 'match',
      q: 'Ordne die Rolle im Veränderungsprozess ihrer Beschreibung zu.',
      pairs: [
        ['Promotor', 'treibt die Veränderung aktiv voran'],
        ['Skeptiker', 'zweifelt, ist aber für Argumente offen'],
        ['Bremser', 'verzögert verdeckt'],
        ['Widerständler', 'lehnt offen ab'],
      ],
      explain: 'Die vier Rollen aus dem Prüfungskatalog.',
    },
    {
      id: 'q47',
      tk: 5,
      lv: 1,
      type: 'mc',
      q: 'Was ist Blended Learning?',
      options: [
        'Lernen nur mit Büchern',
        'Eine Mischung aus Präsenzschulung und E-Learning',
        'Lernen im Schlaf',
        'Eine Prüfungsform der IHK',
      ],
      answer: 1,
      explain: 'Blended Learning verbindet Präsenzphasen mit Online-Lernen im eigenen Tempo.',
    },
    {
      id: 'q48',
      tk: 5,
      lv: 2,
      type: 'match',
      q: 'Ordne die Aussage der Ursache des Widerstands zu.',
      pairs: [
        ['„Im alten System war ich die Einzige, die alles konnte.“', 'Angst vor Kompetenzverlust'],
        ['„Ich verstehe gar nicht, wofür das neue Programm gut sein soll.“', 'Wissenslücken'],
        ['„Die letzte Umstellung war eine Katastrophe, das wird wieder nichts.“', 'persönliche Historie'],
      ],
      explain: 'Die drei Ursachen aus dem Katalog: Kompetenzverlust, Wissenslücken, persönliche Historie.',
    },
    {
      id: 'q49',
      tk: 5,
      lv: 2,
      type: 'multi',
      q: 'Wie führst du eine Veränderung motivierend ein? (mehrere Antworten)',
      options: [
        'Nutzen und Chancen für die Betroffenen zeigen',
        'Früh und ehrlich informieren',
        'Betroffene beteiligen und schulen',
        'Die Veränderung erst am Tag der Umstellung ankündigen',
      ],
      answer: [0, 1, 2],
      explain: 'Überraschungen erzeugen Widerstand. Frühe, ehrliche Information und Beteiligung schaffen Akzeptanz.',
    },
    {
      id: 'q50',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Welchen Vorteil haben Multiplikatoren bei der Einführung eines neuen Systems?',
      options: [
        'Sie ersetzen die IT-Abteilung komplett',
        'Kollegen bekommen Hilfe direkt im Team und fragen leichter einen Kollegen',
        'Sie verhindern jede Schulung',
        'Sie sind immer externe Berater',
      ],
      answer: 1,
      explain: 'Multiplikatoren geben Wissen weiter, senken die Hemmschwelle und entlasten den Support.',
    },
    {
      id: 'q51',
      tk: 5,
      lv: 3,
      type: 'mc',
      q: 'Ein Bremser stimmt in Meetings zu, setzt aber die Umstellung seiner Abteilung immer wieder nicht um. Wie reagierst du am besten?',
      options: [
        'Ihn vor allen Kollegen bloßstellen',
        'Im Einzelgespräch die Gründe herausfinden, Unterstützung anbieten und klare Termine vereinbaren',
        'Ihn ignorieren',
        'Die Umstellung für seine Abteilung abbrechen',
      ],
      answer: 1,
      explain: 'Bremser haben meist verdeckte Gründe. Ein offenes Gespräch und klare Vereinbarungen helfen.',
    },
    {
      id: 'q52',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Wie stellt man die Schritte einer Veränderung verständlich dar?',
      options: [
        'Gar nicht, damit niemand Angst bekommt',
        'Mit einem einfachen Plan: Ausgangslage, Ziel, Schritte mit Terminen und Ansprechpartnern, zum Beispiel als Zeitstrahl',
        'Nur mündlich an die Geschäftsführung',
        'Als langer Fachtext ohne Termine',
      ],
      answer: 1,
      explain: 'Wer weiß, was wann auf ihn zukommt, hat weniger Unsicherheit.',
    },
    // ---------------- TK 6
    {
      id: 'q53',
      tk: 6,
      lv: 1,
      type: 'multi',
      q: 'Was gehört in ein Abnahmeprotokoll? (mehrere Antworten)',
      options: [
        'Datum, Ort und Beteiligte',
        'Abgenommene Leistungen und Prüfergebnisse',
        'Festgestellte Mängel mit Frist zur Beseitigung',
        'Unterschriften beider Seiten',
        'Das Gehalt des Technikers',
      ],
      answer: [0, 1, 2, 3],
      explain: 'Das Gehalt gehört nicht hinein. Alles andere macht die Abnahme nachweisbar.',
    },
    {
      id: 'q54',
      tk: 6,
      lv: 1,
      type: 'match',
      q: 'Ordne die Mangelart zu.',
      pairs: [
        ['zu wenig geliefert', 'Minderlieferung'],
        ['andere Ware als bestellt', 'Falschlieferung'],
        ['Ware hat nicht die vereinbarte Qualität', 'Schlechtleistung'],
      ],
      explain: 'Die drei Mängelarten aus dem Prüfungskatalog.',
    },
    {
      id: 'q55',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Bei der Übergabe stellt der Kunde fest, dass zwei von 30 Netzwerkdosen falsch beschriftet sind. Darf er die Abnahme verweigern?',
      options: [
        'Ja, jeder Mangel berechtigt zur Verweigerung',
        'Nein, das ist ein unwesentlicher Mangel. Er wird im Protokoll mit Frist festgehalten',
        'Ja, aber nur wenn er Kaufmann ist',
        'Nein, und er hat auch keine Rechte wegen des Mangels',
      ],
      answer: 1,
      explain: 'Nur wesentliche Mängel berechtigen zur Verweigerung. Unwesentliche werden vorbehalten und beseitigt.',
    },
    {
      id: 'q56',
      tk: 6,
      lv: 2,
      type: 'match',
      q: 'Ordne den Mangel nach seiner Erkennbarkeit zu.',
      pairs: [
        ['Displaybruch, sofort beim Auspacken sichtbar', 'offener Mangel'],
        ['Festplatte fällt nach drei Wochen wegen eines Fertigungsfehlers aus', 'versteckter Mangel'],
        ['Verkäufer wusste vom Wasserschaden und hat ihn verschwiegen', 'arglistig verschwiegener Mangel'],
      ],
      explain: 'Offen = sofort sichtbar, versteckt = später erkennbar, arglistig = bewusst verschwiegen.',
    },
    {
      id: 'q57',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Wie übergibst du die Administrator-Passwörter eines neu eingerichteten Systems an den Kunden?',
      options: [
        'Im Abnahmeprotokoll für alle lesbar',
        'Getrennt und sicher (zum Beispiel persönlich im versiegelten Umschlag oder über einen Passwortmanager) mit der Bitte, sie zu ändern',
        'Per unverschlüsselter E-Mail an die Sammeladresse',
        'Gar nicht, die IT-Firma behält sie',
      ],
      answer: 1,
      explain: 'Zugangsdaten sind vertraulich. Getrennt und sicher übergeben, danach ändern lassen.',
    },
    {
      id: 'q58',
      tk: 6,
      lv: 3,
      type: 'order',
      q: 'Bringe die Schritte der Leistungsübergabe in eine sinnvolle Reihenfolge.',
      items: [
        'Einweisung planen (Zielgruppe, Inhalte, Termin, Unterlagen)',
        'Leistung vorführen und gemeinsam prüfen',
        'Anwender und Admin einweisen, Dokumentation übergeben',
        'Mängel und Ergebnis im Abnahmeprotokoll festhalten',
        'Abnahmeprotokoll von beiden Seiten unterschreiben lassen',
      ],
      explain: 'Planen, vorführen und prüfen, einweisen, dokumentieren, unterschreiben.',
    },
    // ---------------- TK 7
    {
      id: 'q59',
      tk: 7,
      lv: 1,
      type: 'mc',
      q: 'Was wird beim Soll-Ist-Vergleich verglichen?',
      options: [
        'Zwei Angebote verschiedener Lieferanten',
        'Geplante Werte mit den tatsächlich erreichten Werten',
        'Die Gehälter zweier Abteilungen',
        'Zwei Lizenzmodelle',
      ],
      answer: 1,
      explain: 'Soll = Plan, Ist = Wirklichkeit. Die Differenz ist die Abweichung.',
    },
    {
      id: 'q60',
      tk: 7,
      lv: 2,
      type: 'num',
      q: 'Geplant waren Materialkosten von 12.500 €, tatsächlich entstanden 13.750 €. Wie hoch ist die Abweichung in Prozent?',
      answer: 10,
      tol: 0.01,
      unit: '%',
      explain: '(13.750 − 12.500) ÷ 12.500 × 100 = 1.250 ÷ 12.500 × 100 = 10 %.',
    },
    {
      id: 'q61',
      tk: 7,
      lv: 2,
      type: 'num',
      q: 'Nachkalkulation: Festpreis 9.500 € netto. Ist-Kosten: Hardware 5.200 €, 36 Arbeitsstunden zu 72 €, Fahrtkosten 210 €. Wie hoch ist der Gewinn in Euro?',
      answer: 1498,
      tol: 0.01,
      unit: '€',
      explain:
        '36 × 72 € = 2.592 €. Kosten = 5.200 € + 2.592 € + 210 € = 8.002 €. Gewinn = 9.500 € − 8.002 € = 1.498 €.',
    },
    {
      id: 'q62',
      tk: 7,
      lv: 3,
      type: 'num',
      q: 'Vorkalkulation: 24 Stunden zu 70 € geplant. Tatsächlich wurden 30 Stunden gebraucht, der Festpreis bleibt gleich. Um wie viel Euro sinkt der Gewinn gegenüber der Planung durch die Mehrstunden?',
      answer: 420,
      tol: 0.01,
      unit: '€',
      explain: '6 Mehrstunden × 70 € = 420 € weniger Gewinn.',
    },
    {
      id: 'q63',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Bei welcher Ursache einer Kostenabweichung darfst du dem Kunden die Mehrkosten in Rechnung stellen?',
      options: [
        'Der Techniker hat sich verschätzt',
        'Der Kunde hat nachträglich zusätzliche Leistungen gewünscht und schriftlich freigegeben',
        'Ein eigener Mitarbeiter war krank',
        'Das eigene Lager war unordentlich',
      ],
      answer: 1,
      explain:
        'Änderungswünsche des Kunden sind ein Nachtrag und werden abgerechnet. Eigene Fehler trägt der Auftragnehmer beim Festpreis selbst.',
    },
    {
      id: 'q64',
      tk: 7,
      lv: 1,
      type: 'multi',
      q: 'Welche Fragen stellt man in einer Lessons-Learned-Runde? (mehrere Antworten)',
      options: [
        'Was lief gut?',
        'Was lief schlecht und warum?',
        'Was machen wir künftig anders?',
        'Wer ist an allem schuld?',
      ],
      answer: [0, 1, 2],
      explain: 'Lessons Learned sucht Verbesserungen, nicht Schuldige.',
    },
    {
      id: 'q65',
      tk: 7,
      lv: 2,
      type: 'multi',
      q: 'Welche Nachfolgeaufträge können sich nach der Einrichtung neuer Arbeitsplätze ergeben? (mehrere Antworten)',
      options: [
        'Wartungsvertrag mit SLA',
        'Schulung weiterer Mitarbeitender',
        'Backup-Lösung, weil vor Ort keine gefunden wurde',
        'Rückzahlung des Auftragswerts',
      ],
      answer: [0, 1, 2],
      explain: 'Beobachtungen vor Ort und der Bedarf des Kunden führen zu Folgeaufträgen.',
    },
    {
      id: 'q66',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Was zeigt ein Zeitvergleich?',
      options: [
        'Die Uhrzeit beim Kunden',
        'Die Entwicklung derselben Kennzahl über mehrere Zeiträume oder Aufträge, zum Beispiel Trends',
        'Den Unterschied zwischen Sommer- und Winterzeit',
        'Die Reaktionszeit im SLA',
      ],
      answer: 1,
      explain: 'Beim Zeitvergleich vergleicht man Werte aus verschiedenen Perioden, um Entwicklungen zu erkennen.',
    },
    {
      id: 'q67',
      tk: 7,
      lv: 1,
      type: 'mc',
      q: 'Was unterscheidet die Nachkalkulation von der Vorkalkulation?',
      options: [
        'Die Nachkalkulation rechnet mit den tatsächlichen Kosten nach Abschluss, die Vorkalkulation mit geplanten Kosten vor dem Angebot',
        'Es gibt keinen Unterschied',
        'Die Nachkalkulation wird nur bei Verlust gemacht',
        'Die Vorkalkulation wird nach der Abnahme gemacht',
      ],
      answer: 0,
      explain: 'Vorher planen, nachher prüfen. Der Vergleich zeigt, ob die Kalkulation gestimmt hat.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Angebot gilt bis 10. Mai. Der Kunde bestellt am 14. Mai. Was gilt?',
      options: [
        'Der Vertrag ist geschlossen',
        'Die Bestellung ist ein neuer Antrag, den der Händler annehmen kann',
        'Der Händler muss zum alten Preis liefern',
        'Der Kunde muss eine Strafe zahlen',
      ],
      answer: 1,
      explain:
        'Eine verspätete Annahme gilt als neuer Antrag (§ 150 BGB). Der Händler kann ihn annehmen oder ablehnen.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Servicezeit Mo–Fr 8–17 Uhr, Reaktionszeit 4 Stunden. Eine Störung wird am Donnerstag um 16 Uhr gemeldet. Bis wann muss spätestens reagiert werden?',
      options: ['Donnerstag 20 Uhr', 'Freitag 8 Uhr', 'Freitag 11 Uhr', 'Freitag 12 Uhr'],
      answer: 2,
      explain: 'Donnerstag 16 bis 17 Uhr ist 1 Stunde. Die restlichen 3 Stunden laufen am Freitag von 8 bis 11 Uhr.',
    },
    {
      id: 'qx3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welche Leistungsbeschreibung vermeidet Streit bei der Abnahme am besten?',
      options: [
        '„Wir richten die IT ordentlich ein.“',
        '„8 Notebooks mit Windows 11 Pro installieren, VPN einrichten, Test je Gerät, fertig bis 30. April“',
        '„Alles Nötige wird so bald wie möglich erledigt.“',
        '„Leistung wie besprochen“',
      ],
      answer: 1,
      explain: 'Menge, Umfang und Termin sind genau genannt und prüfbar.',
    },
    {
      id: 'qx4',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Ein Lieferant liefert trotz Nachfrist nicht. Du kaufst die 8 Monitore woanders für je 215 € statt 190 €. Wie viel Euro Schadensersatz für die Mehrkosten kannst du verlangen, wenn der Lieferant schuld ist?',
      answer: 200,
      tol: 0,
      unit: '€',
      explain: '215 − 190 = 25 € pro Monitor. 8 × 25 € = 200 €.',
    },
    {
      id: 'qx5',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne die Sätze aus einem Leitbild der Zieldimension zu.',
      pairs: [
        ['„Unsere Rechenzentren laufen mit Ökostrom.“', 'ökologisch'],
        ['„Familie und Beruf passen bei uns zusammen.“', 'sozial'],
        ['„Wir wollen Marktführer in der Region werden.“', 'ökonomisch'],
      ],
      explain: 'Umwelt = ökologisch, Menschen = sozial, Geld und Markt = ökonomisch.',
    },
    {
      id: 'qx6',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Beispielmatrix der Lektion: Eine ganze Abteilung kann dringend benötigte Aufträge nicht buchen (Dringlichkeit hoch). Welche Priorität ergibt sich?',
      options: ['P1', 'P2', 'P3', 'P4'],
      answer: 1,
      explain: 'Zeile „eine Abteilung“, Spalte „hoch“: P2.',
    },
    {
      id: 'qx7',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Eine Auszubildende verschickt einen Brief mit einem Termin, den ihre Chefin entschieden hat. Wie unterschreibt sie?',
      options: ['ppa.', 'i. V.', 'i. A.', 'ohne Zusatz als Geschäftsführerin'],
      answer: 2,
      explain:
        'i. A. heißt „im Auftrag“: Sie übermittelt nur eine Entscheidung. i. V. und ppa. brauchen eine Vollmacht.',
    },
    {
      id: 'qx8',
      tk: 5,
      lv: 3,
      type: 'mc',
      q: 'Eine Kollegin sagt: „Beim letzten Systemwechsel waren alle Daten weg.“ Welche Reaktion passt am besten zur Ursache?',
      options: [
        '„Das ist lange her, vergessen Sie es.“',
        '„Das verstehe ich. Diesmal testen wir mit einer Kopie und sichern vorher alles. Wollen Sie mitprüfen?“',
        '„Wer nicht mitmacht, bekommt eine Abmahnung.“',
        '„Dafür ist die IT nicht zuständig.“',
      ],
      answer: 1,
      explain:
        'Die Ursache ist die persönliche Historie. Sicherheit entsteht durch Verständnis, einen Test mit Kopien und einen sichtbaren Unterschied zum letzten Mal.',
    },
    {
      id: 'qx9',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Bei der Abnahme fehlt eine von 12 Mäusen, sonst funktioniert alles. Was steht im Protokoll?',
      options: [
        'Nicht abgenommen',
        'Abgenommen mit Mangel: 1 Maus fehlt (Minderlieferung), Nachlieferung mit Frist',
        'Abgenommen ohne Mängel',
        'Gar nichts, das klärt man mündlich',
      ],
      answer: 1,
      explain: 'Der Mangel ist unwesentlich. Man nimmt ab und hält Mangel, Art und Frist fest.',
    },
    {
      id: 'qx10',
      tk: 7,
      lv: 3,
      type: 'num',
      q: 'Soll: Material 3.000 €, 20 h zu 60 €. Ist: Material 2.850 €, 26 h zu 60 €. Um wie viel Euro liegen die Ist-Kosten über den Soll-Kosten?',
      answer: 210,
      tol: 0,
      unit: '€',
      explain: 'Soll: 3.000 + 1.200 = 4.200 €. Ist: 2.850 + 1.560 = 4.410 €. Abweichung: 210 €.',
    },
  ],
  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Wie kommt ein Vertrag zustande?',
      b: 'Zwei übereinstimmende Willenserklärungen: Antrag und Annahme. Annahme mit Änderung = neuer Antrag.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Kaufvertrag (§ 433 BGB)?',
      b: 'Verkäufer: übergeben, Eigentum verschaffen, mangelfrei. Käufer: zahlen, abnehmen.',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Mietvertrag (§ 535 BGB)?',
      b: 'Gebrauch auf Zeit gegen Miete. Vermieter hält die Sache gebrauchsfähig. Eigentum bleibt beim Vermieter.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Leasing?',
      b: 'Mischform aus Miete und Finanzierung. Leasinggeber ist Eigentümer, feste Raten und Laufzeit, Wartung meist beim Leasingnehmer, oft Kaufoption.',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'Kauf vs. Leasing?',
      b: 'Kauf: Kapitalbindung, auf Dauer günstiger. Leasing: Liquidität bleibt, planbare Raten, aktuelle Technik, insgesamt teurer.',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'Lizenzvertrag?',
      b: 'Nutzungsrecht an Software, Urheberrecht bleibt beim Hersteller. Bedingungen in der EULA.',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'Lizenzmodelle?',
      b: 'Einzelplatz, Volumen, Named User, pro Gerät, Concurrent/Floating, Abo, Kauflizenz, OEM, Open Source, Freeware.',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'Servicevertrag und SLA?',
      b: 'Laufende Leistungen (Wartung, Support). SLA: Servicezeit, Reaktionszeit, Wiederherstellungszeit, Verfügbarkeit, Prioritäten, Berichte, Sanktionen.',
    },
    {
      id: 'c9',
      tk: 1,
      f: 'Erlaubte Ausfallzeit?',
      b: 'Gesamtzeit × (100 % − Verfügbarkeit). Beispiel 99,9 % im Jahr: 8.760 h × 0,1 % = 8,76 h.',
    },
    {
      id: 'c10',
      tk: 1,
      f: 'Werkvertrag (§ 631 BGB)?',
      b: 'Erfolg geschuldet. Abnahme, Vergütung bei Abnahme, Gewährleistung. Beispiel: Netzwerk einrichten.',
    },
    {
      id: 'c11',
      tk: 1,
      f: 'Dienstvertrag (§ 611 BGB)?',
      b: 'Tätigkeit geschuldet, nicht der Erfolg. Vergütung nach Zeit, keine Abnahme. Beispiel: Schulung, Hotline.',
    },
    {
      id: 'c12',
      tk: 1,
      f: 'Vertragsbestandteile?',
      b: 'Partner, Leistungsbeschreibung, Termine, Entgelt, Zahlungsbedingungen, Abnahme, Gewährleistung, Haftung, Sanktionen, Laufzeit, Datenschutz, Gerichtsstand.',
    },
    {
      id: 'c13',
      tk: 1,
      f: 'Konventionalstrafe?',
      b: 'Vertragsstrafe: vorher vereinbarter Betrag bei Pflichtverletzung (zum Beispiel Verzug), fällig ohne Nachweis eines Schadens.',
    },
    {
      id: 'c14',
      tk: 1,
      f: 'Vier Vertragsstörungen?',
      b: 'Lieferungsverzug, mangelhafte Lieferung (Verkäufer). Annahmeverzug, Zahlungsverzug (Käufer).',
    },
    {
      id: 'c15',
      tk: 1,
      f: 'Voraussetzungen Lieferungsverzug?',
      b: 'Fälligkeit, Mahnung (nicht bei festem Kalendertermin), Verschulden. Rechte: Lieferung + Verzugsschaden, nach Nachfrist Rücktritt/Schadensersatz.',
    },
    {
      id: 'c16',
      tk: 1,
      f: 'Rechte bei Mängeln?',
      b: 'Zuerst Nacherfüllung (Reparatur oder Ersatz), dann Rücktritt oder Minderung, zusätzlich Schadensersatz bei Verschulden.',
    },
    {
      id: 'c17',
      tk: 1,
      f: 'Gewährleistung vs. Garantie?',
      b: 'Gewährleistung: gesetzlich, Verkäufer, in der Regel 2 Jahre. Garantie: freiwillig, meist Hersteller.',
    },
    {
      id: 'c18',
      tk: 1,
      f: 'Rügepflicht § 377 HGB?',
      b: 'Zwischen Kaufleuten: Ware unverzüglich prüfen, offene Mängel sofort, versteckte sofort nach Entdeckung rügen. Sonst Rechte weg.',
    },
    {
      id: 'c19',
      tk: 1,
      f: 'Zahlungsverzug?',
      b: 'Durch Mahnung oder spätestens 30 Tage nach Rechnung. Verzugszinsen: Basiszins + 9 Prozentpunkte (B2B) bzw. + 5 (Verbraucher).',
    },
    {
      id: 'c20',
      tk: 2,
      f: 'Leitbild?',
      b: 'Vision, Mission und Werte eines Unternehmens. Daraus werden konkrete Ziele abgeleitet.',
    },
    {
      id: 'c21',
      tk: 2,
      f: 'Drei Zieldimensionen?',
      b: 'Ökonomisch (Umsatz, Gewinn), ökologisch (Ressourcen, Nachhaltigkeit), sozial (Arbeitsbedingungen).',
    },
    {
      id: 'c22',
      tk: 2,
      f: 'Zielbeziehungen?',
      b: 'Komplementär (fördern sich), konkurrierend (behindern sich), indifferent (unabhängig).',
    },
    {
      id: 'c23',
      tk: 2,
      f: 'Produktivität, Wirtschaftlichkeit, Rentabilität?',
      b: 'Ausbringung ÷ Einsatz. Ertrag ÷ Aufwand. Gewinn ÷ Kapital × 100 %.',
    },
    {
      id: 'c24',
      tk: 3,
      f: 'Vor Ort vs. Remote?',
      b: 'Vor Ort: Hardware, Verkabelung, persönlich, aber Fahrtkosten. Remote: schnell, günstig, umweltfreundlich, braucht Verbindung und Datenschutz.',
    },
    {
      id: 'c25',
      tk: 3,
      f: 'Sichere Fernwartung?',
      b: 'Zustimmung des Nutzers, verschlüsselt, 2FA, Protokollierung, AVV bei personenbezogenen Daten.',
    },
    {
      id: 'c26',
      tk: 3,
      f: 'Ablauf Ticketsystem?',
      b: 'Erfassen, kategorisieren, priorisieren (Auswirkung × Dringlichkeit), zuweisen, bearbeiten und dokumentieren, Lösung bestätigen, schließen.',
    },
    {
      id: 'c27',
      tk: 3,
      f: '1st, 2nd, 3rd Level?',
      b: '1st: Service Desk, einfache Fälle. 2nd: Spezialisten. 3rd: Hersteller oder Entwicklung.',
    },
    {
      id: 'c28',
      tk: 3,
      f: 'Kundenvorgaben?',
      b: 'Termin und Erfüllungsort, technische Voraussetzungen (Betriebssystem, Hersteller, vorhandene Systeme), Einhaltung des Budgets.',
    },
    {
      id: 'c29',
      tk: 4,
      f: 'Einliniensystem?',
      b: 'Genau ein Vorgesetzter. Klar, eindeutig, aber lange Dienstwege und langsam.',
    },
    {
      id: 'c30',
      tk: 4,
      f: 'Mehrliniensystem?',
      b: 'Mehrere fachliche Vorgesetzte. Kurze Wege, Spezialisten, aber widersprüchliche Weisungen.',
    },
    {
      id: 'c31',
      tk: 4,
      f: 'Stabliniensystem?',
      b: 'Einlinie plus beratende Stabsstellen ohne Weisungsrecht (zum Beispiel DSB, Recht).',
    },
    {
      id: 'c32',
      tk: 4,
      f: 'Matrixorganisation?',
      b: 'Zwei Dimensionen (Funktion × Projekt). Flexibel, Spezialisten gut genutzt, aber Kompetenzkonflikte.',
    },
    {
      id: 'c33',
      tk: 4,
      f: 'Prokura?',
      b: 'Fast alle Geschäfte, im Handelsregister, Zeichnung ppa. Nicht: Grundstücke verkaufen/belasten, Bilanz unterschreiben, Prokura erteilen, Insolvenz.',
    },
    {
      id: 'c34',
      tk: 4,
      f: 'Handlungsvollmacht?',
      b: 'Allgemeine (alle gewöhnlichen Geschäfte), Art- (eine Art von Geschäften), Einzelvollmacht (ein Geschäft). Zeichnung i. V. Ohne Vollmacht: i. A.',
    },
    {
      id: 'c35',
      tk: 5,
      f: 'Veränderung motivierend einführen?',
      b: 'Chancen und Nutzen zeigen, früh und ehrlich informieren, beteiligen, schulen, Quick Wins.',
    },
    {
      id: 'c36',
      tk: 5,
      f: 'Phasen nach Lewin?',
      b: 'Auftauen (Unfreeze), Verändern (Change), Stabilisieren (Refreeze).',
    },
    {
      id: 'c37',
      tk: 5,
      f: 'Blended Learning und Multiplikatoren?',
      b: 'Blended: Präsenz + E-Learning. Multiplikatoren (Key User): intensiv geschult, geben Wissen im Team weiter.',
    },
    {
      id: 'c38',
      tk: 5,
      f: 'Promotor, Skeptiker, Bremser, Widerständler?',
      b: 'Treibt voran. Zweifelt offen, ist überzeugbar. Verzögert verdeckt. Lehnt offen ab.',
    },
    {
      id: 'c39',
      tk: 5,
      f: 'Ursachen von Widerstand?',
      b: 'Angst vor Kompetenzverlust, Wissenslücken, persönliche Historie, dazu Angst um Arbeitsplatz/Status, Gewohnheit.',
    },
    {
      id: 'c40',
      tk: 6,
      f: 'Einweisung planen?',
      b: 'Zielgruppe, Ziele/Inhalte, Ort und Zeit, Methode und Medien, Unterlagen, Erfolgskontrolle.',
    },
    {
      id: 'c41',
      tk: 6,
      f: 'Folgen der Abnahme?',
      b: 'Vergütung fällig, Gewährleistungsfrist beginnt, Gefahr und Beweislast gehen auf den Kunden über. Verweigern nur bei wesentlichen Mängeln.',
    },
    {
      id: 'c42',
      tk: 6,
      f: 'Inhalt Abnahmeprotokoll?',
      b: 'Auftrag, Beteiligte, Datum/Ort, Leistungen, Prüfergebnisse, Mängel mit Frist, Vorbehalte, Unterlagen, Ergebnis, Unterschriften.',
    },
    {
      id: 'c43',
      tk: 6,
      f: 'Mängelarten?',
      b: 'Schlechtleistung (Qualität), Falschlieferung (andere Ware), Minderlieferung (zu wenig). Dazu Montagefehler, falsche Anleitung.',
    },
    {
      id: 'c44',
      tk: 6,
      f: 'Mängel nach Erkennbarkeit?',
      b: 'Offen (sofort sichtbar), versteckt (später erkennbar), arglistig verschwiegen (Verkäufer wusste es).',
    },
    {
      id: 'c45',
      tk: 7,
      f: 'Soll-Ist-Vergleich?',
      b: 'Plan mit Wirklichkeit vergleichen. Abweichung = Ist − Soll, in % = Abweichung ÷ Soll × 100. Danach Ursachen analysieren.',
    },
    {
      id: 'c46',
      tk: 7,
      f: 'Nachkalkulation?',
      b: 'Tatsächliche Kosten nach Abschluss (Material, Stunden × Stundensatz, Fahrt) mit dem Preis vergleichen. Zeigt Gewinn oder Verlust.',
    },
    {
      id: 'c47',
      tk: 7,
      f: 'Lessons Learned?',
      b: 'Was lief gut, was schlecht, was ändern wir? Dokumentieren, für künftige Aufträge nutzen, keine Schuldigen suchen.',
    },
    {
      id: 'c48',
      tk: 7,
      f: 'Nachfolgeaufträge generieren?',
      b: 'Wartungsvertrag, Erweiterung, Schulung, Erneuerung. Bedarf bei Übergabe ansprechen, im Abschlussbericht empfehlen, Kontakt halten.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Verspätete Annahme eines Angebots?',
      b: 'Sie gilt als neuer Antrag. Der Vertrag entsteht erst, wenn der Anbieter zustimmt.',
    },
    {
      id: 'cx2',
      tk: 1,
      f: 'Reaktionszeit und Servicezeit?',
      b: 'Die Uhr läuft nur während der Servicezeit. Freitag 15 Uhr plus 4 h bei Mo–Fr 8–17 Uhr ergibt Montag 10 Uhr.',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Beweislast beim Kauf durch Verbraucher?',
      b: 'In den ersten 12 Monaten wird vermutet, dass der Mangel schon bei der Übergabe da war (§ 477 BGB).',
    },
    {
      id: 'cx4',
      tk: 3,
      f: 'Wie entsteht die Priorität eines Tickets?',
      b: 'Aus Auswirkung (wie viele betroffen?) und Dringlichkeit (wie schnell nötig?). Ganze Firma und dringend = P1.',
    },
  ],
  map: {
    l1: ['c1', 'c2', 'c3', 'c4', 'c5', 'q1', 'q2', 'q3', 'q4', 'q5', 'qx1', 'cx1'],
    l2: ['c6', 'c7', 'c8', 'c9', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'qx2', 'cx2'],
    l3: ['c10', 'c11', 'c12', 'c13', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'qx3'],
    l4: ['c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'q18', 'q19', 'q20', 'q21', 'q22', 'q23', 'qx4', 'cx3'],
    l5: ['c20', 'c21', 'c22', 'c23', 'q24', 'q25', 'q26', 'q27', 'q28', 'q29', 'q30', 'qx5'],
    l6: ['c24', 'c25', 'c26', 'c27', 'c28', 'q31', 'q32', 'q33', 'q34', 'q35', 'q36', 'q37', 'q38', 'qx6', 'cx4'],
    l7: ['c29', 'c30', 'c31', 'c32', 'c33', 'c34', 'q39', 'q40', 'q41', 'q42', 'q43', 'q44', 'q45', 'qx7'],
    l8: ['c35', 'c36', 'c37', 'c38', 'c39', 'q46', 'q47', 'q48', 'q49', 'q50', 'q51', 'q52', 'qx8'],
    l9: ['c40', 'c41', 'c42', 'c43', 'c44', 'q53', 'q54', 'q55', 'q56', 'q57', 'q58', 'qx9'],
    l10: ['c45', 'c46', 'c47', 'c48', 'q59', 'q60', 'q61', 'q62', 'q63', 'q64', 'q65', 'q66', 'q67', 'qx10'],
  },
};

export default fk07;
