# FachByte – AP1 Lernplattform

Interaktive Lernplattform für die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ für IT-Berufe (Fachinformatiker, AO 2020).

- Themen in der Reihenfolge des Prüfungskatalogs (Fragenkomplexe 01–07)
- Lektionen mit Kontrollfragen, Zusammenfassung und „In eigenen Worten erklären“
- Übungsaufgaben, Rechner, Karteikarten mit verteilter Wiederholung (FSRS)
- Prüfungssimulation mit Timer und Note nach IHK-Schlüssel
- Persönlicher Lernplan aus Prüfungsdatum, Lerntagen und Lernzeit
- Übersetzung direkt im Browser (Chrome/Edge Translator API, auf dem Gerät)

Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-Prüfungsaufgaben.

## Starten

Reine HTML/CSS/JavaScript-App ohne Build-Schritt. Lokal mit einem einfachen Webserver starten:

```
python -m http.server 8000
```

Dann `http://localhost:8000` im Browser öffnen. Für GitHub Pages: Settings → Pages → Branch `main`, Ordner `/`.

## Datenschutz

Keine Tracker, keine Werbung, keine externen Server. Schriften sind lokal eingebunden. Der Lernfortschritt wird nur im Browser der Nutzerin oder des Nutzers gespeichert und kann im Profil gelöscht werden.

Schriften: Inter und JetBrains Mono (SIL Open Font License, siehe `fonts/`).
