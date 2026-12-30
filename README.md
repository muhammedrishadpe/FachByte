# FachByte

[![Testen und veröffentlichen](https://github.com/muhammedrishadpe/FachByte/actions/workflows/deploy.yml/badge.svg)](https://github.com/muhammedrishadpe/FachByte/actions/workflows/deploy.yml)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-4a23a9)](LICENSE)
[![Inhalte: CC BY-SA 4.0](https://img.shields.io/badge/Inhalte-CC%20BY--SA%204.0-4a23a9)](LICENSE-INHALTE.txt)

Kostenlose Lernplattform für die Abschlussprüfung Teil 1 (AP1) der Fachinformatiker, Ausbildungsordnung 2020.
FachByte führt Schritt für Schritt durch alle sieben Fragenkomplexe, von den Grundlagen bis zum Prüfungsniveau.

**[FachByte im Browser öffnen](https://muhammedrishadpe.github.io/FachByte/)** – ohne Anmeldung und ohne Installation, am Computer und auf dem Handy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/startseite-dunkel.webp">
  <img src="docs/startseite-hell.webp" alt="Startseite von FachByte mit Countdown zur Prüfung, nächster Lektion und Lernfortschritt (Beispieldaten)">
</picture>

**Inhalt:**
[Funktionen](#funktionen) ·
[Themen](#themen) ·
[Datenschutz](#datenschutz) ·
[Entwicklung](#entwicklung) ·
[Mitmachen](#mitmachen) ·
[Lizenz](#lizenz)

## Funktionen

| Bereich              | Inhalt                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| **Lernen**           | 65 Lektionen mit Kontrollfragen, Zusammenfassung und interaktiven Elementen                            |
| **Üben**             | 473 Aufgaben und 333 Karteikarten, mit verteilter Wiederholung (FSRS) und Training für schwache Themen |
| **Rechnen**          | 20 Arten von Rechenaufgaben mit Anleitung, Lösungsweg und immer neuen Zahlen                           |
| **Prüfung**          | 3 Simulationen der ganzen AP1 (90 Minuten, 100 Punkte, offene Aufgaben) und Mini-Prüfungen je Thema    |
| **Plan**             | Persönlicher Lernplan aus Prüfungsdatum, Lerntagen und Lernzeit                                        |
| **Wiederholungstag** | Einmal pro Woche alle Themen der gelernten Lektionen schnell durchgehen, mit Kalender-Erinnerung       |
| **Merkliste**        | Lektionen, Rechenarten und Aufgaben für später vormerken                                               |
| **Profil**           | Fortschritt, Stärken und Schwächen, Erfolge und Sicherungskopie als Datei                              |

Die Inhalte sind auf Deutsch. In Chrome und Edge am Computer kann der Browser sie in andere Sprachen übersetzen.

## Themen

| Nr. | Fragenkomplex                                                                        | Lernfelder    | Lektionen |
| --- | ------------------------------------------------------------------------------------ | ------------- | --------- |
| 01  | Planen, Vorbereiten und Durchführen von Arbeitsaufgaben                              | 1, 2, 3, 5, 6 | 6         |
| 02  | Informieren und Beraten von Kunden und Kundinnen                                     | 1, 2          | 8         |
| 03  | Beurteilen marktgängiger IT-Systeme und kundenspezifischer Lösungen                  | 2, 3          | 9         |
| 04  | Entwickeln, Erstellen und Betreuen von IT-Lösungen                                   | 5             | 14        |
| 05  | Durchführen und Dokumentieren von qualitätssichernden Maßnahmen                      | 3, 5, 6       | 7         |
| 06  | Umsetzen, Integrieren und Prüfen von Maßnahmen zur IT-Sicherheit und zum Datenschutz | 4             | 11        |
| 07  | Erbringen der Leistungen und Auftragsabschluss                                       | 2, 3, 6, 7    | 10        |

## Datenschutz

- **Kein Konto, keine Cookies, kein Tracking, keine Werbung.** Der Lernstand bleibt im Speicher des Browsers.
- **Keine fremden Dienste.** Schriften und alle anderen Dateien liegen in der App.
- **Sicherung in deiner Hand.** Wer die Browserdaten löscht, verliert den Lernstand. Unter „Profil“ lässt er sich als Datei sichern und auf einem anderen Gerät laden.
- **Hosting.** Beim Aufruf verarbeitet GitHub Pages technisch notwendige Daten wie die IP-Adresse.

Alle Einzelheiten stehen in der [Datenschutzerklärung](https://muhammedrishadpe.github.io/FachByte/#/datenschutz), die technischen Schutzmaßnahmen in der [Architekturdokumentation](docs/ARCHITECTURE.md#9-sicherheit-und-datenschutz).

## Entwicklung

FachByte ist eine reine Browser-App aus React, TypeScript, Vite, Tailwind CSS und Zustand. Benötigt wird [Node.js](https://nodejs.org) ab Version 22.

```bash
git clone https://github.com/muhammedrishadpe/FachByte.git
cd FachByte
npm ci
npm run dev
```

| Befehl               | Zweck                                                                             |
| -------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`        | Entwicklungsserver starten                                                        |
| `npm run lint`       | Code-Regeln prüfen                                                                |
| `npm run format`     | Code einheitlich formatieren                                                      |
| `npm test`           | Logik und Lerninhalte testen                                                      |
| `npm run build`      | Fertige App in `dist/` erstellen                                                  |
| `npm run test:e2e`   | Fertige App im Browser testen, auch Barrierefreiheit (nach dem Build, mit Chrome) |
| `npm run test:class` | Variante mit Klassenpasswort bauen und testen (mit Chrome)                        |

### Projektstruktur

```text
src/
  content/     Lektionen, Aufgaben, Karteikarten und Rechenarten
  lib/         Logik ohne Oberfläche: Lernplan, Bewertung, Wiederholung
  state/       Lernstand speichern, ändern und auswerten
  components/  Wiederverwendbare Bausteine
  widgets/     Interaktive Elemente in den Lektionen
  pages/       Seiten der App
  i18n/        Übersetzung im Browser
  styles/      Farben, Schriften und Layout
worker/        Passwortschutz für die Klassen-Seite (Cloudflare)
e2e/           Browser-Tests, eine Datei je Bereich
docs/          Architektur und Bilder
```

### Dokumentation

| Dokument                                 | Inhalt                                                          |
| ---------------------------------------- | --------------------------------------------------------------- |
| [Architektur](docs/ARCHITECTURE.md)      | Aufbau, Datenmodell, Sicherheitskonzept, Entwurfsentscheidungen |
| [Lerninhalte schreiben](docs/INHALTE.md) | Datenformat für Lektionen, Aufgaben und Karteikarten            |
| [Mitmachen](CONTRIBUTING.md)             | Fehler melden, Änderungen einreichen, Urheberrecht              |
| [Sicherheit](SECURITY.md)                | Sicherheitslücken vertraulich melden                            |

Jeder Push auf `main` wird von GitHub Actions getestet und danach auf GitHub Pages veröffentlicht.

## Mitmachen

Fehler im Lernstoff gefunden, eine Idee oder Lust mitzuentwickeln? [Öffne ein Issue](https://github.com/muhammedrishadpe/FachByte/issues/new/choose) oder lies [CONTRIBUTING.md](CONTRIBUTING.md).

## Mit KI erstellt

Idee, Anforderungen und Tests stammen vom Betreiber des Projekts. Code und Lerninhalte wurden mit KI (Claude von Anthropic) erstellt.
Die Inhalte können Fehler enthalten. Verbindlich sind immer die Angaben deiner IHK.

## Lizenz

| Teil                                                                              | Lizenz                                                                                                                                                                    |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code                                                                              | [MIT](LICENSE)                                                                                                                                                            |
| Lerninhalte (`src/content/fk01.ts` bis `fk07.ts`, `recap/`) und Bilder in `docs/` | [CC BY-SA 4.0](LICENSE-INHALTE.txt)                                                                                                                                       |
| Schriften                                                                         | SIL Open Font License 1.1: [Gabarito](public/licenses/gabarito-OFL.txt), [Inter](public/licenses/inter-OFL.txt), [JetBrains Mono](public/licenses/jetbrains-mono-OFL.txt) |
| Bibliotheken                                                                      | [Lizenzhinweise](public/licenses/third-party.txt)                                                                                                                         |

Alles darf genutzt, geändert und weitergegeben werden. Beim Code bleibt der Lizenzhinweis erhalten. Die Lerninhalte brauchen eine Namensnennung („FachByte von muhammedrishadpe, CC BY-SA 4.0“ mit Link zu diesem Repository), Änderungen werden gekennzeichnet und bleiben unter derselben Lizenz.

## Rechtliches

FachByte ist ein privates, nicht kommerzielles Projekt und steht in keiner Verbindung zur IHK.
Die Gliederung folgt den Themen des Prüfungskatalogs. Die Aufgaben sind eigene Übungsaufgaben, keine Original-Prüfungsaufgaben.
