# Lerninhalte schreiben

Diese Anleitung zeigt, wie Lektionen, Aufgaben und Karteikarten aufgebaut sind.
Die verbindlichen Typen stehen in [`src/content/types.ts`](../src/content/types.ts).

## Wo steht was?

| Datei                                     | Inhalt                                                    |
| ----------------------------------------- | --------------------------------------------------------- |
| `src/content/catalog.ts`                  | Liste der sieben Fragenkomplexe mit Titel und Lernfeldern |
| `src/content/fk01.ts` bis `fk07.ts`       | Lektionen, Aufgaben und Karteikarten je Fragenkomplex     |
| `src/content/recap/fk01.ts` bis `fk07.ts` | Stichpunkte für den Schnelldurchgang am Wiederholungstag  |
| `src/content/calc.ts`                     | Rechenarten mit Anleitung und Aufgaben-Generator          |

Eine Datei `fkNN.ts` enthält neben `id` und `nr` fünf Teile:

| Feld        | Inhalt                                                           |
| ----------- | ---------------------------------------------------------------- |
| `tks`       | Namen der Themenkreise                                           |
| `lessons`   | Lektionen mit Abschnitten und Kontrollfragen                     |
| `questions` | Aufgaben für Übung und Mini-Prüfung                              |
| `cards`     | Karteikarten                                                     |
| `map`       | Zuordnung: welche Aufgaben und Karten gehören zu welcher Lektion |

## Lektion

```ts
{
  id: 'l1',
  tk: 1, // Themenkreis
  title: 'Titel der Lektion',
  min: 30, // geschätzte Lernzeit in Minuten, Grundlage für den Lernplan
  goal: 'Du kannst …', // Lernziel, länger als 20 Zeichen
  sum: ['Das Wichtigste in Kürze'], // optional
  feyn: { q: 'Erkläre in eigenen Worten …', a: 'Musterlösung' }, // optional
  sections: [{ h: 'Überschrift', body: '<p>HTML</p>', check: { /* Kontrollfrage */ } }],
}
```

`body` ist einfaches HTML ohne Skripte. Interaktive Elemente werden mit `<div class="widget" data-w="osi"></div>` eingebunden. Die Namen stehen in [`src/widgets/index.ts`](../src/widgets/index.ts).

## Aufgabe

Jede Aufgabe hat `id`, `tk`, `lv`, `type`, `q` (Frage) und `explain` (Erklärung). `lv` ist das Niveau und zugleich die Punktzahl: 1 Grundlagen, 2 Anwendung, 3 Prüfungsniveau.

| `type`  | Art             | Lösung                                                                   |
| ------- | --------------- | ------------------------------------------------------------------------ |
| `mc`    | Einfachauswahl  | `options` und `answer`: Position der richtigen Antwort, gezählt ab 0     |
| `multi` | Mehrfachauswahl | `options` und `answer`: Liste der richtigen Positionen                   |
| `num`   | Zahleneingabe   | `answer`, dazu optional `unit` (Einheit) und `tol` (erlaubte Abweichung) |
| `match` | Zuordnung       | `pairs`: Liste richtiger Paare                                           |
| `order` | Reihenfolge     | `items`: in der richtigen Reihenfolge                                    |

```ts
{
  id: 'q90',
  tk: 1,
  lv: 2,
  type: 'num',
  q: 'Wie viele Byte sind 2 kB (Dezimalpräfix)?',
  answer: 2000,
  unit: 'Byte',
  explain: '1 kB = 1.000 Byte, also 2 × 1.000 = 2.000 Byte.',
}
```

Antworten und Paare mischt die App selbst.

## Karteikarte

```ts
{ id: 'c40', tk: 1, f: 'Vorderseite: Frage', b: 'Rückseite: Antwort' }
```

## Regeln

- **IDs nie ändern oder neu vergeben.** Der gespeicherte Fortschritt hängt daran.
- **Jede neue Aufgabe und Karte** gehört in `map` zu genau einer Lektion.
- **Jeder Abschnitt** braucht Stichpunkte in `recap/`, in derselben Reihenfolge wie in der Lektion.
- **Jeder Aufgabentext** kommt nur einmal vor.
- **Simulationen.** Vollständige Prüfungen stehen in `src/content/simulations/`: 4 Aufgaben mit je 25 Punkten über alle sieben Fragenkomplexe. Jede Teilaufgabe hat eine Musterlösung, ein Punkteraster und die Lektion, in der das Thema erklärt wird. Unternehmen und Zahlen sind erfunden.
- **Eigene Worte.** Keine Original-Prüfungsaufgaben und keine Texte aus Büchern oder Katalogen, siehe [Urheberrecht](../CONTRIBUTING.md#urheberrecht).
- **Einfaches Deutsch.** Fachbegriffe beim ersten Vorkommen erklären, am besten mit einem Beispiel aus dem Betrieb.

`npm test` prüft Lösungen, Zuordnung, Stichpunkte und doppelte Texte. Ob eine Aussage fachlich stimmt, prüft kein Test. Nenne deshalb im Pull Request eine Quelle.
