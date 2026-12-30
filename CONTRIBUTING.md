# Mitmachen bei FachByte

Danke für dein Interesse! FachByte ist ein privates Projekt neben der Ausbildung. Antworten können deshalb etwas dauern.

## Fehler oder Idee melden

Öffne ein [Issue](https://github.com/muhammedrishadpe/FachByte/issues/new/choose) und wähle die passende Vorlage. Bei einem Fehler im Lernstoff hilft eine Quelle, zum Beispiel ein Gesetz, eine Norm oder die Seite des Herstellers.

Issues sind öffentlich. Bitte keine persönlichen Daten hineinschreiben, auch nicht auf Screenshots.

Sicherheitslücken bitte vertraulich melden: [SECURITY.md](SECURITY.md).

## Etwas ändern

1. Bei größeren Änderungen zuerst ein Issue öffnen, damit niemand umsonst arbeitet.
2. Repository forken und einen Branch anlegen. Die Einrichtung erklärt die [README](README.md#entwicklung).
3. Ändern. Für Lektionen, Aufgaben und Karteikarten gilt [Lerninhalte schreiben](docs/INHALTE.md), für den Code die [Architektur](docs/ARCHITECTURE.md).
4. Prüfen:

   ```bash
   npm run format
   npm run lint
   npm test
   npm run build
   npm run test:e2e
   ```

   Der Browser-Test sucht Chrome unter `/usr/bin/google-chrome`. Liegt Chrome woanders, setze die Umgebungsvariable `CHROME_PATH`. Einzelne Bereiche testest du mit `npm run test:e2e -- merkliste rechnen`.

5. Pull Request öffnen und kurz beschreiben, was sich ändert und warum.

**Konventionen:** Bezeichner im Code sind auf Englisch, Fachbegriffe der Prüfung, Kommentare und Texte in der App auf Deutsch. Fachlogik gehört nach `src/lib` und bekommt einen Unit-Test. Ändern sich Aufbau, Speicherung oder Sicherheit, passe auch die Architekturdokumentation an.

**Eigene Kopie veröffentlichen?** Ersetze die Angaben im Impressum (`src/pages/ImprintPage.tsx`) und auf der Datenschutzseite (`src/pages/PrivacyPage.tsx`) durch deine eigenen, denn für deine Kopie bist du verantwortlich.

## Urheberrecht

Nur eigene Texte, Aufgaben und Grafiken einreichen. **Nicht erlaubt** sind:

- Original-Prüfungsaufgaben und Lösungen der IHK, auch nicht leicht verändert
- Texte, Aufgaben oder Bilder aus Lehrbüchern, Prüfungskatalogen, Kursen oder von anderen Webseiten
- Fotos oder Scans davon

Fakten, Fachbegriffe und Formeln darf jeder verwenden, aber erkläre sie mit eigenen Worten. Wenn du KI benutzt, prüfe das Ergebnis und schreibe es in den Pull Request.

## Lizenz deiner Beiträge

Mit einem Pull Request stellst du deinen Beitrag unter die Lizenzen des Projekts: Code unter [MIT](LICENSE), Lerninhalte unter [CC BY-SA 4.0](LICENSE-INHALTE.txt).
