// Schnelldurchgang zu Fragenkomplex 01: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap01: FkRecap = {
  l1: [
    [
      '<b>Projekt</b> (DIN 69901): einmalig, klares Ziel, begrenzt (Zeit, Geld, Personal), eigene Organisation, komplex und riskant. Routine ist kein Projekt.',
      '<b>Magisches Dreieck:</b> Zeit, Kosten und Qualität beeinflussen sich gegenseitig.',
    ],
    [
      '<b>SMART:</b> spezifisch, messbar, attraktiv (akzeptiert), realistisch, terminiert. Ohne Messgröße oder Termin ist ein Ziel nicht SMART.',
      '<b>Meilenstein:</b> überprüfbares Zwischenergebnis zu einem festen Termin, ohne Dauer.',
    ],
    [
      '<b>5 Projektphasen</b> (DIN 69901): Initialisierung, Definition, Planung, Steuerung, Abschluss.',
      '<b>Wasserfall:</b> Analyse (Lastenheft) → Entwurf (Pflichtenheft) → Umsetzung → Test → Einführung und Betrieb, eine Phase nach der anderen.',
      'Vorteil: klar und gut planbar. Nachteil: späte Änderungen sind teuer, der Kunde sieht das Ergebnis erst am Ende.',
    ],
    [
      '<b>Scrum:</b> agil, in Sprints von höchstens einem Monat. Am Ende steht ein nutzbares Inkrement.',
      '<b>Rollen:</b> Product Owner (Produkt, priorisiert das Backlog), Scrum Master (hilft dem Team, verteilt keine Aufgaben), Developers (setzen um).',
      '<b>Ereignisse:</b> Sprint Planning, Daily Scrum (15 Minuten), Sprint Review (Ergebnis), Retrospektive (Zusammenarbeit).',
      '<b>Artefakte:</b> Product Backlog, Sprint Backlog, Inkrement.',
      'Vorteil: flexibel, früh Ergebnisse. Nachteil: Kosten und Endtermin schwer vorherzusagen, der Kunde muss ständig mitarbeiten.',
      '<b>User Story:</b> „Als … möchte ich …, damit …“. <b>Definition of Done:</b> gemeinsame Liste, wann etwas wirklich fertig ist.',
    ],
  ],
  l2: [
    [
      '<b>Projektstrukturplan (PSP):</b> zerlegt das Projekt in Teilprojekte, Teilaufgaben und Arbeitspakete. Frage: Was ist zu tun? Noch nicht: wann.',
      '<b>Arbeitspaket:</b> kleinste Einheit mit Verantwortlichem, Dauer, Kosten und prüfbarem Ergebnis.',
      'Gliederung: <b>objektorientiert</b> (Bestandteile), <b>funktionsorientiert</b> (Tätigkeiten), <b>phasenorientiert</b> (Projektphasen).',
    ],
    [
      '<b>Gantt-Diagramm:</b> ein Balken je Vorgang auf der Zeitachse. Pfeile = Abhängigkeiten, Rauten = Meilensteine.',
      'Vorteil: anschaulich, Fortschritt sichtbar. Nachteil: bei vielen Vorgängen sind Abhängigkeiten und Puffer schwer zu sehen, dafür nimmt man den Netzplan.',
    ],
  ],
  l3: [
    [
      '<b>Netzplan:</b> Vorgänge als Knoten, Abhängigkeiten als Pfeile.',
      'Im Knoten: D (Dauer), <b>FAZ, FEZ</b> (frühester Anfang, frühestes Ende), <b>SAZ, SEZ</b> (spätester Anfang, spätestes Ende), GP (Gesamtpuffer), FP (freier Puffer).',
    ],
    [
      '<b>Vorwärts</b> (Start → Ende): FEZ = FAZ + Dauer.',
      'FAZ = <b>größter</b> FEZ aller Vorgänger, denn alle Vorgänger müssen fertig sein.',
    ],
    [
      '<b>Rückwärts</b> (Ende → Start): SAZ = SEZ − Dauer. Der letzte Vorgang bekommt als SEZ das Projektende.',
      'SEZ = <b>kleinster</b> SAZ aller Nachfolger.',
    ],
    [
      '<b>Gesamtpuffer</b> GP = SAZ − FAZ: so viel Verzug, ohne das Projektende zu verschieben.',
      '<b>Freier Puffer</b> FP = kleinster FAZ der Nachfolger − eigener FEZ: so viel Verzug, ohne einen Nachfolger zu verschieben.',
      '<b>Kritischer Weg:</b> alle Vorgänge mit GP = 0, die längste Kette im Netzplan.',
    ],
    [
      'Termin in Gefahr: Ressourcen erhöhen, Vorgänge parallelisieren oder überlappen, Umfang reduzieren, Personal aus Vorgängen mit Puffer umsetzen, Termin mit dem Kunden verschieben.',
      'Kürzen hilft nur auf dem <b>kritischen Weg</b>. Danach prüfen, ob ein anderer Weg kritisch wird.',
      '<b>Vorwärtsterminierung:</b> vom Start zum frühesten Ende. <b>Rückwärtsterminierung:</b> vom Endtermin zum spätesten Start.',
    ],
  ],
  l4: [
    [
      '<b>Tuckman:</b> Forming (kennenlernen) → Storming (Konflikte) → Norming (Regeln) → Performing (Leistung) → Adjourning (Auflösung).',
      'Aufgabe der Leitung: Ziele erklären → Konflikte moderieren → Regeln festhalten → Freiraum geben → Erfolge würdigen.',
    ],
    [
      '<b>Feedback geben:</b> Ich-Botschaft, konkret mit Beispiel, zeitnah, beschreiben statt bewerten, mit Vorschlag, auch Positives nennen.',
      '<b>Feedback nehmen:</b> zuhören, ausreden lassen, nachfragen, nicht rechtfertigen, bedanken, selbst entscheiden, was man annimmt.',
    ],
    [
      '<b>Lessons Learned:</b> Was lief gut, was schlecht und warum, was machen wir anders? Dokumentieren, damit spätere Projekte besser laufen. Auch nach Meilensteinen sinnvoll.',
      'In Scrum: <b>Retrospektive</b> nach jedem Sprint. Es geht um Verbesserung, nicht um Schuldige.',
    ],
  ],
  l5: [
    [
      '<b>Machbarkeit</b> prüfen: technisch, wirtschaftlich (Budget), personell, zeitlich, rechtlich, ökologisch.',
      'Grundlage sind Anfrage, Lastenheft und Vertrag. Unklares vor der Planung mit dem Kunden klären.',
    ],
    [
      '<b>Vorkalkulation:</b> vor dem Projekt, geschätzte Kosten für Angebot und Budget. <b>Nachkalkulation:</b> danach, Ist mit Plan vergleichen und daraus lernen.',
      'Abweichung in % = (Ist − Plan) ÷ Plan × 100',
    ],
    [
      '<b>Stakeholder:</b> alle, die betroffen sind oder Einfluss haben, intern (z. B. Betriebsrat) und extern (z. B. Kunde, Lieferant, Behörde).',
      'Einfluss und Interesse hoch: eng einbinden. Nur Einfluss hoch: zufriedenstellen. Nur Interesse hoch: informieren. Beides gering: beobachten.',
    ],
    [
      '<b>Risikoanalyse:</b> identifizieren, bewerten, Maßnahmen festlegen, überwachen. In der Risikomatrix sind Risiken oben rechts am dringendsten.',
      'Risikowert = Eintrittswahrscheinlichkeit × Schadenshöhe',
      'Strategien: <b>vermeiden, vermindern, übertragen</b> (z. B. Versicherung), <b>akzeptieren</b>.',
      'Eine Maßnahme lohnt sich, wenn sie weniger kostet als der erwartete Schaden, den sie verhindert.',
    ],
  ],
  l6: [
    [
      '<b>First Level:</b> erste Anlaufstelle, erfasst Tickets, löst Standardfälle. <b>Second Level:</b> Spezialisten. <b>Third Level:</b> Hersteller, Entwickler.',
      '<b>Funktionale Eskalation:</b> zu mehr Fachwissen. <b>Hierarchische Eskalation:</b> zu mehr Entscheidungsbefugnis, z. B. wenn das SLA nicht zu halten ist.',
    ],
    [
      '<b>Ticket:</b> Nummer, Kunde, Zeit, Beschreibung, Kategorie, Priorität, Status, Bearbeiter, Lösung. So geht nichts verloren und man kann auswerten.',
      'Status: neu → zugewiesen → in Bearbeitung → wartend → gelöst → geschlossen.',
      '<b>Priorität</b> = Auswirkung (wie viele betroffen) und Dringlichkeit (wie schnell nötig).',
    ],
    [
      '<b>Incident:</b> Störung, schnell wiederherstellen, notfalls mit Workaround. <b>Problem:</b> Ursache, dauerhaft beseitigen. <b>Service Request:</b> normale Anfrage.',
      'Ablauf: erfassen → klassifizieren und priorisieren → diagnostizieren → lösen oder eskalieren → dokumentieren → mit dem Kunden abschließen.',
      '<b>Fehlermanagement:</b> Fehler erfassen, Ursachen analysieren, beheben und künftig vermeiden.',
    ],
    [
      'Mit Kunden: freundlich, aktiv zuhören, zusammenfassen, verständlich erklären, nächsten Schritt nennen. Offene Fragen zum Verstehen, geschlossene zum Eingrenzen.',
      '<b>KI im Support:</b> Chatbot, Tickets kategorisieren und zusammenfassen, Lösungen vorschlagen.',
      'Grenzen: falsche Antworten, Datenschutz, schwierige oder emotionale Fälle. Ein Mensch prüft.',
    ],
  ],
};
