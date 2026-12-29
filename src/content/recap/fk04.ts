// Schnelldurchgang zu Fragenkomplex 04: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap04: FkRecap = {
  l1: [
    [
      '<b>Bedarfsanalyse:</b> Ist-Analyse (Was ist da?) → Soll-Konzept (Was soll möglich sein?) → Anforderungen ableiten.',
      '<b>Funktional:</b> Was soll das System tun? <b>Nicht-funktional:</b> Wie gut? Leistung, Verfügbarkeit, Sicherheit, Bedienbarkeit.',
      'Gute Anforderungen sind <b>messbar</b>: „Akku mindestens 8 Stunden“ statt „langer Akku“.',
    ],
    [
      '<b>Lastenheft:</b> vom Auftraggeber, zuerst. WAS und WOFÜR: Ist, Ziele, Anforderungen, Budget, Termine.',
      '<b>Pflichtenheft:</b> vom Auftragnehmer, danach. WIE und WOMIT: technische Lösung, Zeitplan, Testfälle, Abnahmekriterien.',
    ],
  ],
  l2: [
    [
      'Ablauf: vorbereiten und Daten sichern → Firmware → partitionieren und formatieren → Betriebssystem → Treiber und Updates → Netzwerk → Software → testen und abnehmen → dokumentieren.',
      'Viele Geräte: <b>Image</b> oder Softwareverteilung. Schnellformatierung löscht Daten nicht sicher.',
      '<b>NTFS</b> (Windows), <b>ext4</b> (Linux), <b>exFAT</b> (USB-Stick, große Dateien), <b>FAT32</b> (höchstens 4 GiB pro Datei).',
    ],
    [
      'Vier Angaben: IP-Adresse, Subnetzmaske, Standardgateway, DNS-Server. IPv4 hat 32 Bit.',
      'Nutzbare Hosts = 2<sup>(32 − Präfix)</sup> − 2 (minus Netz- und Broadcastadresse).',
      '/24: 254 (…255.0), /25: 126 (…128), /26: 62 (…192), /27: 30 (…224), /28: 14 (…240).',
      'Privat: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Loopback: 127.0.0.1. APIPA 169.254.x.x: kein DHCP-Server erreicht.',
      'Netz finden: Schrittweite = 256 − letzte Zahl der Maske. Beispiel .77/26: Schritt 64, Netz .64, Broadcast .127.',
      'Das Gateway muss im eigenen Netz liegen.',
    ],
    [
      'IPv6: 128 Bit, acht Blöcke hexadezimal. Kürzen: führende Nullen weg, Nullblöcke <b>einmal</b> durch ::.',
      'Global Unicast 2000::/3 (Internet), Link-Local fe80::/10 (nur lokal), Unique Local fc00::/7 (privat), Loopback ::1.',
      'Meist /64: 64 Bit Netz, 64 Bit Schnittstelle. Vergabe per <b>SLAAC</b> oder DHCPv6.',
    ],
    [
      'Bei /64 sind die ersten vier Blöcke im ganzen Teilnetz gleich. Jede Adresse nur einmal vergeben.',
      '<b>Gateway</b> = Adresse der Router-Schnittstelle, ohne /64. Auch beim Switch eintragen.',
      'Hexadezimal zählen: nach ::109 kommt ::10a.',
    ],
    [
      '<b>RDP:</b> Windows grafisch, Port 3389, nur über VPN oder Gateway mit MFA. <b>SSH:</b> verschlüsselte Konsole, Port 22, am besten mit Schlüsselpaar.',
      '<b>Fernwartung:</b> Der Kunde stimmt zu, die Sitzung wird protokolliert.',
      '<b>KI-Software:</b> Ort der Daten und AVV, erlaubte Eingaben, Berechtigungen, Schulung klären.',
    ],
  ],
  l3: [
    [
      '<b>Desktop:</b> viel Leistung, aufrüstbar, nicht mobil. <b>Notebook:</b> mobil, teurer. <b>All-in-One:</b> platzsparend, schlecht aufrüstbar.',
      '<b>Thin Client:</b> günstig, zentral verwaltet, ohne Server unbenutzbar. <b>Tablet:</b> leicht, wenig Leistung. <b>Smartphone:</b> immer dabei, kleiner Bildschirm.',
      'Empfehlung immer mit dem Bedarf begründen.',
    ],
    [
      '<b>Stationär:</b> PC, Terminal. <b>Mobil:</b> Notebook, Tablet, Smartphone.',
      '<b>LAN:</b> schnell, stabil, sicherer, braucht Kabel: für feste Plätze und Server. <b>WLAN:</b> flexibel, geteilt, störanfällig, braucht WPA2 oder WPA3.',
      'Mobile Geräte schützen: verschlüsseln, Bildschirmsperre, VPN, Fernlöschung (<b>MDM</b>).',
    ],
    [
      'Sehbehinderung: großer Monitor, Vergrößerung, Großschrift-Tastatur. Blindheit: Screenreader, Braillezeile.',
      'Hören: Verstärkung, Untertitel, Chat. Motorik: Einhand-Tastatur, Trackball, Spracheingabe, höhenverstellbarer Tisch.',
      'Der Arbeitgeber muss den Platz passend einrichten. Auch die Software muss mitspielen (Tastatur, Kontrast, Skalierung).',
    ],
  ],
  l4: [
    [
      '<b>Systemsoftware</b> betreibt den Rechner, <b>Anwendungssoftware</b> löst Aufgaben, <b>Entwicklungssoftware</b> erstellt Programme, <b>KI-Software</b> erzeugt Inhalte oder wertet Daten aus.',
      'KI: Ort der Verarbeitung, Nutzung zum Training, Zuverlässigkeit prüfen. Ein Mensch kontrolliert.',
    ],
    [
      '<b>Betriebssystem:</b> verwaltet Hardware, Prozesse, Speicher, Dateien, Benutzer und Rechte und bietet die Oberfläche.',
      'Arbeitsplatz: Windows, macOS, Linux. Server: Windows Server, Linux. Mobil: Android, iOS. Eingebettet: Embedded Linux.',
      'Pfade: Windows <code>C:\\Daten</code>, Linux ein Baum ab <code>/</code>. Freigabe: <code>\\\\server\\projekte</code> (SMB).',
      'Freigaberechte gelten nur übers Netz, NTFS-Rechte immer. Übers Netz gilt die <b>strengere</b>. Rechte an Gruppen, nur so viel wie nötig.',
    ],
    [
      '<b>IDE:</b> Editor, Compiler oder Interpreter, Debugger, Versionsverwaltung in einem.',
      '<b>Standardsoftware:</b> günstig, sofort da, erprobt, passt nicht immer. <b>Individualsoftware:</b> passt genau, teuer, dauert, abhängig vom Entwickler.',
      'Dazwischen: <b>Customizing</b>, z. B. angepasstes ERP.',
    ],
    [
      '<b>Open Source:</b> Quelltext offen, anpassbar, Support nicht garantiert. <b>Proprietär:</b> Quelltext geheim, Lizenzkosten, Hersteller-Support, Lock-in.',
      'Kriterien: Funktionsumfang, Anpassbarkeit, Wartbarkeit, Schnittstellen, Kosten, Kompatibilität, Ergonomie, Barrierefreiheit, Datenschutz, Support.',
    ],
  ],
  l5: [
    [
      '<b>UrhG §§ 69a ff.:</b> Schutz automatisch, ohne Anmeldung, bis 70 Jahre nach dem Tod. Ideen und Algorithmen sind nicht geschützt.',
      'Vervielfältigen, ändern, verbreiten nur mit <b>Lizenz</b>. Ohne Zustimmung erlaubt: bestimmungsgemäß nutzen, Fehler beheben, nötige Sicherungskopie.',
      '<b>§ 69b:</b> Programme von Angestellten verwertet der Arbeitgeber.',
    ],
    [
      '<b>EULA:</b> Vertrag mit dem Endnutzer. <b>OEM:</b> an neue Hardware gebunden. <b>Retail:</b> einzeln, übertragbar. <b>Volumen:</b> viele Lizenzen.',
      '<b>GPL:</b> frei, aber weitergegebene Änderungen wieder unter GPL (Copyleft). <b>MIT, Apache, BSD:</b> auch in proprietärer Software, Hinweis bleibt.',
      '<b>Freeware:</b> kostenlos, nicht offen. <b>Shareware:</b> erst testen, dann kaufen. Zählung pro Gerät, Benutzer, gleichzeitigem Benutzer oder Kern.',
      '<b>Unterlizenzierung:</b> mehr Installationen als Lizenzen, ein Verstoß. <b>Überlizenzierung:</b> bezahlt, aber nicht genutzt.',
    ],
    [
      '<b>Kauf:</b> einmal zahlen, lange nutzen. <b>Abo:</b> fester Betrag pro Zeitraum mit Updates. <b>Pay-per-Use:</b> nach Nutzung, gut bei schwankendem Bedarf.',
      'Grenze = Festpreis ÷ Preis pro Einheit, z. B. 40 € ÷ 0,12 €/h ≈ 334 h.',
    ],
  ],
  l6: [
    [
      'Hardware: Kompatibilität prüfen → Netzstecker ziehen, <b>ESD-Schutz</b> → einbauen → im UEFI prüfen → Treiber → testen, dokumentieren.',
      'Betriebssystem: Gerätename, Konten, Updates, Virenschutz, Firewall, Netzwerk, Domäne, Datensicherung.',
      '<b>Customizing:</b> Vorlagen, Speicherort, Menüs, Makros, Rechte. Anpassungen dokumentieren.',
    ],
    [
      'Syntax: <b>Befehl</b> (was) + <b>Parameter</b> (wie) + <b>Argument</b> (womit), z. B. <code>ls -l /home</code>.',
      'Hilfe: Windows <code>/?</code>, Linux <code>--help</code> oder <code>man</code>. Linux unterscheidet Groß- und Kleinschreibung.',
      '<b>Absoluter Pfad:</b> ab ganz oben. <b>Relativer Pfad:</b> ab dem aktuellen Ordner. <code>..</code> = ein Ordner höher.',
    ],
    [
      'Windows / Linux: <code>dir</code> / <code>ls</code>, <code>cd</code>, <code>mkdir</code>, <code>copy</code> / <code>cp</code>, <code>move</code>, <code>ren</code> / <code>mv</code>, <code>del</code> / <code>rm</code>.',
      '<code>chmod</code>: r = 4, w = 2, x = 1, Reihenfolge Besitzer, Gruppe, andere. 640 = rw-, r--, ---.',
      '<code>alias</code> legt eine Abkürzung an. <code>rm</code> und <code>del</code> löschen ohne Papierkorb.',
      '<code>-rwxr-x---</code> lesen: Besitzer 7, Gruppe 5, andere 0 = <code>chmod 750</code>.',
    ],
  ],
  l7: [
    [
      '<b>Statisch</b> für Server, Drucker, Router. <b>DHCP</b> für Clients (UDP 67/68).',
      '<b>DORA:</b> Discover, Offer, Request, Acknowledge. Die Adresse gilt für die Leasedauer.',
      '<b>Reservierung:</b> immer dieselbe Adresse anhand der MAC-Adresse.',
      'Feste Adressen außerhalb des DHCP-Bereichs wählen, sonst droht ein IP-Konflikt.',
    ],
    [
      '<b>Personal (PSK):</b> ein Passwort für alle, für Zuhause. <b>Enterprise (802.1X):</b> eigenes Konto über RADIUS, für Unternehmen.',
      'WPA3 oder WPA2 nutzen, WEP und WPA sind unsicher. Gäste in ein getrenntes WLAN.',
      '<b>VPN:</b> verschlüsselter Tunnel. Client-to-Site (Mitarbeiter ins Firmennetz), Site-to-Site (zwei Standorte). IPsec, OpenVPN, WireGuard.',
    ],
    [
      '<code>ipconfig</code>, <code>ip a</code>, <code>ifconfig</code> (alt): eigene Adresse. <code>/all</code>: auch DNS, MAC, DHCP. <code>/release</code>, <code>/renew</code>: Adresse neu holen.',
      '<code>ping</code>: erreichbar? <code>tracert</code>, <code>traceroute</code>: Weg. <code>nslookup</code>: DNS. <code>arp -a</code>: IP zu MAC.',
      'Reihenfolge: Kabel → eigene IP → ping 127.0.0.1 → Gateway → IP im Internet → DNS. Danach dokumentieren.',
    ],
  ],
  l8: [
    [
      '<b>Compiler:</b> prüft und übersetzt den ganzen Quellcode in Maschinencode. <b>Linker:</b> verbindet ihn mit Bibliotheken zur ausführbaren Datei.',
      'Vorteil: schnell, Syntaxfehler vor dem Start sichtbar. Nachteil: für jede Plattform neu übersetzen. Beispiele: C, C++, Rust, Go.',
    ],
    [
      '<b>Interpreter:</b> führt Anweisung für Anweisung zur Laufzeit aus. Plattformunabhängig, sofort testbar, aber langsamer. Python, PHP, JavaScript.',
      '<b>Bytecode:</b> Java und C# laufen in einer virtuellen Maschine, oft mit Just-in-Time-Compiler.',
      '<b>Skriptsprachen</b> automatisieren Aufgaben: Bash, PowerShell, Batch, Python.',
    ],
    [
      '<b>Prozedural:</b> Folge von Anweisungen und Funktionen, Daten getrennt. Gut für kleine Programme (C, Pascal, Shell).',
      '<b>Objektorientiert:</b> Objekte bündeln Attribute und Methoden. Gut für große, wartbare Programme (Java, C#, C++, Python).',
    ],
  ],
  l9: [
    [
      '<b>Variable:</b> Wert änderbar. <b>Konstante:</b> Wert bleibt.',
      '<b>Integer</b> ganze Zahl, <b>Float/Double</b> Kommazahl, <b>Boolean</b> wahr/falsch, <b>Char</b> ein Zeichen, <b>String</b> Text. Postleitzahl als String.',
      '<b>Array:</b> feste Größe, Index ab 0. <b>Liste:</b> wächst. <b>Dictionary:</b> Schlüssel → Wert. <b>Record/Struct:</b> verschiedene Typen zusammen.',
      '<code>DIV</code> = ganzzahlige Division, <code>MOD</code> = Rest. 7 DIV 2 = 3, 7 MOD 2 = 1. UND: beide wahr. ODER: mindestens eins wahr.',
    ],
    [
      '<b>Sequenz:</b> von oben nach unten. <b>Verzweigung:</b> if/else, bei vielen Fällen switch/case.',
      '<b>for:</b> Anzahl bekannt. <b>while:</b> kopfgesteuert, 0-mal bis beliebig oft. <b>do-while:</b> fußgesteuert, mindestens einmal.',
      '<b>Endlosschleife:</b> Die Bedingung wird nie falsch.',
      'Bei mehreren Grenzen die <b>größte zuerst</b> prüfen, sonst wird der spätere Zweig nie erreicht.',
    ],
    [
      '<b>Prozedur:</b> führt aus, ohne Rückgabewert. <b>Funktion:</b> gibt einen Wert zurück.',
      '<b>Parameter</b> geben Werte hinein. <b>Lokale Variablen</b> gelten nur im Unterprogramm.',
    ],
  ],
  l10: [
    [
      '<b>Klasse:</b> Bauplan. <b>Objekt:</b> konkrete Instanz, erzeugt durch den <b>Konstruktor</b>. <b>Attribute</b> = Daten, <b>Methoden</b> = Verhalten.',
      'Sichtbarkeit: + public, − private, # protected (auch Unterklassen), ~ package.',
      '<b>Kapselung:</b> Attribute private, Zugriff nur über Methoden. <b>Vererbung:</b> Unterklasse übernimmt von der Oberklasse und ergänzt.',
    ],
    [
      '<b>Bibliothek:</b> fertige Funktionen, dein Code ruft sie auf. <b>Framework:</b> Grundgerüst, es ruft deinen Code auf.',
      'Vorteil: schneller, weniger Fehler. Lizenz beachten und aktuell halten.',
    ],
    [
      '<b>Syntaxfehler</b> (formal): wird gemeldet, das Programm startet nicht. <b>Laufzeitfehler:</b> Abbruch, z. B. Division durch 0. <b>Logischer Fehler</b> (inhaltlich): läuft, aber falsches Ergebnis.',
      '<b>Debugger:</b> Haltepunkt, schrittweise ausführen, Variablen beobachten, Aufrufliste ansehen.',
    ],
  ],
  l11: [
    [
      '<b>Pseudocode:</b> Ablauf ohne feste Programmiersprache. Wichtig: eindeutige Schlüsselwörter und Einrückung.',
      '← Zuweisung, EINGABE, AUSGABE, WENN … DANN … SONST, FÜR … BIS, SOLANGE (kopfgesteuert), WIEDERHOLE … BIS (fußgesteuert).',
      'Grafisch: Programmablaufplan (PAP), Struktogramm (Nassi-Shneiderman).',
      '„falls, wenn, ab“ → Verzweigung. „für jeden, solange, bis“ → Schleife. Startwerte vor die Schleife, Ausgabe dahinter.',
    ],
    [
      '<b>Schreibtischtest:</b> Code von Hand ausführen, für jede Variable eine Spalte, für jeden Durchlauf eine Zeile.',
      'MOD = Rest der Division. i MOD 2 = 0 heißt: gerade. Die letzte Runde genau prüfen.',
    ],
    [
      'Vorgehen: Aufgabe verstehen → Schreibtischtest mit einfachen Werten → erste Abweichung finden → korrigieren → erneut testen.',
      'Typisch: &lt; statt ≤, Index ab 1 statt 0, falscher Startwert, Zähler nicht erhöht, falsche Variable, Anweisung in statt nach der Schleife.',
    ],
  ],
  l12: [
    [
      '<b>Anwendungsfalldiagramm:</b> Wer nutzt das System wofür? Nicht: wie es technisch abläuft.',
      'Akteur = Strichmännchen, System = Rechteck, Anwendungsfall = Ellipse, Nutzung = Linie.',
      '<b>«include»:</b> immer dabei, Pfeil vom Basisfall weg. <b>«extend»:</b> nur manchmal, Pfeil zum Basisfall hin.',
    ],
    [
      '<b>Klassendiagramm:</b> Rechteck mit Name, Attributen, Methoden und Sichtbarkeit.',
      'Assoziation: Linie. <b>Aggregation:</b> leere Raute, Teil lebt allein weiter. <b>Komposition:</b> gefüllte Raute, Teil lebt nicht ohne Ganzes. <b>Vererbung:</b> leeres Dreieck zur Oberklasse („ist ein“).',
      'Multiplizitäten: 1, 0..1, * oder 0..* (beliebig viele), 1..* (mindestens eins).',
      'Die Multiplizität steht bei der Klasse, deren Objekte man zählt: Rechnung 1 — 1..* Position.',
    ],
    [
      '<b>Aktivitätsdiagramm:</b> Ablauf Schritt für Schritt.',
      'Start = gefüllter Kreis, Aktion = abgerundetes Rechteck, Verzweigung = Raute mit [Bedingung], parallel = dicker Balken, Ende = Kreis mit Punkt, <b>Swimlanes</b> = wer es macht.',
      '<b>Raute:</b> nur ein Weg. <b>Balken:</b> alle Wege gleichzeitig.',
    ],
  ],
  l13: [
    [
      '<b>7 Grundsätze</b> (ISO 9241-110): Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Erlernbarkeit, Steuerbarkeit, Robustheit gegen Benutzungsfehler, Benutzerbindung.',
      'Masken: logische Reihenfolge, Gruppen, linksbündig, wenige Farben, lesbare Schrift, passende Tab-Reihenfolge.',
    ],
    [
      '<b>Corporate Identity:</b> einheitliches Bild des Unternehmens. In Software: Logo, Hausfarben, Hausschrift, Symbole, Sprache nach Styleguide.',
      'Nutzen: Wiedererkennung, Vertrauen. Kontrast geht vor Hausfarbe.',
    ],
    [
      'Regeln: <b>WCAG</b>, <b>BITV 2.0</b> (öffentliche Stellen), <b>BFSG</b> (seit 2025).',
      '<b>Wahrnehmbar</b> (Kontrast 4,5 : 1, Alternativtext, nie nur Farbe), <b>bedienbar</b> (Tastatur, sichtbarer Fokus), <b>verständlich</b> (Beschriftung, klare Fehlermeldung), <b>robust</b> (Screenreader).',
    ],
  ],
  l14: [
    [
      '<b>Tabelle</b> = Relation, <b>Zeile</b> = Datensatz, <b>Spalte</b> = Attribut. Verwaltet vom DBMS, abgefragt mit SQL.',
      '<b>Primärschlüssel:</b> eindeutig, nie leer. <b>Fremdschlüssel:</b> verweist auf den Primärschlüssel einer anderen Tabelle.',
      'Mehrere Tabellen vermeiden <b>Redundanz</b> (doppelte Daten) und <b>Anomalien</b> (Widersprüche).',
      '<b>Referenzielle Integrität:</b> Jeder Fremdschlüssel zeigt auf einen vorhandenen Datensatz.',
    ],
    [
      '<b>ER-Modell:</b> Entitätstyp = Rechteck, Attribut = Ellipse (Schlüssel unterstrichen), Beziehung = Raute mit Verb, Kardinalität an den Linien.',
      'Es ist unabhängig vom DBMS und auch für Kunden verständlich.',
    ],
    [
      '<b>1:1:</b> Fremdschlüssel in eine der Tabellen. <b>1:n:</b> Fremdschlüssel auf die <b>n-Seite</b>. <b>n:m:</b> Zwischentabelle mit beiden Fremdschlüsseln.',
      'Prüfung: Substantive = Entitäten, Eigenschaften = Attribute, Verben = Beziehungen. Kardinalität in beide Richtungen fragen, dann Tabellen bilden.',
    ],
  ],
};
