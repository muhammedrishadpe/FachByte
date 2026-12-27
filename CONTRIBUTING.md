# Mitmachen bei FachByte

Danke für dein Interesse! FachByte ist ein privates Projekt neben der Ausbildung. Antworten können deshalb etwas dauern.

## Fehler oder Idee melden

Öffne ein [Issue](https://github.com/muhammedrishadpe/FachByte/issues). Bei einem Fehler im Lernstoff helfen diese Angaben:

- Lektion oder Aufgabe (am besten der Titel oder der genaue Text)
- Was ist falsch, und was ist richtig?
- Eine Quelle, zum Beispiel ein Gesetz, eine Norm oder die Seite des Herstellers

Issues sind öffentlich. Bitte keine persönlichen Daten und keinen Geräte-Code hineinschreiben, auch nicht auf Screenshots.

**Sicherheitslücke gefunden?** Bitte nicht als Issue melden, sondern vertraulich über [„Report a vulnerability“](https://github.com/muhammedrishadpe/FachByte/security/advisories/new).

## Etwas ändern

1. Bei größeren Änderungen zuerst ein Issue öffnen, damit niemand umsonst arbeitet.
2. Repository forken, Branch anlegen, ändern.
3. Prüfen: `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e`. Die Befehle erklärt die [README](README.md#entwicklung).
4. Pull Request öffnen und kurz beschreiben, was sich ändert und warum.

**Eigene Kopie veröffentlichen?** Trage in `sync.config.ts` deine eigene Firebase-Datenbank ein oder lass die Adresse leer. Die eingetragene Datenbank gehört zu FachByte und hat ein kleines kostenloses Limit. Passe auch die Datenschutzseite an (`src/pages/PrivacyPage.tsx`), denn für deine Kopie bist du verantwortlich.

## Urheberrecht

Nur eigene Texte, Aufgaben und Grafiken einreichen. **Nicht erlaubt** sind:

- Original-Prüfungsaufgaben und Lösungen der IHK, auch nicht leicht verändert
- Texte, Aufgaben oder Bilder aus Lehrbüchern, Prüfungskatalogen, Kursen oder von anderen Webseiten
- Fotos oder Scans davon

Fakten, Fachbegriffe und Formeln darf jeder verwenden, aber erkläre sie mit eigenen Worten. Wenn du KI benutzt, prüfe das Ergebnis und schreibe es in den Pull Request.

## Lizenz deiner Beiträge

Mit einem Pull Request stellst du deinen Beitrag unter die Lizenzen des Projekts: Code unter [MIT](LICENSE), Lerninhalte unter [CC BY-SA 4.0](LICENSE-INHALTE.txt).
