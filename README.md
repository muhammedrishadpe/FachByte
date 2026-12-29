# FachByte

Lernplattform für die Abschlussprüfung Teil 1 (AP1) der Fachinformatiker, Ausbildungsordnung 2020.
FachByte führt Schritt für Schritt durch alle sieben Fragenkomplexe, von den Grundlagen bis zum Prüfungsniveau.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/startseite-dunkel.webp">
  <img src="docs/startseite-hell.webp" alt="Startseite von FachByte mit Countdown zur Prüfung, nächster Lektion und Lernfortschritt (Beispieldaten)">
</picture>

## Funktionen

| Bereich              | Inhalt                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| **Lernen**           | 65 Lektionen mit Kontrollfragen, Zusammenfassung und interaktiven Elementen                            |
| **Üben**             | 471 Aufgaben und 332 Karteikarten, mit verteilter Wiederholung (FSRS) und Training für schwache Themen |
| **Wiederholungstag** | Einmal pro Woche alle Themen der gelernten Lektionen schnell durchgehen, mit Kalender-Erinnerung       |
| **Merkliste**        | Lektionen, Rechenarten und Aufgaben für später vormerken und noch einmal lernen                        |
| **Rechnen**          | 20 Arten von Rechenaufgaben mit Anleitung, Lösungsweg und immer neuen Zahlen                           |
| **Prüfung**          | Mini-Prüfung je Fragenkomplex: 15 Aufgaben, 30 Minuten, Auswertung mit Note                            |
| **Plan**             | Persönlicher Lernplan aus Prüfungsdatum, Lerntagen und Lernzeit                                        |
| **Profil**           | Fortschritt, Erfolge und Sicherungskopie als Datei                                                     |

Die Inhalte sind auf Deutsch. In Chrome und Edge am Computer kann der Browser sie in andere Sprachen übersetzen.

## Inhalte

| Nr. | Fragenkomplex                                                                        | Lernfelder    |
| --- | ------------------------------------------------------------------------------------ | ------------- |
| 01  | Planen, Vorbereiten und Durchführen von Arbeitsaufgaben                              | 1, 2, 3, 5, 6 |
| 02  | Informieren und Beraten von Kunden und Kundinnen                                     | 1, 2          |
| 03  | Beurteilen marktgängiger IT-Systeme und kundenspezifischer Lösungen                  | 2, 3          |
| 04  | Entwickeln, Erstellen und Betreuen von IT-Lösungen                                   | 5             |
| 05  | Durchführen und Dokumentieren von qualitätssichernden Maßnahmen                      | 3, 5, 6       |
| 06  | Umsetzen, Integrieren und Prüfen von Maßnahmen zur IT-Sicherheit und zum Datenschutz | 4             |
| 07  | Erbringen der Leistungen und Auftragsabschluss                                       | 2, 3, 6, 7    |

## Datenschutz und Sicherheit

- **Kein Konto, keine Cookies, kein Tracking, keine Werbung.** Der Lernstand bleibt im Speicher des Browsers.
- **Keine fremden Dienste:** Schriften und alle anderen Dateien liegen in der App. Eine Content-Security-Policy erlaubt nur eigene Dateien.
- **Keine Datenbank:** Eine Sicherungskopie lässt sich als Datei speichern und wieder laden.
- **Geprüfte Daten:** Beschädigte, ungültige oder zu große Daten werden beim Laden verworfen.
- **Kein Einbetten:** In einem Rahmen auf fremden Seiten startet die App nicht (Schutz vor Clickjacking).
- **Veröffentlichung:** Die GitHub-Aktionen sind auf feste Commits gepinnt, Pakete führen beim Installieren keine Skripte aus.
- **Hosting:** Beim Aufruf über GitHub Pages verarbeitet GitHub technisch notwendige Daten wie die IP-Adresse.

Alle Einzelheiten stehen in der App unter „Datenschutz“.

## Entwicklung

Gebaut mit React, TypeScript, Vite, Tailwind CSS und Zustand. Benötigt wird Node.js 22.

```bash
npm install
npm run dev
```

| Befehl             | Zweck                                                                               |
| ------------------ | ----------------------------------------------------------------------------------- |
| `npm run dev`      | Entwicklungsserver starten                                                          |
| `npm run lint`     | Code prüfen                                                                         |
| `npm test`         | Logik und Lerninhalte testen                                                        |
| `npm run build`    | Fertige App in `dist/` erstellen                                                    |
| `npm run test:e2e` | App im Browser testen, inklusive Barrierefreiheit (nach dem Build, benötigt Chrome) |

### Projektstruktur

```text
src/
  content/     Lektionen, Aufgaben und Karteikarten je Fragenkomplex
  lib/         Logik ohne Oberfläche: Lernplan, Bewertung, Wiederholung
  state/       Lernstand speichern, ändern und auswerten
  components/  Wiederverwendbare Bausteine
  widgets/     Interaktive Elemente in den Lektionen
  pages/       Seiten der App
  i18n/        Übersetzung im Browser
  styles/      Farben, Schriften und Layout
e2e/           Browser-Test der gesamten App
```

Aufbau, Datenmodell, Sicherheitskonzept und Entwurfsentscheidungen beschreibt die [Architekturdokumentation](docs/ARCHITECTURE.md).

### Inhalte ändern

Jeder Fragenkomplex ist eine Datei in `src/content/` (`fk01.ts` bis `fk07.ts`), eingetragen in `catalog.ts`. Der Schnelldurchgang für den Wiederholungstag steht in `src/content/recap/`: je Abschnitt einer Lektion ein paar Stichpunkte.
`npm test` prüft, ob die Lösungen gültig sind und jede Aufgabe zu einer Lektion gehört.

### Veröffentlichung

Jeder Push auf `main` wird von GitHub Actions getestet und danach auf GitHub Pages veröffentlicht.

## Mitmachen

Fehler gefunden oder eine Idee? So geht es: [CONTRIBUTING.md](CONTRIBUTING.md).

## Mit KI erstellt

Idee, Anforderungen und Tests stammen von mir. Code und Lerninhalte wurden mit KI (Claude von Anthropic) erstellt.
Die Inhalte können Fehler enthalten. Verbindlich sind immer die Angaben deiner IHK.

## Lizenz

| Teil                                                                                 | Lizenz                              | In Kurzform                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code                                                                                 | [MIT](LICENSE)                      | Nutzen, ändern und weitergeben erlaubt, der Lizenzhinweis bleibt erhalten                                                                                                                       |
| Lerninhalte (`src/content/fk01.ts` bis `fk07.ts` und `recap/`) und Bilder in `docs/` | [CC BY-SA 4.0](LICENSE-INHALTE.txt) | Nutzen, ändern und weitergeben erlaubt, mit Namensnennung, Link und unter derselben Lizenz                                                                                                      |
| Schriften und Bibliotheken                                                           | eigene Lizenzen                     | [Gabarito](public/licenses/gabarito-OFL.txt), [Inter](public/licenses/inter-OFL.txt), [JetBrains Mono](public/licenses/jetbrains-mono-OFL.txt), [Bibliotheken](public/licenses/third-party.txt) |

Namensnennung für die Lerninhalte: „FachByte von muhammedrishadpe, CC BY-SA 4.0“ mit Link zu diesem Repository. Änderungen bitte kennzeichnen.

## Rechtliches

FachByte ist ein privates, nicht kommerzielles Projekt und steht in keiner Verbindung zur IHK.
Die Gliederung folgt den Themen des Prüfungskatalogs. Die Aufgaben sind eigene Übungsaufgaben, keine Original-Prüfungsaufgaben.
