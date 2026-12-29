// Fragenkomplex 02: Informieren und Beraten von Kunden und Kundinnen
// (IHK-Prüfungskatalog AP1, LF 1, 2).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk02: FkContent = {
  id: 'fk02',
  nr: '02',
  tks: {
    1: 'Marktsituationen bewerten',
    2: 'Zielgruppengerechte Bedarfsanalyse',
    3: 'Methoden zur Kundenberatung',
    4: 'Informationen aufbereiten und präsentieren',
    5: 'Marketingaktivitäten unterstützen',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Markt, Marktformen, Käufer- und Verkäufermarkt',
      min: 30,
      goal: 'Du kannst Monopol, Oligopol und Polypol nach Anbietern und Nachfragern unterscheiden, Käufer- und Verkäufermarkt erklären und sagen, was das für Preise und Beratung bedeutet.',
      sum: [
        'Ein Markt ist der Ort, an dem Angebot und Nachfrage zusammentreffen. Dort bildet sich der Preis.',
        'Die Marktform zählt Anbieter und Nachfrager. Bei vielen Nachfragern gilt: Monopol (ein Anbieter), Oligopol (wenige), Polypol (viele).',
        'Sind die Nachfrager in der Minderheit, heißt es Nachfragemonopol (einer) oder Nachfrageoligopol (wenige). Die Seite mit weniger Teilnehmern hat meist mehr Macht.',
        'Je mehr Anbieter, desto stärker der Wettbewerb und desto mehr Auswahl hat der Kunde.',
        'Käufermarkt: Angebot größer als Nachfrage, der Käufer ist im Vorteil.',
        'Verkäufermarkt: Nachfrage größer als Angebot, der Verkäufer ist im Vorteil.',
      ],
      feyn: {
        q: 'Erkläre einem neuen Kollegen, warum wir Kunden im Käufermarkt besonders gut beraten müssen.',
        a: 'Im Käufermarkt gibt es mehr Angebot als Nachfrage. Der Kunde kann zwischen vielen Anbietern wählen und Preise vergleichen. Wir gewinnen ihn nur, wenn wir uns abheben: mit guter Beratung, passender Lösung, Service und fairen Preisen. Wer schlecht berät, verliert den Kunden an die Konkurrenz.',
      },
      sections: [
        {
          h: 'Markt, Angebot und Nachfrage',
          body: `<p>Ein <b>Markt</b> ist jeder Ort, an dem <b>Angebot</b> (Verkäufer) und <b>Nachfrage</b> (Käufer) zusammentreffen. Das kann ein Laden sein, ein Onlineshop oder eine Ausschreibung.</p>
<p>Auf dem Markt bildet sich der <b>Preis</b>:</p>
<table class="t"><thead><tr><th>Was ändert sich?</th><th>Preis</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Nachfrage <b>steigt</b></td><td>steigt</td><td>Schulbeginn, viele wollen Notebooks</td></tr>
<tr><td>Nachfrage <b>sinkt</b></td><td>sinkt</td><td>Kaum jemand will noch DVD-Brenner</td></tr>
<tr><td>Angebot <b>steigt</b></td><td>sinkt</td><td>Viele neue Hersteller verkaufen SSDs</td></tr>
<tr><td>Angebot <b>sinkt</b></td><td>steigt</td><td>Eine Chipfabrik fällt aus</td></tr></tbody></table>
<p>Dabei bleibt die jeweils andere Seite gleich. Der <b>Gleichgewichtspreis</b> ist der Preis, bei dem angebotene und nachgefragte Menge gleich sind.</p>
<div class="bsp"><b>Beispiel:</b> Kurz vor Schulbeginn wollen viele Familien Notebooks kaufen. Die Nachfrage steigt, Händler senken ihre Rabatte, der Preis steigt.</div>`,
          check: {
            type: 'mc',
            q: 'Das Angebot an Monitoren steigt stark, die Nachfrage bleibt gleich. Was passiert mit dem Preis?',
            options: ['Er steigt', 'Er sinkt', 'Er bleibt immer gleich', 'Er wird vom Staat festgelegt'],
            answer: 1,
            explain: 'Mehr Angebot bei gleicher Nachfrage: Die Anbieter konkurrieren um die Käufer, der Preis sinkt.',
          },
        },
        {
          h: 'Marktformen: Monopol, Oligopol, Polypol',
          body: `<p>Auf jedem Markt gibt es zwei Seiten: die <b>Anbieter</b> (sie verkaufen) und die <b>Nachfrager</b> (sie kaufen). Die <b>Marktform</b> sagt, <b>wie viele</b> es auf jeder Seite gibt: einen, wenige oder viele.</p>
<p>Zuerst die drei wichtigsten Marktformen. Bei allen dreien gibt es <b>viele Nachfrager</b>. Nur die Zahl der Anbieter ändert sich:</p>
<table class="t"><thead><tr><th>Marktform</th><th>Anbieter</th><th>Nachfrager</th></tr></thead><tbody>
<tr><td><b>Monopol</b></td><td>einer</td><td>viele</td></tr>
<tr><td><b>Oligopol</b></td><td>wenige große</td><td>viele</td></tr>
<tr><td><b>Polypol</b></td><td>viele kleine</td><td>viele</td></tr></tbody></table>
<p>Das bedeutet für den Kunden:</p>
<ul><li><b>Monopol:</b> keine Auswahl, der Anbieter bestimmt den Preis weitgehend selbst.</li>
<li><b>Oligopol:</b> wenig Auswahl, die Anbieter beobachten sich gegenseitig genau.</li>
<li><b>Polypol:</b> große Auswahl, starker Wettbewerb, Preise eher niedrig.</li></ul>
<div class="bsp"><b>Beispiele:</b>
<ul><li><b>Monopol:</b> Ein Ersatzteil liefert nur der Hersteller. Alle Besitzer des Geräts müssen es dort kaufen.</li>
<li><b>Oligopol:</b> In Deutschland gibt es nur wenige Betreiber von Mobilfunknetzen, aber Millionen Kunden.</li>
<li><b>Polypol:</b> Viele Händler verkaufen PC-Zubehör an viele Kunden.</li></ul></div>
<div class="tipp"><b>Prüfungstipp:</b> Merke die Vorsilben: <i>mono</i> = eins, <i>oligo</i> = wenige, <i>poly</i> = viele.</div>`,
          check: {
            type: 'match',
            q: 'Auf allen drei Märkten gibt es viele Nachfrager. Ordne die Marktform zu.',
            pairs: [
              ['ein Anbieter', 'Monopol'],
              ['wenige Anbieter', 'Oligopol'],
              ['viele Anbieter', 'Polypol'],
            ],
            explain: 'mono = eins, oligo = wenige, poly = viele.',
          },
        },
        {
          h: 'Marktformen: Auch die Käufer zählen',
          body: `<p>Es geht auch umgekehrt: Manchmal gibt es viele Anbieter, aber nur einen oder wenige Nachfrager. Dann haben die <b>Käufer</b> die Macht.</p>
<div class="merke"><b>Merke:</b> Die Seite mit <b>weniger</b> Teilnehmern hat meist mehr Macht über den Preis. Die andere Seite kann kaum ausweichen.</div>
<p>So findest du den Namen in zwei Schritten:</p>
<ol><li><b>Auf welcher Seite sind weniger?</b> Bei den Anbietern beginnt der Name mit <i>Angebots-</i>, bei den Nachfragern mit <i>Nachfrage-</i>.</li>
<li><b>Wie viele sind es dort?</b> Bei einem endet der Name auf <i>-monopol</i>, bei wenigen auf <i>-oligopol</i>.</li></ol>
<table class="t"><thead><tr><th>Anbieter</th><th>Nachfrager</th><th>Marktform</th></tr></thead><tbody>
<tr><td>einer</td><td>viele</td><td><b>Angebots&shy;monopol</b> (kurz: Monopol)</td></tr>
<tr><td>wenige</td><td>viele</td><td><b>Angebots&shy;oligopol</b> (kurz: Oligopol)</td></tr>
<tr><td>viele</td><td>viele</td><td><b>Polypol</b></td></tr>
<tr><td>viele</td><td>wenige</td><td><b>Nachfrage&shy;oligopol</b></td></tr>
<tr><td>viele</td><td>einer</td><td><b>Nachfrage&shy;monopol</b></td></tr></tbody></table>
<div class="bsp"><b>Beispiele:</b>
<ul><li><b>Nachfrageoligopol:</b> Viele kleine Hersteller von Lebensmitteln verkaufen an wenige große Supermarktketten. Die Ketten können niedrige Einkaufspreise durchsetzen.</li>
<li><b>Nachfragemonopol:</b> Viele Baufirmen wollen Autobahnen bauen. Es gibt aber nur einen Auftraggeber, den Bund.</li></ul></div>
<p>Sind es auf <b>beiden</b> Seiten nur einer oder nur wenige, heißt die Marktform <b>zweiseitig</b> (Fachwort: bilateral). Beide Seiten brauchen sich dann gegenseitig und müssen verhandeln:</p>
<ul><li><b>Zweiseitiges Monopol:</b> ein Anbieter, ein Nachfrager. Beispiel: Nur eine Firma baut ein Spezialteil, und nur ein Kunde braucht es.</li>
<li><b>Zweiseitiges Oligopol:</b> wenige Anbieter, wenige Nachfrager. Beispiel: Wenige Werften bauen große Kreuzfahrtschiffe, und wenige Reedereien kaufen sie.</li></ul>
<p>Trifft einer auf wenige, spricht man von einem <b>beschränkten Monopol</b>. Bei einem Anbieter und wenigen Nachfragern ist es ein <i>beschränktes Angebotsmonopol</i>, bei wenigen Anbietern und einem Nachfrager ein <i>beschränktes Nachfragemonopol</i>.</p>
<div class="tipp"><b>Prüfungstipp:</b> Der Prüfungskatalog nennt als Beispiele Monopol, Oligopol und Polypol. Lerne diese drei zuerst sicher. Die anderen Namen kannst du mit den zwei Schritten herleiten.</div>`,
          check: {
            type: 'match',
            q: 'Zähle beide Seiten und ordne die Marktform zu.',
            pairs: [
              ['wenige Anbieter, viele Nachfrager', 'Angebotsoligopol'],
              ['viele Anbieter, wenige Nachfrager', 'Nachfrageoligopol'],
              ['viele Anbieter, ein Nachfrager', 'Nachfragemonopol'],
              ['ein Anbieter, ein Nachfrager', 'Zweiseitiges Monopol'],
            ],
            explain:
              'Suche zuerst die Seite mit weniger Teilnehmern: Sie gibt den Namen (Angebots- oder Nachfrage-). Einer heißt Monopol, wenige heißt Oligopol. Gibt es auf beiden Seiten nur einen, ist es ein zweiseitiges Monopol.',
          },
        },
        {
          h: 'Käufermarkt und Verkäufermarkt',
          body: `<table class="t"><thead><tr><th></th><th>Käufermarkt</th><th>Verkäufermarkt</th></tr></thead><tbody>
<tr><td>Situation</td><td>Angebot <b>größer</b> als Nachfrage</td><td>Nachfrage <b>größer</b> als Angebot</td></tr>
<tr><td>Wer ist im Vorteil?</td><td>der Käufer</td><td>der Verkäufer</td></tr>
<tr><td>Preise</td><td>eher sinkend, Rabatte</td><td>eher steigend, kaum Rabatte</td></tr>
<tr><td>Typisch</td><td>viel Werbung, Beratung und Service als Verkaufsargument</td><td>lange Lieferzeiten, Wartelisten</td></tr>
<tr><td>IT-Beispiel</td><td>Standard-Notebooks, USB-Sticks</td><td>Grafikkarten während der Chipkrise 2020 bis 2021</td></tr></tbody></table>
<p>Für die Beratung heißt das: Im Käufermarkt muss man den Kunden mit <b>Qualität, Beratung und Service</b> überzeugen. Im Verkäufermarkt muss man ehrlich über <b>Lieferzeiten</b> informieren und Alternativen anbieten.</p>
<div class="fehler"><b>Typischer Fehler:</b> Käufermarkt mit „viele Käufer“ verwechseln. Bei der <b>Marktform</b> zählst du die <i>Teilnehmer</i>. Bei <b>Käufer- und Verkäufermarkt</b> vergleichst du die <i>Mengen</i>: Käufermarkt heißt mehr Angebot als Nachfrage.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Händler hat volle Lager mit Tastaturen, Kunden kaufen wenig, alle Händler werben mit Rabatten. Welche Marktsituation liegt vor?',
            options: ['Verkäufermarkt', 'Käufermarkt', 'Angebotsmonopol', 'Nachfragemonopol'],
            answer: 1,
            explain: 'Das Angebot ist größer als die Nachfrage. Die Käufer sind im Vorteil: Käufermarkt.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Zielgruppen und Angebote bewerten',
      min: 42,
      goal: 'Du kannst eine Zielgruppe beschreiben und abgrenzen, den Bezugspreis eines Angebots berechnen und Angebote auch nach qualitativen Kriterien vergleichen.',
      sum: [
        'Eine Zielgruppe ist die Gruppe von Kunden, die man mit einem Produkt erreichen will. Man beschreibt sie mit Merkmalen und grenzt sie von anderen ab.',
        'B2C: Privatkunden (Business to Consumer). B2B: Geschäftskunden (Business to Business).',
        'Quantitativ heißt: in Zahlen messbar, vor allem der Preis.',
        'Bezugspreis = Listenpreis − Rabatt − Skonto + Bezugskosten.',
        'Qualitativ heißt: nicht direkt in Euro messbar, zum Beispiel Lieferzeit, Garantie, Service, Zuverlässigkeit.',
      ],
      feyn: {
        q: 'Erkläre, warum das Angebot mit dem niedrigsten Listenpreis nicht automatisch das günstigste ist.',
        a: 'Der Listenpreis ist nur der Startpunkt. Rabatt und Skonto senken den Preis, Versand und Verpackung erhöhen ihn. Erst der Bezugspreis zeigt, was die Ware wirklich kostet. Dazu kommen qualitative Punkte: Ein billiges Angebot mit 8 Wochen Lieferzeit und schlechtem Service kann am Ende teurer werden als ein etwas teureres, das sofort lieferbar ist.',
      },
      sections: [
        {
          h: 'Zielgruppen definieren und abgrenzen',
          body: `<p>Eine <b>Zielgruppe</b> ist die Menge der Kunden, die ein Unternehmen mit einem Produkt oder einer Dienstleistung erreichen will. Wer die Zielgruppe kennt, kann passend beraten, werben und Preise festlegen.</p>
<p>Zuerst unterscheidet man <b>B2C</b> (Business to Consumer, Privatkunden) und <b>B2B</b> (Business to Business, Geschäftskunden). Dann beschreibt man die Zielgruppe mit Merkmalen:</p>
<table class="t"><thead><tr><th>Merkmal</th><th>Privatkunden (B2C)</th><th>Geschäftskunden (B2B)</th></tr></thead><tbody>
<tr><td>demografisch</td><td>Alter, Einkommen, Beruf</td><td>Branche, Unternehmensgröße, Zahl der Arbeitsplätze</td></tr>
<tr><td>geografisch</td><td>Wohnort, Region</td><td>Standort, Region</td></tr>
<tr><td>psychografisch</td><td>Interessen, Werte, Lebensstil</td><td>Unternehmenskultur, Haltung zu Neuem</td></tr>
<tr><td>Verhalten</td><td>Kaufhäufigkeit, Preisbewusstsein</td><td>Einkaufsweg, Budget, Entscheidungswege</td></tr></tbody></table>
<p><b>Abgrenzen</b> heißt: festlegen, wer <i>nicht</i> zur Zielgruppe gehört. So setzt man Zeit und Werbebudget gezielt ein.</p>
<div class="bsp"><b>Beispiel:</b> Zielgruppe für einen Wartungsvertrag: Arztpraxen und Kanzleien in der Region mit 5 bis 30 Arbeitsplätzen ohne eigene IT-Abteilung. Nicht dazu gehören Großunternehmen mit eigener IT und Privatkunden.</div>
<p><b>Marktbeobachtung:</b> Zur Zielgruppe gehört auch der Blick auf die Wettbewerber. Was bieten sie an, zu welchem Preis, mit welchen Bedingungen?</p>
<table class="t"><thead><tr><th>Begriff</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Marktanalyse</td><td>einmalige Untersuchung zu einem Zeitpunkt</td><td>Welche Systemhäuser gibt es heute in der Region?</td></tr>
<tr><td>Marktbeobachtung</td><td>laufende Untersuchung über längere Zeit</td><td>jeden Monat Preise der Wettbewerber notieren</td></tr>
<tr><td>Marktprognose</td><td>Vorhersage aus Analyse und Beobachtung</td><td>Nachfrage nach Cloud-Diensten steigt</td></tr></tbody></table>
<div class="bsp"><b>Wettbewerber vergleichen (Wartung pro Arbeitsplatz und Monat):</b><br>Wir: 39 €, Reaktion in 4 Stunden, Kündigung monatlich.<br>Wettbewerber A: 29 €, Reaktion am nächsten Tag, 24 Monate Laufzeit.<br><b>Schluss:</b> A ist billiger, aber langsamer und bindet länger. Für Praxen ohne eigene IT werben wir mit schneller Hilfe und kurzer Laufzeit.</div>`,
          check: {
            type: 'mc',
            q: 'Welches Merkmal beschreibt eine B2B-Zielgruppe demografisch?',
            options: [
              'Lebensstil der Kunden',
              'Zahl der Arbeitsplätze im Unternehmen',
              'Lieblingsfarbe',
              'Wohnort der Mitarbeitenden',
            ],
            answer: 1,
            explain:
              'Bei Geschäftskunden gehören Branche, Unternehmensgröße und Zahl der Arbeitsplätze zu den demografischen Merkmalen.',
          },
        },
        {
          h: 'Quantitativ vergleichen: der Bezugspreis',
          body: `<p>Beim <b>quantitativen</b> Vergleich zählen Zahlen, vor allem der Preis. Damit man Angebote fair vergleichen kann, berechnet man für jedes Angebot den <b>Bezugspreis</b> (auch Einstandspreis):</p>
<table class="t"><tbody>
<tr><td></td><td>Listeneinkaufspreis</td><td>Preis laut Angebot (Menge × Stückpreis)</td></tr>
<tr><td>−</td><td>Liefererrabatt</td><td>Nachlass, z. B. Mengenrabatt</td></tr>
<tr><td>=</td><td><b>Zieleinkaufspreis</b></td><td></td></tr>
<tr><td>−</td><td>Liefererskonto</td><td>Nachlass für schnelle Zahlung, vom Zieleinkaufspreis berechnet</td></tr>
<tr><td>=</td><td><b>Bareinkaufspreis</b></td><td></td></tr>
<tr><td>+</td><td>Bezugskosten</td><td>Versand, Verpackung, Transportversicherung</td></tr>
<tr><td>=</td><td><b>Bezugspreis</b></td><td>was die Ware wirklich kostet</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> 10 Monitore zu je 200,00 €, 10 % Rabatt, 2 % Skonto, 30,00 € Versand.<br>
Listenpreis 2.000,00 € − 200,00 € Rabatt = 1.800,00 € Zieleinkaufspreis<br>
1.800,00 € − 36,00 € Skonto = 1.764,00 € Bareinkaufspreis<br>
1.764,00 € + 30,00 € Versand = <b>1.794,00 € Bezugspreis</b></div>
<div class="fehler"><b>Typischer Fehler:</b> Skonto vom Listenpreis berechnen. Skonto wird immer vom <i>Zieleinkaufspreis</i> abgezogen, also nach dem Rabatt.</div>`,
          check: {
            type: 'num',
            q: 'Angebot: 5 Dockingstations zu je 120,00 €, 5 % Rabatt, 2 % Skonto, 15,00 € Versand. Wie hoch ist der Bezugspreis in Euro?',
            answer: 573.6,
            tol: 0.01,
            unit: '€',
            explain:
              '5 × 120 = 600,00 €. − 5 % (30,00 €) = 570,00 €. − 2 % Skonto (11,40 €) = 558,60 €. + 15,00 € Versand = 573,60 €.',
          },
        },
        {
          h: 'Qualitativ vergleichen',
          body: `<p><b>Qualitative</b> Kriterien lassen sich nicht direkt in Euro ausdrücken, sind aber oft genauso wichtig:</p>
<ul><li><b>Lieferzeit</b> und Liefertreue: Ist die Ware rechtzeitig da?</li>
<li><b>Garantie</b> (freiwillig vom Hersteller oder Händler) und <b>Gewährleistung</b> (gesetzlich, bei neuer Ware in der Regel 2 Jahre)</li>
<li><b>Service und Support:</b> Vor-Ort-Service, Reaktionszeit, Ansprechpartner</li>
<li><b>Qualität und Zuverlässigkeit</b> des Produkts und des Lieferanten</li>
<li><b>Kompatibilität</b> mit der vorhandenen IT</li>
<li><b>Umwelt und Nachhaltigkeit:</b> Energieverbrauch, Rücknahme, Siegel</li></ul>
<p>Um quantitative und qualitative Kriterien gemeinsam zu bewerten, nutzt man die <b>Nutzwertanalyse</b> (Lektion 8).</p>
<div class="merke"><b>Merke:</b> Das billigste Angebot ist nicht automatisch das wirtschaftlichste. Ausfallzeiten, lange Lieferzeiten oder schlechter Support kosten auch Geld.</div>
<div class="bsp"><b>Beispiel:</b> Angebot A kostet 1.794 €, Lieferzeit 6 Wochen, Support nur per E-Mail. Angebot B kostet 1.850 €, sofort lieferbar, Vor-Ort-Service. Die neuen Mitarbeitenden fangen in 2 Wochen an. <b>Empfehlung:</b> B. Es kostet 56 € mehr, aber nur B ist rechtzeitig da.</div>`,
          check: {
            type: 'multi',
            q: 'Welche Kriterien sind qualitativ? (mehrere richtig)',
            options: [
              'Reaktionszeit des Supports',
              'Listenpreis',
              'Zuverlässigkeit des Lieferanten',
              'Höhe des Skontos',
            ],
            answer: [0, 2],
            explain:
              'Die Reaktionszeit beschreibt den Service, die Zuverlässigkeit den Lieferanten. Beides steht nicht direkt in Euro im Angebot. Listenpreis und Skonto sind Zahlen in Euro oder Prozent, also quantitativ.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 2,
      title: 'Bedarfsanalyse: Daten erheben, auswerten, Arbeitsplätze planen',
      min: 45,
      goal: 'Du kannst eine Bedarfsanalyse mit eigener Befragung und vorhandenen Daten durchführen, Ergebnisse auswerten und die wichtigsten Anforderungen an Büroarbeitsplätze nennen.',
      sum: [
        'Primärerhebung: eigene, neue Daten (Befragung, Beobachtung, Interview).',
        'Sekundärerhebung: vorhandene Daten auswerten (Inventarliste, Ticketstatistik, Studien).',
        'Gute Fragen sind kurz, neutral und fragen nur eine Sache. Keine Suggestivfragen.',
        'Befragungen müssen den Datenschutz beachten: Zweck nennen, möglichst anonym.',
        'Bildschirmarbeitsplätze regeln die Arbeitsstättenverordnung (Anhang 6) und die ASR. Beispiele: mindestens 500 Lux, Sehabstand mindestens 50 cm.',
      ],
      feyn: {
        q: 'Ein Kunde will 30 neue Arbeitsplätze. Erkläre, wie du seinen Bedarf ermittelst.',
        a: 'Zuerst werte ich vorhandene Daten aus: Inventarliste, Alter der Geräte, Tickets zu häufigen Problemen. Dann frage ich gezielt nach: mit einem kurzen Fragebogen an die Mitarbeitenden und einem Gespräch mit der Abteilungsleitung. Ich frage, welche Programme genutzt werden, ob mobil gearbeitet wird und welche Peripherie gebraucht wird. Die Ergebnisse fasse ich in Zahlen zusammen, prüfe die gesetzlichen Anforderungen an Bildschirmarbeitsplätze und leite daraus die Ausstattung ab.',
      },
      sections: [
        {
          h: 'Eigene Daten oder vorhandene Daten?',
          body: `<p>Für eine <b>Bedarfsanalyse</b> braucht man Informationen. Es gibt zwei Wege:</p>
<table class="t"><thead><tr><th></th><th>Primärerhebung (eigene Datenerhebung)</th><th>Sekundärerhebung (vorhandene Daten)</th></tr></thead><tbody>
<tr><td>Was?</td><td>neue Daten selbst sammeln</td><td>bereits vorhandene Daten auswerten</td></tr>
<tr><td>Beispiele</td><td>Kundenbefragung, Interview, Beobachtung am Arbeitsplatz, Test</td><td>Inventarliste, Ticketstatistik, Lizenzübersicht, Herstellerangaben, Studien</td></tr>
<tr><td>Vorteile</td><td>genau auf die Frage zugeschnitten, aktuell</td><td>schnell, günstig</td></tr>
<tr><td>Nachteile</td><td>aufwendig, kostet Zeit</td><td>evtl. veraltet oder für einen anderen Zweck erhoben</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> Meist beginnt man mit vorhandenen Daten und ergänzt dann gezielt durch eine eigene Befragung.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Methode ist eine Sekundärerhebung?',
            options: [
              'Interview mit der Abteilungsleitung',
              'Auswertung der Ticketstatistik des letzten Jahres',
              'Online-Fragebogen an alle Mitarbeitenden',
              'Beobachtung der Arbeit am Empfang',
            ],
            answer: 1,
            explain:
              'Die Ticketstatistik ist schon vorhanden und wird nur ausgewertet. Alles andere erzeugt neue Daten.',
          },
        },
        {
          h: 'Eine Kundenbefragung planen',
          body: `<p>Eine Befragung plant man in Schritten: <b>Ziel festlegen → Befragte auswählen → Methode wählen → Fragen formulieren → testen → durchführen → auswerten</b>.</p>
<table class="t"><thead><tr><th>Fragetyp</th><th>Beispiel</th><th>Eignung</th></tr></thead><tbody>
<tr><td>offene Frage</td><td>„Welche Programme nutzen Sie täglich?“</td><td>viele Details, aber schwer auszuwerten</td></tr>
<tr><td>geschlossene Frage</td><td>„Arbeiten Sie im Homeoffice? Ja / Nein“</td><td>leicht auszuwerten</td></tr>
<tr><td>Auswahlfrage</td><td>„Wie viele Monitore brauchen Sie? 1 / 2 / 3“</td><td>leicht auszuwerten</td></tr>
<tr><td>Skalenfrage</td><td>„Wie zufrieden sind Sie mit Ihrem PC? 1 bis 5“</td><td>Meinungen in Zahlen</td></tr></tbody></table>
<p><b>Regeln für gute Fragen:</b> kurz und verständlich, nur eine Sache pro Frage, neutral formuliert. „Sind PC und Drucker schnell genug?“ sind zwei Fragen in einer. Eine <b>Suggestivfrage</b> legt die Antwort schon nahe und verfälscht das Ergebnis.</p>
<p><b>Datenschutz:</b> Zweck der Befragung nennen, nur nötige Daten erheben, wenn möglich anonym befragen.</p>
<div class="bsp"><b>Suggestivfrage:</b> „Sie finden doch sicher auch, dass Ihr alter PC viel zu langsam ist?“<br><b>Neutral:</b> „Wie bewerten Sie die Geschwindigkeit Ihres PCs? 1 (sehr langsam) bis 5 (sehr schnell)“</div>
<p><b>Welche Methode passt?</b></p>
<table class="t"><thead><tr><th>Methode</th><th>Vorteil</th><th>Nachteil</th></tr></thead><tbody>
<tr><td>Online-Fragebogen</td><td>günstig, schnell, viele Personen</td><td>oft wenige Antworten, keine Rückfragen</td></tr>
<tr><td>persönliches Interview</td><td>Rückfragen möglich, viele Details</td><td>braucht viel Zeit, schwer zu vergleichen</td></tr>
<tr><td>Telefon</td><td>schnell, Rückfragen möglich</td><td>stört bei der Arbeit, nichts zu zeigen</td></tr>
<tr><td>Beobachtung</td><td>zeigt, was wirklich passiert</td><td>aufwendig, Menschen fühlen sich kontrolliert</td></tr></tbody></table>
<p><b>Wen befragen?</b> Bei einer <b>Vollerhebung</b> fragt man alle, zum Beispiel alle 30 Mitarbeitenden. Bei einer <b>Stichprobe</b> (Teilerhebung) fragt man nur einen Teil, zum Beispiel 200 von 5.000 Kunden. Die Stichprobe muss alle Gruppen gut abbilden, sonst stimmt das Ergebnis nicht.</p>`,
          check: {
            type: 'mc',
            q: 'Welche Frage ist eine Suggestivfrage?',
            options: [
              'Wie viele Stunden arbeiten Sie täglich am PC?',
              'Sie wünschen sich doch bestimmt auch einen zweiten Monitor?',
              'Nutzen Sie Videokonferenzen? Ja / Nein',
              'Welche Programme nutzen Sie täglich?',
            ],
            answer: 1,
            explain: 'Die Frage gibt die gewünschte Antwort vor („doch bestimmt“). Das verfälscht das Ergebnis.',
          },
        },
        {
          h: 'Ergebnisse auswerten',
          body: `<p>Geschlossene Fragen wertet man mit <b>Häufigkeiten</b> und <b>Prozentwerten</b> aus:</p>
<div class="formel">Anteil in % = Anzahl der Nennungen ÷ Anzahl der Befragten × 100</div>
<div class="bsp"><b>Beispiel:</b> 40 Mitarbeitende wurden befragt, 28 wünschen einen zweiten Monitor.<br>28 ÷ 40 × 100 = <b>70 %</b></div>
<p>Bei Skalenfragen bildet man den <b>Durchschnitt</b> (Mittelwert): alle Werte addieren und durch die Anzahl teilen.</p>
<p>Die Ergebnisse stellt man übersichtlich dar, zum Beispiel als Tabelle oder Balkendiagramm, und leitet daraus den <b>Bedarf</b> ab: Was wird wie oft gebraucht?</p>
<div class="bsp"><b>Beispiel Durchschnitt:</b> Fünf Personen bewerten ihren PC mit 2, 3, 2, 4 und 1.<br>(2 + 3 + 2 + 4 + 1) ÷ 5 = 12 ÷ 5 = <b>2,4</b> von 5. Die Geräte werden eher schlecht bewertet.</div>
<div class="bsp"><b>Vom Ergebnis zum Bedarf:</b> 28 von 40 Personen brauchen einen zweiten Monitor. Im Lager stehen noch 9 passende. Zu kaufen: 28 − 9 = <b>19 Monitore</b>.</div>
<p><b>Vorhandene Daten auswerten:</b> Das geht genauso. Aus einer Inventarliste liest du zum Beispiel ab, wie viele PCs älter als 5 Jahre sind oder weniger als 8 GB RAM haben. Diese Geräte tauschst du zuerst aus.</p>`,
          check: {
            type: 'num',
            q: '25 Mitarbeitende wurden befragt. 15 arbeiten regelmäßig im Homeoffice. Wie viel Prozent sind das?',
            answer: 60,
            tol: 0,
            unit: '%',
            explain: '15 ÷ 25 × 100 = 60 %.',
          },
        },
        {
          h: 'Anforderungen an Büroarbeitsplätze',
          body: `<p>Für Bildschirmarbeitsplätze gelten die <b>Arbeitsstättenverordnung</b> (ArbStättV, besonders Anhang 6 „Bildschirmarbeitsplätze“) und die <b>Technischen Regeln für Arbeitsstätten</b> (ASR). Die DGUV (gesetzliche Unfallversicherung) gibt praktische Empfehlungen. Wichtige Werte:</p>
<table class="t"><thead><tr><th>Bereich</th><th>Anforderung</th></tr></thead><tbody>
<tr><td>Beleuchtung</td><td>mindestens 500 Lux am Arbeitsplatz für Büroarbeit (ASR A3.4)</td></tr>
<tr><td>Bildschirm</td><td>Sehabstand mindestens 50 cm, oberste Zeile höchstens auf Augenhöhe, blendfrei, Bildschirm seitlich zum Fenster</td></tr>
<tr><td>Raumtemperatur</td><td>mindestens 20 °C bei sitzender Tätigkeit (ASR A3.5)</td></tr>
<tr><td>Arbeitsfläche</td><td>empfohlen mindestens 160 × 80 cm (DGUV)</td></tr>
<tr><td>Bewegungsfläche</td><td>mindestens 1,5 m² am Arbeitsplatz</td></tr>
<tr><td>Stuhl</td><td>höhenverstellbar, Rückenlehne verstellbar, kippsicher (Fünf-Rollen-Fuß)</td></tr>
<tr><td>Software</td><td>passend zur Aufgabe, leicht zu bedienen</td></tr></tbody></table>
<p>Dazu kommen Pausen oder Tätigkeitswechsel und das Angebot einer Augenuntersuchung (Angebotsvorsorge).</p>
<div class="merke"><b>Merke:</b> Ergonomie ist kein Luxus. Gute Arbeitsplätze verhindern Rückenschmerzen und Augenprobleme und sind gesetzlich vorgeschrieben.</div>`,
          check: {
            type: 'mc',
            q: 'Wie hoch sollte die Beleuchtungsstärke an einem Büroarbeitsplatz mindestens sein?',
            options: ['100 Lux', '300 Lux', '500 Lux', '2.000 Lux'],
            answer: 2,
            explain: 'Nach ASR A3.4 sind für Büroarbeit mindestens 500 Lux vorgesehen.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 3,
      title: 'Kommunikationsmodelle: Sender-Empfänger und 4 Ohren',
      min: 34,
      goal: 'Du kannst das Sender-Empfänger-Modell und das 4-Ohren-Modell erklären, auf Kundengespräche anwenden und Missverständnisse vermeiden.',
      sum: [
        'Sender-Empfänger-Modell: Der Sender codiert eine Nachricht, der Empfänger decodiert sie. Störungen können die Nachricht verfälschen.',
        'Verständigung klappt nur, wenn beide einen gemeinsamen Zeichenvorrat haben, zum Beispiel dieselben Fachbegriffe.',
        '4-Ohren-Modell (Schulz von Thun): Jede Nachricht hat Sachinhalt, Selbstkundgabe, Beziehung und Appell.',
        'Missverständnisse entstehen, wenn der Empfänger mit einem anderen Ohr hört, als der Sender gemeint hat.',
        'Aktives Zuhören und Nachfragen helfen, Missverständnisse zu vermeiden.',
      ],
      feyn: {
        q: 'Ein Kunde sagt: „Der Server ist ja schon wieder ausgefallen.“ Erkläre mit dem 4-Ohren-Modell, was er alles sagen könnte.',
        a: 'Sachinhalt: Der Server läuft nicht. Selbstkundgabe: Ich bin genervt und mache mir Sorgen. Beziehung: Ich traue euch nicht mehr ganz zu, dass ihr das im Griff habt. Appell: Kümmert euch sofort darum und sorgt dafür, dass es nicht wieder passiert. Wer nur auf der Sachebene antwortet, übergeht den Ärger des Kunden. Besser ist es, Verständnis zu zeigen und dann die Lösung zu nennen.',
      },
      sections: [
        {
          h: 'Das Sender-Empfänger-Modell',
          body: `<p>Das <b>Sender-Empfänger-Modell</b> (nach Shannon und Weaver) beschreibt Kommunikation als Übertragung:</p>
<ol><li>Der <b>Sender</b> hat einen Gedanken und <b>codiert</b> ihn in Zeichen (Worte, Gesten, Text).</li>
<li>Die <b>Nachricht</b> wird über einen <b>Kanal</b> übertragen (Gespräch, Telefon, E-Mail).</li>
<li>Der <b>Empfänger</b> <b>decodiert</b> die Zeichen und versteht sie auf seine Weise.</li>
<li>Durch <b>Rückmeldung</b> (Feedback) zeigt der Empfänger, wie er die Nachricht verstanden hat.</li></ol>
<p><b>Störungen</b> können die Nachricht verfälschen: Lärm, schlechte Verbindung, aber auch <b>unterschiedlicher Zeichenvorrat</b>. Benutzt die IT-Fachkraft Fachbegriffe, die der Kunde nicht kennt, kommt die Nachricht nicht an.</p>
<div class="bsp"><b>Beispiel:</b> „Ihr DHCP-Lease ist abgelaufen“ versteht ein Laie nicht. Besser: „Ihr PC hat gerade keine Netzwerkadresse bekommen. Ich starte die Verbindung neu.“</div>`,
          check: {
            type: 'mc',
            q: 'Ein Kunde versteht die Erklärung nicht, weil sie voller Fachbegriffe ist. Was ist laut Sender-Empfänger-Modell die Ursache?',
            options: [
              'Der Kanal ist zu langsam',
              'Sender und Empfänger haben keinen gemeinsamen Zeichenvorrat',
              'Der Empfänger hat kein Feedback gegeben',
              'Die Nachricht war zu kurz',
            ],
            answer: 1,
            explain:
              'Die Zeichen (Fachbegriffe) sind dem Empfänger nicht bekannt. Er kann die Nachricht nicht richtig decodieren.',
          },
        },
        {
          h: 'Das 4-Ohren-Modell nach Schulz von Thun',
          body: `<p>Friedemann Schulz von Thun sagt: Jede Nachricht hat <b>vier Seiten</b>. Der Sender spricht mit „vier Schnäbeln“, der Empfänger hört mit „vier Ohren“.</p>
<table class="t"><thead><tr><th>Seite</th><th>Frage</th><th>Beispiel: Kunde sagt „Der Drucker druckt schon wieder nicht.“</th></tr></thead><tbody>
<tr><td><b>Sachinhalt</b></td><td>Worüber informiere ich?</td><td>Der Drucker funktioniert nicht.</td></tr>
<tr><td><b>Selbstkundgabe</b> (Selbstoffenbarung)</td><td>Was zeige ich von mir?</td><td>Ich bin genervt und unter Zeitdruck.</td></tr>
<tr><td><b>Beziehung</b></td><td>Was halte ich von dir, wie stehen wir zueinander?</td><td>Ihr bekommt das Problem nicht in den Griff.</td></tr>
<tr><td><b>Appell</b></td><td>Wozu will ich dich bringen?</td><td>Repariert ihn sofort und dauerhaft!</td></tr></tbody></table>
<p>Ein <b>Missverständnis</b> entsteht, wenn der Empfänger mit einem anderen Ohr hört, als gemeint war. Hört die IT-Fachkraft nur das Beziehungsohr („Er hält mich für unfähig“), reagiert sie vielleicht beleidigt statt lösungsorientiert.</p>
<div class="tipp"><b>Prüfungstipp:</b> In Aufgaben musst du oft eine Aussage den vier Seiten zuordnen. Frag dich bei jeder Seite die passende Frage aus der Tabelle.</div>`,
          check: {
            type: 'match',
            q: 'Kundin: „Ich warte jetzt schon seit zwei Stunden auf einen Rückruf.“ Ordne zu.',
            pairs: [
              ['Ich habe zwei Stunden gewartet.', 'Sachinhalt'],
              ['Ich bin verärgert.', 'Selbstkundgabe'],
              ['Ihr nehmt mich nicht ernst.', 'Beziehung'],
              ['Ruft mich sofort zurück!', 'Appell'],
            ],
            explain:
              'Sachinhalt: die reine Information. Selbstkundgabe: das eigene Gefühl. Beziehung: wie die Kundin den Service sieht. Appell: was sie erreichen will.',
          },
        },
        {
          h: 'Missverständnisse vermeiden',
          body: `<ul><li><b>Aktives Zuhören:</b> aufmerksam zuhören, nicht unterbrechen, Blickkontakt, kurze Bestätigungen („Ich verstehe“).</li>
<li><b>Paraphrasieren:</b> mit eigenen Worten wiederholen, was man verstanden hat: „Wenn ich Sie richtig verstehe, …“</li>
<li><b>Nachfragen:</b> bei Unklarheit offen fragen, statt zu raten.</li>
<li><b>Ich-Botschaften</b> statt Du-Vorwürfe: „Ich brauche noch die Fehlermeldung“ statt „Sie haben mir die Fehlermeldung nicht geschickt“.</li>
<li><b>Fachbegriffe erklären</b> oder vermeiden, wenn der Kunde Laie ist.</li>
<li><b>Gefühle ansprechen</b>, bevor man die Sache löst: „Ich verstehe, dass das ärgerlich ist.“</li></ul>
<div class="bsp"><b>So klingt das im Gespräch:</b><br>Kunde: „Nichts geht mehr, und keiner hilft mir!“<br>Du: „Das ist ärgerlich, das verstehe ich.“ (Gefühl ansprechen)<br>Du: „Was genau passiert, wenn Sie sich anmelden?“ (offen nachfragen)<br>Kunde: „Da steht, mein Konto ist gesperrt.“<br>Du: „Sie kommen also nicht hinein, weil das Konto gesperrt ist. Richtig?“ (paraphrasieren)<br>Du: „Ich entsperre es jetzt. In zwei Minuten können Sie es noch einmal versuchen.“ (klarer nächster Schritt)</div>
<p>Auch <b>Körpersprache und Stimme</b> gehören zur Nachricht (nonverbale und paraverbale Kommunikation). Passen sie nicht zu den Worten, glaubt man eher der Stimme und dem Gesicht.</p>`,
          check: {
            type: 'mc',
            q: 'Welche Antwort ist ein Beispiel für Paraphrasieren?',
            options: [
              '„Das kann nicht sein.“',
              '„Wenn ich Sie richtig verstehe, startet der PC, aber das Netzlaufwerk fehlt?“',
              '„Haben Sie es schon mal neu gestartet?“',
              '„Da müssen Sie etwas falsch gemacht haben.“',
            ],
            answer: 1,
            explain:
              'Beim Paraphrasieren gibt man das Gehörte mit eigenen Worten wieder und prüft so, ob man richtig verstanden hat.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 3,
      title: 'Kunden beraten: Bedarf ermitteln und Angebote unterbreiten',
      min: 40,
      goal: 'Du kannst ein Beratungsgespräch situationsgerecht führen, mit passenden Fragetechniken den Bedarf ermitteln und ein vollständiges Angebot unterbreiten.',
      sum: [
        'Situationsgerecht heißt: Sprache, Kanal und Ton an Kunde und Lage anpassen.',
        'Offene Fragen (W-Fragen) ermitteln den Bedarf, geschlossene Fragen bestätigen, Alternativfragen helfen bei der Entscheidung.',
        'Im Gespräch Nutzen statt nur Merkmale nennen: Was hat der Kunde davon?',
        'Ein Angebot nennt Art, Menge, Preis, Liefer- und Zahlungsbedingungen und ist rechtlich bindend.',
        'Eine Anfrage ist unverbindlich. Klauseln wie „freibleibend“ machen ein Angebot unverbindlich.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen einem Merkmal und einem Nutzen an einem Beispiel.',
        a: 'Ein Merkmal ist eine Eigenschaft des Produkts, zum Beispiel „Das Notebook hat 16 GB RAM“. Der Nutzen sagt, was der Kunde davon hat: „Sie können Excel, Teams und den Browser gleichzeitig nutzen, ohne dass etwas hängt.“ Kunden kaufen den Nutzen, nicht die Zahl.',
      },
      sections: [
        {
          h: 'Situationsgerecht kommunizieren',
          body: `<p>Gute Beratung passt sich dem Kunden und der Situation an:</p>
<ul><li><b>Wissen des Kunden:</b> Mit einem Laien einfach und mit Beispielen sprechen. Mit einem IT-Leiter darf man Fachbegriffe benutzen.</li>
<li><b>Kanal:</b> Telefon (schnell, aber nichts schriftlich), E-Mail (dokumentiert, gut für Angebote), persönliches Gespräch (am besten für komplexe Beratung).</li>
<li><b>Stimmung:</b> Ein verärgerter Kunde braucht zuerst Verständnis, dann eine Lösung.</li></ul>
<p><b>Umgang mit Beschwerden:</b></p>
<ol><li>ruhig bleiben und ausreden lassen</li><li>Verständnis zeigen</li><li>Sachverhalt klären und zusammenfassen</li><li>Lösung anbieten und Termin nennen</li><li>nachfassen: Ist das Problem wirklich gelöst?</li></ol>
<div class="merke"><b>Merke:</b> Eine Beschwerde ist eine Chance. Ein gut gelöstes Problem macht Kunden oft treuer als vorher.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die Schritte bei einer Kundenbeschwerde in eine sinnvolle Reihenfolge.',
            items: [
              'ausreden lassen',
              'Verständnis zeigen',
              'Sachverhalt klären',
              'Lösung anbieten',
              'nachfassen, ob es gelöst ist',
            ],
            explain:
              'Erst zuhören und Verständnis zeigen, dann die Sache klären und lösen. Zum Schluss prüfen, ob der Kunde zufrieden ist.',
          },
        },
        {
          h: 'Bedarf ermitteln mit Fragetechniken',
          body: `<p>Ein Beratungsgespräch läuft meist so ab: <b>Kontakt aufnehmen → Bedarf ermitteln → Lösung vorstellen → Einwände behandeln → Abschluss</b>.</p>
<table class="t"><thead><tr><th>Fragetechnik</th><th>Beispiel</th><th>Wofür?</th></tr></thead><tbody>
<tr><td><b>offene Frage</b> (W-Frage)</td><td>„Wofür nutzen Sie das Notebook hauptsächlich?“</td><td>Bedarf ermitteln, Kunde erzählt viel</td></tr>
<tr><td><b>geschlossene Frage</b></td><td>„Brauchen Sie einen LAN-Anschluss?“</td><td>Details klären, Antwort ja oder nein</td></tr>
<tr><td><b>Alternativfrage</b></td><td>„Möchten Sie lieber 14 oder 15,6 Zoll?“</td><td>Entscheidung erleichtern</td></tr>
<tr><td><b>Kontrollfrage</b></td><td>„Habe ich Sie richtig verstanden, dass …?“</td><td>Verständnis sichern</td></tr></tbody></table>
<p>Bei der Lösung nennt man den <b>Nutzen</b>, nicht nur das Merkmal: <i>Merkmal</i> „SSD mit 1 TB“ → <i>Nutzen</i> „Ihre Fotos und Projekte haben Platz, und der PC startet in Sekunden“.</p>
<div class="fehler"><b>Typischer Fehler:</b> Gleich ein Produkt empfehlen, ohne den Bedarf zu kennen. Erst fragen, dann beraten.</div>
<p><b>Einwände behandeln:</b> Ein Einwand ist kein Nein, sondern oft eine offene Frage. Gehe in drei Schritten vor: Verständnis zeigen, Grund erfragen, mit Nutzen antworten.</p>
<div class="bsp"><b>Kunde:</b> „Das ist mir zu teuer.“<br><b>Du:</b> „Verstehe, der Preis ist wichtig. Womit vergleichen Sie?“<br><b>Kunde:</b> „Im Internet kostet es 80 € weniger.“<br><b>Du:</b> „Bei uns sind Einrichtung, Datenübernahme und ein Ansprechpartner vor Ort dabei. Im Internet kommt das noch dazu.“</div>`,
          check: {
            type: 'mc',
            q: 'Welche Frage eignet sich am besten, um den Bedarf zu Beginn zu ermitteln?',
            options: [
              '„Wollen Sie das Modell X?“',
              '„Welche Aufgaben erledigen Sie täglich am Computer?“',
              '„Zahlen Sie bar oder mit Karte?“',
              '„Brauchen Sie eine Maus? Ja oder nein?“',
            ],
            answer: 1,
            explain: 'Eine offene W-Frage lässt den Kunden erzählen. So erfährt man den tatsächlichen Bedarf.',
          },
        },
        {
          h: 'Ein Angebot unterbreiten',
          body: `<p>Nach der Beratung erstellt man ein <b>Angebot</b>. Es sollte enthalten:</p>
<ul><li>Art und Güte der Ware oder Leistung (genaue Bezeichnung)</li><li>Menge</li><li>Preis (netto, Umsatzsteuer, brutto) und Preisnachlässe (Rabatt, Skonto)</li><li>Lieferbedingungen und Lieferzeit</li><li>Zahlungsbedingungen (z. B. „zahlbar innerhalb von 30 Tagen, bei Zahlung innerhalb von 10 Tagen 2 % Skonto“)</li><li>Gültigkeit (Bindefrist)</li></ul>
<p><b>Rechtliches:</b></p>
<ul><li>Eine <b>Anfrage</b> des Kunden ist <b>unverbindlich</b>.</li>
<li>Ein <b>Angebot</b> ist eine Willenserklärung und <b>bindend</b>. Nimmt der Kunde es rechtzeitig an, ist ein Kaufvertrag geschlossen.</li>
<li>Ohne Frist gilt: Unter Anwesenden (auch am Telefon) muss sofort angenommen werden. Unter Abwesenden (Brief, E-Mail) so lange, wie man unter normalen Umständen eine Antwort erwarten kann.</li>
<li>Mit <b>Freizeichnungsklauseln</b> wie „freibleibend“ oder „unverbindlich“ ist das Angebot nicht bindend. „Solange der Vorrat reicht“ begrenzt nur die Menge.</li>
<li>Werbung, Kataloge und Onlineshops sind <b>keine Angebote</b>, sondern eine Aufforderung an den Kunden, selbst ein Angebot abzugeben.</li></ul>`,
          check: {
            type: 'mc',
            q: 'Ein Systemhaus schickt ein Angebot mit dem Vermerk „freibleibend“. Was bedeutet das?',
            options: [
              'Die Lieferung ist kostenlos',
              'Das Angebot ist unverbindlich',
              'Der Kunde muss sofort zahlen',
              'Das Angebot gilt für immer',
            ],
            answer: 1,
            explain: '„Freibleibend“ ist eine Freizeichnungsklausel. Der Anbieter ist an das Angebot nicht gebunden.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 4,
      title: 'Technische und kaufmännische Texte auf Deutsch und Englisch',
      min: 36,
      goal: 'Du kannst Datenblätter und kaufmännische Belege lesen, die wichtigsten englischen Fachbegriffe übersetzen und englische Texte für den Kunden auswerten.',
      sum: [
        'Technische Texte: Datenblatt (data sheet), Handbuch (manual), Spezifikation.',
        'Kaufmännische Belege im Ablauf: Anfrage, Angebot, Bestellung, Auftragsbestätigung, Lieferschein, Rechnung.',
        'Beim Lesen englischer Texte: zuerst Überschriften und Zahlen, dann gezielt die wichtigen Sätze.',
        'Englisch: quote/quotation = Angebot, invoice = Rechnung, warranty = Garantie, lead time = Lieferzeit.',
      ],
      feyn: {
        q: 'Ein Kunde gibt dir ein englisches Datenblatt einer USV und fragt, ob sie reicht. Wie gehst du vor?',
        a: 'Ich suche zuerst die Kennzahlen: Leistung in VA und Watt (capacity, output power), Überbrückungszeit (runtime) bei bestimmter Last und die Anschlüsse (outlets). Dann vergleiche ich mit dem Bedarf des Kunden, also der Leistung seiner Geräte und der Zeit, die er überbrücken will. Zum Schluss erkläre ich ihm das Ergebnis auf Deutsch und ohne Fachchinesisch.',
      },
      sections: [
        {
          h: 'Technische Texte und englische Fachbegriffe',
          body: `<p>Viele technische Unterlagen gibt es nur auf Englisch. Die wichtigsten Arten:</p>
<ul><li><b>Datenblatt</b> (data sheet): technische Daten eines Produkts auf einen Blick</li>
<li><b>Handbuch</b> (manual, user guide): Bedienung, Installation, Fehlerbehebung</li>
<li><b>Versionshinweise</b> (release notes): was ist neu, welche Fehler sind behoben</li></ul>
<table class="t"><thead><tr><th>Englisch</th><th>Deutsch</th></tr></thead><tbody>
<tr><td>specifications (specs)</td><td>technische Daten</td></tr>
<tr><td>power consumption</td><td>Leistungsaufnahme, Stromverbrauch</td></tr>
<tr><td>warranty</td><td>Garantie</td></tr>
<tr><td>lead time / delivery time</td><td>Lieferzeit</td></tr>
<tr><td>requirements</td><td>Anforderungen</td></tr>
<tr><td>compatible / backward compatible</td><td>kompatibel / abwärtskompatibel</td></tr>
<tr><td>troubleshooting</td><td>Fehlersuche, Fehlerbehebung</td></tr>
<tr><td>maintenance</td><td>Wartung</td></tr>
<tr><td>end of life (EOL)</td><td>Ende der Herstellerunterstützung</td></tr>
<tr><td>hot-swappable</td><td>im laufenden Betrieb tauschbar</td></tr></tbody></table>`,
          check: {
            type: 'match',
            q: 'Ordne die Übersetzung zu.',
            pairs: [
              ['warranty', 'Garantie'],
              ['lead time', 'Lieferzeit'],
              ['troubleshooting', 'Fehlerbehebung'],
              ['power consumption', 'Stromverbrauch'],
            ],
            explain: 'Diese Begriffe kommen in Datenblättern und Angeboten sehr häufig vor.',
          },
        },
        {
          h: 'Kaufmännische Belege',
          body: `<p>Ein Kauf läuft über mehrere Belege. Die Reihenfolge solltest du kennen, auf Deutsch und Englisch:</p>
<table class="t"><thead><tr><th>Schritt</th><th>Deutsch</th><th>Englisch</th><th>Wer an wen?</th></tr></thead><tbody>
<tr><td>1</td><td>Anfrage</td><td>inquiry, request for quotation (RFQ)</td><td>Kunde → Lieferant</td></tr>
<tr><td>2</td><td>Angebot</td><td>quotation, quote, offer</td><td>Lieferant → Kunde</td></tr>
<tr><td>3</td><td>Bestellung</td><td>purchase order (PO)</td><td>Kunde → Lieferant</td></tr>
<tr><td>4</td><td>Auftragsbestätigung</td><td>order confirmation</td><td>Lieferant → Kunde</td></tr>
<tr><td>5</td><td>Lieferschein</td><td>delivery note</td><td>liegt der Lieferung bei</td></tr>
<tr><td>6</td><td>Rechnung</td><td>invoice</td><td>Lieferant → Kunde</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> Lieferschein und Rechnung nicht verwechseln: Der Lieferschein zeigt, <i>was</i> geliefert wurde, meist ohne Preise. Die Rechnung fordert das Geld.</div>
<p><b>Weitere englische Begriffe für Angebote und Rechnungen:</b></p>
<table class="t"><thead><tr><th>Englisch</th><th>Deutsch</th></tr></thead><tbody>
<tr><td>net price / gross price</td><td>Nettopreis / Bruttopreis</td></tr>
<tr><td>VAT (value added tax)</td><td>Umsatzsteuer</td></tr>
<tr><td>discount / cash discount</td><td>Rabatt / Skonto</td></tr>
<tr><td>terms of payment</td><td>Zahlungsbedingungen</td></tr>
<tr><td>terms of delivery</td><td>Lieferbedingungen</td></tr>
<tr><td>shipping costs</td><td>Versandkosten</td></tr>
<tr><td>due date</td><td>Fälligkeitsdatum</td></tr>
<tr><td>valid until</td><td>gültig bis</td></tr></tbody></table>`,
          check: {
            type: 'order',
            q: 'Bringe die Belege in die richtige Reihenfolge.',
            items: ['Anfrage', 'Angebot', 'Bestellung', 'Auftragsbestätigung', 'Lieferschein', 'Rechnung'],
            explain:
              'Der Kunde fragt an, der Lieferant bietet an, der Kunde bestellt, der Lieferant bestätigt, liefert mit Lieferschein und stellt die Rechnung.',
          },
        },
        {
          h: 'Einen englischen Text auswerten',
          body: `<p>So liest du einen englischen Fachtext effizient:</p>
<ol><li>Überblick: Überschriften, Tabellen, Zahlen und Einheiten ansehen.</li>
<li>Frage klären: Was will der Kunde wissen?</li>
<li>Gezielt die passenden Sätze lesen. Unbekannte Wörter aus dem Zusammenhang erschließen.</li>
<li>Ergebnis für den Kunden auf Deutsch in einfachen Worten zusammenfassen.</li></ol>
<div class="bsp"><b>Auszug aus einem Datenblatt:</b><br><i>„The UPS delivers 900 W output power. Runtime: up to 12 minutes at half load, 4 minutes at full load. Batteries are hot-swappable. Warranty: 3 years on the device, 2 years on batteries.“</i><br><br><b>Für den Kunden:</b> Die USV liefert bis 900 Watt. Bei halber Last überbrückt sie bis zu 12 Minuten, bei voller Last 4 Minuten. Die Akkus kann man im laufenden Betrieb wechseln. Garantie: 3 Jahre auf das Gerät, 2 Jahre auf die Akkus.</div>
<div class="bsp"><b>Auszug aus einem Angebot:</b><br><i>„Unit price: 210.00 EUR net, plus 19 % VAT. 5 % discount on orders of 10 units or more. Terms of payment: 30 days net. This offer is valid until 30 June.“</i><br><br><b>Für den Kunden:</b> Ein Stück kostet 210 € ohne Umsatzsteuer, dazu kommen 19 %. Ab 10 Stück gibt es 5 % Rabatt. Die Rechnung muss innerhalb von 30 Tagen ohne Abzug bezahlt werden. Das Angebot gilt bis 30. Juni.</div>
<div class="fehler"><b>Vorsicht, ähnliche Wörter:</b> <i>actual</i> heißt tatsächlich (nicht aktuell), <i>to become</i> heißt werden (nicht bekommen), <i>eventually</i> heißt schließlich (nicht eventuell). Im Englischen trennt der Punkt die Nachkommastellen: 1,500.00 EUR sind 1.500 €.</div>`,
          check: {
            type: 'mc',
            q: 'Laut dem Datenblatt-Auszug: Wie lange überbrückt die USV bei voller Last?',
            options: ['12 Minuten', '4 Minuten', '2 Jahre', '900 Minuten'],
            answer: 1,
            explain: '„4 minutes at full load“: bei voller Last 4 Minuten. 12 Minuten gelten nur bei halber Last.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 4,
      title: 'Präsentieren und Medienkompetenz',
      min: 30,
      goal: 'Du kannst eine Präsentation zielgruppengerecht aufbauen, passende Medien wählen und Quellen, Urheberrecht und Datenschutz beachten.',
      sum: [
        'Eine Präsentation hat Einleitung, Hauptteil und Schluss und eine klare Kernaussage.',
        'Folien: eine Aussage pro Folie, wenige Stichpunkte, große Schrift, guter Kontrast.',
        'Das Medium passt zum Ziel: Beamer für Folien, Flipchart oder Whiteboard zum Entwickeln, Handout zum Mitnehmen.',
        'Medienkompetenz: Quellen prüfen, Urheberrecht beachten, keine personenbezogenen Daten zeigen.',
      ],
      feyn: {
        q: 'Erkläre, wie du eine Präsentation über ein neues Ticketsystem für die Geschäftsleitung anders gestaltest als für die Mitarbeitenden.',
        a: 'Die Geschäftsleitung interessiert vor allem Nutzen, Kosten und Zeitplan. Ich zeige wenige Folien mit Zahlen und einer klaren Empfehlung. Die Mitarbeitenden wollen wissen, wie sie das System benutzen. Für sie mache ich eine Live-Vorführung und gebe ein kurzes Handout mit den wichtigsten Schritten mit.',
      },
      sections: [
        {
          h: 'Eine Präsentation aufbauen',
          body: `<p>Vor der ersten Folie klärt man: <b>Ziel</b> (informieren, überzeugen, schulen), <b>Zielgruppe</b> (Vorwissen, Interessen) und <b>Zeit</b>.</p>
<table class="t"><thead><tr><th>Teil</th><th>Inhalt</th></tr></thead><tbody>
<tr><td>Einleitung</td><td>Begrüßung, Thema, Ziel, Ablauf, Interesse wecken</td></tr>
<tr><td>Hauptteil</td><td>Inhalte in logischer Reihenfolge, Beispiele, Zahlen als Diagramm</td></tr>
<tr><td>Schluss</td><td>Zusammenfassung, Kernaussage, Empfehlung, Fragen</td></tr></tbody></table>
<p><b>Regeln für Folien:</b> eine Aussage pro Folie, wenige Stichpunkte statt ganzer Sätze, große Schrift, starker Kontrast, Diagramme statt Zahlenkolonnen, einheitliches Design.</p>
<p><b>Beim Vortrag:</b> frei sprechen, Blickkontakt halten, nicht die Folien vorlesen, Zeit einhalten.</p>
<div class="fehler"><b>Typischer Fehler:</b> Folien voller Text, die der Vortragende dann vorliest. Das Publikum liest schneller, als man spricht, und hört nicht mehr zu.</div>
<p><b>Welches Diagramm passt zu welchen Zahlen?</b></p>
<table class="t"><thead><tr><th>Diagramm</th><th>Zeigt</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Balken oder Säulen</td><td>Vergleich von Werten</td><td>Kosten von drei Angeboten</td></tr>
<tr><td>Linie</td><td>Entwicklung über die Zeit</td><td>Tickets pro Monat</td></tr>
<tr><td>Kreis</td><td>Anteile an einem Ganzen (zusammen 100 %, wenige Teile)</td><td>Anteil der Betriebssysteme</td></tr>
<tr><td>Tabelle</td><td>genaue Einzelwerte</td><td>technische Daten</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Was gehört in den Schluss einer Präsentation?',
            options: [
              'Der Ablauf der Präsentation',
              'Die Zusammenfassung und die Kernaussage',
              'Die Begrüßung',
              'Alle Detailtabellen',
            ],
            answer: 1,
            explain: 'Am Schluss fasst man zusammen, nennt die Kernaussage oder Empfehlung und lädt zu Fragen ein.',
          },
        },
        {
          h: 'Das passende Medium wählen',
          body: `<table class="t"><thead><tr><th>Medium</th><th>Stärke</th><th>Schwäche</th></tr></thead><tbody>
<tr><td>Beamer mit Folien</td><td>vorbereitet, für große Gruppen, Bilder und Diagramme</td><td>Technik kann ausfallen, wirkt schnell starr</td></tr>
<tr><td>Whiteboard oder Flipchart</td><td>Ideen gemeinsam entwickeln, spontan</td><td>nur für kleine Gruppen, schwer aufzubewahren</td></tr>
<tr><td>Handout</td><td>zum Mitnehmen und Nachlesen</td><td>wird während des Vortrags gelesen, wenn man es zu früh austeilt</td></tr>
<tr><td>Live-Vorführung</td><td>zeigt echte Bedienung, sehr anschaulich</td><td>Risiko, wenn etwas nicht funktioniert</td></tr>
<tr><td>Video</td><td>Abläufe anschaulich, wiederholbar</td><td>Aufwand in der Erstellung</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> Begründe die Wahl des Mediums immer mit Ziel und Zielgruppe.</div>`,
          check: {
            type: 'match',
            q: 'Ordne das passende Medium zu.',
            pairs: [
              ['Ideen mit 5 Personen sammeln', 'Flipchart'],
              ['Bedienung des neuen Programms zeigen', 'Live-Vorführung'],
              ['Wichtigste Schritte zum Nachlesen', 'Handout'],
            ],
            explain:
              'Zum gemeinsamen Entwickeln das Flipchart, für echte Bedienung die Vorführung, zum Mitnehmen das Handout.',
          },
        },
        {
          h: 'Medienkompetenz: Quellen, Urheberrecht, Datenschutz',
          body: `<p><b>Quellen prüfen:</b> Wer ist der Autor? Wie aktuell ist die Information? Gibt es Belege? Will die Quelle etwas verkaufen? Herstellerangaben sind wichtig, aber nicht neutral.</p>
<p><b>Urheberrecht:</b> Bilder, Texte und Grafiken sind geschützt. Man darf sie nur nutzen, wenn eine Erlaubnis oder Lizenz vorliegt, zum Beispiel eine Creative-Commons-Lizenz mit Namensnennung (CC BY). Zitate sind erlaubt, wenn man die Quelle angibt.</p>
<p><b>Datenschutz:</b> Keine personenbezogenen Daten von Kunden oder Kollegen in Präsentationen zeigen, zum Beispiel echte Namen in Screenshots aus dem Ticketsystem. Vorher schwärzen oder Beispieldaten verwenden.</p>
<p><b>KI-Werkzeuge:</b> Texte und Bilder aus KI-Werkzeugen können Fehler enthalten. Fakten immer prüfen und keine vertraulichen Daten eingeben.</p>`,
          check: {
            type: 'multi',
            q: 'Was ist bei einer Präsentation für einen Kunden richtig? (mehrere richtig)',
            options: [
              'Ein Bild mit CC-BY-Lizenz mit Namensnennung verwenden',
              'Einen Screenshot mit echten Kundendaten aus dem Ticketsystem zeigen',
              'Bei Zahlen aus einer Studie die Quelle angeben',
              'Ein beliebiges Bild aus der Bildersuche ohne Prüfung nehmen',
            ],
            answer: [0, 2],
            explain:
              'CC BY erlaubt die Nutzung mit Namensnennung. Quellen müssen angegeben werden. Echte Kundendaten und Bilder ohne geklärte Rechte sind tabu.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 8
    {
      id: 'l8',
      tk: 5,
      title: 'Marketing: Nutzwertanalyse und Vertriebsformen',
      min: 45,
      goal: 'Du kannst eine Nutzwertanalyse durchführen und berechnen, direkten und indirekten Vertrieb unterscheiden und Marketingmaßnahmen einordnen.',
      sum: [
        'Nutzwertanalyse: Kriterien festlegen, gewichten (Summe 100 %), Punkte vergeben, Gewichtung × Punkte rechnen, Teilnutzen addieren.',
        'Die Lösung mit dem höchsten Nutzwert ist die beste nach den gewählten Kriterien.',
        'Direkter Vertrieb: Hersteller verkauft selbst an den Kunden. Indirekter Vertrieb: über Händler.',
        'Handelsvertreter: selbstständig, verkauft im fremden Namen auf fremde Rechnung, bekommt Provision.',
        'Marketing-Mix: Produkt, Preis, Vertrieb (Distribution), Kommunikation.',
      ],
      feyn: {
        q: 'Erkläre einem Kunden, warum eine Nutzwertanalyse bei der Wahl zwischen drei Druckern hilft.',
        a: 'Bei drei Druckern zählen viele Dinge: Preis, Druckkosten pro Seite, Geschwindigkeit, Service. Ohne Methode entscheidet man aus dem Bauch. Bei der Nutzwertanalyse legen wir vorher fest, wie wichtig jedes Kriterium ist, und vergeben Punkte. Am Ende hat jeder Drucker eine Zahl, und die Entscheidung ist nachvollziehbar und begründet.',
      },
      sections: [
        {
          h: 'Die Nutzwertanalyse',
          body: `<p>Die <b>Nutzwertanalyse</b> (NWA) vergleicht Alternativen anhand mehrerer, auch qualitativer Kriterien. Schritte:</p>
<ol><li><b>Kriterien</b> festlegen (z. B. Preis, Bildqualität, Garantie, Ergonomie)</li>
<li><b>Gewichtung</b> festlegen: Wie wichtig ist jedes Kriterium? Die Summe ist 100&nbsp;%.</li>
<li><b>Punkte</b> vergeben: Wie gut erfüllt jede Alternative das Kriterium? (z.&nbsp;B. 1 bis 10)</li>
<li><b>Teilnutzen</b> berechnen: Gewichtung × Punkte</li>
<li><b>Nutzwert</b> = Summe der Teilnutzen. Der höchste Nutzwert gewinnt.</li></ol>
<div class="formel">Teilnutzen = Gewichtung × Punkte</div>
<div class="formel">Nutzwert = Summe aller Teilnutzen</div>
<table class="t"><thead><tr><th>Kriterium</th><th>Gewichtung</th><th>Monitor A: Punkte</th><th>A: Teilnutzen</th><th>Monitor B: Punkte</th><th>B: Teilnutzen</th></tr></thead><tbody>
<tr><td>Preis</td><td>40 %</td><td>8</td><td>3,2</td><td>6</td><td>2,4</td></tr>
<tr><td>Bildqualität</td><td>30 %</td><td>6</td><td>1,8</td><td>9</td><td>2,7</td></tr>
<tr><td>Garantie</td><td>20 %</td><td>5</td><td>1,0</td><td>8</td><td>1,6</td></tr>
<tr><td>Ergonomie</td><td>10 %</td><td>7</td><td>0,7</td><td>6</td><td>0,6</td></tr>
<tr><td><b>Nutzwert</b></td><td>100 %</td><td></td><td><b>6,7</b></td><td></td><td><b>7,3</b></td></tr></tbody></table>
<p>Monitor B hat den höheren Nutzwert, obwohl A günstiger ist.</p>
<div class="fehler"><b>Typischer Fehler:</b> Die Gewichtungen ergeben nicht 100 %, oder man addiert die Punkte ohne Gewichtung.</div>
<div class="merke"><b>Merke:</b> Mehr Punkte heißt immer: besser für uns. Ein <i>niedriger</i> Preis bekommt deshalb <i>viele</i> Punkte. Bei gleichem Nutzwert entscheidet das wichtigste Kriterium oder ein Test.</div>
<p><b>Vorteil:</b> Die Entscheidung ist für alle nachvollziehbar. <b>Nachteil:</b> Gewichtung und Punkte sind Einschätzungen, also subjektiv. Deshalb legt man die Gewichtung fest, <i>bevor</i> man die Punkte vergibt, am besten im Team.</p>`,
          check: {
            type: 'num',
            q: 'Drucker C: Preis (Gewichtung 50 %) 6 Punkte, Druckkosten (30 %) 8 Punkte, Service (20 %) 5 Punkte. Wie hoch ist der Nutzwert?',
            answer: 6.4,
            tol: 0.001,
            unit: '',
            explain: '0,5 × 6 + 0,3 × 8 + 0,2 × 5 = 3,0 + 2,4 + 1,0 = 6,4.',
          },
        },
        {
          h: 'Direkter und indirekter Vertrieb',
          body: `<table class="t"><thead><tr><th></th><th>Direkter Vertrieb</th><th>Indirekter Vertrieb</th></tr></thead><tbody>
<tr><td>Weg</td><td>Hersteller → Kunde</td><td>Hersteller → Handel (Großhandel, Distributor, Einzelhandel, Systemhaus) → Kunde</td></tr>
<tr><td>Beispiele</td><td>eigener Onlineshop, eigene Filialen, eigener Außendienst (Reisende), Handelsvertreter</td><td>Elektronikmarkt, Distributor, Reseller, Systemhaus</td></tr>
<tr><td>Vorteile</td><td>enger Kundenkontakt, volle Kontrolle über Preis und Beratung, keine Handelsspanne</td><td>große Reichweite, Händler übernimmt Lager, Beratung und Vor-Ort-Service</td></tr>
<tr><td>Nachteile</td><td>hohe Kosten für eigenen Vertrieb, geringere Reichweite</td><td>weniger Kontrolle, Händler will Gewinnspanne</td></tr></tbody></table>
<p><b>Reisender und Handelsvertreter</b> (beide gehören zum direkten Vertrieb, weil die Ware nicht über einen Händler läuft):</p>
<ul><li><b>Reisender:</b> angestellt beim Hersteller, bekommt Gehalt und meist Provision.</li>
<li><b>Handelsvertreter:</b> selbstständiger Kaufmann, vermittelt Verträge im <b>fremden Namen</b> und auf <b>fremde Rechnung</b>, bekommt Provision.</li></ul>
<table class="t"><thead><tr><th>Wer verkauft?</th><th>In wessen Namen?</th><th>Auf wessen Rechnung?</th><th>Verdienst</th></tr></thead><tbody>
<tr><td>Reisender (angestellt)</td><td>fremder Name</td><td>fremde Rechnung</td><td>Gehalt, meist plus Provision</td></tr>
<tr><td>Handelsvertreter (selbstständig)</td><td>fremder Name</td><td>fremde Rechnung</td><td>Provision</td></tr>
<tr><td>Kommissionär (selbstständig)</td><td>eigener Name</td><td>fremde Rechnung</td><td>Provision</td></tr>
<tr><td>Händler (selbstständig)</td><td>eigener Name</td><td>eigene Rechnung</td><td>Spanne zwischen Einkauf und Verkauf</td></tr></tbody></table>
<div class="bsp"><b>Reisender oder Handelsvertreter?</b> Der Reisende kostet 3.000 € Gehalt im Monat plus 2 % vom Umsatz. Der Handelsvertreter bekommt 8 % vom Umsatz.<br>Gleich teuer bei: 3.000 ÷ (0,08 − 0,02) = 3.000 ÷ 0,06 = <b>50.000 € Umsatz</b> im Monat.<br>Darunter ist der Handelsvertreter günstiger, darüber der Reisende.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Hardware-Hersteller verkauft seine Server ausschließlich über Systemhäuser. Welche Vertriebsform ist das?',
            options: ['direkter Vertrieb', 'indirekter Vertrieb', 'Monopol', 'Reisender'],
            answer: 1,
            explain:
              'Zwischen Hersteller und Endkunde steht ein Händler (das Systemhaus). Das ist indirekter Vertrieb.',
          },
        },
        {
          h: 'Marketingmaßnahmen unterstützen',
          body: `<p>Marketing umfasst alles, was ein Unternehmen tut, um Kunden zu gewinnen und zu halten. Der <b>Marketing-Mix</b> hat vier Bereiche (4 P):</p>
<table class="t"><thead><tr><th>Bereich</th><th>Frage</th><th>IT-Beispiel</th></tr></thead><tbody>
<tr><td>Produktpolitik (product)</td><td>Was bieten wir an?</td><td>Wartungsvertrag mit Fernwartung</td></tr>
<tr><td>Preispolitik (price)</td><td>Zu welchem Preis und welchen Bedingungen?</td><td>Monatspauschale pro Arbeitsplatz, Rabatt ab 20 Geräten</td></tr>
<tr><td>Distributionspolitik (place)</td><td>Wie kommt das Angebot zum Kunden?</td><td>Onlineshop, Außendienst, Partner</td></tr>
<tr><td>Kommunikationspolitik (promotion)</td><td>Wie erfahren Kunden davon?</td><td>Website, Messe, Newsletter, Social Media</td></tr></tbody></table>
<p>Als IT-Fachkraft unterstützt du zum Beispiel durch Produktvorführungen, technische Beratung auf Messen, Inhalte für die Website oder die Auswertung von Kundendaten.</p>
<div class="merke"><b>Merke:</b> Werbe-E-Mails und Newsletter grundsätzlich nur mit vorheriger Einwilligung des Empfängers verschicken, üblich ist das Double-Opt-in-Verfahren (Anmeldung und Bestätigung per Link).</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Maßnahme dem Bereich des Marketing-Mix zu.',
            pairs: [
              ['Mengenrabatt ab 20 Geräten', 'Preispolitik'],
              ['Stand auf einer IT-Messe', 'Kommunikationspolitik'],
              ['Neuer Onlineshop als Verkaufsweg', 'Distributionspolitik'],
              ['Wartungsvertrag ins Sortiment aufnehmen', 'Produktpolitik'],
            ],
            explain:
              'Preis: Konditionen. Kommunikation: Kunden informieren. Distribution: Verkaufsweg. Produkt: was angeboten wird.',
          },
        },
      ],
    },
  ],

  questions: [
    // ---------------- TK 1: Marktsituationen
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Oligopol?',
      options: [
        'Ein Markt mit genau einem Anbieter und vielen Nachfragern',
        'Ein Markt mit wenigen großen Anbietern und vielen Nachfragern',
        'Ein Markt mit sehr vielen kleinen Anbietern und vielen Nachfragern',
        'Ein Markt ohne Nachfrage',
      ],
      answer: 1,
      explain: 'Bei vielen Nachfragern gilt: wenige Anbieter = Oligopol, einer = Monopol, viele = Polypol.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne die Marktsituation zu.',
      pairs: [
        ['Angebot größer als Nachfrage', 'Käufermarkt'],
        ['Nachfrage größer als Angebot', 'Verkäufermarkt'],
      ],
      explain: 'Wer knapp ist, ist im Nachteil. Ist die Ware knapp, hat der Verkäufer die Macht.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Grafikkarten sind wegen Lieferengpässen kaum erhältlich, die Preise steigen, Händler geben keine Rabatte. Was solltest du einem Kunden raten?',
      options: [
        'Sofort zum Listenpreis bestellen, ohne zu informieren',
        'Ehrlich über Lieferzeit und Preis informieren und eine lieferbare Alternative anbieten',
        'Dem Kunden einen Fantasie-Liefertermin nennen',
        'Die Beratung ablehnen',
      ],
      answer: 1,
      explain:
        'Im Verkäufermarkt ist Ehrlichkeit über Lieferzeit und Preis wichtig. Eine lieferbare Alternative hilft dem Kunden weiter.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Welche Aussagen zum Polypol stimmen? (mehrere richtig)',
      options: [
        'Es gibt viele Anbieter',
        'Der einzelne Anbieter kann den Preis kaum allein bestimmen',
        'Der Kunde hat keine Auswahl',
        'Der Wettbewerb ist stark',
      ],
      answer: [0, 1, 3],
      explain: 'Im Polypol gibt es viele Anbieter und starken Wettbewerb. Der Kunde hat große Auswahl.',
    },
    {
      id: 'q46',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Viele kleine Zulieferer verkaufen Bauteile an drei große Computerhersteller. Welche Marktform ist das?',
      options: ['Angebotsoligopol', 'Nachfrageoligopol', 'Polypol', 'Nachfragemonopol'],
      answer: 1,
      explain:
        'Viele Anbieter, wenige Nachfrager. Weniger Teilnehmer gibt es bei den Nachfragern, und es sind wenige: Nachfrageoligopol.',
    },
    {
      id: 'q47',
      tk: 1,
      lv: 2,
      type: 'multi',
      q: 'Viele Softwarefirmen bieten ein Programm an, das nur eine einzige Behörde braucht. Was stimmt? (mehrere richtig)',
      options: [
        'Es ist ein Nachfragemonopol',
        'Es ist ein Angebotsmonopol',
        'Die Behörde hat beim Preis viel Macht',
        'Die Softwarefirmen können den Preis allein bestimmen',
      ],
      answer: [0, 2],
      explain:
        'Es gibt nur einen Nachfrager, aber viele Anbieter: Nachfragemonopol. Die Behörde kann zwischen vielen Firmen wählen und hat deshalb mehr Macht.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Wofür steht B2B?',
      options: [
        'Business to Business: Verkauf an Unternehmen',
        'Business to Buyer: Verkauf an Privatkunden',
        'Back to Basics',
        'Bring to Business',
      ],
      answer: 0,
      explain: 'B2B: Geschäfte zwischen Unternehmen. B2C: Geschäfte mit Privatkunden (Consumer).',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Systemhaus will nur Steuerkanzleien mit 3 bis 20 Arbeitsplätzen im Umkreis von 50 km ansprechen. Was macht es damit?',
      options: [
        'Es grenzt seine Zielgruppe ab',
        'Es berechnet den Bezugspreis',
        'Es erstellt einen Lieferschein',
        'Es bildet ein Monopol',
      ],
      answer: 0,
      explain: 'Mit Branche, Größe und Region beschreibt und begrenzt das Systemhaus seine Zielgruppe.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Listenpreis 1.500,00 €, 10 % Rabatt, 3 % Skonto, 25,00 € Bezugskosten. Wie hoch ist der Bezugspreis in Euro?',
      answer: 1334.5,
      tol: 0.01,
      unit: '€',
      explain:
        '1.500,00 − 150,00 = 1.350,00 € Zieleinkaufspreis. − 3 % Skonto (40,50 €) = 1.309,50 € Bareinkaufspreis. + 25,00 € = 1.334,50 €.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Angebot X: 2.000 € Listenpreis, 10 % Rabatt, Versand frei. Angebot Y: 1.850 € Listenpreis, kein Rabatt, 40 € Versand. Beide ohne Skonto. Welches ist günstiger?',
      options: ['X mit 1.800 €', 'Y mit 1.850 €', 'Y mit 1.890 €', 'Beide kosten gleich viel'],
      answer: 0,
      explain:
        'X: 2.000 − 200 = 1.800 €. Y: 1.850 + 40 = 1.890 €. X ist um 90 € günstiger, obwohl der Listenpreis höher ist.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 3,
      type: 'num',
      q: 'Ein Lieferant gewährt auf 3.200,00 € Listenpreis 15 % Rabatt und 2 % Skonto. Wie viel Euro Skonto spart der Kunde?',
      answer: 54.4,
      tol: 0.01,
      unit: '€',
      explain: 'Zieleinkaufspreis: 3.200 − 480 = 2.720,00 €. Skonto: 2 % von 2.720 = 54,40 €.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Kriterien sind quantitativ? (mehrere richtig)',
      options: ['Bezugspreis', 'Freundlichkeit des Vertriebs', 'Rabatt in Prozent', 'Image des Herstellers'],
      answer: [0, 2],
      explain: 'Quantitativ sind Kriterien, die man direkt in Zahlen messen kann, wie Preis und Rabatt.',
    },
    // ---------------- TK 2: Bedarfsanalyse
    {
      id: 'q11',
      tk: 2,
      lv: 1,
      type: 'multi',
      q: 'Welche Methoden sind Primärerhebungen? (mehrere richtig)',
      options: [
        'Fragebogen an alle Mitarbeitenden',
        'Auswertung der Inventarliste',
        'Interview mit dem Abteilungsleiter',
        'Auswertung der Ticketstatistik',
      ],
      answer: [0, 2],
      explain: 'Primär: neue Daten selbst erheben. Inventarliste und Ticketstatistik sind vorhandene Daten (sekundär).',
    },
    {
      id: 'q12',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Welche Frage aus dem Fragebogen ist offen?',
      options: [
        '„Nutzen Sie Outlook? Ja / Nein“',
        '„Welche Probleme haben Sie mit Ihrem aktuellen Drucker?“',
        '„Brauchen Sie 1 oder 2 Monitore?“',
        '„Sind Sie zufrieden?“',
      ],
      answer: 1,
      explain: 'Offene Fragen beginnen meist mit einem W-Wort und lassen eine freie Antwort zu.',
    },
    {
      id: 'q13',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Bei einer Befragung bewerten 5 Mitarbeitende ihren PC mit 4, 2, 3, 5 und 1 (Skala 1 bis 5). Wie hoch ist der Durchschnitt?',
      answer: 3,
      tol: 0,
      unit: '',
      explain: '(4 + 2 + 3 + 5 + 1) ÷ 5 = 15 ÷ 5 = 3.',
    },
    {
      id: 'q14',
      tk: 2,
      lv: 2,
      type: 'num',
      q: 'Von 120 befragten Mitarbeitenden wünschen sich 18 ein Headset. Wie viel Prozent sind das?',
      answer: 15,
      tol: 0,
      unit: '%',
      explain: '18 ÷ 120 × 100 = 15 %.',
    },
    {
      id: 'q15',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Was ist bei einer Mitarbeiterbefragung zum Datenschutz richtig? (mehrere richtig)',
      options: [
        'Den Zweck der Befragung nennen',
        'Möglichst anonym befragen',
        'Möglichst viele private Daten sammeln, falls man sie später braucht',
        'Nur die Daten erheben, die für die Bedarfsanalyse nötig sind',
      ],
      answer: [0, 1, 3],
      explain:
        'Die DSGVO verlangt Zweckbindung und Datenminimierung. Daten „auf Vorrat“ zu sammeln, ist nicht erlaubt.',
    },
    {
      id: 'q16',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Welcher Mindestabstand zwischen Augen und Bildschirm wird für Bildschirmarbeitsplätze empfohlen?',
      options: ['20 cm', '35 cm', '50 cm', '150 cm'],
      answer: 2,
      explain: 'Der Sehabstand sollte mindestens 50 cm betragen, bei großen Bildschirmen entsprechend mehr.',
    },
    {
      id: 'q17',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Welche Anforderungen an einen Bildschirmarbeitsplatz sind richtig? (mehrere richtig)',
      options: [
        'Oberste Bildschirmzeile höchstens auf Augenhöhe',
        'Bildschirm direkt vor dem Fenster, damit es hell ist',
        'Stuhl höhenverstellbar mit verstellbarer Rückenlehne',
        'Raumtemperatur bei sitzender Tätigkeit mindestens 20 °C',
      ],
      answer: [0, 2, 3],
      explain:
        'Vor dem Fenster blendet das Gegenlicht. Der Bildschirm soll seitlich zum Fenster stehen, mit Blickrichtung parallel zur Fensterfront.',
    },
    {
      id: 'q18',
      tk: 2,
      lv: 3,
      type: 'mc',
      q: 'Ein Kunde plant 12 neue Arbeitsplätze. Welche Reihenfolge der Bedarfsanalyse ist am sinnvollsten?',
      options: [
        'Hardware bestellen, dann die Mitarbeitenden fragen',
        'Vorhandene Daten auswerten, gezielt befragen, Ergebnisse auswerten, Ausstattung ableiten',
        'Das günstigste Angebot wählen und danach den Bedarf prüfen',
        'Nur den Geschäftsführer fragen und sofort bestellen',
      ],
      answer: 1,
      explain:
        'Erst Informationen sammeln (vorhandene und neue Daten), dann auswerten. Erst danach wird die Ausstattung festgelegt und bestellt.',
    },
    // ---------------- TK 3: Kundenberatung
    {
      id: 'q19',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Welche vier Seiten hat eine Nachricht nach Schulz von Thun?',
      options: [
        'Sender, Empfänger, Kanal, Störung',
        'Sachinhalt, Selbstkundgabe, Beziehung, Appell',
        'Planen, Durchführen, Prüfen, Handeln',
        'Frage, Antwort, Lob, Kritik',
      ],
      answer: 1,
      explain: 'Das 4-Ohren-Modell: Sachinhalt, Selbstkundgabe (Selbstoffenbarung), Beziehung und Appell.',
    },
    {
      id: 'q20',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Kollege: „Du hast das Update ja immer noch nicht eingespielt.“ Ordne zu.',
      pairs: [
        ['Das Update ist nicht installiert.', 'Sachinhalt'],
        ['Ich bin ungeduldig.', 'Selbstkundgabe'],
        ['Du bist unzuverlässig.', 'Beziehung'],
        ['Spiel es jetzt ein!', 'Appell'],
      ],
      explain:
        'Eine einzige Aussage enthält alle vier Seiten. Welche der Empfänger hört, entscheidet über die Reaktion.',
    },
    {
      id: 'q21',
      tk: 3,
      lv: 1,
      type: 'order',
      q: 'Bringe die Schritte des Sender-Empfänger-Modells in die richtige Reihenfolge.',
      items: [
        'Sender codiert den Gedanken',
        'Nachricht wird über den Kanal übertragen',
        'Empfänger decodiert die Nachricht',
        'Empfänger gibt Rückmeldung',
      ],
      explain: 'Codieren, übertragen, decodieren und als Rückmeldung (Feedback) zeigen, was angekommen ist.',
    },
    {
      id: 'q22',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Eine Kundin ruft verärgert an, weil ihr E-Mail-Postfach voll ist. Was ist die beste erste Reaktion?',
      options: [
        '„Das hätten Sie selbst merken müssen.“',
        '„Ich verstehe, dass das gerade sehr ärgerlich ist. Schauen wir uns das gemeinsam an.“',
        '„Dafür bin ich nicht zuständig.“',
        '„Das Postfach-Quota ist überschritten, da müssen Sie archivieren.“',
      ],
      answer: 1,
      explain:
        'Zuerst Verständnis zeigen (Beziehungsebene), dann die Sache lösen. Vorwürfe und Fachbegriffe verschärfen den Ärger.',
    },
    {
      id: 'q23',
      tk: 3,
      lv: 1,
      type: 'match',
      q: 'Ordne die Fragetechnik zu.',
      pairs: [
        ['„Wofür nutzen Sie den PC?“', 'offene Frage'],
        ['„Haben Sie WLAN im Büro?“', 'geschlossene Frage'],
        ['„Lieber in Schwarz oder in Silber?“', 'Alternativfrage'],
      ],
      explain: 'Offen: freie Antwort. Geschlossen: ja oder nein. Alternativ: Auswahl zwischen zwei Möglichkeiten.',
    },
    {
      id: 'q24',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Welche Aussage nennt einen Nutzen für den Kunden statt nur ein Merkmal?',
      options: [
        '„Das Notebook hat einen 72-Wh-Akku.“',
        '„Mit diesem Akku arbeiten Sie einen ganzen Arbeitstag ohne Steckdose.“',
        '„Der Akku ist ein Lithium-Ionen-Akku.“',
        '„Der Akku wiegt 300 g.“',
      ],
      answer: 1,
      explain: 'Der Nutzen beschreibt, was der Kunde davon hat. Die anderen Antworten nennen nur technische Merkmale.',
    },
    {
      id: 'q25',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Welche Angaben gehören in ein vollständiges Angebot? (mehrere richtig)',
      options: ['Art und Menge der Ware', 'Preis und Zahlungsbedingungen', 'Lieferzeit', 'Geburtsdatum des Verkäufers'],
      answer: [0, 1, 2],
      explain: 'Ein Angebot nennt Art, Güte, Menge, Preis, Liefer- und Zahlungsbedingungen und ggf. die Gültigkeit.',
    },
    {
      id: 'q26',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Onlineshop zeigt ein Notebook für 799 €. Was ist das rechtlich?',
      options: [
        'Ein verbindliches Angebot',
        'Eine Aufforderung an den Kunden, ein Angebot abzugeben',
        'Ein Kaufvertrag',
        'Eine Rechnung',
      ],
      answer: 1,
      explain:
        'Darstellungen in Shops, Katalogen und Werbung sind keine Angebote. Erst die Bestellung des Kunden ist das Angebot, die Annahme durch den Shop schließt den Vertrag.',
    },
    {
      id: 'q27',
      tk: 3,
      lv: 3,
      type: 'mc',
      q: 'Ein Kunde fragt am Telefon nach einem Preis. Du nennst 1.200 € ohne Einschränkung. Der Kunde sagt zwei Tage später zu. Bist du gebunden?',
      options: [
        'Ja, ein Angebot gilt immer unbegrenzt',
        'Nein, unter Anwesenden (auch am Telefon) muss ein Angebot ohne Frist sofort angenommen werden',
        'Ja, weil der Kunde zugesagt hat',
        'Nein, Telefonangebote gibt es rechtlich nicht',
      ],
      answer: 1,
      explain:
        'Ein mündliches Angebot ohne Frist muss sofort angenommen werden. Die spätere Zusage ist rechtlich ein neues Angebot des Kunden.',
    },
    {
      id: 'q28',
      tk: 3,
      lv: 3,
      type: 'mc',
      q: '„We can offer a lead time of 3 weeks after receipt of your purchase order.“ Was bedeutet der Satz?',
      options: [
        'Die Garantie beträgt 3 Wochen',
        'Die Lieferzeit beträgt 3 Wochen nach Eingang der Bestellung',
        'Die Rechnung muss in 3 Wochen bezahlt werden',
        'Das Angebot gilt 3 Wochen',
      ],
      answer: 1,
      explain: 'lead time = Lieferzeit, purchase order = Bestellung.',
    },
    // ---------------- TK 4: Informationen aufbereiten und präsentieren
    {
      id: 'q29',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne die englischen Belegnamen zu.',
      pairs: [
        ['invoice', 'Rechnung'],
        ['quotation', 'Angebot'],
        ['delivery note', 'Lieferschein'],
        ['purchase order', 'Bestellung'],
      ],
      explain: 'Diese Begriffe brauchst du für englische Angebote und Bestellungen.',
    },
    {
      id: 'q30',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Welcher Beleg liegt einer Lieferung bei und zeigt, was geliefert wurde?',
      options: ['Rechnung', 'Lieferschein', 'Anfrage', 'Angebot'],
      answer: 1,
      explain: 'Der Lieferschein begleitet die Ware. Die Rechnung kommt oft getrennt und fordert die Zahlung.',
    },
    {
      id: 'q31',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: '„This product has reached end of life. Security updates will be provided until 31 December.“ Was heißt das für den Kunden?',
      options: [
        'Das Produkt ist neu auf dem Markt',
        'Nach dem 31. Dezember gibt es keine Sicherheitsupdates mehr, man sollte den Austausch planen',
        'Das Produkt hat lebenslange Garantie',
        'Der Hersteller schenkt ein neues Produkt',
      ],
      answer: 1,
      explain:
        'End of life (EOL): Der Hersteller unterstützt das Produkt bald nicht mehr. Ohne Sicherheitsupdates ist der Betrieb ein Risiko.',
    },
    {
      id: 'q32',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: '„The new docking station is backward compatible with USB 3.0 devices.“ Was bedeutet das?',
      options: [
        'USB-3.0-Geräte funktionieren nicht',
        'Ältere USB-3.0-Geräte können weiter angeschlossen werden',
        'Man braucht für USB 3.0 einen Adapter',
        'Die Dockingstation ist nur für USB 3.0',
      ],
      answer: 1,
      explain: 'backward compatible = abwärtskompatibel: Ältere Geräte funktionieren weiterhin.',
    },
    {
      id: 'q33',
      tk: 4,
      lv: 1,
      type: 'multi',
      q: 'Welche Regeln gelten für gute Präsentationsfolien? (mehrere richtig)',
      options: [
        'Eine Aussage pro Folie',
        'Ganze Absätze Text, die man vorliest',
        'Große Schrift und guter Kontrast',
        'Diagramme statt langer Zahlentabellen',
      ],
      answer: [0, 2, 3],
      explain: 'Folien unterstützen den Vortrag. Ganze Textabsätze lenken ab und werden gelesen statt gehört.',
    },
    {
      id: 'q34',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Du sollst der Geschäftsleitung in 10 Minuten zwei Angebote für neue Server vorstellen. Was ist am wichtigsten?',
      options: [
        'Alle technischen Details beider Server zeigen',
        'Kosten, Nutzen und eine klare Empfehlung mit Begründung',
        'Die Geschichte des Herstellers',
        'Möglichst viele Animationen',
      ],
      answer: 1,
      explain:
        'Die Geschäftsleitung entscheidet. Sie braucht Kosten, Nutzen und eine begründete Empfehlung, keine Detailtiefe.',
    },
    {
      id: 'q35',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Woran erkennst du eine verlässliche Quelle? (mehrere richtig)',
      options: [
        'Der Autor oder Herausgeber ist erkennbar',
        'Die Information ist aktuell und datiert',
        'Die Seite hat viele bunte Bilder',
        'Aussagen sind mit Belegen oder Quellen versehen',
      ],
      answer: [0, 1, 3],
      explain: 'Autor, Aktualität und Belege machen eine Quelle prüfbar. Gestaltung sagt nichts über die Qualität.',
    },
    {
      id: 'q36',
      tk: 4,
      lv: 3,
      type: 'mc',
      q: 'Für eine Schulung willst du Screenshots aus dem Ticketsystem zeigen. Darauf sind Namen und E-Mail-Adressen von Kunden. Was tust du?',
      options: [
        'Die Screenshots so zeigen, die Teilnehmenden sind ja intern',
        'Die personenbezogenen Daten schwärzen oder Beispieldaten verwenden',
        'Die Kunden nachträglich informieren',
        'Die Screenshots nur kurz einblenden',
      ],
      answer: 1,
      explain:
        'Personenbezogene Daten dürfen nur für ihren Zweck genutzt werden. Für eine Schulung braucht man sie nicht, also schwärzen oder Beispieldaten nutzen.',
    },
    // ---------------- TK 5: Marketingaktivitäten
    {
      id: 'q37',
      tk: 5,
      lv: 1,
      type: 'order',
      q: 'Bringe die Schritte der Nutzwertanalyse in die richtige Reihenfolge.',
      items: [
        'Kriterien festlegen',
        'Kriterien gewichten',
        'Punkte vergeben',
        'Teilnutzen berechnen',
        'Nutzwerte vergleichen',
      ],
      explain: 'Erst Kriterien und Gewichte, dann bewerten, rechnen und vergleichen.',
    },
    {
      id: 'q38',
      tk: 5,
      lv: 2,
      type: 'num',
      q: 'Notebook D: Leistung (Gewichtung 40 %) 7 Punkte, Akku (35 %) 6 Punkte, Preis (25 %) 8 Punkte. Wie hoch ist der Nutzwert?',
      answer: 6.9,
      tol: 0.001,
      unit: '',
      explain: '0,4 × 7 + 0,35 × 6 + 0,25 × 8 = 2,8 + 2,1 + 2,0 = 6,9.',
    },
    {
      id: 'q39',
      tk: 5,
      lv: 3,
      type: 'num',
      q: 'Eine Nutzwertanalyse hat drei Kriterien. Das erste ist mit 45 % gewichtet, das zweite mit 30 %. Mit wie viel Prozent muss das dritte gewichtet sein?',
      answer: 25,
      tol: 0,
      unit: '%',
      explain: 'Die Gewichtungen müssen zusammen 100 % ergeben: 100 − 45 − 30 = 25 %.',
    },
    {
      id: 'q40',
      tk: 5,
      lv: 3,
      type: 'mc',
      q: 'Ein Kunde fragt, warum Angebot B gewinnt, obwohl Angebot A billiger ist. Was ist die beste Antwort?',
      options: [
        '„Das hat der Computer so ausgerechnet.“',
        '„B erfüllt die Kriterien, die Ihnen besonders wichtig sind, deutlich besser. Das gleicht den höheren Preis mehr als aus.“',
        '„Teurer ist immer besser.“',
        '„A hat schlechte Bewertungen im Internet.“',
      ],
      answer: 1,
      explain:
        'Die Nutzwertanalyse berücksichtigt alle Kriterien mit ihrer Gewichtung. Der Preis ist nur ein Kriterium von mehreren.',
    },
    {
      id: 'q41',
      tk: 5,
      lv: 1,
      type: 'multi',
      q: 'Welche Beispiele gehören zum direkten Vertrieb? (mehrere richtig)',
      options: [
        'Hersteller verkauft über seinen eigenen Onlineshop',
        'Hersteller verkauft über Elektronikmärkte',
        'Angestellter Außendienst des Herstellers besucht Kunden',
        'Hersteller verkauft über Distributoren und Systemhäuser',
      ],
      answer: [0, 2],
      explain:
        'Direkt: ohne Händler dazwischen. Elektronikmärkte, Distributoren und Systemhäuser sind Händler (indirekt).',
    },
    {
      id: 'q42',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Was unterscheidet einen Handelsvertreter von einem Reisenden?',
      options: [
        'Der Handelsvertreter ist selbstständig, der Reisende ist angestellt',
        'Der Reisende ist selbstständig, der Handelsvertreter ist angestellt',
        'Beide sind Großhändler',
        'Es gibt keinen Unterschied',
      ],
      answer: 0,
      explain:
        'Der Handelsvertreter ist ein selbstständiger Kaufmann und bekommt Provision. Der Reisende ist Angestellter mit Gehalt und meist Provision.',
    },
    {
      id: 'q43',
      tk: 5,
      lv: 2,
      type: 'multi',
      q: 'Welche Vorteile hat der indirekte Vertrieb für einen Hersteller? (mehrere richtig)',
      options: [
        'Große Reichweite über viele Händler',
        'Volle Kontrolle über den Endpreis',
        'Händler übernehmen Lager und Vor-Ort-Service',
        'Keine Händlerspanne',
      ],
      answer: [0, 2],
      explain:
        'Über Händler erreicht man mehr Kunden. Dafür verliert man Kontrolle und muss dem Händler eine Spanne lassen.',
    },
    {
      id: 'q44',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Ein Systemhaus will einen Newsletter an Interessenten schicken. Was ist rechtlich nötig?',
      options: [
        'Nichts, E-Mail-Werbung ist immer erlaubt',
        'Eine vorherige Einwilligung, üblich per Double-Opt-in',
        'Nur ein Impressum im Newsletter',
        'Eine Genehmigung der IHK',
      ],
      answer: 1,
      explain:
        'Werbe-E-Mails brauchen grundsätzlich eine vorherige ausdrückliche Einwilligung. Beim Double-Opt-in bestätigt der Empfänger seine Anmeldung per Link.',
    },
    {
      id: 'q45',
      tk: 5,
      lv: 1,
      type: 'mc',
      q: 'Zu welchem Bereich des Marketing-Mix gehört ein Messeauftritt?',
      options: ['Produktpolitik', 'Preispolitik', 'Distributionspolitik', 'Kommunikationspolitik'],
      answer: 3,
      explain: 'Messen, Werbung, Website und Newsletter informieren Kunden: Kommunikationspolitik.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein Systemhaus notiert jeden Monat die Preise und Vertragsbedingungen seiner drei wichtigsten Wettbewerber. Was macht es damit?',
      options: ['Marktbeobachtung', 'eine einmalige Marktanalyse', 'eine Nutzwertanalyse', 'Zielgruppenabgrenzung'],
      answer: 0,
      explain:
        'Marktbeobachtung läuft über längere Zeit. Eine Marktanalyse ist eine einmalige Untersuchung zu einem Zeitpunkt.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Angebot A: Bezugspreis 4.200 €, Lieferzeit 8 Wochen. Angebot B: Bezugspreis 4.350 €, Lieferzeit 5 Tage. Die Geräte werden in 2 Wochen gebraucht. Welche Empfehlung ist am besten begründet?',
      options: [
        'A, weil es 150 € billiger ist',
        'B, weil nur B rechtzeitig geliefert wird. Das ist 150 € Aufpreis wert.',
        'A, weil Lieferzeiten bei einem Vergleich nicht zählen',
        'B, weil teurer immer besser ist',
      ],
      answer: 1,
      explain:
        'Der Preis ist nur ein Kriterium. A kommt sechs Wochen zu spät, deshalb hilft der niedrigere Preis dem Kunden nicht.',
    },
    {
      id: 'qx3',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne der Situation die passende Erhebungsmethode zu.',
      pairs: [
        ['400 Personen sollen schnell und günstig gefragt werden', 'Online-Fragebogen'],
        ['Die Abteilungsleiterin soll ihre Wünsche genau erklären', 'persönliches Interview'],
        ['Man will sehen, wie am Empfang wirklich gearbeitet wird', 'Beobachtung'],
      ],
      explain:
        'Viele Personen erreicht man günstig online. Für Details braucht man ein Gespräch mit Rückfragen. Wie wirklich gearbeitet wird, zeigt die Beobachtung.',
    },
    {
      id: 'qx4',
      tk: 2,
      lv: 3,
      type: 'num',
      q: 'Eine Befragung ergibt: 60 % der 45 Mitarbeitenden brauchen ein Headset. 8 passende Headsets liegen im Lager. Wie viele müssen gekauft werden?',
      answer: 19,
      tol: 0,
      unit: 'Stück',
      explain: '60 % von 45 = 0,6 × 45 = 27 Headsets. 27 − 8 = 19 müssen gekauft werden.',
    },
    {
      id: 'qx5',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde sagt: „Das Notebook ist mir zu teuer.“ Was ist die beste Reaktion?',
      options: [
        '„Dann kaufen Sie eben ein schlechteres.“',
        '„Verstehe. Womit vergleichen Sie, und was ist Ihnen besonders wichtig?“',
        '„Gut, dann bekommen Sie 30 % Rabatt.“',
        '„Der Preis ist völlig normal.“',
      ],
      answer: 1,
      explain:
        'Zuerst Verständnis zeigen und den Grund erfragen, dann mit dem Nutzen antworten. Sofort Rabatt zu geben kostet Geld, ohne den Grund zu kennen.',
    },
    {
      id: 'qx6',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: '„Unit price: 1,250.00 EUR net, plus 19 % VAT, 3 % cash discount within 10 days.“ Was bedeutet das?',
      options: [
        '1.250 € inklusive Umsatzsteuer, 3 % Rabatt ab 10 Stück',
        '1.250 € ohne Umsatzsteuer, 3 % Skonto bei Zahlung innerhalb von 10 Tagen',
        '1,25 € ohne Umsatzsteuer, 3 % Skonto nach 10 Tagen',
        '1.250 € ohne Umsatzsteuer, Lieferung in 10 Tagen',
      ],
      answer: 1,
      explain:
        'net = netto, VAT = Umsatzsteuer, cash discount = Skonto. Im Englischen trennt das Komma die Tausender und der Punkt die Nachkommastellen.',
    },
    {
      id: 'qx7',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Welches Diagramm passt am besten?',
      pairs: [
        ['Preise von vier Angeboten vergleichen', 'Balkendiagramm'],
        ['Zahl der Tickets von Januar bis Dezember', 'Liniendiagramm'],
        ['Anteile dreier Betriebssysteme an allen PCs', 'Kreisdiagramm'],
      ],
      explain:
        'Balken vergleichen Werte, eine Linie zeigt die Entwicklung über die Zeit, ein Kreis zeigt Anteile an 100 %.',
    },
    {
      id: 'qx8',
      tk: 5,
      lv: 3,
      type: 'num',
      q: 'Ein Reisender kostet 2.800 € im Monat plus 3 % vom Umsatz. Ein Handelsvertreter bekommt 10 % vom Umsatz. Bei welchem Monatsumsatz in Euro kosten beide gleich viel?',
      answer: 40000,
      tol: 0,
      unit: '€',
      explain:
        '2.800 ÷ (0,10 − 0,03) = 2.800 ÷ 0,07 = 40.000 €. Probe: 2.800 + 1.200 = 4.000 € und 10 % von 40.000 = 4.000 €.',
    },
  ],

  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Markt?',
      b: 'Ort, an dem Angebot und Nachfrage zusammentreffen. Dort bildet sich der Preis.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Monopol, Oligopol, Polypol?',
      b: 'Ein Anbieter, wenige Anbieter, viele Anbieter. Auf der anderen Seite stehen immer viele Nachfrager.',
    },
    {
      id: 'c33',
      tk: 1,
      f: 'Nachfragemonopol, Nachfrageoligopol?',
      b: 'Ein Nachfrager oder wenige Nachfrager, aber viele Anbieter. Die Käufer haben mehr Macht über den Preis.',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Käufermarkt?',
      b: 'Angebot größer als Nachfrage. Der Käufer ist im Vorteil, Preise sinken, Beratung und Service werden wichtig.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Verkäufermarkt?',
      b: 'Nachfrage größer als Angebot. Der Verkäufer ist im Vorteil, Preise steigen, lange Lieferzeiten.',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'Zielgruppe abgrenzen?',
      b: 'Festlegen, wer dazugehört und wer nicht, zum Beispiel nach Branche, Größe, Region, Verhalten.',
    },
    {
      id: 'c6',
      tk: 1,
      f: 'B2B und B2C?',
      b: 'B2B: Business to Business (Geschäftskunden). B2C: Business to Consumer (Privatkunden).',
    },
    {
      id: 'c7',
      tk: 1,
      f: 'Schema Bezugspreis?',
      b: 'Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'Quantitative und qualitative Angebotsbewertung?',
      b: 'Quantitativ: messbare Zahlen wie Preis, Rabatt. Qualitativ: Lieferzeit, Service, Garantie, Zuverlässigkeit.',
    },
    {
      id: 'c9',
      tk: 2,
      f: 'Primär- und Sekundärerhebung?',
      b: 'Primär: neue Daten selbst erheben (Befragung, Interview, Beobachtung). Sekundär: vorhandene Daten auswerten.',
    },
    {
      id: 'c10',
      tk: 2,
      f: 'Suggestivfrage?',
      b: 'Frage, die die Antwort schon vorgibt („Sie finden doch auch …?“). Verfälscht Befragungen.',
    },
    {
      id: 'c11',
      tk: 2,
      f: 'Regeln für gute Fragebogen-Fragen?',
      b: 'Kurz, verständlich, neutral, nur eine Sache pro Frage, leicht auszuwerten.',
    },
    {
      id: 'c12',
      tk: 2,
      f: 'Bildschirmarbeitsplatz: wichtige Werte?',
      b: 'Mindestens 500 Lux, Sehabstand mindestens 50 cm, oberste Zeile höchstens auf Augenhöhe, mindestens 20 °C, Bildschirm seitlich zum Fenster.',
    },
    {
      id: 'c13',
      tk: 2,
      f: 'Rechtsgrundlage für Bildschirmarbeitsplätze?',
      b: 'Arbeitsstättenverordnung (ArbStättV, Anhang 6) und Technische Regeln für Arbeitsstätten (ASR).',
    },
    {
      id: 'c14',
      tk: 3,
      f: 'Sender-Empfänger-Modell?',
      b: 'Sender codiert, Nachricht über Kanal, Empfänger decodiert, Rückmeldung. Störungen und fehlender gemeinsamer Zeichenvorrat verursachen Missverständnisse.',
    },
    {
      id: 'c15',
      tk: 3,
      f: '4-Ohren-Modell (Schulz von Thun)?',
      b: 'Sachinhalt, Selbstkundgabe (Selbstoffenbarung), Beziehung, Appell.',
    },
    {
      id: 'c16',
      tk: 3,
      f: 'Paraphrasieren?',
      b: 'Gehörtes mit eigenen Worten wiederholen: „Wenn ich Sie richtig verstehe, …“. Sichert das Verständnis.',
    },
    {
      id: 'c17',
      tk: 3,
      f: 'Offene, geschlossene und Alternativfrage?',
      b: 'Offen: W-Frage, freie Antwort. Geschlossen: ja oder nein. Alternativ: Wahl zwischen zwei Möglichkeiten.',
    },
    {
      id: 'c18',
      tk: 3,
      f: 'Merkmal und Nutzen?',
      b: 'Merkmal: Eigenschaft („16 GB RAM“). Nutzen: was der Kunde davon hat („mehrere Programme gleichzeitig ohne Ruckeln“).',
    },
    {
      id: 'c19',
      tk: 3,
      f: 'Bestandteile eines Angebots?',
      b: 'Art und Güte, Menge, Preis und Nachlässe, Liefer- und Zahlungsbedingungen, Lieferzeit, Gültigkeit.',
    },
    {
      id: 'c20',
      tk: 3,
      f: 'Anfrage und Angebot rechtlich?',
      b: 'Anfrage: unverbindlich. Angebot: bindend, außer mit Freizeichnungsklausel wie „freibleibend“.',
    },
    {
      id: 'c21',
      tk: 3,
      f: 'Ist Werbung im Onlineshop ein Angebot?',
      b: 'Nein. Es ist eine Aufforderung an den Kunden, selbst ein Angebot (die Bestellung) abzugeben.',
    },
    {
      id: 'c22',
      tk: 3,
      f: 'Schritte bei einer Beschwerde?',
      b: 'Ausreden lassen, Verständnis zeigen, Sachverhalt klären, Lösung anbieten, nachfassen.',
    },
    {
      id: 'c23',
      tk: 4,
      f: 'Belege im Kaufablauf (DE/EN)?',
      b: 'Anfrage (inquiry), Angebot (quotation), Bestellung (purchase order), Auftragsbestätigung (order confirmation), Lieferschein (delivery note), Rechnung (invoice).',
    },
    { id: 'c24', tk: 4, f: 'warranty, lead time, maintenance?', b: 'Garantie, Lieferzeit, Wartung.' },
    {
      id: 'c25',
      tk: 4,
      f: 'end of life (EOL)?',
      b: 'Der Hersteller beendet Verkauf und Unterstützung, bald gibt es keine Updates mehr. Austausch planen.',
    },
    {
      id: 'c26',
      tk: 4,
      f: 'backward compatible?',
      b: 'Abwärtskompatibel: ältere Geräte oder Versionen funktionieren weiterhin.',
    },
    {
      id: 'c27',
      tk: 4,
      f: 'Aufbau einer Präsentation?',
      b: 'Einleitung (Thema, Ziel, Ablauf), Hauptteil (Inhalte, Beispiele), Schluss (Zusammenfassung, Kernaussage, Fragen).',
    },
    {
      id: 'c28',
      tk: 4,
      f: 'Medienkompetenz bei Präsentationen?',
      b: 'Quellen prüfen und angeben, Urheberrecht beachten (Lizenzen wie CC BY), keine personenbezogenen Daten zeigen.',
    },
    {
      id: 'c29',
      tk: 5,
      f: 'Schritte der Nutzwertanalyse?',
      b: 'Kriterien festlegen, gewichten (100 %), Punkte vergeben, Teilnutzen = Gewichtung × Punkte, addieren, vergleichen.',
    },
    {
      id: 'c30',
      tk: 5,
      f: 'Direkter und indirekter Vertrieb?',
      b: 'Direkt: Hersteller verkauft selbst (Onlineshop, Außendienst, Handelsvertreter). Indirekt: über Händler (Distributor, Systemhaus, Einzelhandel).',
    },
    {
      id: 'c31',
      tk: 5,
      f: 'Handelsvertreter?',
      b: 'Selbstständiger Kaufmann, vermittelt Geschäfte im fremden Namen und auf fremde Rechnung, bekommt Provision.',
    },
    {
      id: 'c32',
      tk: 5,
      f: 'Marketing-Mix (4 P)?',
      b: 'Produktpolitik, Preispolitik, Distributionspolitik, Kommunikationspolitik.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Marktanalyse und Marktbeobachtung?',
      b: 'Analyse: einmalig, zu einem Zeitpunkt. Beobachtung: laufend, über längere Zeit. Aus beiden entsteht die Marktprognose.',
    },
    {
      id: 'cx2',
      tk: 2,
      f: 'Vollerhebung und Stichprobe?',
      b: 'Vollerhebung: alle werden befragt. Stichprobe: nur ein Teil, der alle Gruppen gut abbilden muss.',
    },
    {
      id: 'cx3',
      tk: 3,
      f: 'Einwand eines Kunden behandeln?',
      b: 'Verständnis zeigen, Grund erfragen, mit dem Nutzen antworten.',
    },
    { id: 'cx4', tk: 4, f: 'net, gross, VAT, cash discount?', b: 'netto, brutto, Umsatzsteuer, Skonto.' },
    {
      id: 'cx5',
      tk: 5,
      f: 'Kommissionär und Händler?',
      b: 'Kommissionär: eigener Name, fremde Rechnung. Händler: eigener Name, eigene Rechnung.',
    },
  ],

  map: {
    l1: ['c1', 'c2', 'c33', 'c3', 'c4', 'q1', 'q2', 'q3', 'q4', 'q46', 'q47'],
    l2: ['c5', 'c6', 'c7', 'c8', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'qx1', 'qx2', 'cx1'],
    l3: ['c9', 'c10', 'c11', 'c12', 'c13', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'qx3', 'qx4', 'cx2'],
    l4: ['c14', 'c15', 'c16', 'q19', 'q20', 'q21'],
    l5: ['c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'q22', 'q23', 'q24', 'q25', 'q26', 'q27', 'q28', 'qx5', 'cx3'],
    l6: ['c23', 'c24', 'c25', 'c26', 'q29', 'q30', 'q31', 'q32', 'qx6', 'cx4'],
    l7: ['c27', 'c28', 'q33', 'q34', 'q35', 'q36', 'qx7'],
    l8: ['c29', 'c30', 'c31', 'c32', 'q37', 'q38', 'q39', 'q40', 'q41', 'q42', 'q43', 'q44', 'q45', 'qx8', 'cx5'],
  },
};

export default fk02;
