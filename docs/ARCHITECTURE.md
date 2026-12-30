# Architektur von FachByte

Dieses Dokument beschreibt Aufbau, Abläufe und Entwurfsentscheidungen von FachByte.
Es richtet sich an alle, die den Code verstehen, prüfen oder erweitern möchten.
Die Gliederung ist an [arc42](https://arc42.org) angelehnt.

**Inhalt:**
[1 Ziele](#1-ziele) ·
[2 Randbedingungen](#2-randbedingungen) ·
[3 Systemkontext](#3-systemkontext) ·
[4 Lösungsstrategie](#4-lösungsstrategie) ·
[5 Bausteine](#5-bausteine) ·
[6 Laufzeitsicht](#6-laufzeitsicht) ·
[7 Datenmodell](#7-datenmodell) ·
[8 Fachlogik](#8-fachlogik) ·
[9 Sicherheit und Datenschutz](#9-sicherheit-und-datenschutz) ·
[10 Qualitätssicherung und Auslieferung](#10-qualitätssicherung-und-auslieferung) ·
[11 Entscheidungen](#11-entscheidungen) ·
[12 Grenzen und Risiken](#12-grenzen-und-risiken)

## 1 Ziele

FachByte bereitet auf die Abschlussprüfung Teil 1 (AP1) der Fachinformatiker vor. Die App vermittelt den Stoff in Lektionen, lässt ihn üben und wiederholen, simuliert Prüfungen und berechnet einen persönlichen Lernplan.

| Priorität | Qualitätsziel    | Bedeutung                                                                          |
| --------- | ---------------- | ---------------------------------------------------------------------------------- |
| 1         | Datenschutz      | Der Lernstand bleibt auf dem Gerät. Es gibt kein Konto und kein Tracking.          |
| 2         | Korrektheit      | Bewertung, Lernplan und Lerninhalte werden automatisch geprüft.                    |
| 3         | Wartbarkeit      | Inhalte, Fachlogik und Oberfläche lassen sich unabhängig voneinander ändern.       |
| 4         | Barrierefreiheit | Automatische Prüfung nach WCAG AA, im hellen und dunklen Modus, auch auf dem Handy |
| 5         | Geringe Kosten   | Betrieb ohne eigenen Server und ohne kostenpflichtige Dienste                      |

## 2 Randbedingungen

- **Statisches Hosting:** GitHub Pages liefert nur Dateien aus. Eigene HTTP-Header und Weiterleitungsregeln sind nicht möglich.
- **Sprache:** Die Lerninhalte sind auf Deutsch, weil auch die Prüfung auf Deutsch ist.
- **Urheberrecht:** Aufgaben und Texte sind selbst erstellt. Original-Prüfungsaufgaben sind ausgeschlossen.
- **Prüfungsjahr:** Prüfungsdatum, Lerntage und Lernzeit sind Einstellungen, damit die App für jeden Jahrgang funktioniert.

## 3 Systemkontext

```mermaid
flowchart TB
  user([Lernende Person])
  dev([Mitwirkende])

  subgraph github [GitHub]
    repo[Repository]
    actions[GitHub Actions<br/>testen und bauen]
    pages[GitHub Pages<br/>statische Dateien]
  end

  subgraph device [Gerät der lernenden Person]
    app[FachByte im Browser]
    storage[(localStorage)]
    file[/Sicherungskopie<br/>JSON-Datei/]
    translator[Translator API<br/>des Browsers]
  end

  dev -->|Pull Request| repo
  repo --> actions
  actions -->|nur main| pages
  pages -->|HTTPS| app
  user -->|lernt| app
  app <-->|Lernstand| storage
  app <-->|speichern und laden| file
  app -.->|optional| translator
```

Nach dem Laden der Seite laufen Bewertung, Planung und Speicherung vollständig im Browser. FachByte ruft keine API und keine Datenbank auf.

## 4 Lösungsstrategie

| Ziel             | Ansatz                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| Datenschutz      | Reine Client-Anwendung, Lernstand im `localStorage`, alle Dateien vom eigenen Ursprung         |
| Korrektheit      | Fachlogik getrennt von der Oberfläche, typisierte Inhalte, Unit-Tests und Browser-Tests        |
| Wartbarkeit      | Schichten mit klarer Abhängigkeitsrichtung, ein zentraler Zustand, eine Datei je Fragenkomplex |
| Barrierefreiheit | Automatische Prüfung mit axe-core in der Pipeline                                              |
| Geringe Kosten   | Statischer Build, Hosting und Pipeline bei GitHub                                              |

**Technik:** React, TypeScript, Vite, React Router, Zustand und Tailwind CSS. Die Versionen stehen in [`package.json`](../package.json).

## 5 Bausteine

```mermaid
flowchart TD
  pages[pages<br/>Seiten der App]
  components[components<br/>wiederverwendbare Bausteine]
  widgets[widgets<br/>interaktive Elemente]
  i18n[i18n<br/>Übersetzung im Browser]
  state[state<br/>Lernstand ändern, auswerten, speichern]
  domain[lib und content<br/>Fachlogik und Lerninhalte]

  pages --> components
  pages --> state
  components --> widgets
  components --> i18n
  components --> state
  widgets --> domain
  state --> domain
```

Abhängigkeiten zeigen nur nach unten. Obere Schichten dürfen `lib` und `content` auch direkt nutzen. `lib` und `content` kennen weder den Lernstand-Speicher noch Seiten oder Komponenten.

| Verzeichnis                           | Verantwortung                                         | Wichtige Dateien                                                       |
| ------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| [`src/pages`](../src/pages)           | Eine Seite je Route, die Routen stehen in `App.tsx`   | `LessonPage.tsx`, `SessionPage.tsx`, `ExamRun.tsx`, `PlanPage.tsx`     |
| [`src/components`](../src/components) | Bausteine, die mehrere Seiten nutzen                  | `QuestionCard.tsx`, `LessonBody.tsx`, `LessonList.tsx`, `Layout.tsx`   |
| [`src/widgets`](../src/widgets)       | Interaktive Elemente in Lektionen                     | `Netzplan.tsx`, `Gantt.tsx`, `Osi.tsx`                                 |
| [`src/state`](../src/state)           | Lernstand halten, ändern, auswerten und speichern     | `store.ts`, `actions.ts`, `selectors.ts`, `persistence.ts`, `types.ts` |
| [`src/lib`](../src/lib)               | Fachlogik ohne Oberfläche                             | `grading.ts`, `srs.ts`, `plan.ts`, `exam.ts`, `points.ts`              |
| [`src/content`](../src/content)       | Lektionen, Aufgaben, Karteikarten und Rechenarten     | `catalog.ts`, `types.ts`, `fk01.ts` bis `fk07.ts`, `recap/`, `calc.ts` |
| [`src/i18n`](../src/i18n)             | Übersetzung der angezeigten Seite                     | `translator.ts`, `translateDom.ts`                                     |
| [`e2e`](../e2e)                       | Browser-Tests der fertigen App, je Bereich eine Datei | `run.mjs`, `helpers.mjs`, `suites/`                                    |

**Zustand:** Der Store in `store.ts` ist die einzige Quelle für den Lernstand. Seiten und Komponenten lesen ihn über Selektoren und ändern ihn über Aktionen. Jede Änderung läuft durch `update()`: Lernstand kopieren, ändern, Erfolge prüfen, übernehmen, speichern.

**Widgets:** Eine Lektion bindet ein Widget über einen Platzhalter im HTML ein (`data-w="osi"`). `LessonBody.tsx` ersetzt ihn durch die passende React-Komponente.

## 6 Laufzeitsicht

### Eine Aufgabe beantworten

```mermaid
sequenceDiagram
  actor U as Lernende Person
  participant Q as QuestionCard
  participant S as SessionPage
  participant A as actions
  participant St as store
  participant P as persistence

  U->>Q: Antwort prüfen
  Q->>Q: grade(): richtig oder falsch
  Q-->>U: Lösung und Erklärung
  Q->>S: Ergebnis melden
  S->>A: answerQuestion()
  A->>St: update(): Lernstand ändern
  St->>St: neue Erfolge prüfen
  St->>P: saveState()
  P->>P: in localStorage schreiben
  A-->>S: erhaltene XP
  S-->>U: Punktestand aktualisieren
```

### App starten

1. `main.tsx` setzt das Farbschema und prüft, ob die App in einem fremden Rahmen läuft. In diesem Fall startet sie nicht.
2. `persistence.ts` liest den Lernstand. `sanitize()` verwirft alles, was nicht dem erwarteten Format entspricht.
3. Fehlen Sprache oder Prüfungsdatum, öffnet die App den passenden Dialog.

### Sicherungskopie laden

Die Datei darf höchstens 5 MB groß sein und durchläuft ebenfalls `sanitize()`. Danach führt `mergeStates()` sie mit dem aktuellen Lernstand zusammen: Bei jeder Aufgabe zählt der neuere Stand, abgeschlossene Lektionen bleiben abgeschlossen. Dieselbe Datei mehrfach zu laden verändert das Ergebnis nicht.

## 7 Datenmodell

FachByte trennt zwei Arten von Daten: **Lerninhalte** sind für alle gleich und Teil des Codes. Der **Lernstand** gehört der lernenden Person und liegt nur in ihrem Browser.

### Lerninhalte

```mermaid
erDiagram
  FRAGENKOMPLEX ||--|{ LEKTION : enthält
  LEKTION ||--|{ ABSCHNITT : "besteht aus"
  ABSCHNITT |o--o| KONTROLLFRAGE : prüft
  FRAGENKOMPLEX ||--|{ AUFGABE : enthält
  FRAGENKOMPLEX ||--|{ KARTEIKARTE : enthält
  LEKTION ||--o{ AUFGABE : "ordnet zu"
  LEKTION ||--o{ KARTEIKARTE : "ordnet zu"
```

Die Typen stehen in [`src/content/types.ts`](../src/content/types.ts), eine Anleitung mit Beispielen in [Lerninhalte schreiben](INHALTE.md). Es gibt fünf Aufgabentypen: Einfachauswahl (`mc`), Mehrfachauswahl (`multi`), Zahleneingabe (`num`), Zuordnung (`match`) und Reihenfolge (`order`). Jede Aufgabe hat ein Niveau: 1 Grundlagen, 2 Anwendung, 3 Prüfungsniveau. Für den Wiederholungstag gibt es zu jedem Abschnitt zusätzlich kurze Stichpunkte in `src/content/recap/`. Ein Test prüft, dass kein Abschnitt fehlt.

### Lernstand

Der Lernstand ist ein JSON-Objekt vom Typ `LearnState` ([`src/state/types.ts`](../src/state/types.ts)) unter dem Schlüssel `ap1-state-v1`.

| Feld                                     | Inhalt                                                        |
| ---------------------------------------- | ------------------------------------------------------------- |
| `v`                                      | Version des Datenformats                                      |
| `lessons`                                | Freigeschaltete Abschnitte und Abschlusstag je Lektion        |
| `answers`                                | Die letzten sechs Ergebnisse je Aufgabe                       |
| `srs`                                    | Wiederholungsplan je Aufgabe und Karteikarte                  |
| `review`                                 | Wochentag und Uhrzeit des Wiederholungstags                   |
| `revised`                                | Letzte Wiederholung je Lektion am Wiederholungstag            |
| `later`                                  | Merkliste                                                     |
| `exams`                                  | Ergebnisse der letzten 60 Prüfungen                           |
| `exam`                                   | Prüfungsdatum, Lernstart, Lerntage pro Woche, Minuten pro Tag |
| `xp`, `xpDay`, `days`, `badges`, `stats` | XP, Lerntage, Erfolge und Statistik                           |
| `lang`                                   | Gewählte Sprache                                              |

Einträge sind über feste Schlüssel adressiert, zum Beispiel `fk01:l3` für eine Lektion und `q:fk01:q12` für eine Aufgabe. IDs veröffentlichter Inhalte dürfen sich deshalb nicht ändern, sonst geht der zugehörige Fortschritt verloren.

Eine zweite Build-Variante (`npm run build:artifact`) läuft als Claude-Artifact. Nur dort speichert `persistence.ts` den Lernstand zusätzlich im privaten Speicher des eigenen Claude-Kontos.

Eine laufende Prüfungssimulation liegt getrennt unter `fachbyte-simulation-v1` und nur auf diesem Gerät ([`src/state/attempt.ts`](../src/state/attempt.ts)). So gehen beim Neuladen keine Antworten verloren. `sanitizeAttempt()` prüft sie beim Laden. In den Lernstand kommt nur das Ergebnis.

Das Farbschema gilt nur für das jeweilige Gerät und liegt getrennt unter `fachbyte-theme`.

## 8 Fachlogik

| Modul           | Regel                                                                                                                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `grading.ts`    | Bewertet Antworten über Positionen statt über Text. So bleibt das Ergebnis auch bei übersetzter Oberfläche richtig. Zahlen dürfen je Aufgabe um eine festgelegte Toleranz abweichen.                      |
| `srs.ts`        | Plant Wiederholungen nach FSRS-4.5 mit 90 % angestrebter Erinnerungswahrscheinlichkeit. Der Abstand beträgt höchstens 21 Tage.                                                                            |
| `calendar.ts`   | Erzeugt den wöchentlichen Kalendereintrag für den Wiederholungstag als `.ics`-Datei auf dem Gerät.                                                                                                        |
| `plan.ts`       | Verteilt die offene Lernzeit (Lektionsminuten × 1,5) in Katalog-Reihenfolge auf die Lerntage. Vor der Prüfung bleiben 21 Tage für Wiederholung frei, bei weniger als 70 Tagen Vorlauf rund 30 % der Zeit. |
| `exam.ts`       | Stellt eine Mini-Prüfung zusammen: 15 Aufgaben in 30 Minuten, bis zu 4 Rechenaufgaben vorab, der Rest reihum aus allen Themenkreisen.                                                                     |
| `simulation.ts` | Zählt die Punkte einer Prüfungssimulation (90 Minuten, 100 Punkte). Richtige Rechenergebnisse erhalten volle Punkte, offene Antworten bewertet die lernende Person mit Musterlösung und Punkteraster.     |
| `points.ts`     | Vergibt 1 bis 3 Punkte je Aufgabe nach Niveau und 5 Punkte je abgeschlossener Lektion.                                                                                                                    |
| `calc.ts`       | Erzeugt Rechenaufgaben mit neuen Zahlen und vollständigem Lösungsweg (in `src/content`).                                                                                                                  |

## 9 Sicherheit und Datenschutz

| Risiko                                | Maßnahme                                                                                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Eingeschleuster Code (XSS)            | React maskiert Texte. HTML stammt nur aus den eigenen Inhaltsdateien, ein Test sucht dort nach ausführbarem Code.                           |
| Fremde Skripte und Datenabfluss       | Content-Security-Policy als Meta-Tag: Skripte, Schriften und Verbindungen nur vom eigenen Ursprung, keine Inline-Skripte                    |
| Manipulierter oder defekter Lernstand | `sanitize()` prüft Typ, Wertebereich und Schlüssel, beim Start und beim Laden einer Datei                                                   |
| Clickjacking                          | Die App startet nicht in einem fremden Rahmen. Die CSP-Regel `frame-ancestors` wirkt nur als HTTP-Header und scheidet auf GitHub Pages aus. |
| Angriff über die Lieferkette          | GitHub-Aktionen sind auf Commits festgelegt, `npm ci` nutzt feste Versionen und führt mit `--ignore-scripts` keine Paketskripte aus         |
| Weitergabe der Herkunftsadresse       | `no-referrer` für alle Links                                                                                                                |

**Suchmaschinen:** Das Meta-Tag `robots` mit `noindex` bittet Suchmaschinen, die Seite nicht aufzulisten. Es ist kein Zugriffsschutz, mit dem Link kann jeder die App öffnen.

**Datenschutz:** Der Lernstand enthält weder Namen noch E-Mail-Adresse. Er lässt sich im Profil ansehen, als Datei sichern und vollständig löschen. Die Übersetzung nutzt die Funktion des Browsers, die App sendet dafür keine Texte an einen Server. Beim Aufruf der Seite verarbeitet GitHub als Hoster technisch notwendige Daten wie die IP-Adresse.

### Klassen-Seite mit Passwort

Für eine geschlossene Klasse gibt es eine zweite Auslieferung bei Cloudflare Workers. Ein kleiner Worker ([`worker/index.ts`](../worker/index.ts)) prüft jede Anfrage, bevor er eine Datei der App herausgibt.

```mermaid
flowchart LR
  request[Anfrage] --> cookie{Gültiges<br/>Anmelde-Cookie?}
  cookie -->|ja| app[Dateien der App]
  cookie -->|nein| login[Anmeldeseite]
  login --> limit{Unter 20 Versuchen<br/>pro Minute?}
  limit -->|nein| wait[Warten]
  limit -->|ja| password{Passwort richtig?}
  password -->|nein| login
  password -->|ja| set[Cookie für 90 Tage] --> app
```

- **Ein Passwort, keine Konten:** Das Passwort liegt nur als Secret `PASSWORD` bei Cloudflare, nie im Repository. Es braucht mindestens 16 Zeichen. Fehlt es, bleibt die Seite gesperrt.
- **Cookie:** Es enthält Ablaufzeit und HMAC-Signatur, keine Kennung. Ein neues Passwort meldet alle ab.
- **Ohne Passwort sichtbar:** nur Anmeldeseite und Datenschutzhinweise ([`worker/pages.ts`](../worker/pages.ts)).
- **Kostenloses Kontingent:** Ist es aufgebraucht, liefert Cloudflare bis zum nächsten Tag einen Fehler statt der ungeschützten Dateien.
- **Veröffentlichen:** Cloudflare baut `main` über die eigene GitHub-Verbindung mit [`wrangler.jsonc`](../wrangler.jsonc). `npm run test:class` prüft Sperre und Anmeldung.

Das Passwort schützt die Website, nicht die Inhalte: Der Quellcode mit allen Lektionen ist öffentlich.

Sicherheitslücken bitte vertraulich melden, siehe [SECURITY.md](../SECURITY.md).

## 10 Qualitätssicherung und Auslieferung

| Ebene             | Werkzeug                                | Prüfumfang                                                                                                       |
| ----------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Statische Prüfung | TypeScript (`strict`), ESLint, Prettier | Typen, Datenformat der Inhalte, Code-Regeln, einheitliches Format                                                |
| Unit-Tests        | Vitest                                  | Fachlogik, Lernstand, Rechenaufgaben, Gültigkeit und Zuordnung der Lerninhalte                                   |
| Browser-Tests     | Puppeteer und axe-core                  | Lektionen, Übungen, Prüfung, Lernplan, Sicherungskopie, Übersetzung, Handy-Ansicht, Barrierefreiheit, Sicherheit |

Die Browser-Tests spielen die fertige App durch wie eine echte Person, einschließlich aller Lektionen und Kontrollfragen. Jeder Bereich läuft in einem eigenen, leeren Browser-Profil, mehrere gleichzeitig.

```mermaid
flowchart LR
  change[Push auf main<br/>oder Pull Request] --> lint[Format und Lint]
  lint --> unit[Unit-Tests]
  unit --> build[Build]
  build --> e2e[Browser-Tests]
  e2e --> main{Branch main?}
  main -->|ja| deploy[GitHub Pages]
  main -->|nein| done[Ergebnis im Pull Request]
```

Schlägt ein Schritt fehl, wird nicht veröffentlicht und die bisherige Version bleibt online. Der Ablauf steht in [`deploy.yml`](../.github/workflows/deploy.yml).

## 11 Entscheidungen

| Nr. | Entscheidung                              | Begründung                                                             | Konsequenz                                                            |
| --- | ----------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | Kein Backend, Lernstand nur im Browser    | Keine Nutzerdaten beim Betreiber, keine Betriebskosten                 | Kein automatischer Abgleich zwischen Geräten, dafür Sicherungskopie   |
| 2   | GitHub Pages als Hosting                  | Kostenlos und direkt mit Repository und Pipeline verbunden             | Keine eigenen HTTP-Header, Sicherheitsregeln als Meta-Tag             |
| 3   | React, TypeScript und Vite                | Komponenten, Typsicherheit und schneller Build                         | Ein Build-Schritt ist nötig                                           |
| 4   | `HashRouter`                              | Funktioniert auf statischem Hosting ohne Weiterleitungsregeln          | Adressen enthalten ein `#`                                            |
| 5   | Zustand als State-Bibliothek              | Klein, wenig Zusatzcode, auch außerhalb von Komponenten nutzbar        | Struktur entsteht durch eigene Konventionen (Aktionen und Selektoren) |
| 6   | Lerninhalte als TypeScript-Dateien        | Prüfung beim Build, Versionierung mit Git                              | Inhaltliche Änderungen brauchen einen neuen Build                     |
| 7   | Bewertung über Positionen                 | Unabhängig von der angezeigten Sprache                                 | Reihenfolge der Antworten und Lösung müssen zusammenpassen            |
| 8   | Übersetzung durch den Browser             | Kein externer Dienst, keine Pflege von Sprachdateien                   | Nur in Browsern mit Translator API, Qualität abhängig vom Browser     |
| 9   | FSRS-4.5 für Wiederholungen               | Offener Algorithmus, der Stabilität und Schwierigkeit je Karte schätzt | Standardgewichte, keine Anpassung an einzelne Personen                |
| 10  | Schriften werden mit der App ausgeliefert | Keine Verbindung zu externen Schriftdiensten                           | Lizenztexte müssen mitgeliefert werden                                |

## 12 Grenzen und Risiken

- **Datenverlust:** Wer die Browserdaten löscht, verliert den Lernstand. Schutz bietet nur eine Sicherungskopie.
- **Mehrere Tabs:** Offene Tabs gleichen sich nicht ab. Die letzte Änderung überschreibt den gespeicherten Stand.
- **Ladegröße:** Alle Lerninhalte stecken in einem JavaScript-Paket von rund 410 kB (gzip). Bei weiterem Wachstum bietet sich Nachladen je Fragenkomplex an.
- **Offline:** Eine geöffnete Seite funktioniert ohne Internet weiter, ein neuer Aufruf nicht. Es gibt keinen Service Worker.
- **Fachliche Fehler:** Tests prüfen die Form der Inhalte, nicht jede fachliche Aussage. Hinweise sind als [Issue](https://github.com/muhammedrishadpe/FachByte/issues) willkommen.
