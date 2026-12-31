// Schnelldurchgang zu Fragenkomplex 03: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap03: FkRecap = {
  l1: [
    [
      '<b>Funktional:</b> Kann es die Aufgabe? <b>Ökonomisch:</b> Was kostet es über die ganze Zeit? <b>Ökologisch:</b> Wie belastet es die Umwelt?',
      'Begründung = Kriterium + Bezug zum Kunden.',
    ],
    [
      '<b>Einmalig:</b> Kauf, Lieferung, Installation, Schulung. <b>Laufend:</b> Strom, Wartung, Support, Toner, Abos, Cloud.',
      '<b>TCO</b> (Gesamtbetriebskosten) = einmalige + laufende Kosten über die ganze Nutzungsdauer. Nie nur den Kaufpreis vergleichen.',
    ],
    [
      '<b>Ergonomie:</b> Technik passt sich dem Menschen an. Grundlage: ArbStättV Anhang 6, DIN EN ISO 9241.',
      'Monitor höhenverstellbar, neigbar, entspiegelt, flimmerfrei. Tastatur getrennt und flach. Leise Geräte.',
      'Software: verständlich, fehlertolerant, steuerbar, erwartungskonform.',
    ],
    [
      '<b>Barrierefrei:</b> ohne fremde Hilfe nutzbar. Regeln: <b>BFSG</b> (seit 28.06.2025), <b>BITV 2.0</b> (öffentliche Stellen), <b>WCAG</b>.',
      'Sehen: Lupe, Kontrast, Screenreader, Braillezeile. Hören: Untertitel, visuelle Signale. Motorik: Spracheingabe, Spezialtastatur, Trackball, Augensteuerung.',
    ],
    [
      'Energieverbrauch, Herstellung, Nutzungsdauer und Reparierbarkeit, Recycling (Rücknahme nach <b>ElektroG</b>), Verpackung und Transport.',
      'Lange nutzen ist oft am umweltfreundlichsten, weil die Herstellung am meisten belastet.',
    ],
  ],
  l2: [
    [
      '<b>CPU:</b> Kerne, Threads (Hyper-Threading, SMT), Takt in GHz, Cache (L1 bis L3), TDP (Wärme in Watt), Architektur (x86-64, ARM), Sockel.',
      'GHz nur innerhalb derselben Architektur vergleichen.',
    ],
    [
      '<b>Mainboard:</b> verbindet alles: Sockel, Chipsatz, RAM-, PCIe- und M.2-Steckplätze. Formfaktoren: ATX, Micro-ATX, Mini-ITX.',
      '<b>RAM:</b> flüchtig. DDR4 und DDR5 passen nicht zusammen. 16 GB üblich, 32 GB und mehr für CAD oder Entwicklung.',
      '<b>Dual-Channel:</b> zwei gleiche Module sind schneller. <b>ECC:</b> korrigiert Fehler, in Servern.',
    ],
    [
      '<b>HDD:</b> rotierende Scheiben, billig pro TB, langsam, stoßempfindlich. Für Backup und NAS.',
      '<b>SATA-SSD:</b> bis ca. 550 MB/s. <b>NVMe-SSD:</b> am PCIe-Bus, bis ca. 7.000 MB/s (PCIe 4.0), fürs Systemlaufwerk.',
      'Kenngrößen: Kapazität, Lese- und Schreibrate, IOPS, TBW (Haltbarkeit der SSD), Drehzahl (HDD).',
    ],
    [
      '<b>Netzteil:</b> 230 V Wechselspannung → 12, 5 und 3,3 V Gleichspannung. Leistung = Summe der Teile + 20 bis 30 % Reserve. <b>80 PLUS</b> zeigt den Wirkungsgrad.',
      '<b>Grafik:</b> integriert reicht fürs Büro, dediziert mit eigenem VRAM für CAD, Video, Spiele, KI.',
      'Netzteil = Summe aller Teile × Reserve, z. B. 420 W × 1,25 = 525 W → 550 W.',
    ],
    [
      '<b>Eingabe:</b> Tastatur, Maus, Scanner. <b>Ausgabe:</b> Monitor, Drucker. <b>Beides:</b> Touchscreen, Headset, Multifunktionsgerät. <b>Sensoren</b> erfassen Messwerte (IoT).',
      'Monitor: Zoll, Auflösung (Full HD, WQHD, 4K), Panel (IPS, VA, TN, OLED), Hz, Reaktionszeit.',
      'USB 2.0: 480 Mbit/s. USB 3.2: 5, 10 oder 20 Gbit/s. USB4 und Thunderbolt 4: 40 Gbit/s. 1 Byte = 8 Bit.',
      '<b>Laser:</b> viel Text. <b>Tinte:</b> Fotos. <b>Thermo:</b> Etiketten, Bons. <b>Nadel:</b> Durchschläge.',
      '<b>USB-C</b> ist nur die Steckerform. Datenrate, Bild und Laden stehen im Datenblatt.',
    ],
    [
      '<b>Hub</b> (Schicht 1): sendet alles an alle, veraltet. <b>Switch</b> (2): im Netz, nach MAC-Adresse. <b>Access Point</b> (2): WLAN ins Kabelnetz.',
      '<b>Router</b> (3): zwischen Netzen, nach IP-Adresse. <b>Gateway</b> (3 bis 7): Übergang zwischen Netzen, oft mit Protokollübersetzung. Ein Layer-3-Switch kann auch routen.',
      '<b>Modem:</b> wandelt das Leitungssignal um. <b>Firewall:</b> filtert nach Regeln. <b>Repeater:</b> verstärkt das Signal.',
      '<b>MAC-Adresse:</b> 48 Bit, fest an der Netzwerkkarte, nur im eigenen Netz. <b>IP-Adresse:</b> hängt vom Netz ab.',
    ],
  ],
  l3: [
    [
      '<b>Ethernet</b> (IEEE 802.3), Kupfer: höchstens <b>100 m</b>.',
      '100 Mbit/s: Cat 5. 1 Gbit/s: Cat 5e. 2,5 und 5 Gbit/s: Cat 5e und Cat 6. 10 Gbit/s: Cat 6A.',
      'Schirmung von U/UTP bis S/FTP gegen Störungen. <b>NIC:</b> Netzwerkkarte mit MAC-Adresse. <b>PoE:</b> Strom über das Netzwerkkabel.',
    ],
    [
      '<b>Multimode:</b> dicker Kern (50 oder 62,5 µm), einige hundert Meter, im Gebäude. <b>Singlemode:</b> etwa 9 µm, viele Kilometer.',
      'Vorteile: schnell, weit, störsicher, schwer abzuhören, galvanische Trennung. Nachteile: teuer, Biegeradius, Spezialwerkzeug.',
    ],
    [
      'IEEE 802.11: <b>n</b> = Wi-Fi 4, <b>ac</b> = Wi-Fi 5, <b>ax</b> = Wi-Fi 6/6E, <b>be</b> = Wi-Fi 7.',
      '2,4 GHz: mehr Reichweite, mehr Störungen. 5 und 6 GHz: schneller, weniger Reichweite.',
      'WPA2, besser <b>WPA3</b>. Privat: PSK (ein Passwort). Firma: Enterprise mit <b>RADIUS</b> (802.1X). Netto kommt nur ein Drittel bis die Hälfte an.',
      'Bei 2,4 GHz überlappen sich nur die Kanäle <b>1, 6 und 11</b> nicht. <b>SSID</b> = Name des WLANs.',
    ],
  ],
  l4: [
    [
      'Videokonferenz, Chat, <b>VoIP</b> (Telefonie über IP). Dafür: Webcam, Headset, genug Upload, Datenschutz.',
      '<b>MDM:</b> mobile Geräte zentral verwalten, sperren, löschen. <b>BYOD:</b> private Geräte, günstig, aber schwer abzusichern. Firmengeräte: mehr Kontrolle, teurer.',
      '<b>Social Media:</b> öffentlich. Persönliche Daten von Kunden nur privat klären.',
    ],
    [
      '<b>Client-Server:</b> Server bietet Dienste, Clients fragen an. Zentral verwaltet und gut skalierbar, aber <b>Single Point of Failure</b>.',
      '<b>Peer-to-Peer:</b> alle gleichberechtigt, nur für sehr kleine Netze.',
    ],
    [
      '<b>Domäne:</b> zentrale Verwaltung von Benutzern, Gruppen und Computern. Windows: <b>Active Directory</b> auf dem Domänencontroller, Einstellungen per <b>Gruppenrichtlinie (GPO)</b>.',
      'PC einbinden: DNS = Domänencontroller → Domäne beitreten → mit berechtigtem Konto bestätigen → Neustart. Nicht mit einer Internet-Domain verwechseln.',
    ],
    [
      '<b>OSI</b> von 7 nach 1: Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung. „Alle Deutschen Studenten Trinken Verschiedene Sorten Bier“.',
      '<b>Kapselung:</b> Beim Senden fügt jede Schicht Steuerdaten hinzu, beim Empfangen werden sie entfernt.',
    ],
    [
      '<b>TCP/IP</b> hat 4 Schichten: Anwendung (OSI 5 bis 7), Transport (4), Internet (3), Netzzugang (1 und 2).',
      '<b>TCP:</b> Verbindung (Drei-Wege-Handshake), zuverlässig. <b>UDP:</b> ohne Bestätigung, schnell, z. B. für Video und DNS.',
      'Ports: HTTP 80, HTTPS 443, DNS 53, DHCP 67/68, SSH 22, SMTP 25/587, IMAP 143, POP3 110, FTP 20/21, RDP 3389.',
      '<b>DNS:</b> eigener Cache → DNS-Server → weitere DNS-Server → IP-Adresse.',
      'Sicher statt offen: HTTPS 443, IMAPS 993, POP3S 995, SFTP und SSH 22.',
    ],
  ],
  l5: [
    [
      '<b>Systemsoftware</b> (Betriebssystem, Treiber), <b>Standardsoftware</b> (Office, Browser), <b>Branchensoftware</b>, <b>Individualsoftware</b> (für einen Kunden), <b>Entwicklungssysteme</b> (IDE, Compiler).',
      '<b>ERP:</b> Einkauf, Lager, Finanzen. <b>SCM:</b> Lieferkette. <b>CRM:</b> Kundenbeziehungen.',
      '<b>Compiler:</b> übersetzt alles vorher. <b>Interpreter:</b> Zeile für Zeile zur Laufzeit. <b>Virtuelle Maschine:</b> führt Bytecode aus. <b>Debugger:</b> hilft beim Fehlersuchen.',
    ],
    [
      '<b>IaaS:</b> Server und Speicher. <b>PaaS:</b> Plattform für eigene Apps. <b>SaaS:</b> fertige Anwendung. <b>DaaS:</b> ganzer Desktop.',
      '<b>Public</b> (für alle), <b>Private</b> (ein Unternehmen), <b>Hybrid</b> (Mischung).',
      'Vorteile: skalierbar, Pay-per-Use, keine eigene Hardware. Nachteile: Internet nötig, Vendor-Lock-in, laufende Kosten, DSGVO und AVV prüfen.',
      'Updates des Betriebssystems: bei IaaS du selbst, bei PaaS und SaaS der Anbieter. Für eigene Daten und Rechte bist immer du verantwortlich.',
    ],
    [
      '<b>Virtueller Desktop:</b> läuft auf dem Server, der <b>Thin Client</b> zeigt ihn nur an. Lokal als VDI oder in der Cloud als DaaS.',
      'Vorteile: zentrale Updates, Daten bleiben im Rechenzentrum. Nachteile: ohne Netz geht nichts, starker Server nötig.',
      '<b>KI-Software</b> prüfen: Wohin gehen die Eingaben, stimmt das Ergebnis (Halluzinationen), Kosten und Lizenz, EU-KI-Verordnung.',
      '<b>AI Act:</b> verboten, hohes Risiko (strenge Pflichten), begrenzt (KI kennzeichnen), minimal.',
    ],
  ],
  l6: [
    [
      '<b>Firmware</b> startet zuerst, prüft die Hardware und startet das Betriebssystem.',
      '<b>BIOS:</b> alt, MBR, bis 2 TiB. <b>UEFI:</b> heute, GPT, große Laufwerke, schneller, <b>Secure Boot</b> (nur signierte Bootloader).',
      'Einstellungen: Bootreihenfolge, TPM (Windows 11, BitLocker), Virtualisierung, RAM-Profil. CSM ahmt das alte BIOS nach und muss für Secure Boot aus sein.',
      'Start: Strom → Selbsttest <b>POST</b> → Bootreihenfolge → Bootloader → Betriebssystem.',
    ],
    [
      '<b>Partitionieren:</b> Datenträger aufteilen. <b>Formatieren:</b> Dateisystem anlegen. Erst partitionieren, dann formatieren.',
      '<b>MBR:</b> 2 TiB, 4 primäre Partitionen. <b>GPT:</b> praktisch unbegrenzt, bis 128 Partitionen (Windows), mit Sicherungskopie.',
    ],
    [
      '<b>FAT32:</b> sehr kompatibel, höchstens 4 GB pro Datei. <b>exFAT:</b> große Dateien, für USB-Sticks. Beide ohne Zugriffsrechte.',
      '<b>NTFS:</b> Windows, mit Rechten, Journaling, Verschlüsselung. <b>APFS:</b> Apple. <b>ext4:</b> Linux.',
      '<b>Journaling:</b> Änderungen erst protokollieren, nach einem Absturz schnell wieder konsistent.',
    ],
  ],
  l7: [
    [
      '1 Byte = 8 Bit. <b>Dezimal:</b> kB, MB, GB, TB mit Faktor 1.000. <b>Binär:</b> KiB, MiB, GiB, TiB mit Faktor 1.024.',
      'Datenraten sind immer dezimal. 1 TB zeigt Windows als etwa 931 „GB“, weil es binär rechnet.',
    ],
    [
      'Übertragungszeit = Datenmenge in Bit ÷ Datenrate in Bit/s',
      'Erst alles in Bit umrechnen (Byte × 8), dann teilen. Beispiel: 2 GB bei 100 Mbit/s = 160 s.',
      'Mit Overhead: Nettodatenrate = Bruttodatenrate × nutzbarer Anteil. GiB zuerst mit 1.024³ in Byte umrechnen.',
    ],
    [
      'Bildgröße in Bit = Breite × Höhe × Farbtiefe. Danach ÷ 8 für Byte.',
      'Farbtiefe: 1 Bit schwarz-weiß, 8 Bit 256 Farben, 24 Bit True Color. Video: Bildgröße × fps × Sekunden.',
      'Scan: Pixel = Zentimeter ÷ 2,54 × dpi.',
    ],
  ],
  l8: [
    [
      'Spannung U in Volt, Stromstärke I in Ampere, Leistung P in Watt, Energie in kWh.',
      'P = U × I, also I = P ÷ U. Energie = Leistung × Zeit.',
    ],
    [
      'Kosten = Leistung in <b>kW</b> × Stunden × Preis pro kWh',
      'Watt zuerst in Kilowatt umrechnen (÷ 1.000). Standby mitrechnen.',
    ],
    [
      'Wirkungsgrad η = abgegebene ÷ zugeführte Leistung. Der Rest wird Wärme.',
      'P<sub>zu</sub> = P<sub>ab</sub> ÷ η: teilen, nicht multiplizieren. Verlust = P<sub>zu</sub> − P<sub>ab</sub>.',
      '<b>80 PLUS:</b> mindestens 80 % bei 20, 50 und 100 % Last.',
    ],
    [
      '<b>Amortisationszeit</b> = Mehrpreis ÷ Ersparnis pro Monat, auf volle Monate aufrunden.',
      'Ersparnis = Kosten Gerät A − Kosten Gerät B. Vorher für beide: P<sub>zu</sub> = P<sub>ab</sub> ÷ η, dann Kosten pro Monat.',
    ],
    [
      '<b>EU-Energielabel</b> (A bis G, Pflicht z. B. bei Monitoren), <b>Blauer Engel</b> (Umwelt), <b>TCO Certified</b> (Umwelt, Ergonomie, Soziales), <b>Energy Star</b>, <b>EPEAT</b>, <b>80 PLUS</b> (Netzteile).',
      '<b>CE</b> ist kein Gütesiegel, sondern eine Erklärung des Herstellers zu EU-Vorschriften.',
      'Smartphones und Tablets haben seit Juni 2025 ein EU-Energielabel, auch mit Akku und Reparierbarkeit.',
    ],
  ],
  l9: [
    [
      'Anschaffungs-, Betriebs-, Lizenz- und Finanzierungskosten. <b>Fix:</b> unabhängig von der Menge. <b>Variabel:</b> steigt mit der Menge.',
      'Gesamtkosten = Fixkosten + variable Kosten pro Stück × Menge',
      'Lineare Abschreibung pro Jahr = Anschaffungskosten ÷ Nutzungsdauer',
      'Finanzierungskosten für ein Jahr = Kreditbetrag × Zinssatz.',
    ],
    [
      'Kritische Menge = (Fix A − Fix B) ÷ (variabel B − variabel A)',
      'Bei dieser Menge kosten beide gleich viel. Darunter ist das Angebot mit kleinen Fixkosten günstiger, darüber das mit kleinen variablen Kosten. Probe machen.',
    ],
    [
      '<b>Kauf:</b> Eigentum, meist am günstigsten, bindet Kapital. <b>Kredit:</b> Eigentum, Raten mit Zinsen.',
      '<b>Leasing:</b> kein Eigentum, planbare Rate, schont Liquidität, oft teurer. <b>Pay-per-Use:</b> flexibel, bei viel Nutzung teuer.',
    ],
    [
      '<b>Quantitativ:</b> Listenpreis − Rabatt − Skonto + Bezugskosten = Bezugspreis. Skonto nach dem Rabatt.',
      '<b>Qualitativ:</b> Lieferzeit, Garantie, Service, Zuverlässigkeit, Umwelt. Dazu das Preis-Leistungs-Verhältnis.',
      '<b>Preis-Leistung</b> = Preis ÷ Leistung, z. B. € pro TB. Kleiner ist besser.',
    ],
    [
      '<b>Nutzwertanalyse:</b> Kriterien, Gewichte (100 %), Punkte × Gewicht, Summe. Der höchste Wert gewinnt.',
      '<b>Wertschöpfung</b> = Wert der eigenen Leistungen − Vorleistungen.',
    ],
  ],
};
