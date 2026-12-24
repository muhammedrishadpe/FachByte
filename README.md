# FachByte: AP1 Lernplattform

Lern-App für die IHK-Abschlussprüfung Teil 1 (AP1) der Fachinformatiker (AO 2020), Teil 1 „Einrichten eines IT-gestützten Arbeitsplatzes“.
Die Themen folgen dem Prüfungskatalog: 7 Fragenkomplexe, von den Grundlagen bis zum Prüfungsniveau.

- **Lernen:** Lektionen mit Kontrollfragen nach jedem Abschnitt, Zusammenfassung und „Erkläre es in eigenen Worten“
- **Üben:** Aufgabenmix, Rechentrainer, Karteikarten mit verteilter Wiederholung (FSRS), Schwächen trainieren
- **Prüfung:** Mini-Prüfungen mit Timer und Auswertung nach IHK-Notenschlüssel
- **Plan:** persönlicher Lernplan aus Prüfungsdatum, Lerntagen und Lernzeit, passt sich dem Fortschritt an
- **Sprache:** Übersetzung direkt im Browser (Chrome, Edge), Fachbegriffe bleiben auf Deutsch sichtbar

Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-Prüfungsaufgaben.

## Datenschutz und Sicherheit

- Gespeichert wird nur der Lernstand, im Browser (oder bei Claude im privaten Bereich des eigenen Kontos). Kein Name, keine E-Mail, keine Cookies.
- Kein Tracking, keine Werbung, keine fremden Server (Ausnahme: der freiwillige Live-Abgleich, siehe unten). Schriften liegen in der App.
- Content-Security-Policy: Nur eigene Dateien dürfen geladen werden, Inline-Skripte sind gesperrt.
- Geräte wechseln (Profil → Auf anderem Gerät weiterlernen): Übertragung per QR-Code und Kamera oder als Datei, direkt von Gerät zu Gerät, ohne Server. Beide Stände werden zusammengeführt. Das Kamerabild bleibt auf dem Gerät.
- Gespeicherte Daten werden beim Laden geprüft; beschädigte oder veränderte Werte werden verworfen.

## Live-Abgleich zwischen Geräten

Freiwillig, einschaltbar unter Profil. Ein Gerät erzeugt einen zufälligen Geräte-Code, weitere Geräte werden einmal per QR-Code oder Code verbunden. Danach erscheint jede Änderung nach kurzer Zeit auf allen Geräten.

- **Ende-zu-Ende verschlüsselt** (`src/sync/crypto.ts`): AES-256-GCM, Schlüssel nur auf den Geräten. In der Datenbank steht nur unlesbarer Text.
- **Datenbank:** Firebase Realtime Database, Tarif Spark (kostenlos, ohne Zahlungsmittel), Standort Belgien. Angesprochen über REST, ohne Firebase-Bibliothek.
- **Regeln** (`firebase/database.rules.json`): Kein Auflisten, Zugriff nur mit der 128-Bit-Kennung, Größenlimit. Speichern gelingt nur auf Basis der neuesten Fassung, so überschreibt kein Gerät ein anderes.
- **Zusammenführen** (`mergeFromBase` in `src/state/merge.ts`): Jedes Gerät merkt sich den letzten gemeinsamen Stand und erkennt so, wer was geändert hat.
- **Einrichten:** Datenbank in der Firebase-Konsole anlegen (Belgien, gesperrter Modus), Regeln einfügen, Adresse in `sync.config.ts` eintragen. Ohne Adresse ist die Funktion unsichtbar.
- **Grenzen des kostenlosen Tarifs:** 100 gleichzeitig geöffnete Verbindungen, 1 GB Speicher, 10 GB Download im Monat. Sind alle Verbindungen belegt, gleicht die App alle 30 Sekunden ab.

## Technik

React 19, TypeScript, Vite, Tailwind CSS, Zustand (Zustand-Verwaltung), React Router. Tests mit Vitest und Puppeteer, Barrierefreiheit mit axe.

```
src/
  content/     Lerninhalte je Fragenkomplex (fk01.ts, fk02.ts, fk03.ts …) und Katalog
  lib/         reine Logik ohne Oberfläche: Datum, Lernplan, Bewertung, Wiederholung, Fortschritt
  state/       Lernstand: Speichern, Aktionen, abgeleitete Werte, Erfolge
  components/  wiederverwendbare Bausteine (Aufgabe, Dialoge, Balken …)
  sync/        Live-Abgleich: Verschlüsselung, Datenbank, Ablauf
  widgets/     interaktive Elemente in Lektionen (OSI-Modell, Rechner, Gantt, Netzplan)
  pages/       die Seiten der App
  i18n/        Übersetzung im Browser
  styles/      Gestaltung (Farben, Schriften, Layout)
e2e/           Browser-Test der kompletten App
```

## Befehle

```bash
npm install          # einmalig
npm run dev          # Entwicklung mit automatischem Neuladen
npm test             # Logik- und Inhaltstests
npm run build        # fertige App in dist/
npm run test:e2e     # kompletter Browser-Test (nach build)
npm run test:sync    # Browser-Test des Live-Abgleichs mit zwei Geräten
npm run lint         # Code-Prüfung
```

## Neuen Fragenkomplex hinzufügen

1. `src/content/fkNN.ts` nach dem Muster von `fk01.ts` anlegen (Lektionen, Aufgaben, Karteikarten, Zuordnung `map`).
2. In `src/content/catalog.ts` importieren und bei `data` eintragen.
3. `npm test` prüft automatisch, ob alle Lösungen gültig sind und jede Aufgabe zu einer Lektion gehört.

## Veröffentlichen

Bei jedem Push auf `main` testet GitHub Actions die App und veröffentlicht sie auf GitHub Pages
(einmalig in den Repository-Einstellungen unter „Pages“ als Quelle „GitHub Actions“ wählen).
