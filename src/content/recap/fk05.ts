// Schnelldurchgang zu Fragenkomplex 05: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap05: FkRecap = {
  l1: [
    [
      '<b>Qualität</b> (ISO 9000): Grad, in dem Anforderungen erfüllt sind. Nicht: möglichst teuer oder mehr als gefordert.',
      'Anforderungen kommen vom Kunden, aus Gesetzen und Normen und vom eigenen Unternehmen.',
      'Prüfbare Merkmale: Funktion, Zuverlässigkeit, Sicherheit, Benutzbarkeit, Leistung, Termin und Kosten.',
    ],
    [
      '<b>QM</b> ist das Ganze: Qualitätsplanung (Ziele), Qualitätslenkung (umsetzen), Qualitätssicherung (nachweisen), Qualitätsverbesserung (besser werden).',
      '<b>QS</b> ist nur der Teil, der die Erfüllung nachweist: Tests, Reviews, Vier-Augen-Prinzip, Dokumentation.',
      '<b>Konstruktiv:</b> Fehler verhindern (Schulung, Checkliste). <b>Analytisch:</b> Fehler finden (Test, Audit).',
    ],
    [
      '<b>Zehnerregel:</b> Fehler werden pro Phase etwa zehnmal teurer (1 € → 10 € → 100 €).',
      'Ziele des QM: zufriedene Kunden, Fehler vermeiden, Kosten senken, gleichbleibende Ergebnisse, Nachweis.',
      'Qualitätskosten: Verhütung, Prüfung, interne Fehler (vor Übergabe), externe Fehler (beim Kunden).',
    ],
  ],
  l2: [
    [
      '<b>QM-System</b> regelt: Prozesse, Verantwortung, Vorgaben (Arbeitsanweisung, Checkliste), Nachweise (Protokolle), Überprüfung und Verbesserung.',
      'Die ISO 9001 verlangt kein Handbuch mehr, aber dokumentierte Information.',
    ],
    [
      '<b>ISO 9001:</b> Anforderungen an ein QM-System, zertifizierbar, folgt dem PDCA-Zyklus, mit risikobasiertem Denken.',
      '<b>7 Grundsätze:</b> Kundenorientierung, Führung, Engagement von Personen, prozessorientierter Ansatz, Verbesserung, faktengestützte Entscheidungen, Beziehungsmanagement.',
      'Aktuelle Fassung: <b>ISO 9001:2026</b>. Alte Zertifikate (2015) bis 30.09.2029 umstellen.',
    ],
    [
      '<b>Prozess:</b> macht aus einer Eingabe ein Ergebnis, mit Prozesseigner, Ressourcen, Kennzahlen.',
      '<b>Kernprozesse:</b> Wert für den Kunden. <b>Unterstützungsprozesse:</b> Einkauf, Personal. <b>Führungsprozesse:</b> Ziele, Planung.',
    ],
    [
      '<b>TQM:</b> Qualität ist Aufgabe aller, eine Philosophie ohne Zertifikat. <b>KVP/Kaizen:</b> ständige kleine Verbesserungen.',
      '<b>EFQM:</b> Selbstbewertung, Anerkennungen statt Zertifikat. <b>Six Sigma:</b> datengetrieben, DMAIC (Define, Measure, Analyze, Improve, Control).',
    ],
  ],
  l3: [
    [
      '<b>DIN</b> = Deutschland, <b>EN</b> = Europa, <b>ISO</b> = international, <b>IEC</b> = international für Elektrotechnik.',
      'Normen sind freiwillig, außer ein Gesetz oder Vertrag verweist darauf.',
    ],
    [
      '<b>ISO 9000</b> Begriffe, <b>9001</b> Anforderungen (nur diese zertifizierbar), <b>9004</b> nachhaltiger Erfolg, <b>19011</b> Audits.',
      '<b>27001</b> Informationssicherheit, <b>20000-1</b> IT-Service, <b>25010</b> Softwarequalität, <b>14001</b> Umwelt, <b>50001</b> Energie, <b>45001</b> Arbeitsschutz.',
    ],
    [
      'Unabhängige Stelle (z. B. TÜV), selbst akkreditiert durch die <b>DAkkS</b>.',
      'Ablauf: Vorbereitung → Voraudit (freiwillig) → Stufe 1 (Dokumente) → Stufe 2 (vor Ort) → Abweichungen beheben → Zertifikat für <b>3 Jahre</b> → jährliche Überwachung → Rezertifizierung.',
      'Vorteile: Vertrauen, Ausschreibungen, klare Abläufe. Nachteile: Kosten, Zeit, Bürokratie. CE ist nur eine Selbsterklärung für Produkte.',
    ],
    [
      '<b>Audit:</b> systematische, unabhängige Prüfung. <b>Erstparteien</b> = intern, <b>Zweitparteien</b> = Kunde prüft Lieferant, <b>Drittparteien</b> = Zertifizierungsstelle.',
      'Ergebnis: Konformität, Abweichung (Haupt oder Neben), Verbesserungspotenzial. Hauptabweichung: erst beheben, dann Zertifikat.',
    ],
  ],
  l4: [
    [
      '<b>Qualitätsplanung:</b> Ist ermitteln → Anforderungen sammeln → Ziele (Soll) → Soll-Ist-Vergleich → Maßnahmen und Prüfungen → Ressourcen und Verantwortung.',
    ],
    [
      'Methoden: <b>Befragung</b> (Meinungen, subjektiv), <b>Beobachtung</b> (echt, aufwendig), <b>Messung</b> (objektiv), <b>vorhandene Daten</b> (schnell, oft lückenhaft), <b>Inventur</b> (vollständig, Aufwand).',
    ],
    [
      'Qualitätsziel ist SMART und enthält: Merkmal, Kennzahl, Zielwert, Termin, Verantwortlichen.',
      'Verfügbarkeit = (Gesamtzeit − Ausfallzeit) ÷ Gesamtzeit × 100',
      'Fehlerquote, Erstlösungsquote und Termintreue = passende Fälle ÷ alle Fälle × 100. Dazu mittlere Reaktionszeit und Kundenzufriedenheit als Durchschnitt.',
    ],
  ],
  l5: [
    [
      '<b>Qualitätslenkung:</b> vorgeben, überwachen, eingreifen.',
      'Maßnahmen: Arbeitsanweisung, Checkliste, Standard-Image, Schulung, Vier-Augen-Prinzip, Zwischenprüfung, Dokumentation.',
    ],
    [
      '<b>Korrektur:</b> beseitigt den Fehler. <b>Korrekturmaßnahme:</b> beseitigt die Ursache. <b>Vorbeugemaßnahme:</b> verhindert einen möglichen Fehler.',
    ],
    [
      '<b>Fehlersammelliste:</b> Fehler zählen. <b>Pareto (80/20):</b> wenige Ursachen machen die meisten Fehler, diese zuerst beheben.',
      '<b>Ishikawa</b> (Fischgräte): Ursachen nach 6 M: Mensch, Maschine, Methode, Material, Milieu, Messung.',
      '<b>5-Why:</b> so oft „Warum?“ fragen, bis die eigentliche Ursache gefunden ist.',
      'Pareto rechnen: Anteile bilden, sortieren, Schritt für Schritt addieren.',
    ],
  ],
  l6: [
    [
      '<b>Plan:</b> Ist analysieren, Ursache, Ziel und Maßnahme planen. <b>Do:</b> umsetzen, zuerst klein (Pilot).',
      '<b>Check:</b> messen, mit dem Ziel vergleichen. <b>Act:</b> als Standard einführen oder anpassen. Dann von vorn (Deming-Kreis).',
    ],
    [
      'Beispiel: Fehlende Drucker auswerten (Plan) → neue Checkliste in einem Team testen (Do) → Fehlerquote messen (Check) → für alle verbindlich machen (Act).',
      'Phase erkennen: Wird geplant, ausprobiert, gemessen oder festgeschrieben?',
    ],
  ],
  l7: [
    [
      '<b>Testprotokoll:</b> was wurde geprüft, wie, mit welchem Ergebnis. <b>Checkliste:</b> was ist zu tun.',
      'Nutzen: Nachweis, Einheitlichkeit, Nachvollziehbarkeit, Grundlage für die Abnahme, Verbesserung.',
    ],
    [
      '<b>Kopf:</b> Auftrag, Arbeitsplatz, Nutzer, Image-Version, Prüfer, Datum.',
      '<b>Testfall:</b> Nummer, Prüfpunkt, Schritte, erwartetes und tatsächliches Ergebnis, Status. <b>Abschluss:</b> Zusammenfassung, Bemerkungen, Unterschrift.',
      'Erwartetes Ergebnis konkret schreiben, nie nur „funktioniert“.',
    ],
    [
      'Hardware, Betriebssystem, Netzwerk, Anmeldung und Rechte, Software, Peripherie, Sicherheit, Datensicherung, Ergonomie.',
      '<b>Regressionstest:</b> Geht nach der Änderung noch alles? <b>Abnahmetest:</b> mit dem Kunden.',
    ],
    [
      'Mangel dokumentieren → bewerten → beheben und Ursache klären → <b>Nachtest</b> mit Datum. Übergabe erst, wenn alle wichtigen Tests bestanden sind.',
      'Datenschutz: keine Passwörter ins Protokoll, Testkonto benutzen.',
    ],
  ],
};
