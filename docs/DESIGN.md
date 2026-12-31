# Gestaltung

FachByte soll sich ruhig anfühlen und das Lernen leicht machen. Die Regel dahinter: Die Seite ist leise, damit der Lerninhalt auffällt.

## Was die Forschung hergibt

Farben machen niemanden schlauer. Belegt sind vor allem Lesbarkeit, klare Hervorhebungen und weniger Ablenkung.

| Thema                   | Ergebnis                                                                                                                                                                                                                 | Beleglage                    | Umsetzung                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- | ------------------------------------------------------------------------ |
| Hervorhebungen          | [Metaanalyse](https://pmc.ncbi.nlm.nih.gov/articles/PMC5576760/) mit 25 Studien zum Behalten und 29 zum Übertragen: Hinweise im Material hängen mit weniger Belastung und besserem Lernen zusammen                       | gut                          | Jede Farbe hat genau eine Bedeutung, Merksätze bekommen einen Textmarker |
| Heller Hintergrund      | [Drei Experimente](https://docserv.uni-duesseldorf.de/servlets/DerivateServlet/Derivate-31413): Fehler im Text werden bei dunkler Schrift auf hellem Grund besser gefunden, beim Lesetempo ist das Bild gemischt         | gut                          | Hell ist auf das Lesen abgestimmt, Dunkel bleibt wählbar                 |
| Schriftgröße            | [Studie mit 104 Personen](https://editingresearch.byu.edu/?p=10398): Lesbarkeit und Verständnis stiegen bis 18 Punkt, der Zeilenabstand war weniger wichtig                                                              | mittel, eine Studie          | Lektionen in 18 px (Handy 17 px) mit Zeilenabstand 1,7                   |
| Ansprechende Gestaltung | [Metaanalyse](https://ifp.nyu.edu/2020/journal-article-abstracts/s10648-020-09545-x/) mit 28 Artikeln: kleiner Vorteil beim Behalten (0,35) und Übertragen (0,27)                                                        | mittel, klein                | Freundliche, runde Formen, eigene Zeichnungen                            |
| Kräftige Farben         | [Laborstudie](https://link.springer.com/article/10.1007%2Fs00426-017-0880-8): Gesättigte Farben regen stärker an, Rot mehr als Blau und Grün                                                                             | mittel, Labor statt Lern-App | Geringe Sättigung, gedämpftes Moosgrün als Leitfarbe                     |
| Rot schadet, Blau hilft | [Metaanalyse](https://pmc.ncbi.nlm.nih.gov/articles/PMC7704521/): nach Korrektur nahe null. [Wiederholung](https://link.springer.com/content/pdf/10.3758/s13423-013-0548-3.pdf) mit 263 Personen: Effekt nicht bestätigt | schwach                      | Kein Versprechen. Der Tonwert für Fehler ist eine Geschmacksentscheidung |

## Farben

Alle Farben stehen in [`src/styles/tokens.css`](../src/styles/tokens.css), je einmal für Hell und Dunkel.

| Farbe    | Variable | Bedeutung                                          |
| -------- | -------- | -------------------------------------------------- |
| Moosgrün | `--acc`  | Bedienung und Fortschritt                          |
| Honig    | `--cue`  | Hier hinschauen: nächster Schritt und Merksätze    |
| Blaugrün | `--ok`   | Richtig, erledigt, Prüfungstipp                    |
| Ton      | `--no`   | Fehler und Warnungen                               |
| Orange   | `--crit` | Nur in Diagrammen: kritischer Weg, zweites Angebot |

Farbe ist nie der einzige Hinweis. Daneben steht immer ein Wort oder ein Symbol. „Richtig“ ist blaugrün und trägt einen Haken, damit es sich vom Moosgrün der Bedienung abhebt.

## Regeln

- Auf der Startseite gibt es nur eine kräftige Fläche: den nächsten Lernschritt.
- Zusammengehörige Einträge stehen in einer Liste mit Trennlinien, nicht in vielen einzelnen Karten.
- Überschriften in Gabarito mit mittlerer Stärke, Text in Inter, Formeln und Code in JetBrains Mono.
- Bewegung nur als Antwort auf eine Aktion und ohne Federn oder Springen. Wer Bewegung am Gerät abschaltet, bekommt keine.
- Textkontrast mindestens nach WCAG AA.
- Kein `light-dark()`, weil ältere iPhones (vor iOS 17.5) es nicht kennen.

## Aufbau der Dateien

| Datei            | Inhalt                                     |
| ---------------- | ------------------------------------------ |
| `tokens.css`     | Schriften, Farben, Maße                    |
| `base.css`       | Text, Tabellen, reduzierte Bewegung        |
| `layout.css`     | Seitenleiste, Navigation, Seitenbreite     |
| `controls.css`   | Knöpfe, Felder, Balken, Kacheln, Dialog    |
| `home.css`       | Startseite                                 |
| `progress.css`   | Bits, Lernpfad, Lernplan, Profil           |
| `lesson.css`     | Lektionen und Lernkästen                   |
| `widgets.css`    | Interaktive Elemente in Lektionen          |
| `practice.css`   | Aufgaben, Karteikarten, Prüfung, Merkliste |
| `simulation.css` | Prüfungssimulation                         |
