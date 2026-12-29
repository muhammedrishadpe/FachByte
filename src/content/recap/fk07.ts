// Schnelldurchgang zu Fragenkomplex 07: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap07: FkRecap = {
  l1: [
    [
      '<b>Vertrag:</b> zwei übereinstimmende Willenserklärungen, <b>Antrag</b> und <b>Annahme</b>. Grundsätzlich formfrei, schriftlich ist beweisbar.',
      'Werbung und Onlineshop sind nur eine Aufforderung. Annahme mit Änderung ist ein neuer Antrag. „Freibleibend“ hebt die Bindung auf.',
      'Eine verspätete Annahme ist ein neuer Antrag.',
    ],
    [
      '<b>Kauf (§ 433 BGB):</b> Eigentum geht über, Anbieter liefert mangelfrei, Kunde zahlt und nimmt ab.',
      '<b>Miete (§ 535 BGB):</b> Gebrauch auf Zeit, Vermieter bleibt Eigentümer und repariert.',
      '<b>Besitz:</b> ich habe es. <b>Eigentum:</b> es gehört mir. <b>Eigentumsvorbehalt:</b> gehört dem Verkäufer, bis alles bezahlt ist.',
    ],
    [
      '<b>Leasing:</b> Leasinggeber bleibt Eigentümer, feste Raten und Laufzeit, Wartung und Risiko meist beim Nehmer. Am Ende Rückgabe, Verlängerung oder Kauf.',
      'Kauf: meist am günstigsten, bindet Kapital. Miete: kurzer Bedarf. Leasing: planbar, regelmäßig neue Technik. <b>Device as a Service:</b> Gerät plus Service.',
    ],
  ],
  l2: [
    [
      '<b>Lizenz</b> = Nutzungsrecht, geregelt in der EULA. Das Urheberrecht bleibt beim Hersteller.',
      '<b>Einzelplatz</b> (ein Gerät), <b>Volumen</b> (viele), <b>Named User</b> (eine Person, mehrere Geräte), <b>pro Gerät</b> (viele Personen), <b>Concurrent</b> (gleichzeitige Nutzer).',
      '<b>Abo</b> (laufend, mit Updates), <b>Kauflizenz</b> (dauerhaft), <b>OEM</b> (an Gerät gebunden), <b>Open Source</b>, <b>Freeware</b> (oft nur privat), <b>Shareware</b> (testen, dann zahlen).',
    ],
    [
      '<b>Servicevertrag:</b> laufende Leistungen wie Wartung und Support. <b>SLA:</b> macht die Qualität messbar.',
      '<b>Servicezeit</b> (wann erreichbar), <b>Reaktionszeit</b> (bis zur ersten Reaktion), <b>Wiederherstellungszeit</b> (bis behoben), Verfügbarkeit, Prioritäten, Berichte, Sanktionen.',
      'Erlaubte Ausfallzeit = Gesamtzeit × (100 % − Verfügbarkeit). Prüfen, ob nur die Servicezeit zählt.',
      'Reaktionszeit läuft nur in der Servicezeit: Fr 15 Uhr + 4 h bei Mo–Fr 8–17 Uhr = Mo 10 Uhr.',
    ],
  ],
  l3: [
    [
      '<b>Werkvertrag (§ 631 BGB):</b> Erfolg geschuldet, Abnahme, Gewährleistung, oft Festpreis. Risiko beim Auftragnehmer. Beispiel: Netzwerk einrichten.',
      '<b>Dienstvertrag (§ 611 BGB):</b> Tätigkeit geschuldet, nach Zeit, keine Abnahme. Risiko beim Auftraggeber. Beispiel: Hotline, Schulung.',
      '<b>Werklieferungsvertrag:</b> Sache herstellen und liefern, Kaufrecht. <b>Arbeitsvertrag:</b> Dienstvertrag mit Weisungsrecht.',
    ],
    [
      'Vertragspartner, Leistungsbeschreibung, Termine, Entgelt, Zahlungsbedingungen, Abnahme, Gewährleistung und Haftung, Sanktionen, Laufzeit und Kündigung, Datenschutz (AVV), Nutzungsrechte, Gerichtsstand und AGB.',
      '<b>Konventionalstrafe:</b> vorher vereinbarter Betrag, fällig ohne Nachweis eines Schadens.',
    ],
  ],
  l4: [
    [
      'Verkäufer: <b>Lieferungsverzug</b> (zu spät), <b>mangelhafte Lieferung</b>. Käufer: <b>Annahmeverzug</b> (nimmt nicht an), <b>Zahlungsverzug</b> (zahlt nicht).',
    ],
    [
      '<b>Lieferungsverzug:</b> Fälligkeit, Mahnung (nicht bei festem Kalendertermin), Verschulden. Rechte: Lieferung plus Verzugsschaden oder nach Nachfrist Rücktritt und Schadensersatz. Fixgeschäft: ohne Nachfrist.',
      '<b>Mangel:</b> zuerst <b>Nacherfüllung</b> (Reparatur oder Ersatz), dann Rücktritt oder Minderung, bei Verschulden Schadensersatz.',
      '<b>Gewährleistung:</b> Gesetz, Verkäufer, in der Regel 2 Jahre. <b>Garantie:</b> freiwillig, meist Hersteller. Kaufleute: sofort prüfen und rügen (§ 377 HGB).',
      'Kauf durch Verbraucher: In den ersten 12 Monaten wird vermutet, dass der Mangel schon bei der Übergabe da war.',
    ],
    [
      '<b>Annahmeverzug:</b> auch ohne Verschulden. Einlagern auf Kosten des Käufers, auf Abnahme bestehen, Selbsthilfeverkauf. Die Haftung des Verkäufers sinkt.',
      '<b>Zahlungsverzug:</b> durch Mahnung, festen Termin oder spätestens 30 Tage nach Fälligkeit und Rechnung (Verbraucher nur mit Hinweis).',
      'Verzugszinsen über Basiszinssatz: 9 Prozentpunkte (Unternehmen), 5 (Verbraucher), dazu 40 € Pauschale bei Unternehmen.',
      'Mahnen: Erinnerung → 1. Mahnung → 2. Mahnung mit Frist → letzte Mahnung → Mahnbescheid und Vollstreckungsbescheid.',
    ],
  ],
  l5: [
    [
      '<b>Leitbild:</b> Vision (wohin?), Mission (was, für wen?), Werte (wie?). Daraus messbare Ziele ableiten.',
      '<b>Ökonomisch:</b> Umsatz, Gewinn, Kosten, Marktanteil, Liquidität. <b>Ökologisch:</b> Energie, CO₂, Elektroschrott. <b>Sozial:</b> Arbeitsbedingungen, Weiterbildung, Gesundheit.',
    ],
    [
      '<b>Komplementär:</b> Ziele fördern sich. <b>Konkurrierend:</b> Ziele behindern sich. <b>Indifferent:</b> kein Einfluss. Bei Konflikten setzt die Leitung Prioritäten.',
    ],
    [
      'Produktivität = Ausbringungsmenge ÷ Einsatzmenge',
      'Wirtschaftlichkeit = Ertrag ÷ Aufwand (über 1 ist wirtschaftlich)',
      'Eigenkapitalrentabilität = Gewinn ÷ Eigenkapital × 100. Umsatzrentabilität = Gewinn ÷ Umsatz × 100.',
    ],
  ],
  l6: [
    [
      '<b>Vor Ort:</b> Hardware, Verkabelung, Einweisung, Netzausfall. Persönlich, aber Fahrzeit und Kosten.',
      '<b>Remote:</b> Software, Konfiguration, Updates. Schnell, günstig, weniger CO₂, braucht aber eine Verbindung.',
      'Sicher: Zustimmung des Nutzers, Verschlüsselung, 2FA, Protokoll, <b>AVV</b> bei personenbezogenen Daten, vertrauliche Fenster schließen.',
    ],
    [
      '<b>Ablauf:</b> erfassen → kategorisieren (Incident oder Service Request) → priorisieren (Auswirkung und Dringlichkeit) → zuweisen → bearbeiten und dokumentieren → lösen, bestätigen, schließen.',
      '<b>1st Level:</b> Annahme, einfache Fälle. <b>2nd Level:</b> Spezialisten. <b>3rd Level:</b> Hersteller, Entwickler.',
      'Vorteile: nachvollziehbar, SLA messbar, Wissensdatenbank. Zugriffsrechte und Löschfristen beachten.',
      '<b>P1:</b> ganze Firma betroffen und dringend. <b>P4:</b> eine Person, nicht dringend.',
    ],
    [
      'Vorher klären: <b>Termin</b> (Zeitfenster), <b>Erfüllungsort</b> (Zugang, Ansprechpartner), <b>technische Voraussetzungen</b> (Betriebssystem, Hersteller, Schnittstellen), <b>Budget</b>.',
      'Abweichungen vorher abstimmen und dokumentieren, Mehraufwand nur nach schriftlicher Freigabe.',
    ],
  ],
  l7: [
    [
      '<b>Aufbauorganisation:</b> Stellen und Weisungswege im Organigramm. <b>Ablauforganisation:</b> Reihenfolge der Arbeiten.',
      '<b>Einlinie:</b> ein Vorgesetzter, klar, aber lange Wege. <b>Mehrlinie:</b> mehrere fachliche Vorgesetzte, kurze Wege, aber Widersprüche.',
      '<b>Stablinie:</b> Einlinie plus beratende Stäbe ohne Weisungsrecht. <b>Matrix:</b> zwei Dimensionen (Funktion und Projekt), flexibel, aber Kompetenzkonflikte.',
    ],
    [
      '<b>Prokura (ppa.):</b> fast alle Geschäfte, vom Inhaber erteilt, im Handelsregister. Nicht: Grundstücke verkaufen, Bilanz unterschreiben, Prokura erteilen, Insolvenz anmelden, Geschäft verkaufen.',
      '<b>Handlungsvollmacht (i. V.):</b> allgemein (gewöhnliche Geschäfte), Artvollmacht (eine Art, immer wieder), Einzelvollmacht (ein Geschäft). Nicht im Handelsregister.',
      '<b>i. A.:</b> übermittelt nur. Außerhalb deines Spielraums immer die zuständige Person fragen.',
    ],
  ],
  l8: [
    [
      'Motivierend einführen: Nutzen für die Betroffenen zeigen, früh und ehrlich informieren, Kritik ernst nehmen, <b>Quick Wins</b>.',
      'Schritte zeigen: Ausgangslage, Ziel, Termine, Ansprechpartner. <b>Lewin:</b> Auftauen → Verändern → Stabilisieren.',
      '<b>Veränderungskurve:</b> Schock, Ablehnung, rationale Einsicht, emotionale Akzeptanz, Ausprobieren, Erkenntnis, Integration. Unterwegs sinkt die Leistung vorübergehend.',
    ],
    [
      'Einbeziehen: Wünsche abfragen, Pilotgruppen, Infos, Feedback.',
      '<b>Blended Learning:</b> Präsenz plus E-Learning. <b>Multiplikatoren (Key User):</b> werden zuerst geschult und schulen Kollegen. Dazu Einweisung am Arbeitsplatz, Kurzanleitung, FAQ.',
    ],
    [
      '<b>Promotoren:</b> treiben voran, als Vorbild einsetzen. <b>Skeptiker:</b> zweifeln, mit Fakten überzeugen. <b>Bremser:</b> verzögern heimlich, Einzelgespräch, klare Termine. <b>Widerständler:</b> lehnen offen ab, Ursachen klären, notfalls Grenzen. <b>Unentschlossene:</b> warten ab.',
      'Ursachen: Angst vor Kompetenzverlust, Wissenslücken, persönliche Historie, Angst um Arbeitsplatz oder Status, Gewohnheit und Mehrarbeit.',
      'Hilfe: früh schulen, verständlich informieren, Unterschiede zum letzten Mal zeigen, ehrlich über Folgen sprechen, Nutzen zeigen.',
    ],
  ],
  l9: [
    [
      '<b>Einweisung planen:</b> Zielgruppe, Ziele und Inhalte, Zeit und Ort, Methode und Medien, Unterlagen, Erfolgskontrolle.',
      '<b>Dokumentation übergeben:</b> Netzplan, Konfiguration, Seriennummern, Lizenzen, Garantie. Zugangsdaten getrennt und sicher, vom Kunden ändern lassen.',
    ],
    [
      '<b>Folgen der Abnahme:</b> Vergütung fällig, Gewährleistung beginnt, Gefahr und Beweislast gehen auf den Kunden über. Bekannte Mängel vorbehalten. Verweigern nur bei wesentlichen Mängeln.',
      '<b>Protokoll:</b> Auftrag, Beteiligte, Datum und Ort, Leistungen, Prüfungen, Mängel mit Frist, Vorbehalte, Unterlagen, Ergebnis, Unterschriften.',
    ],
    [
      '<b>Schlechtleistung:</b> Qualität stimmt nicht. <b>Falschlieferung:</b> andere Ware. <b>Minderlieferung:</b> zu wenig. <b>Montagemangel</b> und <b>fehlerhafte Anleitung</b>.',
      '<b>Offen:</b> sofort sichtbar. <b>Versteckt:</b> erst später erkennbar. <b>Arglistig verschwiegen:</b> Verkäufer wusste es, 3 Jahre ab Ende des Jahres der Entdeckung.',
    ],
  ],
  l10: [
    [
      'Abweichung in % = (Ist − Soll) ÷ Soll × 100',
      '<b>Ursachen:</b> Planung, Kunde, Lieferant, Technik, Team. Danach Maßnahmen ableiten und dokumentieren.',
      '<b>Zeitvergleich:</b> dieselbe Kennzahl über mehrere Zeiträume, zeigt Trends und Ausreißer.',
    ],
    [
      '<b>Vorkalkulation:</b> geplante Kosten vor dem Angebot. <b>Nachkalkulation:</b> tatsächliche Kosten nach Abschluss.',
      'Selbstkosten = Material + Stunden × Stundensatz + Fahrtkosten. Gewinn = Preis − Selbstkosten.',
      'Der interne Stundensatz enthält Lohn, Nebenkosten und Gemeinkosten.',
      'Soll, Ist und Abweichung je Position nebeneinanderstellen. Bei der größten Abweichung zuerst nach der Ursache fragen.',
    ],
    [
      '<b>Lessons Learned:</b> Was lief gut, was schlecht und warum, was machen wir anders? Dokumentieren, keine Schuldigen suchen.',
      '<b>Folgeaufträge:</b> Wartungsvertrag, Erweiterung, Schulung, Erneuerung, Empfehlungen im Abschlussbericht, Kontakt halten.',
    ],
  ],
};
