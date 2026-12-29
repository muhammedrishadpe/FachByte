// Schnelldurchgang zu Fragenkomplex 06: je Lektion ein Eintrag pro Abschnitt, in derselben Reihenfolge.
import type { FkRecap } from '../types';

export const recap06: FkRecap = {
  l1: [
    [
      '<b>Vertraulichkeit:</b> nur Berechtigte lesen (Verschlüsselung, Rechte). <b>Integrität:</b> unverändert und vollständig (Hash, Signatur). <b>Verfügbarkeit:</b> nutzbar, wenn nötig (Backup, RAID, USV).',
      '<b>Authentizität:</b> echt. <b>Verbindlichkeit:</b> nicht abstreitbar.',
    ],
    [
      '<b>Bedrohung:</b> kann schaden. <b>Schwachstelle:</b> Lücke. <b>Gefährdung:</b> Bedrohung trifft Schwachstelle.',
      'Risiko = Eintrittswahrscheinlichkeit × Schadenshöhe',
    ],
    [
      '<b>Virus:</b> hängt an Dateien. <b>Wurm:</b> verbreitet sich selbst übers Netz. <b>Trojaner:</b> tarnt sich als nützlich. <b>Ransomware:</b> verschlüsselt und erpresst. <b>Spyware, Keylogger:</b> spionieren.',
      '<b>Phishing:</b> gefälschte Mails oder Seiten. <b>Social Engineering:</b> manipuliert Menschen. <b>DoS/DDoS:</b> überlastet Dienste.',
      'Dazu höhere Gewalt, technisches Versagen, Fehlbedienung. Schulungen gehören immer dazu.',
      '<b>Phishing erkennen:</b> veränderte Adresse, Zeitdruck, Frage nach Zugangsdaten, falsches Linkziel, unerwarteter Anhang. Nicht klicken, melden.',
    ],
  ],
  l2: [
    [
      '<b>Technisch:</b> Firewall, Verschlüsselung, Backup. <b>Organisatorisch:</b> Richtlinien, Rechtekonzept. <b>Personell:</b> Schulung, Vertretung. <b>Infrastrukturell:</b> Serverraum, Brandmelder, USV.',
      '<b>TOM</b> (DSGVO Art. 32): technische und organisatorische Maßnahmen, passend zum Risiko und dokumentiert.',
    ],
    [
      '<b>ISB:</b> schützt alle Informationen, meist freiwillig. Sicherheitskonzept, Vorfälle, berichtet an die Leitung.',
      '<b>DSB:</b> schützt personenbezogene Daten, weisungsfrei. Pflicht ab 20 Personen mit ständiger automatisierter Verarbeitung oder bei besonders sensiblen Daten.',
      'Nicht dieselbe Person, auch nicht Leitung oder IT-Leiter als DSB (Interessenkonflikt).',
    ],
    [
      '<b>Passwort-Policy:</b> lieber lang als kompliziert, pro Konto ein eigenes, Passwortmanager, Wechsel nur bei Verdacht, 2FA für wichtige Zugänge.',
      'Nie weitergeben. Sperre nach Fehlversuchen, nur als Hash speichern, Standardpasswörter ändern.',
      'Weitere Richtlinien: <b>Clean Desk</b>, Bildschirmsperre (Windows + L), BYOD, USB-Sticks, E-Mail und Internet.',
    ],
    [
      'BSI-Standards: <b>200-1</b> ISMS, <b>200-2</b> Vorgehen, <b>200-3</b> Risikoanalyse, <b>200-4</b> Notfallmanagement.',
      '<b>Kompendium:</b> Bausteine mit Gefährdungen und Anforderungen in Schichten: ISMS, ORP (Organisation), CON (Konzepte), OPS (Betrieb), DER (Reaktion), APP (Anwendungen), SYS (Systeme), NET (Netze), INF (Räume), IND (Industrie).',
      'Stufen: Basis (zuerst), Standard, erhöhter Schutzbedarf. Beispiel: SYS.2.1 Allgemeiner Client.',
      'Nachfolger seit 2026: <b>Grundschutz++</b> (BSI-Standard 300-1). Das Kompendium wird im Übergang weiter genutzt.',
    ],
  ],
  l3: [
    [
      '<b>DSGVO:</b> gilt direkt in der ganzen EU seit 2018, schützt Menschen, nicht Firmen. <b>BDSG:</b> ergänzt sie in Deutschland.',
      '<b>Verarbeitung:</b> erheben, speichern, ändern, lesen, übermitteln, löschen.',
    ],
    [
      '<b>Personenbezogen:</b> alles über eine bestimmbare Person: Name, E-Mail, IP-Adresse, Personalnummer, Foto, Standort. Nicht: Daten über eine GmbH, anonyme Statistik.',
      '<b>Besondere Kategorien (Art. 9):</b> Gesundheit, Genetik, Biometrie, ethnische Herkunft, politische Meinung, Religion, Gewerkschaft, Sexualleben.',
    ],
    [
      '<b>Grundsätze (Art. 5):</b> Rechtmäßigkeit und Transparenz, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit, Rechenschaftspflicht.',
      '<b>Verbot mit Erlaubnisvorbehalt:</b> nur mit Rechtsgrundlage (Art. 6): Einwilligung, Vertrag, rechtliche Pflicht, lebenswichtige Interessen, öffentliche Aufgabe, berechtigtes Interesse.',
      '<b>AVV</b> (Art. 28): Pflicht, wenn ein Dienstleister Daten im Auftrag verarbeitet. Dazu ein Verzeichnis von Verarbeitungstätigkeiten (Art. 30).',
    ],
  ],
  l4: [
    [
      '<b>Rechte:</b> Information, Auskunft (mit Kopie), Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch.',
      'Antwort in der Regel innerhalb <b>eines Monats</b>. Gesetzliche Aufbewahrung geht vor Löschung.',
      'Löschwunsch: Rechnungen bleiben 8 Jahre gesperrt gespeichert, Werbedaten werden gelöscht.',
    ],
    [
      '<b>Einwilligung:</b> freiwillig, informiert, für einen bestimmten Zweck, aktiv gegeben, jederzeit für die Zukunft widerrufbar, nachweisbar. Unter 16 bei Online-Diensten: Eltern.',
      'Verstöße: Bußgeld bis 20 Mio. € oder 4 % des Jahresumsatzes, Schadensersatz, Imageschaden. Datenpanne binnen <b>72 Stunden</b> melden, bei hohem Risiko auch den Betroffenen.',
    ],
    [
      '<b>Anonymisiert:</b> Person nie mehr bestimmbar, DSGVO gilt nicht. Zusammenfassen, vergröbern.',
      '<b>Pseudonymisiert:</b> Kennung statt Name, mit Zuordnungsliste rückführbar, DSGVO gilt weiter.',
    ],
  ],
  l5: [
    [
      'BSI 200-2: Strukturanalyse → Schutzbedarfsfeststellung → Modellierung (Bausteine) → IT-Grundschutz-Check (Soll-Ist) → Risikoanalyse → Umsetzung und Verbesserung.',
      'Risikoanalyse nur bei hohem oder sehr hohem Schutzbedarf oder wenn kein Baustein passt.',
    ],
    [
      '<b>Normal:</b> begrenzter Schaden. <b>Hoch:</b> beträchtlich. <b>Sehr hoch:</b> existenzbedrohend. Die Grenzen legt jedes Unternehmen fest.',
      'Schadensszenarien: Gesetze und Verträge, Datenschutz, Gesundheit, Aufgabenerfüllung, Image, Finanzen.',
    ],
    [
      'Zuerst Anwendungen, daraus IT-Systeme, Räume und Verbindungen, je Grundwert und mit Begründung.',
      '<b>Maximumprinzip:</b> höchster Bedarf wird vererbt. <b>Kumulationseffekt:</b> viele normale ergeben hoch. <b>Verteilungseffekt:</b> Redundanz senkt den Bedarf an Verfügbarkeit.',
      'Der Verteilungseffekt gilt nur für die <b>Verfügbarkeit</b>, nicht für die Vertraulichkeit.',
    ],
  ],
  l6: [
    [
      'Büroarbeitsplatz: SYS.2.1 Allgemeiner Client, SYS.2.2.3 Windows, SYS.3.1 Laptops, APP.1.1 Office, INF.7 Büroarbeitsplatz.',
      'Ganzes Unternehmen: ORP.3 Schulung, ORP.4 Berechtigungen, CON.3 Datensicherung, OPS.1.1.4 Schadprogramme.',
      'Danach IT-Grundschutz-Check: ja, teilweise, nein, entbehrlich. Fehlendes kommt in den Umsetzungsplan.',
    ],
    [
      'Alle drei Grundwerte getrennt bewerten und jede Stufe mit einem <b>konkreten Schaden</b> begründen.',
      'Beispiel Arztpraxis: Vertraulichkeit sehr hoch (Gesundheitsdaten), Integrität hoch (falsche Behandlung), Verfügbarkeit normal (Ersatz-PC).',
    ],
    [
      '<b>Risikomatrix:</b> Eintrittshäufigkeit und Schadensauswirkung ergeben gering, mittel, hoch oder sehr hoch.',
      'Umgang: <b>vermeiden</b>, <b>reduzieren</b>, <b>übertragen</b> (Versicherung), <b>akzeptieren</b> (Leitung entscheidet).',
    ],
    [
      '<b>ISMS:</b> Regeln, Rollen und Abläufe, um Sicherheit dauerhaft zu steuern, nach dem PDCA-Zyklus. Grundlage: ISO/IEC 27001 oder BSI 200-1.',
      'Teile: Leitlinie, Rollen, Sicherheitskonzept, Überprüfung.',
      'Deine Aufgabe: Richtlinien einhalten, Maßnahmen umsetzen und dokumentieren, Vorfälle sofort melden.',
    ],
  ],
  l7: [
    [
      '<b>Awareness:</b> kurze regelmäßige Schulungen, Phishing-Simulationen ohne Strafe, klare Meldewege, Vorbild der Leitung, Unterschrift auf Richtlinien.',
      '<b>Vorfall:</b> Netz trennen → nicht ausschalten → IT anrufen → aufschreiben → nicht zahlen.',
    ],
    [
      '<b>Security by Design:</b> Sicherheit von Anfang an einplanen. <b>Security by Default:</b> sichere Voreinstellungen.',
      '<b>Privacy by Design / Default</b> (Art. 25 DSGVO): dasselbe für den Datenschutz.',
      '<b>IT-Sicherheitsmanagement:</b> Konzept dauerhaft umsetzen, überwachen, auf Vorfälle reagieren, verbessern.',
    ],
    [
      '<b>Härten:</b> Angriffsfläche verkleinern.',
      'Updates, unnötige Dienste und Programme weg, Standardkonten und -passwörter ändern, minimale Rechte, USB sperren.',
      'UEFI-Passwort, Secure Boot, Festplattenverschlüsselung, Bildschirmsperre, Protokollierung, Virenschutz, Firewall, nur signierte Makros.',
    ],
  ],
  l8: [
    [
      '<b>Voll:</b> alles. <b>Inkrementell:</b> alles seit der letzten Sicherung, spart Platz, Restore braucht Voll + alle Inkremente. <b>Differenziell:</b> alles seit der letzten Vollsicherung, Restore braucht Voll + letzte.',
      '<b>Image:</b> ganzes System. <b>Spiegelung</b> ist kein Backup, Löschungen werden mitkopiert. <b>Archivierung:</b> langfristig und unveränderbar.',
    ],
    [
      '<b>3-2-1:</b> 3 Kopien, 2 Medien, 1 außer Haus, dazu eine offline gegen Ransomware.',
      '<b>Generationenprinzip:</b> Sohn täglich, Vater wöchentlich, Großvater monatlich.',
      'Konzept: was, wann, wie oft, wohin, wie lange, wer, wie zurück. <b>Test-Wiederherstellung</b> machen.',
      '<b>RPO:</b> höchstens erlaubter Datenverlust. <b>RTO:</b> höchstens erlaubte Dauer der Wiederherstellung.',
    ],
    [
      '<b>NAS:</b> Netzwerkspeicher. <b>USV:</b> überbrückt Stromausfälle und fährt Server sauber herunter. Dazu redundante Netzteile, Cluster, Ersatzgeräte.',
      '<b>RAID 0:</b> schnell, keine Sicherheit. <b>1:</b> Spiegel. <b>5:</b> ab 3 Platten, (n − 1), 1 Ausfall. <b>6:</b> ab 4, (n − 2), 2 Ausfälle. <b>10:</b> ab 4, n ÷ 2, 1 Ausfall je Paar.',
      'RAID ist <b>kein Backup</b>.',
    ],
  ],
  l9: [
    [
      '<b>Zutritt:</b> in den Raum. <b>Zugang:</b> zum IT-System. <b>Zugriff:</b> auf die Daten.',
      '<b>Minimale Rechte</b> (need to know), über Rollen und Gruppen. Bei Wechsel oder Ausscheiden sofort anpassen, regelmäßig prüfen.',
      'Jede Person bekommt ein eigenes Konto, sonst weiß man nicht, wer was getan hat.',
    ],
    [
      '<b>Authentifizierung:</b> Wer bist du? <b>Autorisierung:</b> Was darfst du?',
      'Faktoren: <b>Wissen</b> (Passwort, PIN), <b>Besitz</b> (Smartphone, Token), <b>Inhärenz</b> (Fingerabdruck). 2FA = zwei verschiedene Arten, Passwort + PIN zählt nicht.',
      'Von schwach nach stark: SMS, App-Code (TOTP), Push mit Zahlenabgleich, Hardware-Schlüssel (FIDO2).',
      'Gute Policy: lange Passwörter, keine Wiederverwendung, geleakte blockieren, Sperre bei Fehlversuchen, kein Zwangswechsel.',
    ],
    [
      '<b>Personal Firewall:</b> filtert den Verkehr des einzelnen PCs. Eingehend: blockieren, nur Nötiges erlauben. Ausgehend: meist erlaubt.',
      'Profile: Domäne, Privat, Öffentlich.',
      'Programm sperren: ausgehende Regel → Programm (.exe) → Verbindung blockieren → Profile → testen und dokumentieren. Im Unternehmen per Gruppenrichtlinie.',
    ],
  ],
  l10: [
    [
      '<b>Symmetrisch:</b> derselbe geheime Schlüssel für beide, z. B. AES. Schnell, aber der Schlüsselaustausch ist das Problem. DES ist unsicher.',
      'Schlüssel = n × (n − 1) ÷ 2',
    ],
    [
      '<b>Asymmetrisch:</b> öffentlicher und privater Schlüssel, z. B. RSA, ECC. Kein geheimer Austausch nötig, aber langsam.',
      'Verschlüsseln mit dem <b>öffentlichen Schlüssel des Empfängers</b>, entschlüsseln mit seinem privaten.',
      'Schlüssel = 2 × n',
    ],
    [
      '<b>Hybrid:</b> Daten symmetrisch mit zufälligem Sitzungsschlüssel, dieser asymmetrisch übertragen. Schnell und sicherer Austausch.',
      'Beispiele: HTTPS (TLS), S/MIME, PGP, VPN.',
      'BitLocker schützt nur gespeicherte Daten, nicht den Versand per E-Mail.',
    ],
  ],
  l11: [
    [
      '<b>Hash:</b> fester kurzer Wert, Einweg, kleinste Änderung ergibt völlig anderen Wert, praktisch keine Kollision. SHA-256 sicher, MD5 und SHA-1 unsicher.',
      'Nutzen: Integrität von Downloads prüfen, Passwörter speichern (mit <b>Salt</b>, bcrypt, Argon2), Signatur. Hashen ist kein Verschlüsseln.',
    ],
    [
      '<b>Zertifikat</b> (X.509): bestätigt, wem ein öffentlicher Schlüssel gehört. Inhaber, Schlüssel, Aussteller (CA), Gültigkeit, Signatur der CA.',
      '<b>PKI:</b> CAs, Zertifikate, Sperrlisten. Vertrauenskette: Root-CA → Zwischen-CA → Website. Browser-Warnung nie wegklicken.',
      'Nutzung: HTTPS, S/MIME, Code-Signatur, VPN, Smartcard.',
      'Das Schloss heißt: verschlüsselt und passende Domain. Es heißt nicht: seriös.',
    ],
    [
      '<b>Signieren:</b> Hash bilden und mit dem <b>eigenen privaten</b> Schlüssel verschlüsseln. <b>Prüfen:</b> mit dem öffentlichen Schlüssel des Absenders, Hashwerte vergleichen.',
      'Sichert Integrität, Authentizität, Nichtabstreitbarkeit, <b>nicht</b> die Vertraulichkeit.',
    ],
  ],
};
