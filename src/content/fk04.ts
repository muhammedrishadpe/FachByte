// Fragenkomplex 04: Entwickeln, Erstellen und Betreuen von IT-Lösungen
// (IHK-Prüfungskatalog AP1, LF 5).
// Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-IHK-Aufgaben.

import type { FkContent } from './types';

const fk04: FkContent = {
  id: 'fk04',
  nr: '04',
  tks: {
    1: 'IT-Systeme konzeptionieren, konfigurieren, testen und dokumentieren',
    2: 'Bedarfsgerechte Auswahl von Hardware',
    3: 'Bedarfsgerechte Auswahl von Software',
    4: 'Urheberrecht und Lizenzmodelle',
    5: 'Installationen und Konfigurationen',
    6: 'Programmiersprachen',
    7: 'Programmierwerkzeuge',
    8: 'Relationale Datenbanken',
  },
  lessons: [
    // ------------------------------------------------------------ 1
    {
      id: 'l1',
      tk: 1,
      title: 'Bedarfsanalyse, Lastenheft und Pflichtenheft',
      min: 32,
      goal: 'Du kannst eine Bedarfsanalyse für ein IT-System durchführen und Lastenheft und Pflichtenheft nach Zweck, Urheber und Inhalt unterscheiden.',
      sum: [
        'Bedarfsanalyse: Ist-Zustand aufnehmen, Soll-Zustand festlegen, Anforderungen ableiten.',
        'Lastenheft: vom Auftraggeber, beschreibt WAS gefordert ist.',
        'Pflichtenheft: vom Auftragnehmer, beschreibt WIE die Anforderungen umgesetzt werden.',
        'Funktionale Anforderungen sagen, was das System tun soll. Nicht-funktionale sagen, wie gut (Leistung, Sicherheit, Bedienbarkeit).',
      ],
      feyn: {
        q: 'Ein Kunde fragt: „Warum soll ich ein Lastenheft schreiben, ihr macht doch das Pflichtenheft?“ Erkläre es ihm.',
        a: 'Im Lastenheft beschreiben Sie als Auftraggeber, was Sie brauchen: Ihre Anforderungen und Ziele, aus Ihrer Sicht. Nur Sie kennen Ihre Abläufe. Wir schreiben darauf aufbauend das Pflichtenheft und beschreiben, wie wir Ihre Anforderungen technisch umsetzen. Ohne Lastenheft raten wir, was Sie wollen, und am Ende passt die Lösung nicht.',
      },
      sections: [
        {
          h: 'Bedarfsanalyse für ein IT-System',
          body: `<p>Bevor man ein IT-System plant, klärt man den <b>Bedarf</b>. Die Bedarfsanalyse hat drei Schritte:</p>
<ol><li><b>Ist-Analyse:</b> Was ist vorhanden? Hardware, Software, Netzwerk, Abläufe, Probleme.</li>
<li><b>Soll-Konzept:</b> Was soll künftig möglich sein? Ziele des Kunden.</li>
<li><b>Anforderungen ableiten:</b> Was muss die Lösung erfüllen, um vom Ist zum Soll zu kommen?</li></ol>
<p>Anforderungen teilt man ein in:</p>
<ul><li><b>funktionale Anforderungen:</b> Was soll das System tun? Beispiel: „Mitarbeitende können von zu Hause auf das Netzlaufwerk zugreifen.“</li>
<li><b>nicht-funktionale Anforderungen:</b> Wie gut soll es das tun? Beispiel: Leistung, Verfügbarkeit, Sicherheit, Bedienbarkeit, Barrierefreiheit, Datenschutz.</li></ul>
<div class="bsp"><b>Beispiel:</b> Ist: 8 PCs mit Windows 10, Dateien auf einem USB-Datenträger. Soll: zentrale Ablage mit täglicher Sicherung, Zugriff auch im Homeoffice. Anforderungen: NAS mit Freigaben und Benutzerrechten, Backup, VPN.</div>
<p><b>Wie findet man den Bedarf heraus?</b> Mit den Nutzern sprechen (Interview), bei der Arbeit zusehen (Beobachtung), Fragebogen verteilen, vorhandene Unterlagen und Inventarlisten lesen.</p>
<p><b>Gute Anforderungen sind messbar.</b> Nur dann kann man am Ende prüfen, ob sie erfüllt sind.</p>
<table class="t"><thead><tr><th>Schlecht</th><th>Besser</th></tr></thead><tbody>
<tr><td>„Der PC soll schnell sein.“</td><td>„Der PC startet in höchstens 30 Sekunden.“</td></tr>
<tr><td>„Genug Speicher“</td><td>„Mindestens 4 TB nutzbarer Speicher für die nächsten 3 Jahre“</td></tr>
<tr><td>„Die Daten sollen sicher sein.“</td><td>„Tägliche Sicherung um 22 Uhr, eine Kopie an einem anderen Ort“</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Welche Anforderung ist nicht-funktional?',
            options: [
              'Das System erstellt jede Nacht eine Sicherung',
              'Die Anmeldung dauert höchstens 5 Sekunden',
              'Benutzer können Dokumente drucken',
              'Das System versendet Rechnungen per E-Mail',
            ],
            answer: 1,
            explain:
              'Die Anmeldezeit beschreibt, wie gut das System arbeitet (Leistung). Die anderen beschreiben, was es tut.',
          },
        },
        {
          h: 'Lastenheft und Pflichtenheft',
          body: `<table class="t"><thead><tr><th></th><th>Lastenheft</th><th>Pflichtenheft</th></tr></thead><tbody>
<tr><td>Urheber</td><td><b>Auftraggeber</b> (Kunde)</td><td><b>Auftragnehmer</b> (z. B. Systemhaus)</td></tr>
<tr><td>Frage</td><td><b>WAS</b> soll erreicht werden, WOFÜR?</td><td><b>WIE</b> und WOMIT wird es umgesetzt?</td></tr>
<tr><td>Zweck</td><td>Anforderungen aus Kundensicht festhalten, Grundlage für Angebote</td><td>verbindliche Beschreibung der Lösung, Grundlage für Umsetzung und Abnahme</td></tr>
<tr><td>Inhalt</td><td>Ausgangslage (Ist), Ziele (Soll), funktionale und nicht-funktionale Anforderungen, Rahmenbedingungen (Budget, Termine)</td><td>technische Lösung, Hardware, Software, Konfiguration, Zeitplan, Testfälle, Abnahmekriterien</td></tr>
<tr><td>Reihenfolge</td><td>zuerst</td><td>danach, auf Basis des Lastenhefts</td></tr></tbody></table>
<div class="tipp"><b>Eselsbrücke:</b> <b>L</b>astenheft = <b>L</b>aie bzw. Kunde schreibt, was er will. <b>P</b>flichtenheft = <b>P</b>rofi schreibt, wie er es macht.</div>
<div class="fehler"><b>Typischer Fehler:</b> Zu sagen, das Pflichtenheft schreibe der Kunde. Es ist genau umgekehrt.</div>
<div class="bsp"><b>Dieselbe Anforderung in beiden Dokumenten:</b><br>
<b>Lastenheft</b> (Kunde): „Unsere 8 Mitarbeitenden sollen auch von zu Hause auf die Projektdateien zugreifen können. Budget: 5.000 €, Termin: 31. März.“<br>
<b>Pflichtenheft</b> (Systemhaus): „Wir liefern ein NAS mit 2 × 4 TB im RAID 1. Der Zugriff von außen läuft über ein VPN mit Zwei-Faktor-Anmeldung. Abnahmetest: Jeder der 8 Zugänge öffnet von außen eine Testdatei.“</div>
<p><b>Ablauf:</b> Kunde schreibt das Lastenheft → Systemhaus schreibt das Pflichtenheft → Kunde prüft und gibt es frei → Umsetzung → Abnahme anhand des Pflichtenhefts.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Aussage dem richtigen Dokument zu.',
            pairs: [
              ['wird vom Auftraggeber erstellt', 'Lastenheft'],
              ['beschreibt, wie die Lösung umgesetzt wird', 'Pflichtenheft'],
            ],
            explain: 'Lastenheft: Kunde, WAS. Pflichtenheft: Auftragnehmer, WIE.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 2
    {
      id: 'l2',
      tk: 1,
      title: 'Systeme einrichten: Installation, IPv4, IPv6 und Fernzugriff',
      min: 55,
      goal: 'Du kannst die Schritte einer Systeminstallation nennen, IPv4- und IPv6-Adressen konfigurieren, Hosts in einem Subnetz berechnen und Fernzugriff einrichten.',
      sum: [
        'Installation: Firmware (BIOS/UEFI) einstellen, partitionieren, formatieren, Betriebssystem installieren, Treiber und Updates, Netzwerk, Software, testen, dokumentieren.',
        'IPv4: 32 Bit, vier Dezimalzahlen. Dazu gehören Subnetzmaske, Standardgateway und DNS-Server.',
        'Nutzbare Hosts = 2^(32 − Präfix) − 2. Beispiel /24: 254 Hosts.',
        'Private IPv4-Bereiche: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.',
        'IPv6: 128 Bit, acht Blöcke Hexadezimal. Führende Nullen weglassen, einmal :: für Nullblöcke.',
        'Fernzugriff: Remote-Desktop (RDP, Port 3389) unter Windows, SSH (Port 22) unter Linux, möglichst nur über VPN.',
      ],
      feyn: {
        q: 'Erkläre, warum ein PC mit der Adresse 169.254.12.7 nicht ins Internet kommt.',
        a: '169.254.x.x ist eine APIPA-Adresse. Windows vergibt sie sich selbst, wenn es keinen DHCP-Server erreicht. Der PC hat dann kein Gateway und keinen DNS-Server und kann nur mit Geräten im selben Netz sprechen, die auch so eine Adresse haben. Ich prüfe also Kabel, WLAN und den DHCP-Server.',
      },
      sections: [
        {
          h: 'Ablauf einer Systeminstallation',
          body: `<ol><li><b>Vorbereiten:</b> Hardware prüfen, Lizenzen und Installationsmedium bereitstellen, Daten sichern.</li>
<li><b>Firmware einstellen</b> (BIOS oder UEFI, siehe FK03): Bootreihenfolge, Secure Boot, TPM aktivieren.</li>
<li><b>Datenträger partitionieren</b> (bei UEFI mit GPT) und <b>formatieren</b> (Windows: NTFS, Linux: z. B. ext4).</li>
<li><b>Betriebssystem installieren</b>, Benutzerkonten anlegen.</li>
<li><b>Treiber und Updates</b> installieren.</li>
<li><b>Netzwerk einrichten:</b> IP-Konfiguration, Domäne oder Arbeitsgruppe.</li>
<li><b>Anwendungssoftware</b> installieren und anpassen.</li>
<li><b>Testen</b> und mit dem Kunden <b>abnehmen</b>.</li>
<li><b>Dokumentieren:</b> Gerätename, Seriennummer, IP-Adresse, installierte Software, Lizenzen, Besonderheiten.</li></ol>
<p><b>Partitionieren</b> teilt einen Datenträger in getrennte Bereiche (Partitionen), z. B. eine für das System und eine für Daten. Die Partitionstabelle ist entweder <b>MBR</b> (alt, BIOS, höchstens 2 TB und 4 primäre Partitionen) oder <b>GPT</b> (UEFI, über 2 TB, bis zu 128 Partitionen). <b>Formatieren</b> legt auf einer Partition ein Dateisystem an. Eine Schnellformatierung löscht die Daten nicht sicher.</p>
<p>Viele Geräte richtet man nicht einzeln ein, sondern automatisch über ein <b>Image</b> (Abbild) oder eine Softwareverteilung.</p>
<div class="merke"><b>Merke:</b> Ohne Dokumentation weiß beim nächsten Fehler niemand, wie das System eingerichtet ist.</div>
<table class="t"><thead><tr><th>Dateisystem</th><th>System</th><th>Wichtig zu wissen</th></tr></thead><tbody>
<tr><td>NTFS</td><td>Windows</td><td>Benutzerrechte, sehr große Dateien, Verschlüsselung möglich</td></tr>
<tr><td>ext4</td><td>Linux</td><td>Standard bei vielen Distributionen, Benutzerrechte</td></tr>
<tr><td>APFS</td><td>macOS, iOS</td><td>Standard bei Apple</td></tr>
<tr><td>FAT32</td><td>fast alle</td><td>eine Datei höchstens 4 GiB, keine Rechte</td></tr>
<tr><td>exFAT</td><td>fast alle</td><td>für USB-Sticks und Speicherkarten mit großen Dateien, keine Rechte</td></tr></tbody></table>`,
          check: {
            type: 'order',
            q: 'Bringe die Installationsschritte in eine sinnvolle Reihenfolge.',
            items: [
              'Firmware (UEFI) einstellen',
              'Datenträger partitionieren und formatieren',
              'Betriebssystem installieren',
              'Treiber und Updates installieren',
              'Testen und dokumentieren',
            ],
            explain:
              'Erst die Firmware und der Datenträger, dann Betriebssystem, Treiber und Updates. Zum Schluss testen und dokumentieren.',
          },
        },
        {
          h: 'IPv4-Konfiguration',
          body: `<p>Ein Gerät braucht im Netzwerk vier Angaben, entweder automatisch per <b>DHCP</b> oder manuell (statisch):</p>
<table class="t"><thead><tr><th>Angabe</th><th>Beispiel</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>IP-Adresse</td><td>192.168.10.25</td><td>eindeutige Adresse im Netz</td></tr>
<tr><td>Subnetzmaske</td><td>255.255.255.0 (= /24)</td><td>trennt Netzanteil und Hostanteil</td></tr>
<tr><td>Standardgateway</td><td>192.168.10.1</td><td>Router in andere Netze und ins Internet</td></tr>
<tr><td>DNS-Server</td><td>192.168.10.1</td><td>übersetzt Namen in IP-Adressen</td></tr></tbody></table>
<p>Eine IPv4-Adresse hat <b>32 Bit</b>, geschrieben als vier Dezimalzahlen von 0 bis 255. Das <b>Präfix</b> (z. B. /24) sagt, wie viele Bits zum Netz gehören.</p>
<div class="formel">nutzbare Hosts = 2<sup>(32 − Präfix)</sup> − 2</div>
<p>Minus 2, weil die erste Adresse die <b>Netzadresse</b> und die letzte die <b>Broadcastadresse</b> ist.</p>
<table class="t"><thead><tr><th>Präfix</th><th>Subnetzmaske</th><th>nutzbare Hosts</th></tr></thead><tbody>
<tr><td>/24</td><td>255.255.255.0</td><td>254</td></tr>
<tr><td>/25</td><td>255.255.255.128</td><td>126</td></tr>
<tr><td>/26</td><td>255.255.255.192</td><td>62</td></tr>
<tr><td>/27</td><td>255.255.255.224</td><td>30</td></tr>
<tr><td>/28</td><td>255.255.255.240</td><td>14</td></tr></tbody></table>
<p><b>Besondere Adressen:</b> private Bereiche 10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16 (nicht im Internet geroutet), Loopback 127.0.0.1, APIPA 169.254.x.x (selbst vergeben, wenn kein DHCP-Server antwortet).</p>
<div class="bsp"><b>Beispiel Netz bestimmen:</b> Ein PC hat 192.168.10.77/26. In welchem Netz ist er?<br>
1. /26 heißt Maske 255.255.255.<b>192</b>. Schrittweite: 256 − 192 = <b>64</b>.<br>
2. Die Netze beginnen bei .0, .64, .128 und .192.<br>
3. 77 liegt zwischen 64 und 127. Netzadresse: <b>192.168.10.64</b>.<br>
4. Broadcast ist die letzte Adresse vor dem nächsten Netz: <b>192.168.10.127</b>.<br>
5. Nutzbar sind .65 bis .126, also 62 Hosts.</div>
<div class="merke"><b>Merke:</b> Zwei Geräte können nur dann direkt miteinander sprechen, wenn sie im selben Netz sind. Sonst brauchen sie einen Router (das Gateway). Das Gateway muss immer im eigenen Netz liegen.</div>
<div class="fehler"><b>Typischer Fehler:</b> PC 192.168.10.25/24 mit Gateway 192.168.<b>1</b>.1. Das Gateway liegt in einem anderen Netz und ist nicht erreichbar. Lokal geht alles, aber das Internet nicht.</div>`,
          check: {
            type: 'num',
            q: 'Wie viele Hosts kann man in einem Netz mit dem Präfix /27 adressieren?',
            answer: 30,
            tol: 0,
            unit: 'Hosts',
            explain: '32 − 27 = 5 Hostbits. 2⁵ = 32 Adressen, minus Netz- und Broadcastadresse = 30.',
          },
        },
        {
          h: 'IPv6-Konfiguration',
          body: `<p>IPv6 löst den Adressmangel von IPv4. Eine IPv6-Adresse hat <b>128 Bit</b>, geschrieben als <b>acht Blöcke</b> zu je 16 Bit in <b>Hexadezimal</b>, getrennt durch Doppelpunkte.</p>
<div class="bsp">Voll: <code>2001:0db8:0000:0000:0000:0000:0000:0001</code><br>Gekürzt: <code>2001:db8::1</code></div>
<p><b>Regeln zum Kürzen:</b></p>
<ul><li>Führende Nullen in einem Block darf man weglassen: <code>0db8</code> → <code>db8</code>.</li>
<li>Eine zusammenhängende Folge von Null-Blöcken darf man <b>einmal</b> durch <code>::</code> ersetzen.</li></ul>
<table class="t"><thead><tr><th>Adresstyp</th><th>Beginn</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Global Unicast</td><td>2000::/3 (z. B. 2001:…)</td><td>weltweit eindeutig, im Internet erreichbar</td></tr>
<tr><td>Link-Local</td><td>fe80::/10</td><td>nur im lokalen Netzsegment, jede Schnittstelle hat eine</td></tr>
<tr><td>Unique Local</td><td>fc00::/7 (meist fd…)</td><td>privat, wie 192.168.x.x bei IPv4</td></tr>
<tr><td>Loopback</td><td>::1</td><td>das eigene Gerät</td></tr></tbody></table>
<p>Meist ist das Präfix <b>/64</b>: Die ersten 64 Bit sind das Netz, die letzten 64 Bit die Schnittstelle. Geräte können sich ihre Adresse selbst bilden (<b>SLAAC</b>) oder per DHCPv6 bekommen.</p>
<table class="t"><thead><tr><th></th><th>IPv4</th><th>IPv6</th></tr></thead><tbody>
<tr><td>Länge</td><td>32 Bit</td><td>128 Bit</td></tr>
<tr><td>Schreibweise</td><td>4 Dezimalzahlen mit Punkt</td><td>8 Hexadezimal-Blöcke mit Doppelpunkt</td></tr>
<tr><td>Loopback</td><td>127.0.0.1</td><td>::1</td></tr>
<tr><td>Broadcast</td><td>ja</td><td>nein, dafür Multicast</td></tr>
<tr><td>automatisch einrichten</td><td>DHCP</td><td>SLAAC oder DHCPv6</td></tr></tbody></table>
<div class="bsp"><b>Kürzen Schritt für Schritt:</b> <code>2001:0db8:0000:0000:00a0:0000:0000:0005</code><br>
1. Führende Nullen weg: <code>2001:db8:0:0:a0:0:0:5</code><br>
2. Eine Nullfolge durch :: ersetzen. Bei zwei gleich langen nimmt man die erste: <code>2001:db8::a0:0:0:5</code></div>`,
          check: {
            type: 'mc',
            q: 'Welche Schreibweise ist eine korrekte Kürzung von 2001:0db8:0000:0000:0000:0000:0000:0001?',
            options: ['2001:db8::1', '2001:db8:::1', '2001::db8::1', '21:db8::1'],
            answer: 0,
            explain:
              'Führende Nullen fallen weg (0db8 → db8) und die Null-Blöcke werden einmal durch :: ersetzt. Zweimal :: ist nicht erlaubt, und 2001 darf man nicht kürzen.',
          },
        },
        {
          h: 'IPv6-Adressen in einem Netzplan vergeben',
          body: `<p>Oft ist ein Netzplan gegeben, und du sollst fehlende <b>Adressen</b> und <b>Gateways</b> eintragen. So gehst du vor:</p>
<ol><li><b>Präfix ablesen:</b> Bei /64 sind die ersten vier Blöcke das Netz. Alle Geräte im selben Teilnetz bekommen dieselben vier Blöcke.</li>
<li><b>Gateway bestimmen:</b> Es ist die Adresse der Router-Schnittstelle in diesem Netz. Man schreibt es ohne /64.</li>
<li><b>Freie Adressen wählen:</b> Jede darf nur einmal vorkommen. Netzwerkgeräte und Endgeräte bekommen getrennte Bereiche.</li>
<li><b>Gateway überall eintragen</b>, auch beim Switch. Nur so ist er aus einem anderen Teilnetz zur Wartung erreichbar.</li></ol>
<div class="bsp"><b>Beispiel:</b> Der Router hat <code>2001:db8:4a:10::1/64</code>. Netzwerkgeräte bekommen Adressen ab ::1, Endgeräte ab ::100.</div>
<table class="t"><thead><tr><th>Gerät</th><th>Adresse</th></tr></thead><tbody>
<tr><td>Router</td><td>2001:db8:4a:10::1/64</td></tr>
<tr><td>Switch</td><td>2001:db8:4a:10::2/64</td></tr>
<tr><td>Access Point</td><td>2001:db8:4a:10::3/64</td></tr>
<tr><td>PC</td><td>2001:db8:4a:10::100/64</td></tr>
<tr><td>Drucker</td><td>2001:db8:4a:10::101/64</td></tr></tbody></table>
<div class="formel">Gateway für alle außer dem Router: 2001:db8:4a:10::1</div>
<p>IPv6-Blöcke sind hexadezimal: Nach ::109 kommt ::10a, nicht ::110.</p>
<div class="fehler"><b>Typische Fehler:</b> das Präfix verändern, eine Adresse doppelt vergeben, beim Switch das Gateway vergessen oder als Gateway den Switch eintragen.</div>`,
          check: {
            type: 'mc',
            q: 'Der Router hat 2001:db8:7:3::1/64. Ein Switch im selben Netz soll aus anderen Teilnetzen gewartet werden. Welches Gateway bekommt er?',
            options: ['2001:db8:7:3::1', '2001:db8:7:3::2', '2001:db8:7:4::1', 'Keines, ein Switch braucht nie eines'],
            answer: 0,
            explain:
              'Gateway ist die Router-Adresse im eigenen Netz. Ohne Gateway kann der Switch nicht in andere Teilnetze antworten.',
          },
        },
        {
          h: 'Fernzugriff und KI-Software einrichten',
          body: `<ul><li><b>Remote-Desktop (RDP):</b> grafischer Zugriff auf einen Windows-Rechner, Standardport <b>3389</b>. Nie direkt ins Internet freigeben, sondern nur über <b>VPN</b> oder ein Gateway, mit starken Passwörtern und Mehr-Faktor-Anmeldung.</li>
<li><b>SSH:</b> verschlüsselter Konsolenzugriff, vor allem auf Linux-Systeme, Standardport <b>22</b>. Besser mit Schlüsselpaar als mit Passwort.</li>
<li><b>Fernwartungssoftware:</b> Der Kunde startet ein Programm und gibt die Sitzung frei. Die Sitzung sollte protokolliert werden, und der Kunde muss zustimmen.</li></ul>
<p><b>KI-Software</b> (z. B. Assistenten in Office-Programmen oder Chatbots) richtet man wie andere Software ein, prüft aber zusätzlich:</p>
<ul><li>Wo werden die Daten verarbeitet? Gibt es einen Vertrag zur Auftragsverarbeitung (DSGVO)?</li>
<li>Welche Daten dürfen eingegeben werden? Keine vertraulichen oder personenbezogenen Daten ohne Freigabe.</li>
<li>Wer darf sie nutzen (Berechtigungen, Lizenzen)? Werden die Nutzer geschult?</li></ul>
<div class="bsp"><b>Remote-Desktop einrichten, Schritt für Schritt:</b><br>1. Auf dem Ziel-PC Remotedesktop einschalten (gibt es bei Windows Pro, nicht bei Home).<br>2. Festlegen, welche Benutzer sich verbinden dürfen.<br>3. In der Firewall nur Zugriffe aus dem VPN-Netz erlauben.<br>4. VPN-Verbindung aufbauen, dann mit dem Gerätenamen oder der IP-Adresse verbinden.<br>5. Testen, abmelden und dokumentieren.</div>`,
          check: {
            type: 'mc',
            q: 'Wie sollte ein Remote-Desktop-Zugriff auf einen Firmen-PC von außen abgesichert werden?',
            options: [
              'Port 3389 direkt im Router für alle freigeben',
              'Nur über eine VPN-Verbindung mit starker Anmeldung erreichbar machen',
              'Ein einfaches Passwort für alle Mitarbeitenden',
              'Die Windows-Firewall abschalten',
            ],
            answer: 1,
            explain:
              'Offene RDP-Ports werden ständig angegriffen. Über VPN ist der Dienst nur für berechtigte Nutzer erreichbar, Mehr-Faktor-Anmeldung erhöht die Sicherheit.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 3
    {
      id: 'l3',
      tk: 2,
      title: 'Hardware bedarfsgerecht auswählen und Barrierefreiheit',
      min: 34,
      goal: 'Du kannst Geräteklassen und Arbeitsplatzsysteme dem Bedarf zuordnen, deine Wahl begründen und Hilfsmittel für barrierefreie Arbeitsplätze nennen.',
      sum: [
        'Geräteklassen: Desktop, Notebook, All-in-One, Thin Client, Tablet, Smartphone. Jede hat Stärken für einen bestimmten Einsatz.',
        'Thin Client: wenig eigene Leistung, die Anwendungen laufen zentral auf dem Server. Leicht zu verwalten.',
        'LAN: stabil und schnell. WLAN: mobil und flexibel, aber geteilt und störanfälliger.',
        'Barrierefreiheit: Hilfsmittel wie großer Monitor, Großschrift-Tastatur, Braillezeile, Screenreader, Headset, Spracheingabe.',
        'Eine Begründung nennt immer das Kriterium und den Bezug zum Bedarf des Nutzers.',
      ],
      feyn: {
        q: 'Ein Außendienstmitarbeiter und eine Buchhalterin brauchen neue Geräte. Erkläre, was du wem empfiehlst und warum.',
        a: 'Der Außendienstmitarbeiter ist viel unterwegs. Er braucht ein leichtes Notebook mit langer Akkulaufzeit, LTE oder 5G und VPN, dazu ein Smartphone. Die Buchhalterin arbeitet fest am Schreibtisch mit großen Tabellen. Für sie passt ein Desktop-PC oder Thin Client mit zwei großen Monitoren am LAN, weil das stabil ist und viel Platz für Tabellen bietet.',
      },
      sections: [
        {
          h: 'Geräteklassen',
          body: `<table class="t"><thead><tr><th>Geräteklasse</th><th>Stärken</th><th>Schwächen</th><th>typischer Einsatz</th></tr></thead><tbody>
<tr><td>Desktop-PC</td><td>viel Leistung fürs Geld, gut aufrüstbar, mehrere Monitore</td><td>nicht mobil, braucht Platz</td><td>fester Büroarbeitsplatz, CAD, Entwicklung</td></tr>
<tr><td>Notebook</td><td>mobil, Akku, alles in einem Gerät</td><td>teurer bei gleicher Leistung, kaum aufrüstbar, Diebstahlrisiko</td><td>Außendienst, Homeoffice, wechselnde Orte</td></tr>
<tr><td>All-in-One</td><td>PC im Monitor, wenig Kabel, platzsparend</td><td>schlecht aufrüstbar, bei Defekt fällt alles aus</td><td>Empfang, Arztpraxis</td></tr>
<tr><td>Thin Client</td><td>günstig, stromsparend, zentral verwaltet, keine lokalen Daten</td><td>ohne Server oder Netz unbenutzbar</td><td>viele gleiche Arbeitsplätze, Callcenter, Terminalserver/VDI</td></tr>
<tr><td>Tablet</td><td>leicht, Touch, lange Akkulaufzeit</td><td>wenig Leistung, unbequem für viel Text</td><td>Lager, Pflege, Präsentationen beim Kunden</td></tr>
<tr><td>Smartphone</td><td>immer dabei, Telefon, mobile Daten</td><td>kleiner Bildschirm</td><td>Erreichbarkeit, Zwei-Faktor-Anmeldung, Apps</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Begründe eine Empfehlung immer mit dem Bedarf: „Notebook, <i>weil</i> der Mitarbeiter an drei Standorten arbeitet.“</div>
<div class="bsp"><b>So sieht eine volle Antwort in der Prüfung aus:</b> „Ich empfehle für Herrn K. ein <b>Notebook mit 14 Zoll</b>, weil er drei Tage pro Woche bei Kunden ist (Bedarf). Es wiegt nur 1,3 kg und hält ohne Steckdose einen Arbeitstag durch (Kriterium). Im Büro schließt er es an eine Dockingstation mit großem Monitor an.“ Empfehlung + Bedarf + Kriterium = volle Punkte.</div>
<p>Eine <b>Workstation</b> ist ein besonders leistungsstarker PC, zum Beispiel für CAD, Videoschnitt oder das Training von KI-Modellen.</p>`,
          check: {
            type: 'mc',
            q: 'Ein Callcenter mit 40 gleichen Arbeitsplätzen will Geräte, die zentral verwaltet werden und keine Daten lokal speichern. Was empfiehlst du?',
            options: [
              'Gaming-PCs',
              'Thin Clients mit Terminalserver',
              'Tablets',
              'Workstations mit großer Grafikkarte',
            ],
            answer: 1,
            explain:
              'Thin Clients sind günstig, stromsparend und zentral verwaltet. Die Anwendungen und Daten liegen auf dem Server.',
          },
        },
        {
          h: 'Mobil oder stationär, LAN oder WLAN',
          body: `<p><b>Stationäre Systeme</b> (PC, Terminal) bleiben an einem Platz. <b>Mobile Systeme</b> (Notebook, Tablet, Smartphone) werden an verschiedenen Orten genutzt. Ein <b>Terminal</b> ist ein Ein- und Ausgabegerät, dessen Programme zentral laufen, zum Beispiel ein Kassenterminal oder ein Thin Client.</p>
<table class="t"><thead><tr><th></th><th>LAN (Kabel)</th><th>WLAN (Funk)</th></tr></thead><tbody>
<tr><td>Geschwindigkeit</td><td>hoch und gleichbleibend, z. B. 1 Gbit/s je Anschluss</td><td>teilen sich alle Geräte am Access Point, schwankt</td></tr>
<tr><td>Stabilität</td><td>sehr stabil</td><td>abhängig von Wänden, Abstand, Störungen</td></tr>
<tr><td>Sicherheit</td><td>physischer Zugang nötig</td><td>Funk reicht über Wände, gute Verschlüsselung nötig (WPA2 oder WPA3)</td></tr>
<tr><td>Flexibilität</td><td>Kabel nötig</td><td>mobil, keine Kabel</td></tr></tbody></table>
<div class="tipp"><b>Prüfungstipp:</b> Für feste Arbeitsplätze und Server gilt LAN als erste Wahl. WLAN ergänzt für mobile Geräte und Besprechungsräume.</div>
<p><b>Mobile Geräte brauchen mehr Schutz,</b> weil sie leicht verloren gehen: Datenträger verschlüsseln, Bildschirmsperre, VPN unterwegs, Blickschutzfolie und Fernlöschung über eine zentrale Geräteverwaltung (Mobile Device Management, MDM).</p>`,
          check: {
            type: 'multi',
            q: 'Welche Gründe sprechen bei einem festen Büroarbeitsplatz für LAN statt WLAN? (mehrere richtig)',
            options: [
              'stabile, gleichbleibende Geschwindigkeit',
              'keine Kabel nötig',
              'weniger anfällig für Funkstörungen',
              'man kann damit durch das ganze Haus laufen',
            ],
            answer: [0, 2],
            explain: 'LAN ist stabiler und schneller. Keine Kabel und Mobilität sind Vorteile von WLAN.',
          },
        },
        {
          h: 'Barrierefreiheit: Hardware für alle',
          body: `<p>Menschen mit Behinderung müssen am Arbeitsplatz genauso arbeiten können wie alle anderen. Der Arbeitgeber muss den Arbeitsplatz passend einrichten. Hilfsmittel nach Bedarf:</p>
<table class="t"><thead><tr><th>Einschränkung</th><th>Hilfsmittel</th></tr></thead><tbody>
<tr><td>Sehbehinderung</td><td>großer Monitor, Vergrößerungssoftware, Großschrift-Tastatur mit kontrastreicher Beschriftung</td></tr>
<tr><td>Blindheit</td><td>Screenreader (Bildschirmleseprogramm), Braillezeile (Ausgabe in Blindenschrift), Lautsprecher oder Headset</td></tr>
<tr><td>Hörbehinderung</td><td>Headset mit Verstärkung, Untertitel, Chat statt Telefon</td></tr>
<tr><td>motorische Einschränkung</td><td>ergonomische oder Einhand-Tastatur, Trackball, Spracheingabe mit Mikrofon, höhenverstellbarer Tisch</td></tr></tbody></table>
<p>Auch die Software muss mitspielen: Tastaturbedienung, Skalierung, hoher Kontrast und Unterstützung für Screenreader (Lektion 13).</p>`,
          check: {
            type: 'match',
            q: 'Ordne das passende Hilfsmittel zu.',
            pairs: [
              ['blinder Mitarbeiter liest Text', 'Braillezeile'],
              ['Mitarbeiterin mit Sehschwäche', 'großer Monitor und Vergrößerung'],
              ['Mitarbeiter kann die Hände kaum nutzen', 'Spracheingabe mit Mikrofon'],
            ],
            explain:
              'Die Braillezeile gibt Text in Blindenschrift aus. Vergrößerung hilft bei Sehschwäche, Spracheingabe bei motorischen Einschränkungen.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 4
    {
      id: 'l4',
      tk: 3,
      title: 'Software bedarfsgerecht auswählen',
      min: 40,
      goal: 'Du kannst Software nach Art, Herkunft und Lizenz einordnen, Betriebssysteme mit Dateiverwaltung und Freigaben bewerten und eine Auswahl mit Kriterien begründen.',
      sum: [
        'Anwendungssoftware löst eine Fachaufgabe (Office, ERP, Grafik). Systemsoftware betreibt den Rechner (Betriebssystem, Treiber).',
        'Betriebssystem: verwaltet Hardware, Prozesse, Speicher, Dateien, Benutzer und Rechte.',
        'Freigabe im Netz: Es gilt die strengere Berechtigung aus Freigabe- und NTFS-Rechten.',
        'IDE = Editor, Compiler/Interpreter, Debugger und Versionsverwaltung in einem Programm.',
        'Standardsoftware: fertig, günstig, sofort verfügbar. Individualsoftware: maßgeschneidert, teuer, dauert.',
        'Open Source: Quelltext offen, darf angepasst werden. Proprietär: Quelltext geheim, Nutzung nach Lizenz des Herstellers.',
        'Kriterien: Funktionsumfang, Kosten, Anpassbarkeit, Wartbarkeit, Schnittstellen, Support, Datenschutz, Ergonomie.',
      ],
      feyn: {
        q: 'Ein kleiner Handwerksbetrieb will eine eigene Software für Rechnungen programmieren lassen. Was rätst du ihm?',
        a: 'Für Rechnungen gibt es fertige Standardsoftware. Sie ist sofort einsatzbereit, viel günstiger, wird vom Hersteller gepflegt und an neue Gesetze angepasst, z. B. an die E-Rechnung. Eigene Software lohnt sich nur, wenn der Betrieb besondere Abläufe hat, die keine Standardsoftware abbildet. Ich würde zwei oder drei Standardprodukte mit einer Nutzwertanalyse vergleichen.',
      },
      sections: [
        {
          h: 'Arten von Software',
          body: `<table class="t"><thead><tr><th>Art</th><th>Aufgabe</th><th>Beispiele</th></tr></thead><tbody>
<tr><td><b>Systemsoftware</b></td><td>betreibt den Rechner</td><td>Betriebssystem, Treiber, Firmware</td></tr>
<tr><td><b>Anwendungssoftware</b></td><td>löst eine Aufgabe der Nutzer</td><td>Textverarbeitung, Tabellenkalkulation, Browser, ERP, Grafikprogramm</td></tr>
<tr><td><b>Entwicklungssoftware</b></td><td>Programme erstellen</td><td>IDE, Compiler, Debugger</td></tr>
<tr><td><b>KI-Software</b></td><td>Texte, Bilder oder Code erzeugen, Daten auswerten</td><td>KI-Assistenten, Übersetzer, Code-Vervollständigung</td></tr></tbody></table>
<p>Bei <b>KI-Software</b> prüfst du zusätzlich: Wo werden die Eingaben verarbeitet (Serverstandort, DSGVO), werden sie zum Training genutzt, sind die Ergebnisse zuverlässig? KI-Ergebnisse müssen immer von einem Menschen geprüft werden.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Software ihrer Art zu.',
            pairs: [
              ['Druckertreiber', 'Systemsoftware'],
              ['Tabellenkalkulation', 'Anwendungssoftware'],
              ['Debugger', 'Entwicklungssoftware'],
            ],
            explain:
              'Treiber gehören zum Betrieb des Rechners. Eine Tabellenkalkulation löst eine Nutzeraufgabe. Ein Debugger hilft beim Programmieren.',
          },
        },
        {
          h: 'Betriebssysteme: Zweck, Dateiverwaltung, Freigaben',
          body: `<p>Das <b>Betriebssystem</b> verbindet Hardware und Anwendungen. Seine Aufgaben:</p>
<ul><li>Hardware über Treiber ansprechen</li>
<li>Prozesse und Arbeitsspeicher verwalten (mehrere Programme gleichzeitig)</li>
<li>Dateien in einem Dateisystem verwalten</li>
<li>Benutzer, Anmeldung und Rechte verwalten</li>
<li>eine Oberfläche bereitstellen (grafisch oder Kommandozeile)</li></ul>
<table class="t"><thead><tr><th>Einsatzzweck</th><th>typische Betriebssysteme</th></tr></thead><tbody>
<tr><td>Arbeitsplatz</td><td>Windows 11, macOS, Linux (z. B. Ubuntu)</td></tr>
<tr><td>Server</td><td>Windows Server, Linux (z. B. Debian, Red Hat)</td></tr>
<tr><td>mobil</td><td>Android, iOS / iPadOS</td></tr>
<tr><td>eingebettete Geräte</td><td>Embedded Linux, Echtzeitbetriebssysteme</td></tr></tbody></table>
<p><b>Dateiverwaltung (Filemanagement):</b> Dateien liegen in einer Ordnerstruktur. Unter Windows beginnt jeder Pfad mit einem Laufwerksbuchstaben (<code>C:\\Daten\\bericht.docx</code>), unter Linux gibt es einen einzigen Baum ab der Wurzel <code>/</code> (<code>/home/anna/bericht.docx</code>).</p>
<p><b>Freigaben managen:</b> Ein Ordner kann im Netzwerk <b>freigegeben</b> werden (Windows: SMB-Freigabe, Pfad <code>\\\\server\\projekte</code>). Unter Windows gibt es zwei Ebenen von Rechten:</p>
<ul><li><b>Freigabeberechtigungen</b> gelten nur beim Zugriff über das Netzwerk (Lesen, Ändern, Vollzugriff).</li>
<li><b>NTFS-Berechtigungen</b> gelten immer, auch lokal (z. B. Lesen, Schreiben, Ändern, Vollzugriff).</li></ul>
<div class="merke"><b>Merke:</b> Greift jemand über das Netz zu, gilt die <b>strengere</b> der beiden Berechtigungen. Vergib Rechte an <b>Gruppen</b>, nicht an einzelne Personen, und nur so viel wie nötig (Prinzip der minimalen Rechte).</div>
<div class="bsp"><b>Freigabe Schritt für Schritt:</b> Das Team „Vertrieb“ soll Preislisten lesen, Frau M. soll sie pflegen.<br>
1. Gruppen anlegen: „Preise-Lesen“ und „Preise-Ändern“.<br>
2. Mitglieder eintragen: Vertrieb in „Preise-Lesen“, Frau M. in „Preise-Ändern“.<br>
3. Ordner freigeben, NTFS-Rechte an die beiden Gruppen vergeben.<br>
4. Mit je einem Konto testen, ob Lesen und Ändern stimmen.<br>
Kommt später jemand Neues, trägst du ihn nur in die Gruppe ein.</div>
<p>Ein <b>Verweigern</b> geht vor einem Zulassen auf derselben Ebene. Darum setzt man es nur selten ein.</p>`,
          check: {
            type: 'mc',
            q: 'Freigabeberechtigung: Ändern. NTFS-Berechtigung: Lesen. Was darf ein Benutzer, der über das Netzwerk zugreift?',
            options: ['Nur lesen', 'Lesen und ändern', 'Vollzugriff', 'Gar nichts'],
            answer: 0,
            explain:
              'Über das Netz gilt die strengere Berechtigung. Lesen ist strenger als Ändern, also darf er nur lesen.',
          },
        },
        {
          h: 'IDE, Standard- und Individualsoftware',
          body: `<p>Eine <b>IDE</b> (Integrated Development Environment, integrierte Entwicklungsumgebung) bündelt alle Werkzeuge zum Programmieren in einem Programm: Editor mit Syntaxhervorhebung und Autovervollständigung, Compiler oder Interpreter, Debugger, Versionsverwaltung (z. B. Git) und Build-Werkzeuge. Beispiele: Visual Studio, IntelliJ IDEA, Eclipse. Visual Studio Code ist ein Editor, der sich mit Erweiterungen fast wie eine IDE nutzen lässt.</p>
<table class="t"><thead><tr><th></th><th>Standardsoftware</th><th>Individualsoftware</th></tr></thead><tbody>
<tr><td>Was</td><td>für viele Kunden entwickelt</td><td>für einen Kunden maßgeschneidert</td></tr>
<tr><td>Kosten</td><td>niedrig (Kosten auf viele verteilt)</td><td>hoch (ein Kunde zahlt alles)</td></tr>
<tr><td>Verfügbarkeit</td><td>sofort</td><td>erst nach der Entwicklung</td></tr>
<tr><td>Passgenauigkeit</td><td>Abläufe müssen sich oft anpassen</td><td>passt genau zu den Abläufen</td></tr>
<tr><td>Qualität, Support</td><td>erprobt, viele Nutzer, Updates vom Hersteller</td><td>Fehler erst im Einsatz sichtbar, abhängig vom Entwickler</td></tr></tbody></table>
<p>Dazwischen liegt <b>angepasste Standardsoftware</b> (Customizing), z. B. ein ERP-System, das über Einstellungen und Zusatzmodule an den Betrieb angepasst wird.</p>`,
          check: {
            type: 'multi',
            q: 'Welche Aussagen sprechen für Individualsoftware?',
            options: [
              'Sie bildet besondere Abläufe genau ab.',
              'Sie ist sofort verfügbar.',
              'Sie verschafft einen Vorteil, den Mitbewerber mit Standardsoftware nicht haben.',
              'Sie ist günstiger als Standardsoftware.',
            ],
            answer: [0, 2],
            explain:
              'Individualsoftware passt genau und kann ein Wettbewerbsvorteil sein. Sie ist aber teurer und braucht Entwicklungszeit.',
          },
        },
        {
          h: 'Open Source, proprietär und Beurteilungskriterien',
          body: `<table class="t"><thead><tr><th></th><th>Open Source</th><th>proprietäre Software</th></tr></thead><tbody>
<tr><td>Quelltext</td><td>offen, darf gelesen und verändert werden</td><td>geheim, gehört dem Hersteller</td></tr>
<tr><td>Kosten</td><td>meist keine Lizenzkosten (Support kann kosten)</td><td>Lizenzkosten</td></tr>
<tr><td>Beispiele</td><td>Linux, LibreOffice, Firefox, MySQL</td><td>Windows, Microsoft 365, Adobe Photoshop</td></tr>
<tr><td>Vorteile</td><td>anpassbar, kein Herstellerzwang, Prüfung durch viele</td><td>Support und Gewährleistung vom Hersteller, oft bekannte Bedienung</td></tr>
<tr><td>Nachteile</td><td>Support nicht immer garantiert</td><td>Abhängigkeit vom Hersteller (Lock-in)</td></tr></tbody></table>
<div class="merke"><b>Merke:</b> Open Source heißt nicht „ohne Regeln“. Jede Open-Source-Software hat eine Lizenz (Lektion 5), die du einhalten musst.</div>
<p><b>Beurteilungskriterien</b> für die Auswahl:</p>
<ul><li><b>Funktionsumfang:</b> Erfüllt sie die Anforderungen aus dem Lastenheft?</li>
<li><b>Anpassbarkeit:</b> Lässt sie sich einstellen und erweitern?</li>
<li><b>Wartbarkeit:</b> Gibt es Updates, wie lange noch? Lassen sich Fehler leicht beheben?</li>
<li><b>Schnittstellen:</b> Kann sie Daten mit anderen Programmen austauschen (Import, Export, API)?</li>
<li><b>Kosten:</b> Lizenz, Einführung, Schulung, laufende Kosten</li>
<li><b>Kompatibilität</b> mit Betriebssystem und Hardware, <b>Ergonomie</b>, <b>Barrierefreiheit</b>, <b>Datenschutz</b>, <b>Support</b></li></ul>`,
          check: {
            type: 'mc',
            q: 'Eine neue Buchhaltungssoftware soll Rechnungsdaten automatisch an das vorhandene Warenwirtschaftssystem übergeben. Welches Kriterium ist hier entscheidend?',
            options: ['Schnittstellen', 'Farbgestaltung', 'Installationsgröße', 'Herstellerland'],
            answer: 0,
            explain:
              'Für den automatischen Datenaustausch braucht man passende Schnittstellen, z. B. eine API oder ein gemeinsames Dateiformat.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 5
    {
      id: 'l5',
      tk: 4,
      title: 'Urheberrecht und Lizenzmodelle',
      min: 36,
      goal: 'Du kannst erklären, wie Software urheberrechtlich geschützt ist, und Lizenzarten wie EULA, OEM, GNU GPL und Pay-per-Use unterscheiden.',
      sum: [
        'Software ist nach dem Urheberrechtsgesetz (UrhG, §§ 69a ff.) geschützt, automatisch und ohne Anmeldung.',
        'Schutz bis 70 Jahre nach dem Tod des Urhebers.',
        'Programmiert ein Angestellter im Job, darf der Arbeitgeber die Software wirtschaftlich nutzen (§ 69b UrhG).',
        'Erlaubt ohne Zustimmung: bestimmungsgemäße Nutzung und eine Sicherungskopie.',
        'EULA: Lizenzvertrag mit dem Endnutzer. OEM: nur zusammen mit neuer Hardware.',
        'GNU GPL: frei nutzen, ändern, weitergeben, aber Änderungen wieder unter GPL (Copyleft).',
        'Pay-per-Use: bezahlt wird nach tatsächlicher Nutzung. Abo: fester Betrag pro Zeitraum.',
      ],
      feyn: {
        q: 'Ein Kollege sagt: „Die Software steht im Internet, also darf ich sie in unserer Firma benutzen.“ Was antwortest du?',
        a: 'Nein. Software ist automatisch urheberrechtlich geschützt, auch wenn man sie frei herunterladen kann. Ob wir sie nutzen dürfen, steht in der Lizenz. Manche Programme sind nur privat kostenlos und kosten in Firmen Geld, andere verlangen, dass Änderungen veröffentlicht werden. Ich prüfe also zuerst die Lizenzbedingungen.',
      },
      sections: [
        {
          h: 'Grundlagen des Urheberrechts',
          body: `<p>Wer ein Werk schafft, ist sein <b>Urheber</b>. Computerprogramme sind nach dem <b>Urheberrechtsgesetz</b> (UrhG, §§ 69a bis 69g) als Werke geschützt, genau wie Texte, Musik oder Bilder.</p>
<ul><li>Der Schutz entsteht <b>automatisch</b> mit dem Programmieren. Es gibt keine Anmeldung und kein ©-Zeichen ist nötig.</li>
<li>Geschützt sind Quellcode und Maschinencode, auch Entwurfsmaterial. <b>Ideen und Algorithmen</b> selbst sind nicht geschützt, nur ihre konkrete Umsetzung.</li>
<li>Der Schutz endet <b>70 Jahre nach dem Tod</b> des Urhebers.</li>
<li>Nur der Rechteinhaber darf das Programm vervielfältigen, ändern und verbreiten. Andere brauchen dafür eine <b>Lizenz</b> (Nutzungsrecht).</li></ul>
<p><b>Programme von Angestellten (§ 69b UrhG):</b> Schreibt ein Arbeitnehmer ein Programm im Rahmen seiner Arbeit, darf der <b>Arbeitgeber</b> alle wirtschaftlichen Rechte daran ausüben. Der Angestellte bleibt Urheber, kann es aber nicht selbst verkaufen.</p>
<p><b>Ohne Zustimmung erlaubt</b> sind für berechtigte Nutzer: das Programm bestimmungsgemäß benutzen, Fehler beheben, eine <b>Sicherungskopie</b> anfertigen, wenn sie für die Nutzung nötig ist.</p>
<div class="fehler"><b>Typischer Fehler:</b> „Kostenlos herunterladbar“ heißt nicht „frei nutzbar“. Raubkopien und Lizenzverstöße führen zu Unterlassung, Schadensersatz und können strafbar sein.</div>`,
          check: {
            type: 'mc',
            q: 'Eine Auszubildende programmiert während der Arbeitszeit ein Tool für ihren Betrieb. Wer darf es verkaufen?',
            options: [
              'Nur die Auszubildende, weil sie die Urheberin ist',
              'Der Arbeitgeber, weil er die wirtschaftlichen Nutzungsrechte hat',
              'Jeder, weil es keine Anmeldung gibt',
              'Niemand, weil Software nicht geschützt ist',
            ],
            answer: 1,
            explain:
              'Nach § 69b UrhG stehen dem Arbeitgeber die wirtschaftlichen Rechte an Programmen zu, die im Arbeitsverhältnis entstehen.',
          },
        },
        {
          h: 'Lizenzarten: EULA, OEM, GNU und weitere',
          body: `<table class="t"><thead><tr><th>Lizenz</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td><b>EULA</b> (End User License Agreement)</td><td>Lizenzvertrag zwischen Hersteller und Endnutzer. Regelt, wie die Software genutzt werden darf (z. B. Anzahl Geräte, keine Weitergabe). Wird bei der Installation bestätigt.</td></tr>
<tr><td><b>OEM-Lizenz</b> (Original Equipment Manufacturer)</td><td>wird zusammen mit neuer Hardware verkauft, z. B. Windows auf einem neuen Notebook. Günstig, aber an das Gerät gebunden, Support über den Gerätehersteller.</td></tr>
<tr><td><b>Retail / Box</b></td><td>einzeln gekaufte Vollversion, darf auf ein anderes Gerät übertragen werden</td></tr>
<tr><td><b>Volumenlizenz</b></td><td>viele Lizenzen für ein Unternehmen zu Mengenpreisen, zentral verwaltet</td></tr>
<tr><td><b>GNU GPL</b> (General Public License)</td><td>Open-Source-Lizenz: nutzen, untersuchen, ändern, weitergeben erlaubt. <b>Copyleft:</b> Wer veränderte Versionen weitergibt, muss sie ebenfalls unter der GPL mit Quelltext weitergeben.</td></tr>
<tr><td><b>MIT, Apache, BSD</b></td><td>freizügige Open-Source-Lizenzen: Nutzung auch in proprietärer Software erlaubt, Lizenzhinweis muss erhalten bleiben</td></tr>
<tr><td><b>Freeware</b></td><td>kostenlos nutzbar, aber nicht Open Source, oft nur privat</td></tr>
<tr><td><b>Shareware</b></td><td>kostenlos testen, danach kaufen</td></tr></tbody></table>
<p>Wichtig für den Betrieb ist außerdem, <b>wie</b> lizenziert wird: pro Gerät, pro Benutzer, pro gleichzeitigem Benutzer (Concurrent) oder pro Prozessorkern bei Servern.</p>
<div class="tipp"><b>Genauer hingesehen:</b> Nach den Bedingungen des Herstellers gehört eine OEM-Lizenz zum Gerät. In der EU darf man gebrauchte Kauflizenzen aber unter bestimmten Bedingungen weiterverkaufen, zum Beispiel wenn der erste Käufer seine Kopie unbrauchbar macht. Für die AP1 merkst du dir: OEM = mit Hardware verkauft und an sie gebunden.</div>
<div class="bsp"><b>Beispiel Lizenzzählung:</b> 60 Mitarbeitende arbeiten in drei Schichten zu je 20 Personen an 20 PCs. Pro Benutzer: 60 Lizenzen. Pro Gerät: 20 Lizenzen. Pro gleichzeitigem Benutzer: 20 Lizenzen. Hier ist die Lizenz pro Gerät oder gleichzeitigem Benutzer günstiger, wenn alle gleich viel kosten.</div>
<p><b>Unterlizenzierung</b> heißt: Es sind mehr Installationen als Lizenzen da. Das ist ein Verstoß und kann teuer werden. <b>Überlizenzierung</b> heißt: Man bezahlt Lizenzen, die niemand nutzt. Ein <b>Lizenzmanagement</b> vergleicht beides regelmäßig.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Lizenz der Beschreibung zu.',
            pairs: [
              ['nur zusammen mit neuer Hardware', 'OEM-Lizenz'],
              ['Änderungen müssen wieder frei weitergegeben werden', 'GNU GPL'],
              ['Vertrag, den der Endnutzer bei der Installation bestätigt', 'EULA'],
            ],
            explain:
              'OEM-Lizenzen sind an Hardware gebunden. Die GPL hat das Copyleft. Die EULA ist der Lizenzvertrag mit dem Endnutzer.',
          },
        },
        {
          h: 'Bezahlmodelle: Kauf, Abo und Pay-per-Use',
          body: `<table class="t"><thead><tr><th>Modell</th><th>Zahlung</th><th>passt, wenn …</th></tr></thead><tbody>
<tr><td><b>Kauf</b> (Dauerlizenz)</td><td>einmal, darf dauerhaft genutzt werden</td><td>die Software lange unverändert genutzt wird</td></tr>
<tr><td><b>Abonnement</b> (Subskription)</td><td>fester Betrag pro Monat oder Jahr, inklusive Updates</td><td>immer die aktuelle Version gebraucht wird, Kosten planbar sein sollen</td></tr>
<tr><td><b>Pay-per-Use</b></td><td>nach tatsächlicher Nutzung, z. B. pro Stunde, pro Seite, pro Speicher-GB</td><td>die Nutzung stark schwankt oder selten ist</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Ein Cloud-Server kostet 0,12 € pro Stunde. Wird er im Monat 150 Stunden genutzt, kostet er 150 × 0,12 € = 18 €. Läuft er rund um die Uhr (720 Stunden), kostet er 86,40 €. Ein Festpreis-Server für 40 € im Monat lohnt sich erst ab 40 ÷ 0,12 ≈ 334 Stunden.</div>`,
          check: {
            type: 'num',
            q: 'Eine Software kostet im Pay-per-Use 0,50 € pro Stunde, ein Abo kostet 60 € im Monat. Ab wie vielen Nutzungsstunden im Monat ist das Abo günstiger?',
            answer: 120,
            tol: 0,
            unit: 'Stunden',
            explain:
              '60 € ÷ 0,50 € pro Stunde = 120 Stunden. Ab mehr als 120 Stunden ist das Abo günstiger, bei genau 120 Stunden kosten beide gleich viel.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 6
    {
      id: 'l6',
      tk: 5,
      title: 'Installieren, anpassen und die Kommandozeile',
      min: 45,
      goal: 'Du kannst Hardware und Betriebssystem fachgerecht installieren und konfigurieren, Software anpassen und Dateien mit Konsolenbefehlen unter Windows und Linux bearbeiten.',
      sum: [
        'Hardware einbauen: Strom aus, ESD-Schutz, Kompatibilität prüfen, danach Treiber und Funktionstest.',
        'Befehlssyntax: Befehl, Parameter (Optionen), Argumente. Windows: /?, Linux: --help oder man.',
        'Windows (cmd): dir, mkdir, copy, del. Linux: ls, mkdir, cp, rm.',
        'chmod setzt Rechte unter Linux: r = 4, w = 2, x = 1, Reihenfolge Besitzer, Gruppe, andere.',
        'alias legt eine Abkürzung für einen längeren Befehl an.',
      ],
      feyn: {
        q: 'Erkläre, was chmod 750 skript.sh bewirkt.',
        a: 'Die drei Ziffern stehen für Besitzer, Gruppe und alle anderen. 7 = 4 + 2 + 1, also darf der Besitzer lesen, schreiben und ausführen. 5 = 4 + 1, die Gruppe darf lesen und ausführen. 0 bedeutet, alle anderen dürfen gar nichts.',
      },
      sections: [
        {
          h: 'Hardware und Betriebssystem installieren und konfigurieren',
          body: `<p><b>Hardware einbauen</b> (z. B. RAM, SSD, Grafikkarte):</p>
<ol><li>Kompatibilität prüfen: Sockel, Steckplatz, Formfaktor, Leistung des Netzteils.</li>
<li>Gerät herunterfahren, <b>Netzstecker ziehen</b>, gegen <b>elektrostatische Entladung</b> (ESD) sichern: Armband oder Erdung am Gehäuse.</li>
<li>Komponente einbauen, Kabel anschließen.</li>
<li>Im UEFI prüfen, ob die Hardware erkannt wird.</li>
<li><b>Treiber</b> installieren (vom Hersteller), Funktion testen, dokumentieren.</li></ol>
<p><b>Betriebssystem konfigurieren</b> nach der Installation: Gerätename, Zeitzone, Benutzerkonten mit sicheren Passwörtern, Updates, Virenschutz und Firewall, Energieoptionen, Netzwerk und Domänenbeitritt, Datensicherung.</p>
<p><b>Software anpassen</b> (Customizing): Standardeinstellungen an die Bedürfnisse des Kunden anpassen, z. B. Vorlagen mit Firmenlogo, Standardspeicherort, Menüs, Makros, Benutzerrechte und Sprache. Anpassungen dokumentieren, damit sie bei einer Neuinstallation wiederhergestellt werden können.</p>`,
          check: {
            type: 'order',
            q: 'Ein Kunde bekommt zusätzlichen Arbeitsspeicher. Bringe die Schritte in die richtige Reihenfolge.',
            items: [
              'Passenden RAM-Typ und freie Steckplätze prüfen',
              'Rechner ausschalten und Netzstecker ziehen',
              'Gegen elektrostatische Entladung erden',
              'Module einsetzen',
              'Im UEFI und Betriebssystem die Speichergröße prüfen',
            ],
            explain: 'Erst prüfen, dann stromlos machen und erden, dann einbauen und zum Schluss testen.',
          },
        },
        {
          h: 'Die Kommandozeile: Syntax und Parameter',
          body: `<p>In der <b>Kommandozeile</b> (Konsole, Terminal) gibt man Befehle als Text ein. Unter Windows nutzt man die Eingabeaufforderung (cmd) oder die PowerShell, unter Linux eine Shell wie bash.</p>
<p>Jeder Befehl hat eine <b>Syntax</b> (Schreibregel):</p>
<pre>Befehl  Parameter  Argument
ls      -l         /home/anna
dir     /s         C:\\Daten</pre>
<ul><li><b>Befehl:</b> was getan werden soll</li>
<li><b>Parameter</b> (Optionen, Schalter): wie es getan werden soll. Unter Linux mit <code>-</code> oder <code>--</code>, unter Windows cmd meist mit <code>/</code>.</li>
<li><b>Argument:</b> womit, z. B. eine Datei oder ein Ordner</li></ul>
<p><b>Hilfe:</b> Windows <code>befehl /?</code>, Linux <code>befehl --help</code> oder <code>man befehl</code>. Linux unterscheidet Groß- und Kleinschreibung, Windows nicht.</p>
<p><b>Pfade:</b> Ein <b>absoluter</b> Pfad beginnt ganz oben (<code>/home/anna/bilder</code>, <code>C:\\Daten</code>). Ein <b>relativer</b> Pfad beginnt im aktuellen Ordner (<code>bilder</code>). <code>.</code> ist der aktuelle Ordner, <code>..</code> der Ordner darüber.</p>
<p><b>Platzhalter:</b> <code>*</code> steht für beliebig viele Zeichen. <code>del *.tmp</code> löscht also alle Dateien mit der Endung .tmp im aktuellen Ordner.</p>
<p><b>Administratorrechte:</b> Linux: <code>sudo</code> vor den Befehl setzen. Windows: die Eingabeaufforderung „Als Administrator ausführen“.</p>`,
          check: {
            type: 'mc',
            q: 'Was ist im Befehl ls -a /etc der Parameter?',
            options: ['ls', '-a', '/etc', 'Der ganze Befehl'],
            answer: 1,
            explain:
              'ls ist der Befehl, -a der Parameter (zeigt auch versteckte Dateien) und /etc das Argument (der Ordner).',
          },
        },
        {
          h: 'Konsolenbefehle für Dateien',
          body: `<table class="t"><thead><tr><th>Aufgabe</th><th>Windows (cmd)</th><th>Linux</th></tr></thead><tbody>
<tr><td>Inhalt eines Ordners anzeigen</td><td><code>dir</code></td><td><code>ls</code> (<code>ls -l</code> ausführlich, <code>ls -a</code> mit versteckten)</td></tr>
<tr><td>Ordner wechseln</td><td><code>cd</code></td><td><code>cd</code></td></tr>
<tr><td>Ordner anlegen</td><td><code>mkdir</code></td><td><code>mkdir</code></td></tr>
<tr><td>Datei kopieren</td><td><code>copy</code></td><td><code>cp</code></td></tr>
<tr><td>Datei verschieben oder umbenennen</td><td><code>move</code>, <code>ren</code></td><td><code>mv</code></td></tr>
<tr><td>Datei löschen</td><td><code>del</code></td><td><code>rm</code> (Ordner: <code>rm -r</code>)</td></tr>
<tr><td>Rechte ändern</td><td>(<code>icacls</code>)</td><td><code>chmod</code></td></tr>
<tr><td>Abkürzung für einen Befehl</td><td>(<code>doskey</code>)</td><td><code>alias</code></td></tr></tbody></table>
<p><b>chmod</b> setzt unter Linux die Rechte für drei Gruppen: <b>Besitzer</b> (u), <b>Gruppe</b> (g), <b>andere</b> (o). Jede Ziffer ist die Summe aus <b>r = 4</b> (lesen), <b>w = 2</b> (schreiben), <b>x = 1</b> (ausführen).</p>
<table class="t"><thead><tr><th>Ziffer</th><th>Rechte</th></tr></thead><tbody>
<tr><td>7</td><td>rwx (4 + 2 + 1)</td></tr><tr><td>6</td><td>rw- (4 + 2)</td></tr><tr><td>5</td><td>r-x (4 + 1)</td></tr><tr><td>4</td><td>r-- (4)</td></tr><tr><td>0</td><td>--- (keine)</td></tr></tbody></table>
<div class="bsp"><code>chmod 640 bericht.txt</code>: Besitzer lesen und schreiben, Gruppe lesen, andere nichts.<br><code>alias ll='ls -l'</code>: Danach zeigt <code>ll</code> die ausführliche Liste.</div>
<div class="fehler"><b>Vorsicht:</b> <code>rm</code> und <code>del</code> löschen ohne Papierkorb. Erst prüfen, in welchem Ordner du bist.</div>
<div class="bsp"><b>Eine Aufgabe, zwei Systeme:</b> Einen Ordner „sicherung“ anlegen, bericht.txt hineinkopieren, das Original löschen, prüfen.
<pre>Windows (cmd)                      Linux
mkdir sicherung                    mkdir sicherung
copy bericht.txt sicherung         cp bericht.txt sicherung
del bericht.txt                    rm bericht.txt
dir sicherung                      ls sicherung</pre></div>
<div class="bsp"><b>Die Ausgabe von ls -l lesen:</b>
<pre>-rwxr-x--- 1 anna technik 420 bericht.sh</pre>
Das erste Zeichen: <code>-</code> ist eine Datei, <code>d</code> ein Ordner. Danach kommen dreimal drei Zeichen: Besitzer <code>rwx</code> = 7, Gruppe <code>r-x</code> = 5, andere <code>---</code> = 0. Das entspricht <code>chmod 750</code>. Besitzerin ist anna, die Gruppe ist technik.</div>
<p>chmod geht auch mit Buchstaben: <code>chmod u+x skript.sh</code> gibt dem Besitzer (u) das Recht zum Ausführen (x) dazu.</p>`,
          check: {
            type: 'num',
            q: 'Welche Zahl gibst du bei chmod an, damit der Besitzer lesen, schreiben und ausführen darf, die Gruppe lesen und ausführen und alle anderen nur lesen?',
            answer: 754,
            tol: 0,
            explain: 'Besitzer 4 + 2 + 1 = 7, Gruppe 4 + 1 = 5, andere 4. Ergebnis: 754.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 7
    {
      id: 'l7',
      tk: 5,
      title: 'Netzwerkverbindungen konfigurieren, testen und Fehler finden',
      min: 52,
      goal: 'Du kannst Netzwerkverbindungen mit DHCP, WLAN und VPN einrichten, sie mit Konsolenbefehlen testen, Fehler systematisch eingrenzen und alles dokumentieren.',
      sum: [
        'DHCP vergibt IP-Adresse, Maske, Gateway und DNS automatisch. Ablauf DORA: Discover, Offer, Request, Acknowledge.',
        'WLAN-Personal (Pre-Shared Key): ein Passwort für alle. WLAN-Enterprise (802.1X): eigene Anmeldung pro Benutzer über RADIUS.',
        'VPN: verschlüsselter Tunnel über ein unsicheres Netz, z. B. Homeoffice ins Firmennetz.',
        'ipconfig (Windows), ip a bzw. ifconfig (Linux): eigene IP-Konfiguration anzeigen.',
        'ping: Erreichbarkeit, tracert/traceroute: Weg, nslookup: DNS, arp: MAC-Adressen im lokalen Netz.',
        'Troubleshooting von unten nach oben: Kabel, IP, Gateway, DNS, Anwendung.',
      ],
      feyn: {
        q: 'Ein Kunde kann keine Webseiten öffnen, aber ping 8.8.8.8 funktioniert. Was ist wahrscheinlich kaputt?',
        a: 'Wenn ping auf eine IP-Adresse im Internet funktioniert, sind Kabel, IP-Adresse und Gateway in Ordnung. Webseiten ruft man aber über Namen auf. Also klappt wahrscheinlich die Namensauflösung nicht. Ich prüfe mit nslookup und ipconfig /all, welcher DNS-Server eingetragen ist und ob er antwortet.',
      },
      sections: [
        {
          h: 'IP-Adressen und DHCP',
          body: `<p>Ein Gerät bekommt seine IP-Konfiguration (Lektion 2) entweder <b>statisch</b> (von Hand, für Server, Drucker, Router) oder <b>dynamisch</b> per <b>DHCP</b> (Dynamic Host Configuration Protocol, für Clients).</p>
<p>Ablauf <b>DORA</b>:</p>
<ol><li><b>Discover:</b> Der Client ruft per Broadcast: „Gibt es einen DHCP-Server?“</li>
<li><b>Offer:</b> Der Server bietet eine freie Adresse an.</li>
<li><b>Request:</b> Der Client fordert diese Adresse an.</li>
<li><b>Acknowledge:</b> Der Server bestätigt. Der Client nutzt die Adresse für die <b>Leasedauer</b>.</li></ol>
<p>Der DHCP-Server vergibt Adressen aus einem <b>Bereich</b> (Pool). Für Geräte, die immer dieselbe Adresse brauchen, legt man eine <b>Reservierung</b> anhand der MAC-Adresse an. DHCP nutzt UDP, Port 67 (Server) und 68 (Client).</p>
<p><b>Statisch oder dynamisch?</b> Server, Drucker und Router müssen immer unter derselben Adresse erreichbar sein, also statisch oder mit Reservierung. PCs und Smartphones bekommen ihre Adresse dynamisch.</p>
<div class="fehler"><b>Typischer Fehler:</b> Eine statische Adresse mitten aus dem DHCP-Bereich vergeben. Der Server gibt sie später noch einmal aus, und zwei Geräte haben dieselbe Adresse (IP-Konflikt). Lösung: Statische Adressen außerhalb des Bereichs wählen.</div>`,
          check: {
            type: 'order',
            q: 'Bringe die DHCP-Nachrichten in die richtige Reihenfolge.',
            items: ['Discover', 'Offer', 'Request', 'Acknowledge'],
            explain: 'DORA: Der Client sucht, der Server bietet an, der Client fordert an, der Server bestätigt.',
          },
        },
        {
          h: 'WLAN-Zugang und VPN',
          body: `<table class="t"><thead><tr><th></th><th>WPA2/WPA3-Personal (Pre-Shared Key)</th><th>WPA2/WPA3-Enterprise (802.1X)</th></tr></thead><tbody>
<tr><td>Anmeldung</td><td>ein gemeinsames Passwort für alle</td><td>jeder Benutzer mit eigenem Konto oder Zertifikat</td></tr>
<tr><td>Prüfung</td><td>im Access Point</td><td>über einen <b>RADIUS-Server</b>, oft mit dem Verzeichnisdienst verbunden</td></tr>
<tr><td>Wenn jemand das Unternehmen verlässt</td><td>Passwort muss überall geändert werden</td><td>nur sein Konto wird gesperrt</td></tr>
<tr><td>Einsatz</td><td>Zuhause, kleine Büros, Gäste-WLAN</td><td>Unternehmen</td></tr></tbody></table>
<p>Verschlüsselung immer mit <b>WPA3</b> oder mindestens WPA2 (AES). WEP und WPA gelten als unsicher. Gäste kommen in ein eigenes, vom Firmennetz getrenntes Gäste-WLAN.</p>
<p>Ein <b>VPN</b> (Virtual Private Network) baut einen <b>verschlüsselten Tunnel</b> durch ein unsicheres Netz wie das Internet. So arbeitet man im Homeoffice, als säße man im Firmennetz. Arten: <b>Client-to-Site</b> (ein Mitarbeiter ins Firmennetz) und <b>Site-to-Site</b> (zwei Standorte dauerhaft verbunden). Übliche Verfahren: IPsec, OpenVPN, WireGuard.</p>
<p><b>VPN für das Homeoffice einrichten:</b></p>
<ol><li>VPN-Server im Firmennetz einrichten, meist auf Router oder Firewall.</li><li>Für jede Person einen eigenen Zugang mit Zwei-Faktor-Anmeldung anlegen.</li><li>VPN-Programm auf dem Notebook installieren und das Profil einspielen.</li><li>Verbindung von außen testen: Ist das Netzlaufwerk erreichbar?</li><li>Einstellungen dokumentieren, die Person kurz einweisen.</li></ol>`,
          check: {
            type: 'mc',
            q: 'Ein Unternehmen mit 80 Mitarbeitenden will, dass sich jeder mit eigenem Konto im WLAN anmeldet. Was richtest du ein?',
            options: [
              'WPA3-Personal mit einem langen Passwort',
              'WPA3-Enterprise mit 802.1X und RADIUS-Server',
              'Ein offenes WLAN ohne Passwort',
              'WEP-Verschlüsselung',
            ],
            answer: 1,
            explain:
              'Bei Enterprise meldet sich jeder einzeln an, geprüft über RADIUS. Ein ausgeschiedener Mitarbeiter wird einfach gesperrt.',
          },
        },
        {
          h: 'Konsolenbefehle für die Netzwerk-Fehlersuche',
          body: `<table class="t"><thead><tr><th>Befehl</th><th>Wozu</th></tr></thead><tbody>
<tr><td><code>ipconfig</code> (Windows), <code>ipconfig /all</code></td><td>eigene IP-Adresse, Maske, Gateway; mit /all auch DNS, MAC und DHCP</td></tr>
<tr><td><code>ip a</code>, <code>ip r</code> (Linux, Paket <b>iproute2</b>)</td><td>Adressen und Routen anzeigen; ersetzt das ältere <code>ifconfig</code></td></tr>
<tr><td><code>ifconfig</code> (Linux, älter)</td><td>Netzwerkschnittstellen anzeigen und einstellen</td></tr>
<tr><td><code>ping</code> Ziel</td><td>Ist das Ziel erreichbar? Wie lange dauert die Antwort? (ICMP)</td></tr>
<tr><td><code>tracert</code> (Windows), <code>traceroute</code> (Linux)</td><td>über welche Router der Weg zum Ziel führt und wo er abbricht</td></tr>
<tr><td><code>nslookup</code> Name</td><td>fragt den DNS-Server nach der IP-Adresse zu einem Namen</td></tr>
<tr><td><code>arp -a</code></td><td>Zuordnung IP-Adresse zu MAC-Adresse im lokalen Netz</td></tr>
<tr><td><code>ipconfig /release</code>, <code>/renew</code></td><td>DHCP-Adresse abgeben und neu holen</td></tr></tbody></table>
<p><b>Systematisch testen,</b> von unten nach oben:</p>
<ol><li>Link: Kabel steckt, LED leuchtet, WLAN verbunden?</li>
<li><code>ipconfig</code>: gültige Adresse? 169.254.x.x heißt: kein DHCP-Server erreicht.</li>
<li><code>ping 127.0.0.1</code>: Netzwerkstack in Ordnung?</li>
<li><code>ping</code> Gateway: lokales Netz in Ordnung?</li>
<li><code>ping</code> einer IP im Internet: Router und Internetzugang in Ordnung?</li>
<li><code>nslookup</code> eines Namens: DNS in Ordnung?</li></ol>
<p><b>Dokumentieren:</b> Fehlerbild, Tests mit Ergebnis, Ursache, Lösung, Datum. So geht es beim nächsten Mal schneller (siehe Ticketsystem in FK01).</p>
<div class="bsp"><b>Eine Ausgabe lesen:</b> Ein PC kommt nicht ins Internet. <code>ipconfig</code> zeigt:
<pre>IPv4-Adresse . . . . : 192.168.20.34
Subnetzmaske . . . . : 255.255.255.0
Standardgateway  . . :</pre>
Adresse und Maske sind in Ordnung, aber das <b>Gateway fehlt</b>. Der PC findet den Weg aus dem eigenen Netz nicht. Lösung: Gateway 192.168.20.1 eintragen oder die DHCP-Einstellung prüfen, danach mit <code>ping</code> testen.</div>
<table class="t"><thead><tr><th>Testergebnis</th><th>Wahrscheinliche Ursache</th></tr></thead><tbody>
<tr><td>Adresse 169.254.x.x</td><td>DHCP-Server nicht erreichbar</td></tr>
<tr><td>ping auf das Gateway klappt nicht</td><td>Kabel, WLAN, falsche IP oder Maske</td></tr>
<tr><td>Gateway geht, IP im Internet nicht</td><td>Router oder Internetleitung</td></tr>
<tr><td>IP im Internet geht, Name nicht</td><td>DNS</td></tr>
<tr><td>Name geht, nur eine Webseite nicht</td><td>der Server der Webseite, Proxy oder Firewall</td></tr></tbody></table>
<p>Vorsicht: Manche Firewalls beantworten <code>ping</code> nicht. Keine Antwort heißt also nicht immer, dass das Ziel ausgeschaltet ist.</p>`,
          check: {
            type: 'match',
            q: 'Ordne den Befehl seiner Aufgabe zu.',
            pairs: [
              ['nslookup', 'Namensauflösung prüfen'],
              ['tracert', 'Weg über die Router anzeigen'],
              ['arp -a', 'MAC-Adressen im lokalen Netz anzeigen'],
              ['ipconfig /all', 'eigene IP-Konfiguration anzeigen'],
            ],
            explain:
              'nslookup fragt DNS, tracert zeigt die Router auf dem Weg, arp zeigt IP-zu-MAC-Zuordnungen, ipconfig die eigene Konfiguration.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 8
    {
      id: 'l8',
      tk: 6,
      title: 'Programmiersprachen: Compiler, Interpreter und Paradigmen',
      min: 34,
      goal: 'Du kannst erklären, wie aus Quellcode ein lauffähiges Programm wird, Compiler, Linker und Interpreter unterscheiden und prozedurale, objektorientierte und Skriptsprachen einordnen.',
      sum: [
        'Compiler: übersetzt den ganzen Quellcode vor dem Start in Maschinencode. Schnell beim Ausführen.',
        'Linker: verbindet die übersetzten Teile und Bibliotheken zu einem ausführbaren Programm.',
        'Interpreter: übersetzt und führt Zeile für Zeile zur Laufzeit aus. Plattformunabhängig, langsamer.',
        'Mischform: Java und C# übersetzen in Bytecode, der in einer virtuellen Maschine läuft.',
        'Prozedural: Programm als Folge von Anweisungen und Prozeduren. Objektorientiert: Programm aus Objekten mit Daten und Methoden.',
        'Skriptsprachen (Shell, PowerShell, Python) automatisieren Aufgaben und werden interpretiert.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Compiler und Interpreter mit einem Vergleich aus dem Alltag.',
        a: 'Ein Compiler ist wie ein Übersetzer, der ein ganzes Buch vorab übersetzt. Danach kann man das übersetzte Buch schnell lesen, braucht aber für jede Sprache eine eigene Übersetzung. Ein Interpreter ist wie ein Dolmetscher, der Satz für Satz übersetzt, während gesprochen wird. Das geht sofort und überall, ist aber langsamer.',
      },
      sections: [
        {
          h: 'Vom Quellcode zum Programm: Compiler und Linker',
          body: `<p>Programme schreibt man in einer Programmiersprache als <b>Quellcode</b>. Der Prozessor versteht aber nur <b>Maschinencode</b> (Nullen und Einsen). Dazwischen übersetzen Werkzeuge:</p>
<ol><li>Der <b>Compiler</b> prüft den gesamten Quellcode auf Syntaxfehler und übersetzt ihn in Maschinencode (Objektdateien).</li>
<li>Der <b>Linker</b> verbindet die Objektdateien mit den benutzten <b>Bibliotheken</b> zu einer ausführbaren Datei (z. B. <code>.exe</code>).</li>
<li>Das Programm wird gestartet, ohne dass der Quellcode gebraucht wird.</li></ol>
<p>Beispiele für kompilierte Sprachen: C, C++, Rust, Go.</p>
<ul><li>Vorteile: <b>schnelle Ausführung</b>, Fehler in der Syntax fallen vor dem Start auf, Quellcode muss nicht weitergegeben werden.</li>
<li>Nachteile: Für jedes Betriebssystem und jeden Prozessortyp muss neu kompiliert werden, nach jeder Änderung erneut übersetzen.</li></ul>
<pre>rechnung.c  --Compiler--&gt;  rechnung.obj  --Linker + Bibliothek--&gt;  rechnung.exe
Quellcode                  Objektdatei                             fertiges Programm</pre>
<table class="t"><thead><tr><th></th><th>Compiler</th><th>Interpreter</th></tr></thead><tbody>
<tr><td>Wann wird übersetzt?</td><td>vor dem Start, alles auf einmal</td><td>während das Programm läuft</td></tr>
<tr><td>Tempo beim Ausführen</td><td>schnell</td><td>langsamer</td></tr>
<tr><td>Nach einer Änderung</td><td>neu übersetzen</td><td>sofort starten</td></tr>
<tr><td>Syntaxfehler fallen auf</td><td>beim Übersetzen</td><td>beim Start oder erst beim Ausführen</td></tr>
<tr><td>Beispiele</td><td>C, C++, Rust, Go</td><td>Python, PHP, Shell</td></tr></tbody></table>`,
          check: {
            type: 'mc',
            q: 'Welches Werkzeug fügt übersetzte Programmteile und Bibliotheken zu einer ausführbaren Datei zusammen?',
            options: ['Linker', 'Interpreter', 'Editor', 'Debugger'],
            answer: 0,
            explain:
              'Der Linker verbindet die vom Compiler erzeugten Objektdateien und die Bibliotheken zu einem lauffähigen Programm.',
          },
        },
        {
          h: 'Interpreter, Bytecode und Skriptsprachen',
          body: `<p>Ein <b>Interpreter</b> liest den Quellcode zur <b>Laufzeit</b> Anweisung für Anweisung, übersetzt sie und führt sie sofort aus. Beispiele: Python, JavaScript, PHP, Shell-Skripte.</p>
<ul><li>Vorteile: <b>plattformunabhängig</b> (es braucht nur den Interpreter), Änderungen sofort testbar.</li>
<li>Nachteile: <b>langsamer</b>, manche Fehler zeigen sich erst, wenn die fehlerhafte Zeile ausgeführt wird, Quellcode wird weitergegeben.</li></ul>
<p><b>Mischform:</b> Java und C# werden in einen <b>Bytecode</b> kompiliert. Diesen führt eine <b>virtuelle Maschine</b> (Java: JVM, C#: .NET-Laufzeit) auf jedem System aus, oft mit einem Just-in-Time-Compiler. So sind sie schnell und trotzdem plattformunabhängig.</p>
<p><b>Skriptsprachen</b> sind interpretierte Sprachen, mit denen man vor allem Aufgaben <b>automatisiert</b>: Benutzer anlegen, Backups starten, Logdateien auswerten. Beispiele: Bash-Skripte unter Linux (<code>.sh</code>), PowerShell (<code>.ps1</code>) und Batch (<code>.bat</code>) unter Windows, Python.</p>
<pre>#!/bin/bash
# Shell-Skript: sichert den Ordner projekte mit Datum im Namen
datum=$(date +%F)
tar -czf /backup/projekte-$datum.tar.gz /home/anna/projekte
echo "Sicherung fertig"</pre>`,
          check: {
            type: 'multi',
            q: 'Welche Aussagen treffen auf interpretierte Sprachen zu?',
            options: [
              'Der Code läuft auf jedem System, auf dem der Interpreter installiert ist.',
              'Sie sind meist schneller als kompilierte Programme.',
              'Ein Fehler kann erst auffallen, wenn die betroffene Zeile ausgeführt wird.',
              'Vor dem Start braucht man einen Linker.',
            ],
            answer: [0, 2],
            explain:
              'Interpretierte Sprachen sind plattformunabhängig, aber langsamer. Fehler zeigen sich oft erst bei der Ausführung. Einen Linker braucht man nicht.',
          },
        },
        {
          h: 'Prozedurale und objektorientierte Herangehensweise',
          body: `<table class="t"><thead><tr><th></th><th>prozedural</th><th>objektorientiert (OOP)</th></tr></thead><tbody>
<tr><td>Grundidee</td><td>Das Programm ist eine Folge von Anweisungen, gegliedert in <b>Prozeduren und Funktionen</b>.</td><td>Das Programm besteht aus <b>Objekten</b>, die Daten (Attribute) und Verhalten (Methoden) bündeln.</td></tr>
<tr><td>Daten</td><td>getrennt von den Funktionen, oft global</td><td>im Objekt gekapselt, Zugriff nur über Methoden</td></tr>
<tr><td>Stärken</td><td>einfach, gut für kleine Programme und Skripte</td><td>gut für große Programme: wiederverwendbar, erweiterbar, wartbar</td></tr>
<tr><td>Beispiele</td><td>C, Pascal, Shell</td><td>Java, C#, C++, Python</td></tr></tbody></table>
<div class="bsp"><b>Beispiel Kundenverwaltung:</b> Prozedural gibt es eine Liste mit Kundendaten und Funktionen wie <code>kundeAnlegen(liste, name)</code>. Objektorientiert gibt es eine Klasse <code>Kunde</code> mit den Attributen name und adresse und der Methode <code>adresseAendern()</code>. Jeder Kunde ist ein Objekt.</div>
<p>Viele moderne Sprachen wie Python oder C++ erlauben beide Herangehensweisen.</p>`,
          check: {
            type: 'mc',
            q: 'Was kennzeichnet die objektorientierte Herangehensweise?',
            options: [
              'Daten und die Funktionen, die mit ihnen arbeiten, werden in Objekten zusammengefasst.',
              'Das Programm hat keine Funktionen.',
              'Alle Daten sind globale Variablen.',
              'Der Code wird immer interpretiert.',
            ],
            answer: 0,
            explain:
              'In der OOP bündelt ein Objekt seine Daten (Attribute) und sein Verhalten (Methoden). Ob kompiliert oder interpretiert wird, hat damit nichts zu tun.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 9
    {
      id: 'l9',
      tk: 6,
      title: 'Variablen, Datentypen und Kontrollstrukturen',
      min: 52,
      goal: 'Du kannst Variablen mit passendem Datentyp anlegen, Datenstrukturen wie Arrays nutzen, Verzweigungen und Schleifen lesen und schreiben und Prozeduren von Funktionen unterscheiden.',
      sum: [
        'Variable: benannter Speicherplatz für einen Wert. Konstante: Wert ändert sich nicht.',
        'Datentypen: Integer (ganze Zahl), Float/Double (Kommazahl), Boolean (wahr/falsch), Char (Zeichen), String (Text).',
        'Datenstrukturen: Array (feste Größe, Index ab 0), Liste (wachsend), Dictionary/Map (Schlüssel → Wert), Record/Struct.',
        'Verzweigung: if/else, mehrfach mit switch/case.',
        'Schleifen: for (Anzahl bekannt), while (kopfgesteuert, evtl. nie), do-while (fußgesteuert, mindestens einmal).',
        'Prozedur: führt etwas aus, ohne Rückgabewert. Funktion: gibt einen Wert zurück.',
      ],
      feyn: {
        q: 'Wann nimmst du eine while-Schleife und wann eine do-while-Schleife? Erkläre es an einer Passwortabfrage.',
        a: 'Bei einer Passwortabfrage muss der Benutzer mindestens einmal etwas eingeben. Deshalb passt die do-while-Schleife: erst fragen, dann prüfen, ob es richtig war, und gegebenenfalls wiederholen. Eine while-Schleife prüft vor dem ersten Durchlauf. Sie passt, wenn es sein kann, dass gar nichts zu tun ist, z. B. Dateien verarbeiten, solange welche da sind.',
      },
      sections: [
        {
          h: 'Variablen und Datentypen',
          body: `<p>Eine <b>Variable</b> ist ein benannter Speicherplatz für einen Wert, der sich während des Programms ändern kann. Eine <b>Konstante</b> bekommt einmal einen Wert, der sich nicht mehr ändert (z. B. MWST = 0,19).</p>
<table class="t"><thead><tr><th>Datentyp</th><th>Inhalt</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Integer</b> (int)</td><td>ganze Zahl</td><td>anzahl = 12</td></tr>
<tr><td><b>Float / Double</b></td><td>Kommazahl (Gleitkomma)</td><td>preis = 19.99</td></tr>
<tr><td><b>Boolean</b> (bool)</td><td>wahr oder falsch</td><td>bezahlt = true</td></tr>
<tr><td><b>Char</b></td><td>ein einzelnes Zeichen</td><td>note = 'A'</td></tr>
<tr><td><b>String</b></td><td>Zeichenkette (Text)</td><td>name = "Anna"</td></tr></tbody></table>
<p>Mit dem richtigen Datentyp vermeidest du Fehler: Eine Postleitzahl wie „01067“ speicherst du als <b>String</b>, sonst geht die führende Null verloren. Geldbeträge rechnet man oft in Cent als Integer, weil Kommazahlen Rundungsfehler haben können.</p>
<p><b>Datenstrukturen</b> fassen mehrere Werte zusammen:</p>
<ul><li><b>Array</b> (Feld): feste Anzahl Werte gleichen Typs, Zugriff über einen <b>Index</b>, der meist bei <b>0</b> beginnt: <code>noten[0]</code> ist der erste Wert.</li>
<li><b>Liste:</b> wie ein Array, kann aber wachsen und schrumpfen.</li>
<li><b>Dictionary / Map:</b> Paare aus Schlüssel und Wert, z. B. Artikelnummer → Preis.</li>
<li><b>Record / Struct:</b> mehrere zusammengehörige Werte verschiedener Typen, z. B. ein Kunde mit Name, PLZ und Umsatz.</li></ul>
<p><b>Rechenzeichen und Vergleiche:</b></p>
<table class="t"><thead><tr><th>Zeichen</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><code>+ − * /</code></td><td>rechnen</td><td>7 / 2 = 3,5</td></tr>
<tr><td><code>DIV</code></td><td>ganzzahlige Division</td><td>7 DIV 2 = 3</td></tr>
<tr><td><code>MOD</code> (oft <code>%</code>)</td><td>Rest der Division</td><td>7 MOD 2 = 1</td></tr>
<tr><td><code>UND</code></td><td>wahr, wenn beide wahr sind</td><td>alter ≥ 18 UND ausweis = wahr</td></tr>
<tr><td><code>ODER</code></td><td>wahr, wenn mindestens eins wahr ist</td><td>karte = wahr ODER bar = wahr</td></tr>
<tr><td><code>NICHT</code></td><td>kehrt um</td><td>NICHT gesperrt</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> In vielen Sprachen ergibt <code>7 / 2</code> mit zwei Integern <b>3</b>, nicht 3,5. Die Nachkommastelle wird abgeschnitten. Auch <code>"5" + "3"</code> ergibt <code>"53"</code>, denn Texte werden aneinandergehängt.</div>`,
          check: {
            type: 'match',
            q: 'Ordne jedem Wert den passenden Datentyp zu.',
            pairs: [
              ['Anzahl der Monitore: 14', 'Integer'],
              ['Ist das Gerät eingeschaltet?', 'Boolean'],
              ['Nettopreis 349,90 €', 'Double'],
              ['Seriennummer „SN-04711“', 'String'],
            ],
            explain:
              'Ganze Zahlen sind Integer, wahr/falsch ist Boolean, Kommazahlen Double, Text mit Buchstaben String.',
          },
        },
        {
          h: 'Kontrollstrukturen: Verzweigung und Schleifen',
          body: `<p>Ohne Kontrollstrukturen läuft ein Programm einfach von oben nach unten (<b>Sequenz</b>). Kontrollstrukturen steuern den Ablauf.</p>
<p><b>Verzweigung</b> (Selektion): Je nach Bedingung wird ein anderer Teil ausgeführt.</p>
<pre>WENN betrag &gt; 1000 DANN
    rabatt ← 5
SONST
    rabatt ← 0
ENDE WENN</pre>
<p>Für viele Fälle eines Wertes gibt es die <b>Mehrfachverzweigung</b> (switch/case).</p>
<p><b>Schleifen</b> (Iteration) wiederholen Anweisungen:</p>
<table class="t"><thead><tr><th>Schleife</th><th>Prüfung</th><th>Durchläufe</th><th>Einsatz</th></tr></thead><tbody>
<tr><td><b>for</b> (Zählschleife)</td><td>Zähler</td><td>feste Anzahl</td><td>jedes Element eines Arrays bearbeiten</td></tr>
<tr><td><b>while</b> (kopfgesteuert)</td><td>vor jedem Durchlauf</td><td>0 bis beliebig oft</td><td>solange Daten vorhanden sind</td></tr>
<tr><td><b>do-while</b> (fußgesteuert)</td><td>nach jedem Durchlauf</td><td><b>mindestens einmal</b></td><td>Eingabe, die geprüft wird</td></tr></tbody></table>
<pre>summe ← 0
FÜR i ← 1 BIS 5
    summe ← summe + i
ENDE FÜR
AUSGABE summe          // 15</pre>
<div class="fehler"><b>Typischer Fehler:</b> Eine Schleife, deren Bedingung nie falsch wird, läuft endlos (Endlosschleife). Prüfe, ob sich die Variable in der Bedingung im Schleifenkörper ändert.</div>
<p><b>Dasselbe mit allen drei Schleifen:</b> die Zahlen 1 bis 3 ausgeben.</p>
<pre>FÜR i ← 1 BIS 3        i ← 1                  i ← 1
  AUSGABE i            SOLANGE i ≤ 3          MACHE
ENDE FÜR                 AUSGABE i              AUSGABE i
                         i ← i + 1              i ← i + 1
                       ENDE SOLANGE           SOLANGE i ≤ 3</pre>
<p>Starten wir mit i ← 5, gibt die mittlere Schleife <b>nichts</b> aus, die rechte aber einmal die <b>5</b>. Das ist der Unterschied zwischen kopf- und fußgesteuert.</p>
<div class="bsp"><b>Mehrere Bedingungen nacheinander:</b> Ab 1.000 € gibt es 10 % Rabatt, ab 500 € 5 %.
<pre>WENN betrag ≥ 1000 DANN
  rabatt ← 10
SONST WENN betrag ≥ 500 DANN
  rabatt ← 5
SONST
  rabatt ← 0
ENDE WENN</pre>
Die Reihenfolge ist wichtig. Prüfst du zuerst „≥ 500“, bekommt auch ein Kunde mit 2.000 € nur 5 %.</div>`,
          check: {
            type: 'mc',
            q: 'Welche Schleife wird auf jeden Fall mindestens einmal durchlaufen?',
            options: ['do-while (fußgesteuert)', 'while (kopfgesteuert)', 'for mit 0 Durchläufen', 'keine'],
            answer: 0,
            explain:
              'Die fußgesteuerte Schleife prüft die Bedingung erst am Ende. Der Schleifenkörper läuft also mindestens einmal.',
          },
        },
        {
          h: 'Prozeduren und Funktionen',
          body: `<p>Programmteile, die man öfter braucht, schreibt man einmal als <b>Unterprogramm</b> und ruft sie mit ihrem Namen auf. Das macht den Code kürzer, lesbarer und leichter zu testen.</p>
<ul><li><b>Prozedur:</b> führt Anweisungen aus, gibt <b>keinen Wert</b> zurück (z. B. <code>druckeRechnung(nr)</code>).</li>
<li><b>Funktion:</b> berechnet etwas und gibt einen <b>Rückgabewert</b> zurück (z. B. <code>brutto ← berechneBrutto(netto)</code>).</li></ul>
<p>Werte gibt man über <b>Parameter</b> hinein. Variablen, die nur innerhalb des Unterprogramms gelten, heißen <b>lokale Variablen</b>.</p>
<pre>FUNKTION berechneBrutto(netto)
    RÜCKGABE netto * 1.19
ENDE FUNKTION

preis ← berechneBrutto(100)   // preis = 119</pre>
<div class="bsp"><b>Funktion in echtem Code (Python):</b>
<pre>def berechne_brutto(netto):
    return netto * 1.19

preis = berechne_brutto(200)   # 238.0
print(preis)</pre>
<code>netto</code> ist der Parameter, <code>200</code> der übergebene Wert, <code>return</code> gibt das Ergebnis zurück. Ändert sich der Steuersatz, änderst du nur eine einzige Stelle.</div>`,
          check: {
            type: 'mc',
            q: 'Was unterscheidet eine Funktion von einer Prozedur?',
            options: [
              'Eine Funktion gibt einen Wert zurück.',
              'Eine Funktion hat nie Parameter.',
              'Eine Prozedur darf nur einmal aufgerufen werden.',
              'Prozeduren gibt es nur in objektorientierten Sprachen.',
            ],
            answer: 0,
            explain:
              'Beide können Parameter haben und beliebig oft aufgerufen werden. Nur die Funktion liefert einen Rückgabewert.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 10
    {
      id: 'l10',
      tk: 6,
      title: 'Objektorientierung, Bibliotheken und Debugging',
      min: 42,
      goal: 'Du kannst Klassen, Objekte, Attribute, Methoden und Sichtbarkeiten erklären, Bibliotheken von Frameworks unterscheiden und formale von inhaltlichen Fehlern trennen und mit dem Debugger finden.',
      sum: [
        'Klasse = Bauplan. Objekt = konkretes Exemplar (Instanz) der Klasse.',
        'Attribute speichern den Zustand, Methoden beschreiben das Verhalten.',
        'Sichtbarkeit: public (+) für alle, private (−) nur die Klasse selbst, protected (#) auch Unterklassen.',
        'Kapselung: Attribute private, Zugriff nur über Methoden (Getter, Setter).',
        'Bibliothek: Sammlung fertiger Funktionen, die dein Code aufruft. Framework: Grundgerüst, das deinen Code aufruft.',
        'Formaler Fehler (Syntax): Compiler meldet ihn. Inhaltlicher (logischer) Fehler: Programm läuft, Ergebnis falsch.',
        'Debugger: Haltepunkt setzen, Schritt für Schritt ausführen, Variablen beobachten.',
      ],
      feyn: {
        q: 'Erkläre den Unterschied zwischen Klasse und Objekt so, dass es ein Kunde versteht.',
        a: 'Eine Klasse ist wie das Formular „Kunde“: Es legt fest, welche Felder es gibt, z. B. Name und Adresse, und was man damit machen kann. Ein Objekt ist ein ausgefülltes Formular für einen bestimmten Kunden, z. B. Frau Meier aus Köln. Aus einer Klasse kann man beliebig viele Objekte erzeugen.',
      },
      sections: [
        {
          h: 'Klassen, Objekte, Attribute und Methoden',
          body: `<p>Eine <b>Klasse</b> ist ein <b>Bauplan</b>. Sie legt fest, welche Daten (<b>Attribute</b>) und welches Verhalten (<b>Methoden</b>) alle Objekte dieser Art haben.</p>
<p>Ein <b>Objekt</b> ist ein konkretes Exemplar (<b>Instanz</b>) einer Klasse mit eigenen Attributwerten. Es wird mit dem <b>Konstruktor</b> erzeugt.</p>
<pre>KLASSE Drucker
    - name: String
    - tonerProzent: Integer
    + Drucker(name)            // Konstruktor
    + drucken(seiten: Integer)
    + getTonerProzent(): Integer
ENDE KLASSE

d1 ← NEU Drucker("Buero-1")    // Objekt 1
d2 ← NEU Drucker("Lager")      // Objekt 2
d1.drucken(20)</pre>
<p><b>Sichtbarkeit</b> (Zugriffsmodifizierer), wie im UML-Klassendiagramm:</p>
<table class="t"><thead><tr><th>Zeichen</th><th>Name</th><th>Zugriff</th></tr></thead><tbody>
<tr><td>+</td><td>public</td><td>von überall</td></tr>
<tr><td>−</td><td>private</td><td>nur innerhalb der Klasse</td></tr>
<tr><td>#</td><td>protected</td><td>Klasse und ihre Unterklassen</td></tr>
<tr><td>~</td><td>package</td><td>im selben Paket</td></tr></tbody></table>
<p><b>Kapselung:</b> Attribute sind private. Andere Teile des Programms ändern sie nur über Methoden, die prüfen können, ob der Wert erlaubt ist. So kann z. B. niemand <code>tonerProzent</code> auf 150 setzen.</p>
<p><b>Vererbung:</b> Eine Unterklasse übernimmt Attribute und Methoden einer Oberklasse und ergänzt eigene, z. B. <code>Farbdrucker</code> erbt von <code>Drucker</code>.</p>
<div class="bsp"><b>Kapselung in Aktion:</b> Die Methode prüft den Wert, bevor sie ihn speichert.
<pre>METHODE setTonerProzent(wert: Integer)
  WENN wert ≥ 0 UND wert ≤ 100 DANN
    tonerProzent ← wert
  SONST
    AUSGABE "Ungültiger Wert"
  ENDE WENN
ENDE METHODE</pre>
Eine Methode, die einen Wert liest, heißt <b>Getter</b>. Eine, die ihn setzt, heißt <b>Setter</b>.</div>
<p><b>Beispiel zu Klasse und Objekt:</b> Klasse <code>Notebook</code> mit den Attributen marke und ram. Objekt 1: marke = „Alpha“, ram = 16. Objekt 2: marke = „Beta“, ram = 32. Beide haben dieselben Attribute, aber eigene Werte.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Begriffe zu.',
            pairs: [
              ['Bauplan für gleichartige Objekte', 'Klasse'],
              ['konkretes Exemplar mit eigenen Werten', 'Objekt'],
              ['Eigenschaft wie tonerProzent', 'Attribut'],
              ['Verhalten wie drucken()', 'Methode'],
            ],
            explain:
              'Die Klasse ist der Bauplan, das Objekt die Instanz. Attribute halten Daten, Methoden beschreiben, was ein Objekt tun kann.',
          },
        },
        {
          h: 'Bibliotheken und Frameworks',
          body: `<p>Niemand programmiert alles selbst. Man nutzt fertigen, getesteten Code:</p>
<table class="t"><thead><tr><th></th><th>Bibliothek</th><th>Framework</th></tr></thead><tbody>
<tr><td>Was</td><td>Sammlung fertiger Funktionen und Klassen für eine Aufgabe</td><td>Grundgerüst für eine ganze Anwendung</td></tr>
<tr><td>Wer ruft wen auf?</td><td><b>Dein Code ruft</b> die Bibliothek auf.</td><td><b>Das Framework ruft</b> deinen Code auf (Umkehr der Steuerung).</td></tr>
<tr><td>Beispiele</td><td>Mathematik, Datum, PDF erzeugen, QR-Codes</td><td>Spring (Java), .NET, Django (Python), React (Web)</td></tr></tbody></table>
<p>Vorteile: schneller entwickeln, weniger Fehler, Sicherheitslücken werden von vielen gefunden. Beachte aber die <b>Lizenz</b> (Lektion 5) und halte Bibliotheken aktuell, weil alte Versionen Sicherheitslücken haben können.</p>`,
          check: {
            type: 'mc',
            q: 'Woran erkennst du ein Framework im Unterschied zu einer Bibliothek?',
            options: [
              'Das Framework gibt die Struktur vor und ruft deinen Code auf.',
              'Ein Framework ist immer kostenlos.',
              'Ein Framework enthält keine Klassen.',
              'Eine Bibliothek kann man nicht in eigenen Programmen nutzen.',
            ],
            answer: 0,
            explain:
              'Bei einer Bibliothek bestimmst du den Ablauf. Ein Framework gibt das Gerüst vor und ruft deinen Code an festgelegten Stellen auf.',
          },
        },
        {
          h: 'Debugging: formale und inhaltliche Fehler',
          body: `<table class="t"><thead><tr><th>Fehlerart</th><th>Was passiert</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>formaler Fehler</b> (Syntaxfehler)</td><td>Verstoß gegen die Regeln der Sprache. Der Compiler oder Interpreter meldet ihn, das Programm startet nicht.</td><td>fehlendes Semikolon, falsch geschriebenes Schlüsselwort, Klammer fehlt</td></tr>
<tr><td><b>Laufzeitfehler</b></td><td>Das Programm startet, bricht aber bei einer bestimmten Situation ab.</td><td>Division durch 0, Zugriff auf Index 10 in einem Array mit 10 Elementen</td></tr>
<tr><td><b>inhaltlicher Fehler</b> (logischer, semantischer Fehler)</td><td>Das Programm läuft ohne Meldung, liefert aber ein <b>falsches Ergebnis</b>.</td><td><code>&lt;</code> statt <code>&lt;=</code>, falsche Formel, Schleife läuft einmal zu wenig</td></tr></tbody></table>
<p>Inhaltliche Fehler sind am schwersten zu finden, weil keine Meldung kommt. Dafür gibt es <b>Tests</b> mit bekannten Ergebnissen und den <b>Debugger</b>:</p>
<ul><li><b>Haltepunkt</b> (Breakpoint) setzen: Das Programm hält an dieser Zeile an.</li>
<li><b>Schrittweise</b> ausführen: Zeile für Zeile (Step over) oder in eine Funktion hinein (Step into).</li>
<li><b>Variablen beobachten</b> (Watch): Welchen Wert hat eine Variable gerade?</li>
<li>Aufrufliste (Call Stack) ansehen: Welche Funktion hat welche aufgerufen?</li></ul>
<div class="bsp"><b>Einen Fehler mit dem Debugger finden:</b> Der Durchschnitt von 2, 4 und 6 soll 4 sein, das Programm zeigt 2.<br>
1. Haltepunkt in die Schleife setzen, Programm starten.<br>
2. <code>summe</code> beobachten: nach Durchlauf 1 ist sie 2, nach Durchlauf 2 ist sie 6. Dann endet die Schleife.<br>
3. Die 6 wurde nie addiert: Die Schleife läuft einmal zu wenig. 6 ÷ 3 = 2 erklärt das falsche Ergebnis.<br>
4. Bedingung korrigieren, noch einmal testen: 12 ÷ 3 = 4. Richtig.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Programm soll den Durchschnitt von 4 Noten berechnen, teilt die Summe aber durch 5. Es läuft ohne Meldung. Was für ein Fehler ist das?',
            options: ['Inhaltlicher (logischer) Fehler', 'Syntaxfehler', 'Linkerfehler', 'Kein Fehler'],
            answer: 0,
            explain:
              'Das Programm ist formal korrekt und läuft, liefert aber ein falsches Ergebnis. Das ist ein logischer, also inhaltlicher Fehler.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 11
    {
      id: 'l11',
      tk: 7,
      title: 'Pseudocode, Schreibtischtest und Fehler im Quellcode',
      min: 55,
      goal: 'Du kannst Verzweigungen und Schleifen in Pseudocode darstellen, einen gegebenen Quellcode mit einem Schreibtischtest Schritt für Schritt durchrechnen und Fehler darin finden und korrigieren.',
      sum: [
        'Pseudocode: Programmablauf in einfacher, sprachunabhängiger Form. Wichtig sind eindeutige Schlüsselwörter und Einrückung.',
        'Zuweisung mit ← oder =, Vergleich mit =, ≠, <, >, ≤, ≥.',
        'Schreibtischtest: Code ohne Computer ausführen. In einer Tabelle jede Variable nach jedem Schritt notieren.',
        'Häufige Fehler: falscher Startwert, < statt ≤ (eine Runde zu wenig), Zähler wird nicht erhöht (Endlosschleife), falsche Variable ausgegeben.',
      ],
      feyn: {
        q: 'Warum ist ein Schreibtischtest sinnvoll, wenn man das Programm doch einfach laufen lassen könnte?',
        a: 'Beim Schreibtischtest sieht man jeden Zwischenwert und versteht genau, was der Code tut. So findet man logische Fehler, bei denen das Programm ohne Meldung ein falsches Ergebnis liefert. In der Prüfung hat man keinen Computer. Dort muss man Code genau so von Hand nachvollziehen.',
      },
      sections: [
        {
          h: 'Pseudocode schreiben',
          body: `<p><b>Pseudocode</b> beschreibt einen Algorithmus in einer einfachen, an Programmiersprachen angelehnten Form. Er ist unabhängig von einer bestimmten Sprache. In der Prüfung gibt es keine feste Norm, wichtig sind <b>eindeutige Schlüsselwörter</b> und <b>Einrückung</b>, damit man sieht, was zu einem Block gehört.</p>
<table class="t"><thead><tr><th>Element</th><th>Pseudocode</th></tr></thead><tbody>
<tr><td>Zuweisung</td><td><code>x ← 5</code> (oder <code>x = 5</code>)</td></tr>
<tr><td>Ein- und Ausgabe</td><td><code>EINGABE x</code>, <code>AUSGABE x</code></td></tr>
<tr><td>Verzweigung</td><td><code>WENN … DANN … SONST … ENDE WENN</code></td></tr>
<tr><td>Zählschleife</td><td><code>FÜR i ← 1 BIS n … ENDE FÜR</code></td></tr>
<tr><td>kopfgesteuerte Schleife</td><td><code>SOLANGE … … ENDE SOLANGE</code></td></tr>
<tr><td>fußgesteuerte Schleife</td><td><code>WIEDERHOLE … BIS …</code> bzw. <code>MACHE … SOLANGE …</code></td></tr>
<tr><td>Array</td><td><code>werte[i]</code>, Länge <code>länge(werte)</code></td></tr></tbody></table>
<div class="bsp"><b>Aufgabe:</b> Gib die größte Zahl eines Arrays aus.
<pre>max ← werte[0]
FÜR i ← 1 BIS länge(werte) − 1
    WENN werte[i] &gt; max DANN
        max ← werte[i]
    ENDE WENN
ENDE FÜR
AUSGABE max</pre></div>
<p>Gleiche Abläufe lassen sich auch grafisch darstellen: im <b>Programmablaufplan</b> (PAP, Flussdiagramm) oder im <b>Struktogramm</b> (Nassi-Shneiderman). Den Ablauf eines Geschäftsprozesses zeigt das UML-Aktivitätsdiagramm (Lektion 12).</p>
<p><b>Vom Text zum Pseudocode:</b></p>
<ol><li>Was ist gegeben (Eingabe)? Was soll herauskommen (Ausgabe)?</li><li>„wenn“, „falls“, „ab“ im Text → <b>Verzweigung</b>.</li><li>„für jeden“, „solange“, „bis“ im Text → <b>Schleife</b>.</li><li>Startwerte vor die Schleife, Ausgabe hinter die Schleife.</li><li>Mit einfachen Zahlen testen.</li></ol>
<div class="bsp"><b>Aufgabe:</b> Für jeden PC im Array <code>alter</code> soll geprüft werden, ob er älter als 5 Jahre ist. Am Ende soll die Anzahl dieser PCs ausgegeben werden.
<pre>anzahl ← 0
FÜR i ← 0 BIS länge(alter) − 1
  WENN alter[i] &gt; 5 DANN
    anzahl ← anzahl + 1
  ENDE WENN
ENDE FÜR
AUSGABE anzahl</pre></div>`,
          check: {
            type: 'mc',
            q: 'Ein Rabatt soll gelten, wenn der Kunde Stammkunde ist ODER mehr als 500 € bestellt. Welcher Pseudocode ist richtig?',
            options: [
              'WENN stammkunde = wahr ODER summe > 500 DANN rabatt ← 10',
              'WENN stammkunde = wahr UND summe > 500 DANN rabatt ← 10',
              'WENN summe < 500 DANN rabatt ← 10',
              'SOLANGE summe > 500 rabatt ← 10',
            ],
            answer: 0,
            explain:
              'Eine der beiden Bedingungen reicht, also ODER. UND würde beide verlangen. Eine Schleife ist hier falsch, es geht um eine einmalige Entscheidung.',
          },
        },
        {
          h: 'Schreibtischtest Schritt für Schritt',
          body: `<p>Beim <b>Schreibtischtest</b> führst du den Code im Kopf aus und schreibst in einer <b>Tabelle</b> nach jedem Schritt die Werte aller Variablen auf. Jede Zeile ist ein Durchlauf oder ein Schritt.</p>
<pre>summe ← 0
i ← 1
SOLANGE i ≤ 4
    WENN i MOD 2 = 0 DANN
        summe ← summe + i
    ENDE WENN
    i ← i + 1
ENDE SOLANGE
AUSGABE summe</pre>
<p><code>MOD</code> ist der Rest der Division. <code>i MOD 2 = 0</code> heißt: i ist gerade.</p>
<table class="t"><thead><tr><th>Durchlauf</th><th>i (Start)</th><th>i MOD 2 = 0?</th><th>summe</th><th>i (Ende)</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>nein</td><td>0</td><td>2</td></tr>
<tr><td>2</td><td>2</td><td>ja</td><td>2</td><td>3</td></tr>
<tr><td>3</td><td>3</td><td>nein</td><td>2</td><td>4</td></tr>
<tr><td>4</td><td>4</td><td>ja</td><td>6</td><td>5</td></tr></tbody></table>
<p>Jetzt ist i = 5, die Bedingung <code>5 ≤ 4</code> ist falsch, die Schleife endet. Ausgabe: <b>6</b> (2 + 4).</p>
<div class="merke"><b>Tipp für die Prüfung:</b> Lege für jede Variable eine Spalte an und schreibe wirklich jeden Schritt auf. Die meisten Fehler passieren in der letzten Runde, wenn man die Abbruchbedingung nicht genau prüft.</div>
<p><b>Zweites Beispiel, mit Array:</b> <code>werte = [4, 9, 2]</code>. Gesucht ist das Maximum.</p>
<pre>max ← werte[0]
FÜR i ← 1 BIS 2
  WENN werte[i] &gt; max DANN
    max ← werte[i]
  ENDE WENN
ENDE FÜR
AUSGABE max</pre>
<table class="t"><thead><tr><th>i</th><th>werte[i]</th><th>werte[i] &gt; max?</th><th>max</th></tr></thead><tbody>
<tr><td>vor der Schleife</td><td></td><td></td><td>4</td></tr>
<tr><td>1</td><td>9</td><td>9 &gt; 4: ja</td><td>9</td></tr>
<tr><td>2</td><td>2</td><td>2 &gt; 9: nein</td><td>9</td></tr></tbody></table>
<p>Ausgabe: <b>9</b>.</p>`,
          check: {
            type: 'num',
            q: `Führe einen Schreibtischtest durch. Welcher Wert wird ausgegeben?<pre>x ← 1
FÜR i ← 1 BIS 4
    x ← x * 2
ENDE FÜR
AUSGABE x</pre>`,
            answer: 16,
            tol: 0,
            explain: 'x verdoppelt sich viermal: 1 → 2 → 4 → 8 → 16.',
          },
        },
        {
          h: 'Fehler in einem gegebenen Quellcode finden',
          body: `<p>In der Prüfung bekommst du oft einen Code mit einem Fehler und sollst ihn finden und korrigieren. Gehe so vor:</p>
<ol><li>Lies die <b>Aufgabe</b>: Was soll der Code tun? Welches Ergebnis erwartest du?</li>
<li>Mache einen <b>Schreibtischtest</b> mit einfachen Werten.</li>
<li>Vergleiche erwartetes und tatsächliches Ergebnis. Wo weicht es zum ersten Mal ab?</li>
<li>Korrigiere genau diese Stelle und teste noch einmal.</li></ol>
<p><b>Typische Fehler:</b></p>
<ul><li><b>Grenzfehler</b> („off by one“): <code>&lt;</code> statt <code>≤</code>, Index startet bei 1 statt bei 0</li>
<li><b>falscher Startwert:</b> Summe startet bei 1, Produkt startet bei 0</li>
<li><b>Endlosschleife:</b> Zähler wird im Schleifenkörper nicht verändert</li>
<li><b>Zuweisung in die falsche Richtung</b> oder falsche Variable</li>
<li>Anweisung steht <b>innerhalb statt außerhalb</b> der Schleife (z. B. Ausgabe oder Zurücksetzen)</li></ul>
<div class="bsp"><b>Beispiel:</b> Der Code soll die Zahlen von 1 bis 10 addieren.
<pre>summe ← 0
i ← 1
SOLANGE i &lt; 10
    summe ← summe + i
    i ← i + 1
ENDE SOLANGE</pre>
Ergebnis ist 45 statt 55, weil die 10 nicht mehr addiert wird. Korrektur: <code>SOLANGE i ≤ 10</code>.</div>`,
          check: {
            type: 'mc',
            q: `Der Code soll den Durchschnitt der Werte im Array berechnen. Wo liegt der Fehler?<pre>summe ← 0
FÜR i ← 0 BIS länge(werte) − 1
    summe ← summe + werte[i]
    schnitt ← summe / länge(werte)
    summe ← 0
ENDE FÜR</pre>`,
            options: [
              'summe ← 0 und die Berechnung von schnitt gehören nicht in die Schleife.',
              'Die Schleife muss bei 1 beginnen.',
              'summe muss mit 1 starten.',
              'Es ist kein Fehler enthalten.',
            ],
            answer: 0,
            explain:
              'summe wird in jedem Durchlauf wieder auf 0 gesetzt, so wird nie aufaddiert. summe ← 0 gehört nur vor die Schleife, die Durchschnittsberechnung nach die Schleife.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 12
    {
      id: 'l12',
      tk: 7,
      title: 'UML: Anwendungsfall-, Klassen- und Aktivitätsdiagramm',
      min: 54,
      goal: 'Du kannst ein Anwendungsfalldiagramm, ein Klassendiagramm und ein Aktivitätsdiagramm lesen, ihre Elemente benennen und einfache Diagramme zu einer Situation selbst erstellen.',
      sum: [
        'UML (Unified Modeling Language) ist eine einheitliche grafische Sprache, um Software zu planen.',
        'Anwendungsfalldiagramm (Use Case): Wer (Akteur) kann was (Anwendungsfall) mit dem System tun? «include» = immer dabei, «extend» = nur manchmal.',
        'Klassendiagramm: Klassen mit Name, Attributen, Methoden und Sichtbarkeit sowie Beziehungen mit Multiplizitäten.',
        'Vererbung: Pfeil mit leerem Dreieck zur Oberklasse. Komposition: gefüllte Raute (Teil lebt nicht ohne Ganzes). Aggregation: leere Raute.',
        'Aktivitätsdiagramm: Ablauf mit Start (gefüllter Kreis), Aktionen, Verzweigungen (Raute), Parallelität und Ende (Kreis mit Punkt).',
      ],
      feyn: {
        q: 'Ein Kunde fragt, warum ihr für sein Projekt Diagramme zeichnet, statt gleich zu programmieren. Was antwortest du?',
        a: 'Mit den Diagrammen sehen Sie und wir schon vor dem Programmieren, ob wir das Gleiche meinen: Wer nutzt das System, was soll es können, welche Daten gibt es, und wie laufen die Abläufe. Einen Fehler im Diagramm zu ändern kostet Minuten, im fertigen Programm Tage. Weil UML weltweit gleich ist, verstehen auch andere Entwickler später die Planung.',
      },
      sections: [
        {
          h: 'Anwendungsfalldiagramm (Use Case)',
          body: `<p>Das <b>Anwendungsfalldiagramm</b> zeigt aus Sicht der Nutzer, <b>wer</b> das System <b>wofür</b> verwendet. Es zeigt nicht, wie etwas technisch abläuft.</p>
<table class="t"><thead><tr><th>Element</th><th>Darstellung</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Akteur</td><td>Strichmännchen</td><td>Person oder anderes System außerhalb, das mit dem System arbeitet</td></tr>
<tr><td>Systemgrenze</td><td>Rechteck mit Namen</td><td>was zum System gehört</td></tr>
<tr><td>Anwendungsfall</td><td>Ellipse</td><td>eine Funktion mit Nutzen für den Akteur, z. B. „Ticket erstellen“</td></tr>
<tr><td>Assoziation</td><td>Linie</td><td>Akteur nutzt den Anwendungsfall</td></tr>
<tr><td>«include»</td><td>gestrichelter Pfeil</td><td>Anwendungsfall wird <b>immer</b> mit ausgeführt</td></tr>
<tr><td>«extend»</td><td>gestrichelter Pfeil</td><td>Anwendungsfall wird <b>nur unter einer Bedingung</b> ergänzt</td></tr></tbody></table>
<svg class="uml" viewBox="0 0 520 220" role="img" aria-label="Anwendungsfalldiagramm Ticketsystem">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<circle cx="40" cy="70" r="10"/><path d="M40 80v30M20 92h40M40 110l-15 25M40 110l15 25"/>
<rect x="110" y="10" width="400" height="200" rx="4"/>
<ellipse cx="220" cy="70" rx="85" ry="24"/><ellipse cx="420" cy="70" rx="80" ry="24"/><ellipse cx="220" cy="165" rx="85" ry="24"/>
<path d="M60 95L135 72"/>
<path d="M305 70h30" stroke-dasharray="5 4"/><path d="M332 65l8 5-8 5"/>
<path d="M220 141V100" stroke-dasharray="5 4"/><path d="M215 103l5-9 5 9"/></g>
<g fill="currentColor" font-size="13" text-anchor="middle">
<text x="40" y="155">Mitarbeiter</text><text x="300" y="30">Ticketsystem</text>
<text x="220" y="74">Ticket erstellen</text><text x="420" y="74">Anmelden</text><text x="220" y="169">Screenshot anhängen</text>
<text x="322" y="58" font-size="11">«include»</text><text x="262" y="124" font-size="11">«extend»</text></g></svg>
<p>Gelesen: Der Mitarbeiter erstellt ein Ticket. Dafür muss er sich <b>immer</b> anmelden (include). <b>Manchmal</b> hängt er zusätzlich einen Screenshot an (extend). Der Pfeil zeigt bei include vom Basisfall weg, bei extend auf den Basisfall zu.</p>
<p><b>So zeichnest du es aus einem Text:</b></p>
<ol><li>Systemgrenze zeichnen und benennen.</li><li>Personen und andere Systeme suchen, das sind die <b>Akteure</b>. Sie stehen außen.</li><li>Tätigkeiten (Verben) suchen, das sind die <b>Anwendungsfälle</b>. Sie stehen innen.</li><li>Akteure mit ihren Anwendungsfällen verbinden.</li><li>„immer“, „muss“ → include. „optional“, „bei Bedarf“ → extend.</li></ol>`,
          check: {
            type: 'mc',
            q: 'Beim Anwendungsfall „Bestellung aufgeben“ wird nur bei Neukunden zusätzlich „Kundenkonto anlegen“ ausgeführt. Welche Beziehung ist richtig?',
            options: ['«extend»', '«include»', 'Vererbung', 'Komposition'],
            answer: 0,
            explain:
              'Der Zusatz passiert nur unter einer Bedingung (Neukunde). Das ist «extend». «include» wäre bei jeder Bestellung dabei.',
          },
        },
        {
          h: 'Klassendiagramm',
          body: `<p>Das <b>Klassendiagramm</b> zeigt den Aufbau der Software: welche Klassen es gibt, was sie enthalten und wie sie zusammenhängen. Eine Klasse ist ein Rechteck mit drei Teilen: <b>Name</b>, <b>Attribute</b>, <b>Methoden</b>. Davor steht die Sichtbarkeit (+ public, − private, # protected, ~ package).</p>
<pre>┌───────────────────────────┐
│ Kunde                     │
├───────────────────────────┤
│ - kundenNr: Integer       │
│ - name: String            │
├───────────────────────────┤
│ + getName(): String       │
│ + bestellen(a: Artikel)   │
└───────────────────────────┘</pre>
<p><b>Beziehungen</b> zwischen Klassen:</p>
<table class="t"><thead><tr><th>Beziehung</th><th>Symbol</th><th>Bedeutung, Beispiel</th></tr></thead><tbody>
<tr><td>Assoziation</td><td>Linie</td><td>kennen sich: Kunde – Bestellung</td></tr>
<tr><td>Aggregation</td><td>Linie mit <b>leerer Raute</b> am Ganzen</td><td>„hat“, Teil kann allein existieren: Abteilung ◇— Mitarbeiter</td></tr>
<tr><td>Komposition</td><td>Linie mit <b>gefüllter Raute</b> am Ganzen</td><td>„besteht aus“, Teil stirbt mit dem Ganzen: Rechnung ◆— Rechnungsposition</td></tr>
<tr><td>Vererbung</td><td>Pfeil mit <b>leerem Dreieck</b> zur Oberklasse</td><td>„ist ein“: Notebook ist ein Gerät</td></tr></tbody></table>
<p><b>Multiplizitäten</b> an den Linienenden sagen, wie viele Objekte beteiligt sind:</p>
<table class="t"><thead><tr><th>Angabe</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>1</td><td>genau eins</td></tr><tr><td>0..1</td><td>keins oder eins</td></tr>
<tr><td>* oder 0..*</td><td>beliebig viele, auch keins</td></tr><tr><td>1..*</td><td>mindestens eins</td></tr></tbody></table>
<div class="bsp">Kunde <b>1</b> ——— <b>0..*</b> Bestellung: Ein Kunde hat keine oder beliebig viele Bestellungen. Jede Bestellung gehört zu genau einem Kunden.</div>
<div class="bsp"><b>Vom Text zum Klassendiagramm:</b> „Eine Abteilung hat einen Namen und mindestens einen Mitarbeiter. Jeder Mitarbeiter hat eine Personalnummer und gehört zu genau einer Abteilung.“<br>
Hauptwörter mit eigenen Daten sind Klassen: <b>Abteilung</b>, <b>Mitarbeiter</b>.<br>
Eigenschaften sind Attribute: <code>- name: String</code>, <code>- personalNr: Integer</code>.<br>
Beziehung: Abteilung <b>1</b> ——— <b>1..*</b> Mitarbeiter.</div>
<div class="fehler"><b>Typischer Fehler:</b> Die Multiplizitäten vertauschen. Die Zahl steht immer bei der Klasse, deren Objekte man zählt: „Eine Abteilung hat 1..* Mitarbeiter“, also steht 1..* bei Mitarbeiter.</div>`,
          check: {
            type: 'match',
            q: 'Ordne die Beziehung dem passenden Beispiel zu.',
            pairs: [
              ['Rechnung und ihre Rechnungspositionen', 'Komposition'],
              ['Laptop ist ein Gerät', 'Vererbung'],
              ['Team und Mitarbeiter, der auch ohne Team existiert', 'Aggregation'],
            ],
            explain:
              'Rechnungspositionen gibt es ohne Rechnung nicht (Komposition). „Ist ein“ ist Vererbung. Ein Mitarbeiter bleibt bestehen, wenn das Team aufgelöst wird (Aggregation).',
          },
        },
        {
          h: 'Aktivitätsdiagramm',
          body: `<p>Das <b>Aktivitätsdiagramm</b> zeigt einen <b>Ablauf</b> Schritt für Schritt, z. B. einen Geschäftsprozess oder einen Algorithmus.</p>
<table class="t"><thead><tr><th>Element</th><th>Darstellung</th></tr></thead><tbody>
<tr><td>Startknoten</td><td>gefüllter schwarzer Kreis</td></tr>
<tr><td>Aktion</td><td>Rechteck mit abgerundeten Ecken</td></tr>
<tr><td>Kontrollfluss</td><td>Pfeil</td></tr>
<tr><td>Verzweigung und Zusammenführung</td><td>Raute; an den ausgehenden Pfeilen stehen Bedingungen in eckigen Klammern [ja] [nein]</td></tr>
<tr><td>Gabelung und Vereinigung (parallel)</td><td>dicker Balken: Aktionen laufen gleichzeitig</td></tr>
<tr><td>Endknoten</td><td>Kreis mit gefülltem Punkt darin</td></tr>
<tr><td>Partitionen (Swimlanes)</td><td>Bahnen, die zeigen, wer eine Aktion ausführt</td></tr></tbody></table>
<svg class="uml" viewBox="0 0 520 150" role="img" aria-label="Aktivitätsdiagramm Passwort zurücksetzen">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="40" y="55" width="110" height="40" rx="14"/><path d="M180 75l20-18 20 18-20 18z"/>
<rect x="260" y="55" width="110" height="40" rx="14"/><rect x="260" y="105" width="110" height="36" rx="14"/>
<circle cx="440" cy="75" r="11"/>
<path d="M22 75h18M150 75h30M220 75h40M370 75h59M200 93v30h60"/>
<path d="M34 70l6 5-6 5M254 70l6 5-6 5M423 70l6 5-6 5M254 118l6 5-6 5"/></g>
<g fill="currentColor"><circle cx="14" cy="75" r="8"/><circle cx="440" cy="75" r="6"/></g>
<g fill="currentColor" font-size="12" text-anchor="middle">
<text x="95" y="79">Name prüfen</text><text x="315" y="79">Link senden</text><text x="315" y="127">Fehler melden</text>
<text x="240" y="68" font-size="11">[gefunden]</text><text x="225" y="117" font-size="11">[nicht gefunden]</text></g></svg>
<p>Gelesen: Start, der Benutzername wird geprüft. Wird er gefunden, wird ein Link gesendet und der Ablauf endet. Sonst wird ein Fehler gemeldet.</p>
<div class="bsp"><b>Beispiel mit Gabelung:</b> Ein neuer Mitarbeiter fängt an. Nach dem Vertrag laufen zwei Dinge <b>gleichzeitig</b>: „Notebook einrichten“ und „Benutzerkonto anlegen“. Der erste dicke Balken teilt den Ablauf. Am zweiten Balken wird gewartet, bis <b>beide</b> fertig sind. Erst dann folgt „Mitarbeiter einweisen“.</div>
<div class="fehler"><b>Typischer Fehler:</b> Raute und Balken verwechseln. Bei der Raute wird nur <b>ein</b> Weg genommen, beim Balken <b>alle</b>.</div>`,
          check: {
            type: 'mc',
            q: 'Welches Symbol im Aktivitätsdiagramm bedeutet, dass mehrere Aktionen gleichzeitig ablaufen?',
            options: ['Ein dicker Balken (Gabelung)', 'Eine Raute', 'Ein gefüllter Kreis', 'Eine Ellipse'],
            answer: 0,
            explain:
              'Der dicke Balken teilt den Ablauf in parallele Zweige (Gabelung) und führt sie wieder zusammen (Vereinigung). Die Raute ist eine Entscheidung.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 13
    {
      id: 'l13',
      tk: 7,
      title: 'Bildschirmmasken entwerfen: Ergonomie, CI und Barrierefreiheit',
      min: 35,
      goal: 'Du kannst eine Eingabemaske nach den Grundsätzen der Softwareergonomie, der Corporate Identity und der Barrierefreiheit entwerfen und Mängel in einer Maske begründet benennen.',
      sum: [
        'Softwareergonomie nach DIN EN ISO 9241-110: Software soll zur Aufgabe passen, verständlich und fehlertolerant sein.',
        'Sieben Grundsätze: Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Erlernbarkeit, Steuerbarkeit, Robustheit gegen Benutzungsfehler, Benutzerbindung.',
        'Corporate Identity (CI): Logo, Farben, Schriften und Sprache des Unternehmens einheitlich verwenden.',
        'Barrierefreiheit: WCAG und BITV 2.0. Wahrnehmbar, bedienbar, verständlich, robust.',
        'Kontrast Text mindestens 4,5 : 1, Bedienung mit Tastatur, Beschriftungen für Felder, Information nie nur über Farbe.',
      ],
      feyn: {
        q: 'Warum soll in einem Formular ein Pflichtfeld nicht nur rot markiert werden?',
        a: 'Menschen mit Rot-Grün-Schwäche oder Blinde mit Screenreader erkennen die Farbe nicht. Deshalb zeigt man die Information zusätzlich als Text oder Zeichen, z. B. „Pflichtfeld“ oder ein Sternchen mit Erklärung, und bei einem Fehler eine klare Meldung, was fehlt.',
      },
      sections: [
        {
          h: 'Softwareergonomie nach ISO 9241-110',
          body: `<p><b>Softwareergonomie</b> bedeutet: Die Software passt sich dem Menschen an, nicht umgekehrt. Die Norm <b>DIN EN ISO 9241-110</b> nennt sieben Grundsätze für die Interaktion:</p>
<table class="t"><thead><tr><th>Grundsatz</th><th>Bedeutung</th><th>Beispiel in einer Maske</th></tr></thead><tbody>
<tr><td><b>Aufgabenangemessenheit</b></td><td>unterstützt die Aufgabe ohne unnötige Schritte</td><td>nur nötige Felder, sinnvolle Vorbelegung (heutiges Datum)</td></tr>
<tr><td><b>Selbstbeschreibungsfähigkeit</b></td><td>man sieht jederzeit, wo man ist und was zu tun ist</td><td>klare Beschriftungen, Hinweise zum Format (TT.MM.JJJJ)</td></tr>
<tr><td><b>Erwartungskonformität</b></td><td>verhält sich wie gewohnt und einheitlich</td><td>„Speichern“ immer an derselben Stelle, übliche Symbole</td></tr>
<tr><td><b>Erlernbarkeit</b></td><td>leicht zu lernen</td><td>Hilfetexte, Beispiele, Tooltips</td></tr>
<tr><td><b>Steuerbarkeit</b></td><td>der Nutzer bestimmt Tempo und Reihenfolge</td><td>Abbrechen, Zurück, Rückgängig</td></tr>
<tr><td><b>Robustheit gegen Benutzungsfehler</b> (Fehlertoleranz)</td><td>Fehler werden verhindert oder leicht behoben</td><td>Prüfung bei der Eingabe, verständliche Fehlermeldung am Feld, Nachfrage vor dem Löschen</td></tr>
<tr><td><b>Benutzerbindung</b></td><td>angenehm und motivierend zu bedienen</td><td>aufgeräumtes Layout, Rückmeldung „gespeichert“</td></tr></tbody></table>
<p>Gestaltungsregeln für Masken: logische Reihenfolge der Felder (wie auf dem Papierformular), zusammengehörende Felder gruppieren, linksbündig ausrichten, wenige Farben, gut lesbare Schrift, Tab-Reihenfolge von oben nach unten.</p>`,
          check: {
            type: 'match',
            q: 'Ordne die Maßnahme dem Grundsatz der ISO 9241-110 zu.',
            pairs: [
              ['Vor dem Löschen kommt eine Sicherheitsabfrage.', 'Robustheit gegen Benutzungsfehler'],
              ['Neben dem Datumsfeld steht „TT.MM.JJJJ“.', 'Selbstbeschreibungsfähigkeit'],
              ['Jeder Dialog hat „Abbrechen“ und „Zurück“.', 'Steuerbarkeit'],
              ['Der Speichern-Knopf ist in allen Masken unten rechts.', 'Erwartungskonformität'],
            ],
            explain:
              'Sicherheitsabfrage verhindert Fehler, die Formatangabe beschreibt das Feld, Abbrechen und Zurück geben Kontrolle, gleiche Position entspricht der Erwartung.',
          },
        },
        {
          h: 'Corporate Identity in der Oberfläche',
          body: `<p>Die <b>Corporate Identity</b> (CI) ist das einheitliche Bild eines Unternehmens nach außen und innen. In der Software zeigt sie sich vor allem im <b>Corporate Design</b> (CD):</p>
<ul><li><b>Logo</b> an fester Stelle, meist oben links</li>
<li><b>Hausfarben</b> für Kopfzeile und Schaltflächen, mit genug Kontrast</li>
<li><b>Hausschrift</b> oder festgelegte Ersatzschrift</li>
<li>einheitliche <b>Symbole</b>, Abstände und Sprache (Du oder Sie, Fachbegriffe)</li></ul>
<p>Vorteile: Wiedererkennung, professioneller Eindruck, Vertrauen, Nutzer finden sich in allen Programmen der Firma schnell zurecht. Die Vorgaben stehen im <b>Styleguide</b> des Unternehmens.</p>
<div class="merke"><b>Merke:</b> Wenn CI-Farben und Barrierefreiheit kollidieren, z. B. hellgrüne Schrift auf weißem Grund, geht der Kontrast vor. Man nimmt eine dunklere Variante der Hausfarbe.</div>`,
          check: {
            type: 'mc',
            q: 'Was gehört zur Corporate Identity einer Bildschirmmaske?',
            options: [
              'Firmenlogo, Hausfarben und einheitliche Schrift',
              'Die Taktfrequenz der CPU',
              'Die Anzahl der Datenbanktabellen',
              'Das Betriebssystem des Servers',
            ],
            answer: 0,
            explain: 'Die CI bestimmt das einheitliche Erscheinungsbild: Logo, Farben, Schriften, Symbole und Sprache.',
          },
        },
        {
          h: 'Barrierefreie Masken',
          body: `<p>Software und Webseiten sollen von <b>allen</b> genutzt werden können, auch von Menschen mit Seh-, Hör-, motorischen oder kognitiven Einschränkungen. Grundlagen sind die <b>WCAG</b> (Web Content Accessibility Guidelines) und in Deutschland die <b>BITV 2.0</b> für öffentliche Stellen sowie das <b>Barrierefreiheitsstärkungsgesetz</b> (BFSG) für viele Produkte und Dienstleistungen seit 2025.</p>
<p>Die vier Prinzipien der WCAG:</p>
<table class="t"><thead><tr><th>Prinzip</th><th>Umsetzung in einer Maske</th></tr></thead><tbody>
<tr><td><b>wahrnehmbar</b></td><td>Kontrast für Text mindestens <b>4,5 : 1</b>, Alternativtext für Bilder, Information nie nur über Farbe, Schrift vergrößerbar</td></tr>
<tr><td><b>bedienbar</b></td><td>alles mit der <b>Tastatur</b> erreichbar, sichtbarer Fokus, große Klickflächen, genug Zeit</td></tr>
<tr><td><b>verständlich</b></td><td>einfache Sprache, jedes Feld hat eine <b>Beschriftung</b> (Label), klare Fehlermeldungen mit Lösung</td></tr>
<tr><td><b>robust</b></td><td>sauberer Code, damit <b>Screenreader</b> und andere Hilfsmittel die Maske lesen können</td></tr></tbody></table>
<div class="fehler"><b>Typische Mängel:</b> graue Schrift auf grauem Grund, Felder nur mit Platzhaltertext statt Beschriftung, Fehler nur als roter Rahmen, Funktionen nur mit der Maus erreichbar, CAPTCHA nur als Bild.</div>
<div class="bsp"><b>Eine Maske verbessern:</b> Das Formular „Urlaub beantragen“ hat zwei Felder ohne Beschriftung und einen Knopf „OK“ in Hellgrau. Falsche Eingaben melden „Fehler 17“.<br>
<b>Mangel 1:</b> keine Beschriftung → „Erster Urlaubstag (TT.MM.JJJJ)“ über das Feld schreiben.<br>
<b>Mangel 2:</b> Knopf unklar und kontrastarm → „Antrag senden“ in dunkler Hausfarbe mit weißer Schrift.<br>
<b>Mangel 3:</b> Meldung unverständlich → „Der letzte Urlaubstag muss nach dem ersten liegen.“<br>
<b>Mangel 4:</b> kein Zurück → Knopf „Abbrechen“ ergänzen.</div>
<p>In der Prüfung nennst du immer drei Dinge: den <b>Mangel</b>, <b>warum</b> er stört und die <b>Verbesserung</b>.</p>`,
          check: {
            type: 'multi',
            q: 'Welche Mängel verletzen die Barrierefreiheit einer Eingabemaske?',
            options: [
              'Fehlerhafte Felder werden nur rot umrandet.',
              'Die Maske lässt sich komplett mit der Tastatur bedienen.',
              'Hellgraue Schrift auf weißem Hintergrund',
              'Jedes Eingabefeld hat eine sichtbare Beschriftung.',
            ],
            answer: [0, 2],
            explain:
              'Farbe allein und zu wenig Kontrast schließen Menschen mit Sehschwäche aus. Tastaturbedienung und Beschriftungen sind gerade gefordert.',
          },
        },
      ],
    },
    // ------------------------------------------------------------ 14
    {
      id: 'l14',
      tk: 8,
      title: 'Relationale Datenbanken und einfache ER-Modelle',
      min: 48,
      goal: 'Du kannst Grundbegriffe relationaler Datenbanken erklären, ein einfaches ER-Modell mit Entitäten, Attributen und Beziehungen erstellen, Kardinalitäten bestimmen und es in Tabellen mit Primär- und Fremdschlüsseln überführen.',
      sum: [
        'Relationale Datenbank: Daten in Tabellen (Relationen) aus Zeilen (Datensätze) und Spalten (Attribute).',
        'Primärschlüssel (PK): identifiziert jeden Datensatz eindeutig. Fremdschlüssel (FK): verweist auf den PK einer anderen Tabelle.',
        'ER-Modell: Entitätstypen (Rechteck), Attribute (Ellipse, Schlüssel unterstrichen), Beziehungen (Raute).',
        'Kardinalitäten: 1:1, 1:n, n:m.',
        'Umsetzung: Bei 1:n kommt der Fremdschlüssel auf die n-Seite. n:m braucht eine Zwischentabelle mit beiden Fremdschlüsseln.',
      ],
      feyn: {
        q: 'Warum braucht eine n:m-Beziehung zwischen Schüler und Kurs eine eigene Tabelle?',
        a: 'Ein Schüler belegt mehrere Kurse und ein Kurs hat mehrere Schüler. Schreibt man die Kurse in die Schülertabelle, braucht man beliebig viele Spalten oder doppelte Zeilen. Deshalb legt man eine Tabelle „Belegung“ an. Jede Zeile verbindet genau einen Schüler mit genau einem Kurs über zwei Fremdschlüssel.',
      },
      sections: [
        {
          h: 'Grundbegriffe relationaler Datenbanken',
          body: `<p>In einer <b>relationalen Datenbank</b> stehen die Daten in <b>Tabellen</b> (Relationen). Verwaltet wird sie von einem <b>Datenbankmanagementsystem</b> (DBMS) wie MySQL, MariaDB, PostgreSQL oder Microsoft SQL Server. Abgefragt wird mit <b>SQL</b>.</p>
<table class="t"><thead><tr><th>Begriff</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>Tabelle (Relation)</td><td>Daten eines Typs, z. B. alle Kunden</td></tr>
<tr><td>Zeile (Datensatz, Tupel)</td><td>ein einzelner Kunde</td></tr>
<tr><td>Spalte (Attribut, Feld)</td><td>eine Eigenschaft, z. B. Nachname</td></tr>
<tr><td><b>Primärschlüssel</b> (PK)</td><td>Attribut, das jeden Datensatz <b>eindeutig</b> kennzeichnet, z. B. KundenNr. Darf nicht leer und nicht doppelt sein.</td></tr>
<tr><td><b>Fremdschlüssel</b> (FK)</td><td>Attribut, das auf den Primärschlüssel einer <b>anderen</b> Tabelle verweist und so die Tabellen verbindet</td></tr></tbody></table>
<div class="bsp"><b>Kunde</b>(<u>KundenNr</u>, Name, Ort)<br><b>Bestellung</b>(<u>BestellNr</u>, Datum, <i>KundenNr</i>)<br>KundenNr in Bestellung ist der Fremdschlüssel. Jede Bestellung weiß so, zu welchem Kunden sie gehört.</div>
<p><b>Warum mehrere Tabellen?</b> Steht der Kundenname in jeder Bestellung, gibt es <b>Redundanz</b> (doppelte Daten). Ändert sich die Adresse, muss man sie an vielen Stellen ändern, und vergisst man eine, sind die Daten widersprüchlich (Anomalie).</p>
<p><b>So sehen die Tabellen mit Daten aus:</b></p>
<table class="t"><thead><tr><th>Kunde: KundenNr (PK)</th><th>Name</th><th>Ort</th></tr></thead><tbody>
<tr><td>1</td><td>Keller GmbH</td><td>Köln</td></tr>
<tr><td>2</td><td>Lenz KG</td><td>Bonn</td></tr></tbody></table>
<table class="t"><thead><tr><th>Bestellung: BestellNr (PK)</th><th>Datum</th><th>KundenNr (FK)</th></tr></thead><tbody>
<tr><td>501</td><td>03.02.</td><td>1</td></tr>
<tr><td>502</td><td>04.02.</td><td>2</td></tr>
<tr><td>503</td><td>09.02.</td><td>1</td></tr></tbody></table>
<p>Kunde 1 hat zwei Bestellungen (501 und 503). Sein Name steht trotzdem nur <b>einmal</b> in der Datenbank. Eine Bestellung mit KundenNr 7 wäre ein Fehler, denn diesen Kunden gibt es nicht. Die Datenbank kann das verhindern (referenzielle Integrität).</p>`,
          check: {
            type: 'mc',
            q: 'Was ist ein Fremdschlüssel?',
            options: [
              'Ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist',
              'Ein Passwort für den Zugriff auf die Datenbank',
              'Ein Attribut, das in jeder Tabelle doppelt vorkommen muss',
              'Der Name der Datenbank',
            ],
            answer: 0,
            explain:
              'Der Fremdschlüssel verbindet zwei Tabellen, indem er den Primärschlüssel der anderen Tabelle speichert.',
          },
        },
        {
          h: 'Das ER-Modell: Entitäten, Attribute, Beziehungen',
          body: `<p>Bevor man Tabellen anlegt, plant man die Daten mit einem <b>Entity-Relationship-Modell</b> (ER-Modell). Es ist unabhängig vom DBMS und auch für Kunden verständlich.</p>
<table class="t"><thead><tr><th>Element</th><th>Symbol (Chen-Notation)</th><th>Beispiel</th></tr></thead><tbody>
<tr><td><b>Entitätstyp</b>: Art von Objekten der realen Welt</td><td>Rechteck</td><td>Kunde, Artikel</td></tr>
<tr><td><b>Attribut</b>: Eigenschaft</td><td>Ellipse; Schlüsselattribut <u>unterstrichen</u></td><td><u>KundenNr</u>, Name</td></tr>
<tr><td><b>Beziehung</b>: Zusammenhang</td><td>Raute mit Verb</td><td>Kunde „bestellt“ Artikel</td></tr>
<tr><td><b>Kardinalität</b></td><td>1, n oder m an den Linien</td><td>1 : n</td></tr></tbody></table>
<svg class="uml" viewBox="0 0 520 120" role="img" aria-label="ER-Modell Kunde erteilt Bestellung">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="20" y="60" width="110" height="40"/><path d="M220 80l40-24 40 24-40 24z"/><rect x="390" y="60" width="110" height="40"/>
<path d="M130 80h90M300 80h90"/><ellipse cx="75" cy="22" rx="48" ry="16"/><ellipse cx="445" cy="22" rx="48" ry="16"/>
<path d="M75 38v22M445 38v22"/></g>
<g fill="currentColor" font-size="13" text-anchor="middle">
<text x="75" y="84">Kunde</text><text x="260" y="84">erteilt</text><text x="445" y="84">Bestellung</text>
<text x="75" y="26" text-decoration="underline">KundenNr</text><text x="445" y="26" text-decoration="underline">BestellNr</text>
<text x="150" y="72">1</text><text x="372" y="72">n</text></g></svg>
<p>Gelesen: Ein Kunde erteilt <b>n</b> (beliebig viele) Bestellungen. Eine Bestellung wird von genau <b>1</b> Kunden erteilt.</p>`,
          check: {
            type: 'mc',
            q: 'Wie wird im ER-Modell nach Chen eine Beziehung dargestellt?',
            options: ['Als Raute', 'Als Rechteck', 'Als Ellipse', 'Als Strichmännchen'],
            answer: 0,
            explain:
              'Rechteck = Entitätstyp, Ellipse = Attribut, Raute = Beziehung. Strichmännchen gibt es im Anwendungsfalldiagramm der UML.',
          },
        },
        {
          h: 'Kardinalitäten und Überführung in Tabellen',
          body: `<table class="t"><thead><tr><th>Kardinalität</th><th>Bedeutung</th><th>Beispiel</th><th>Umsetzung in Tabellen</th></tr></thead><tbody>
<tr><td><b>1:1</b></td><td>einem Objekt ist höchstens ein anderes zugeordnet</td><td>Mitarbeiter – Dienstwagen</td><td>Fremdschlüssel in eine der beiden Tabellen (oft zusammenlegen)</td></tr>
<tr><td><b>1:n</b></td><td>einem Objekt sind viele andere zugeordnet, umgekehrt nur eins</td><td>Abteilung – Mitarbeiter</td><td>Fremdschlüssel auf die <b>n-Seite</b>: Mitarbeiter bekommt AbteilungsNr</td></tr>
<tr><td><b>n:m</b></td><td>viele zu vielen</td><td>Schüler – Kurs</td><td>eigene <b>Zwischentabelle</b> mit beiden Fremdschlüsseln, die zusammen den Primärschlüssel bilden</td></tr></tbody></table>
<div class="bsp"><b>n:m umsetzen:</b><br>
<b>Schueler</b>(<u>SchuelerNr</u>, Name)<br>
<b>Kurs</b>(<u>KursNr</u>, Titel)<br>
<b>Belegung</b>(<u><i>SchuelerNr</i>, <i>KursNr</i></u>, Note)<br>
Die Note gehört weder zum Schüler allein noch zum Kurs allein, sondern zur Belegung.</div>
<div class="merke"><b>So gehst du in der Prüfung vor:</b> 1. Substantive im Text als Entitäten finden. 2. Eigenschaften als Attribute, Schlüssel festlegen. 3. Verben als Beziehungen. 4. Für jede Beziehung beide Richtungen fragen: „Wie viele B hat ein A? Wie viele A hat ein B?“ 5. In Tabellen überführen.</div>
<div class="bsp"><b>Komplettes Beispiel:</b> „Techniker reparieren Geräte. Ein Techniker repariert viele Geräte, ein Gerät kann von mehreren Technikern repariert werden. Zu jeder Reparatur wird das Datum notiert. Jedes Gerät gehört genau einem Kunden, ein Kunde kann viele Geräte haben.“<br>
<b>Entitäten:</b> Techniker, Gerät, Kunde.<br>
<b>Beziehungen:</b> Techniker – Gerät ist n:m, Kunde – Gerät ist 1:n.<br>
<b>Tabellen:</b><br>
Techniker(<u>TechnikerNr</u>, Name)<br>
Kunde(<u>KundenNr</u>, Name)<br>
Geraet(<u>GeraeteNr</u>, Bezeichnung, <i>KundenNr</i>)<br>
Reparatur(<u>ReparaturNr</u>, <i>TechnikerNr</i>, <i>GeraeteNr</i>, Datum)<br>
Die Zwischentabelle hat hier einen eigenen Schlüssel, weil derselbe Techniker dasselbe Gerät mehrmals reparieren kann.</div>`,
          check: {
            type: 'mc',
            q: 'Ein Artikel kann in vielen Bestellungen vorkommen, eine Bestellung enthält viele Artikel. Wie setzt du das in Tabellen um?',
            options: [
              'Mit einer Zwischentabelle Bestellposition, die BestellNr und ArtikelNr als Fremdschlüssel enthält',
              'ArtikelNr als Fremdschlüssel in die Tabelle Bestellung',
              'BestellNr als Fremdschlüssel in die Tabelle Artikel',
              'Alle Daten in eine einzige Tabelle',
            ],
            answer: 0,
            explain:
              'Das ist eine n:m-Beziehung. Sie braucht eine Zwischentabelle. Dort passt auch die Menge pro Artikel und Bestellung hinein.',
          },
        },
      ],
    },
  ],
  questions: [
    // ---------------- TK 1: konzeptionieren, konfigurieren, testen, dokumentieren
    {
      id: 'q1',
      tk: 1,
      lv: 1,
      type: 'match',
      q: 'Ordne das Dokument seinem Ersteller zu.',
      pairs: [
        ['Lastenheft', 'Auftraggeber'],
        ['Pflichtenheft', 'Auftragnehmer'],
      ],
      explain:
        'Der Auftraggeber beschreibt im Lastenheft, was er will. Der Auftragnehmer beschreibt im Pflichtenheft, wie er es umsetzt.',
    },
    {
      id: 'q2',
      tk: 1,
      lv: 1,
      type: 'multi',
      q: 'Welche Anforderungen sind nicht-funktional?',
      options: [
        'Die Seite lädt in unter 2 Sekunden.',
        'Das System erstellt eine Rechnung als PDF.',
        'Die Software ist mit Screenreader bedienbar.',
        'Der Nutzer kann ein Ticket anlegen.',
      ],
      answer: [0, 2],
      explain:
        'Nicht-funktionale Anforderungen beschreiben Qualität (Leistung, Barrierefreiheit). Funktionale beschreiben, was das System tut.',
    },
    {
      id: 'q3',
      tk: 1,
      lv: 2,
      type: 'order',
      q: 'Bringe die Schritte einer Bedarfsanalyse in die richtige Reihenfolge.',
      items: [
        'Ist-Zustand aufnehmen',
        'Schwachstellen ermitteln',
        'Soll-Zustand festlegen',
        'Anforderungen ableiten und priorisieren',
      ],
      explain:
        'Erst schauen, was da ist und was nicht passt, dann das Ziel festlegen und daraus die Anforderungen ableiten.',
    },
    {
      id: 'q4',
      tk: 1,
      lv: 2,
      type: 'num',
      q: 'Wie viele nutzbare Hostadressen hat ein Netz mit dem Präfix /26?',
      answer: 62,
      tol: 0,
      unit: 'Hosts',
      explain: '32 − 26 = 6 Hostbits. 2⁶ = 64 Adressen, minus Netz- und Broadcastadresse = 62.',
    },
    {
      id: 'q5',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein PC zeigt die Adresse 169.254.33.10. Was ist die wahrscheinlichste Ursache?',
      options: [
        'Er hat keinen DHCP-Server erreicht.',
        'Er hat eine gültige öffentliche Adresse.',
        'Der DNS-Server ist falsch eingetragen.',
        'Die IPv6-Adresse ist doppelt vergeben.',
      ],
      answer: 0,
      explain: '169.254.x.x ist eine APIPA-Adresse. Windows vergibt sie sich selbst, wenn kein DHCP-Server antwortet.',
    },
    {
      id: 'q6',
      tk: 1,
      lv: 1,
      type: 'mc',
      q: 'Welche IPv4-Adresse gehört zu einem privaten Adressbereich?',
      options: ['172.20.5.9', '8.8.8.8', '193.99.144.80', '172.32.0.1'],
      answer: 0,
      explain:
        'Privat sind 10.0.0.0/8, 172.16.0.0 bis 172.31.255.255 und 192.168.0.0/16. 172.32.0.1 liegt knapp außerhalb.',
    },
    {
      id: 'q7',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Welche IPv6-Adresse ist korrekt gekürzt aus fe80:0000:0000:0000:0a12:0000:0000:0001?',
      options: ['fe80::a12:0:0:1', 'fe80::a12::1', 'fe8::a12:0:0:1', 'fe80:0:a12::1'],
      answer: 0,
      explain:
        ':: darf nur einmal stehen, hier für die längste Nullfolge (drei Blöcke). Führende Nullen fallen weg: 0a12 → a12. 0000 wird zu 0.',
    },
    {
      id: 'q8',
      tk: 1,
      lv: 2,
      type: 'match',
      q: 'Ordne den Dienst seinem Standardport zu.',
      pairs: [
        ['SSH', '22'],
        ['RDP', '3389'],
        ['HTTPS', '443'],
      ],
      explain: 'SSH 22, Remote Desktop 3389, HTTPS 443.',
    },
    {
      id: 'q9',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Ein neuer Datenträger mit 4 TB soll als Systemplatte in einem UEFI-Rechner genutzt werden. Welche Partitionstabelle wählst du?',
      options: ['GPT', 'MBR', 'FAT32', 'APIPA'],
      answer: 0,
      explain:
        'MBR kann höchstens 2 TB verwalten. UEFI-Systeme booten von GPT. FAT32 ist ein Dateisystem, keine Partitionstabelle.',
    },
    {
      id: 'q10',
      tk: 1,
      lv: 3,
      type: 'multi',
      q: 'Was gehört in die Dokumentation eines neu eingerichteten Arbeitsplatzrechners?',
      options: [
        'Gerätename und Seriennummer',
        'IP-Konfiguration',
        'installierte Software mit Lizenzen',
        'das Passwort des Benutzers im Klartext',
      ],
      answer: [0, 1, 2],
      explain:
        'Gerät, Netzwerk, Software und Lizenzen gehören in die Dokumentation. Passwörter nie im Klartext dokumentieren.',
    },
    // ---------------- TK 2: Hardware
    {
      id: 'q11',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Wodurch zeichnet sich ein Thin Client aus?',
      options: [
        'Ein schlankes Endgerät, bei dem Programme auf einem Server laufen',
        'Ein besonders leichtes Notebook mit eigener Grafikkarte',
        'Ein Tablet ohne Bildschirm',
        'Ein Server mit wenig Arbeitsspeicher',
      ],
      answer: 0,
      explain:
        'Ein Thin Client zeigt nur an und nimmt Eingaben an. Rechenleistung und Daten liegen zentral auf dem Server.',
    },
    {
      id: 'q12',
      tk: 2,
      lv: 2,
      type: 'match',
      q: 'Ordne die Geräteklasse dem passenden Einsatz zu.',
      pairs: [
        ['Außendienst mit Präsentationen beim Kunden', 'Notebook'],
        ['Callcenter mit 60 gleichen Arbeitsplätzen und zentraler Verwaltung', 'Thin Client'],
        ['Empfangstheke mit wenig Platz', 'All-in-One-PC'],
        ['Lagerinventur am Regal', 'robustes Tablet'],
      ],
      explain:
        'Mobil zum Kunden: Notebook. Viele gleiche Plätze: Thin Clients. Wenig Platz: All-in-One. Im Lager mobil und robust: Tablet.',
    },
    {
      id: 'q13',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Welche Vorteile hat ein Thin-Client-Arbeitsplatz gegenüber einem Desktop-PC?',
      options: [
        'zentrale Verwaltung und Updates',
        'geringerer Stromverbrauch am Arbeitsplatz',
        'arbeitet ohne Netzwerkverbindung voll weiter',
        'Daten liegen nicht auf dem Endgerät',
      ],
      answer: [0, 1, 3],
      explain:
        'Thin Clients sind zentral verwaltet, sparsam und speichern keine Daten lokal. Ohne Netzwerk funktionieren sie aber nicht.',
    },
    {
      id: 'q14',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Welches Hilfsmittel gibt Bildschirmtext für blinde Menschen in Blindenschrift aus?',
      options: ['Braillezeile', 'Trackball', 'Grafiktablett', 'Dockingstation'],
      answer: 0,
      explain: 'Die Braillezeile zeigt Text mit fühlbaren Punkten in Blindenschrift.',
    },
    {
      id: 'q15',
      tk: 2,
      lv: 2,
      type: 'mc',
      q: 'Ein Grafikbüro überträgt täglich große Videodateien vom Arbeitsplatz zum Server. Wie schließt du den Arbeitsplatz an?',
      options: [
        'Per LAN-Kabel mit Gigabit oder schneller',
        'Per WLAN im Gäste-Netz',
        'Per Bluetooth',
        'Über einen USB-Stick',
      ],
      answer: 0,
      explain: 'Für große Datenmengen ist eine kabelgebundene Verbindung schneller, stabiler und störungsfrei.',
    },
    {
      id: 'q16',
      tk: 2,
      lv: 3,
      type: 'multi',
      q: 'Eine Mitarbeiterin mit starker Sehschwäche bekommt einen neuen Arbeitsplatz. Was stellst du bereit?',
      options: [
        'großen Monitor mit hoher Auflösung',
        'Vergrößerungssoftware',
        'Tastatur mit großer, kontrastreicher Beschriftung',
        'besonders kleinen Monitor, damit der Blick nicht wandert',
      ],
      answer: [0, 1, 2],
      explain:
        'Große Darstellung, Vergrößerung und kontrastreiche Tasten helfen bei Sehschwäche. Ein kleiner Monitor verschlechtert die Lesbarkeit.',
    },
    {
      id: 'q17',
      tk: 2,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Vorteil eines stationären Arbeitsplatzes mit Desktop-PC gegenüber einem Notebook?',
      options: [
        'Besser aufrüstbar und ergonomischer mit großem Monitor',
        'Man kann ihn leicht mitnehmen.',
        'Er hat einen eingebauten Akku.',
        'Er braucht keinen Strom.',
      ],
      answer: 0,
      explain:
        'Desktop-PCs lassen sich gut aufrüsten und werden mit großem Monitor, Tastatur und Maus ergonomisch genutzt. Mobil ist das Notebook.',
    },
    // ---------------- TK 3: Software
    {
      id: 'q18',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Was ist eine IDE?',
      options: [
        'Eine Entwicklungsumgebung mit Editor, Compiler, Debugger und mehr in einem Programm',
        'Eine Festplattenschnittstelle für SSDs',
        'Eine Lizenzart für Open-Source-Software',
        'Ein Netzwerkprotokoll',
      ],
      answer: 0,
      explain: 'IDE = Integrated Development Environment. Sie bündelt alle Werkzeuge zum Programmieren.',
    },
    {
      id: 'q19',
      tk: 3,
      lv: 2,
      type: 'multi',
      q: 'Welche Aussagen gelten für Standardsoftware?',
      options: [
        'Sie ist sofort verfügbar.',
        'Sie ist günstiger als eine Eigenentwicklung.',
        'Sie passt immer genau zu jedem Ablauf.',
        'Der Hersteller liefert Updates.',
      ],
      answer: [0, 1, 3],
      explain:
        'Standardsoftware ist schnell verfügbar, günstig und wird gepflegt. Oft muss man aber seine Abläufe anpassen.',
    },
    {
      id: 'q20',
      tk: 3,
      lv: 1,
      type: 'match',
      q: 'Ordne das Merkmal zu.',
      pairs: [
        ['Quelltext offen und veränderbar', 'Open Source'],
        ['Quelltext geheim, Nutzung nach Herstellerlizenz', 'proprietäre Software'],
      ],
      explain:
        'Bei Open Source ist der Quelltext offen. Proprietäre Software gehört dem Hersteller, der Quelltext bleibt geheim.',
    },
    {
      id: 'q21',
      tk: 3,
      lv: 2,
      type: 'mc',
      q: 'Ein Ordner ist im Netz mit „Vollzugriff“ freigegeben, die NTFS-Rechte erlauben der Gruppe „Vertrieb“ aber nur „Lesen“. Was darf der Vertrieb über das Netzwerk?',
      options: ['Nur lesen', 'Alles', 'Lesen und löschen', 'Nichts'],
      answer: 0,
      explain: 'Beim Zugriff über das Netz gilt die strengere der beiden Berechtigungen, hier „Lesen“.',
    },
    {
      id: 'q22',
      tk: 3,
      lv: 2,
      type: 'match',
      q: 'Ordne das Beurteilungskriterium der Frage zu.',
      pairs: [
        ['Lässt sich die Software an unsere Abläufe anpassen?', 'Anpassbarkeit'],
        ['Werden Fehler schnell behoben, gibt es noch lange Updates?', 'Wartbarkeit'],
        ['Kann sie Daten mit dem ERP-System austauschen?', 'Schnittstellen'],
      ],
      explain:
        'Anpassbarkeit = Einstellen und Erweitern, Wartbarkeit = Pflege und Updates, Schnittstellen = Datenaustausch.',
    },
    {
      id: 'q23',
      tk: 3,
      lv: 3,
      type: 'multi',
      q: 'Ein Unternehmen will einen KI-Assistenten für Kundenanfragen einführen. Was prüfst du vorher?',
      options: [
        'Wo werden die Eingaben verarbeitet und gespeichert?',
        'Gibt es einen Vertrag zur Auftragsverarbeitung nach DSGVO?',
        'Werden die Eingaben zum Training des Modells verwendet?',
        'Ob die Antworten nie geprüft werden müssen',
      ],
      answer: [0, 1, 2],
      explain:
        'Datenschutz und Verwendung der Daten müssen geklärt sein. KI-Antworten muss ein Mensch prüfen, weil sie falsch sein können.',
    },
    {
      id: 'q24',
      tk: 3,
      lv: 1,
      type: 'mc',
      q: 'Welche Aufgabe gehört NICHT zum Betriebssystem?',
      options: ['Briefe gestalten', 'Arbeitsspeicher verwalten', 'Dateien verwalten', 'Benutzerrechte verwalten'],
      answer: 0,
      explain:
        'Briefe gestaltet man mit Anwendungssoftware wie einer Textverarbeitung. Die anderen Aufgaben erledigt das Betriebssystem.',
    },
    // ---------------- TK 4: Urheberrecht und Lizenzen
    {
      id: 'q25',
      tk: 4,
      lv: 1,
      type: 'mc',
      q: 'Wann entsteht der urheberrechtliche Schutz für ein Programm?',
      options: [
        'Automatisch mit der Erstellung',
        'Erst nach Anmeldung beim Patentamt',
        'Erst mit einem ©-Zeichen im Code',
        'Erst nach dem Verkauf',
      ],
      answer: 0,
      explain: 'Das Urheberrecht entsteht automatisch. Eine Anmeldung oder ein Zeichen ist nicht nötig.',
    },
    {
      id: 'q26',
      tk: 4,
      lv: 1,
      type: 'num',
      q: 'Wie viele Jahre nach dem Tod des Urhebers endet der Urheberrechtsschutz in Deutschland?',
      answer: 70,
      tol: 0,
      unit: 'Jahre',
      explain: 'Der Schutz endet 70 Jahre nach dem Tod des Urhebers.',
    },
    {
      id: 'q27',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Ein Kunde kauft einen gebrauchten PC und will die darauf vorhandene OEM-Windows-Lizenz auf seinen neuen Rechner übertragen. Was sagst du?',
      options: [
        'Nach den Lizenzbedingungen geht das nicht, die OEM-Lizenz ist an die ursprüngliche Hardware gebunden.',
        'Das geht immer, Lizenzen sind frei übertragbar.',
        'OEM-Lizenzen sind Open Source.',
        'Eine OEM-Lizenz gilt für beliebig viele Geräte.',
      ],
      answer: 0,
      explain: 'OEM-Lizenzen werden mit Hardware verkauft und sind an dieses Gerät gebunden.',
    },
    {
      id: 'q28',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Euer Unternehmen ändert ein GPL-lizenziertes Programm und verkauft es an Kunden. Was müsst ihr beachten?',
      options: [
        'Die geänderte Version muss ebenfalls unter der GPL mit Quelltext weitergegeben werden.',
        'Ihr dürft den Quelltext geheim halten.',
        'GPL-Software darf man nicht verändern.',
        'Ihr müsst nichts beachten.',
      ],
      answer: 0,
      explain:
        'Das ist das Copyleft der GPL: Wer verändert weitergibt, muss den Quelltext unter derselben Lizenz offenlegen.',
    },
    {
      id: 'q29',
      tk: 4,
      lv: 1,
      type: 'match',
      q: 'Ordne das Lizenzmodell zu.',
      pairs: [
        ['zahlen nach tatsächlicher Nutzung', 'Pay-per-Use'],
        ['fester Betrag pro Monat, Updates inklusive', 'Abonnement'],
        ['kostenlos testen, danach bezahlen', 'Shareware'],
      ],
      explain: 'Pay-per-Use rechnet nach Verbrauch ab, das Abo pauschal pro Zeitraum, Shareware nach einer Testphase.',
    },
    {
      id: 'q30',
      tk: 4,
      lv: 2,
      type: 'multi',
      q: 'Was darf ein berechtigter Nutzer nach dem UrhG auch ohne extra Zustimmung des Herstellers?',
      options: [
        'eine notwendige Sicherungskopie anlegen',
        'das Programm bestimmungsgemäß benutzen',
        'Kopien an Kollegen verschenken',
        'das Programm verändern und verkaufen',
      ],
      answer: [0, 1],
      explain:
        'Bestimmungsgemäße Nutzung und eine Sicherungskopie sind erlaubt. Weitergabe und Verkauf brauchen eine Lizenz.',
    },
    {
      id: 'q31',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'Cloud-Speicher kostet im Pay-per-Use 0,02 € pro GB und Monat. Ein Festpaket mit 1 TB kostet 12 € pro Monat. Ab wie vielen GB ist das Festpaket günstiger?',
      answer: 600,
      tol: 0,
      unit: 'GB',
      explain: '12 € ÷ 0,02 € pro GB = 600 GB. Ab mehr als 600 GB lohnt sich das Festpaket.',
    },
    {
      id: 'q32',
      tk: 4,
      lv: 2,
      type: 'mc',
      q: 'Was regelt eine EULA?',
      options: [
        'Die Nutzungsbedingungen zwischen Hersteller und Endnutzer',
        'Die Garantie für die Hardware',
        'Den Arbeitsvertrag des Programmierers',
        'Die IP-Adresse des Lizenzservers',
      ],
      answer: 0,
      explain: 'EULA = End User License Agreement, der Lizenzvertrag mit dem Endnutzer.',
    },
    // ---------------- TK 5: Installationen und Konfigurationen
    {
      id: 'q33',
      tk: 5,
      lv: 1,
      type: 'match',
      q: 'Ordne den Windows-Befehl dem Linux-Befehl mit gleicher Aufgabe zu.',
      pairs: [
        ['dir', 'ls'],
        ['copy', 'cp'],
        ['del', 'rm'],
      ],
      explain: 'dir/ls zeigen Ordnerinhalte, copy/cp kopieren, del/rm löschen.',
    },
    {
      id: 'q34',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Welche Rechte hat die Gruppe nach chmod 640 datei.txt?',
      options: ['nur lesen', 'lesen und schreiben', 'lesen, schreiben, ausführen', 'keine'],
      answer: 0,
      explain:
        'Die mittlere Ziffer 4 gilt für die Gruppe: nur lesen. Besitzer 6 = lesen und schreiben, andere 0 = nichts.',
    },
    {
      id: 'q35',
      tk: 5,
      lv: 3,
      type: 'num',
      q: 'Ein Skript soll für den Besitzer les-, schreib- und ausführbar sein, für die Gruppe les- und ausführbar, für andere gar nicht. Welche chmod-Zahl?',
      answer: 750,
      tol: 0,
      explain: 'Besitzer 4 + 2 + 1 = 7, Gruppe 4 + 1 = 5, andere 0.',
    },
    {
      id: 'q36',
      tk: 5,
      lv: 1,
      type: 'mc',
      q: 'Welcher Befehl zeigt unter Linux mit iproute2 die IP-Adressen aller Schnittstellen?',
      options: ['ip a', 'ipconfig /all', 'nslookup', 'mkdir'],
      answer: 0,
      explain: 'ip a (ip address) aus iproute2. ipconfig ist der Windows-Befehl.',
    },
    {
      id: 'q37',
      tk: 5,
      lv: 2,
      type: 'order',
      q: 'Ein Kunde hat kein Internet. Bringe die Tests in eine sinnvolle Reihenfolge, von unten nach oben.',
      items: [
        'Kabel und Verbindungsanzeige prüfen',
        'Mit ipconfig die IP-Konfiguration prüfen',
        'Das Standardgateway anpingen',
        'Eine IP-Adresse im Internet anpingen',
        'Mit nslookup die Namensauflösung prüfen',
      ],
      explain:
        'Von der physischen Verbindung über die Adresse, das lokale Netz und das Internet bis zum DNS. So grenzt man den Fehler ein.',
    },
    {
      id: 'q38',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'ping www.beispiel.de meldet „Host nicht gefunden“, ping auf die IP-Adresse des Servers funktioniert. Wo liegt der Fehler?',
      options: ['Bei der Namensauflösung (DNS)', 'Am Netzwerkkabel', 'An der Grafikkarte', 'Am DHCP-Lease'],
      answer: 0,
      explain: 'Die Verbindung steht, nur der Name wird nicht in eine IP-Adresse übersetzt. Das ist Aufgabe des DNS.',
    },
    {
      id: 'q39',
      tk: 5,
      lv: 1,
      type: 'order',
      q: 'Bringe den DHCP-Ablauf in die richtige Reihenfolge.',
      items: [
        'DHCP Discover vom Client',
        'DHCP Offer vom Server',
        'DHCP Request vom Client',
        'DHCP Acknowledge vom Server',
      ],
      explain: 'DORA: Discover, Offer, Request, Acknowledge.',
    },
    {
      id: 'q40',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Was ist der wichtigste Vorteil von WPA3-Enterprise gegenüber einem Pre-Shared Key?',
      options: [
        'Jeder meldet sich mit eigenen Zugangsdaten an und kann einzeln gesperrt werden.',
        'Es braucht kein Passwort.',
        'Es ist schneller.',
        'Es funktioniert ohne Access Point.',
      ],
      answer: 0,
      explain:
        'Mit 802.1X und RADIUS gibt es eigene Zugangsdaten pro Person. Verlässt jemand das Unternehmen, sperrt man nur sein Konto.',
    },
    {
      id: 'q41',
      tk: 5,
      lv: 2,
      type: 'mc',
      q: 'Eine Mitarbeiterin soll aus dem Homeoffice sicher auf Dateien im Firmennetz zugreifen. Was richtest du ein?',
      options: [
        'Ein Client-to-Site-VPN',
        'Eine offene Portfreigabe für SMB',
        'Ein Gäste-WLAN',
        'Einen zweiten DHCP-Server',
      ],
      answer: 0,
      explain:
        'Ein VPN baut einen verschlüsselten Tunnel ins Firmennetz. SMB direkt ins Internet freizugeben ist gefährlich.',
    },
    {
      id: 'q42',
      tk: 5,
      lv: 1,
      type: 'mc',
      q: "Was bewirkt alias ll='ls -l' in der Linux-Shell?",
      options: [
        'Der Befehl ll führt ab jetzt ls -l aus.',
        'Die Datei ll wird gelöscht.',
        'Der Benutzer ll wird angelegt.',
        'Alle Dateien werden aufgelistet und gelöscht.',
      ],
      answer: 0,
      explain: 'alias legt eine Abkürzung für einen längeren Befehl an.',
    },
    {
      id: 'q43',
      tk: 5,
      lv: 3,
      type: 'match',
      q: 'Ordne das Werkzeug der Fehlersuche zu.',
      pairs: [
        ['Wo bricht der Weg zum Server ab?', 'traceroute'],
        ['Welche MAC-Adresse hat 192.168.1.20?', 'arp -a'],
        ['Welche IP-Adresse hat intranet.firma.de?', 'nslookup'],
        ['Neue Adresse vom DHCP-Server holen', 'ipconfig /renew'],
      ],
      explain:
        'traceroute zeigt die Router auf dem Weg, arp die MAC-Zuordnung, nslookup fragt DNS, ipconfig /renew erneuert die DHCP-Adresse.',
    },
    {
      id: 'q44',
      tk: 5,
      lv: 2,
      type: 'multi',
      q: 'Worauf achtest du beim Einbau einer neuen SSD in einen Desktop-PC?',
      options: [
        'passende Schnittstelle (z. B. M.2 NVMe oder SATA)',
        'Netzstecker ziehen und gegen elektrostatische Entladung erden',
        'den PC im laufenden Betrieb öffnen, damit der Treiber sofort lädt',
        'danach im UEFI prüfen, ob die SSD erkannt wird',
      ],
      answer: [0, 1, 3],
      explain:
        'Kompatibilität prüfen, stromlos und geerdet arbeiten, danach Erkennung prüfen. Nie im laufenden Betrieb einbauen.',
    },
    // ---------------- TK 6: Programmiersprachen
    {
      id: 'q45',
      tk: 6,
      lv: 1,
      type: 'match',
      q: 'Ordne das Werkzeug seiner Aufgabe zu.',
      pairs: [
        ['übersetzt den gesamten Quellcode vorab in Maschinencode', 'Compiler'],
        ['führt den Code Zeile für Zeile zur Laufzeit aus', 'Interpreter'],
        ['verbindet Objektdateien und Bibliotheken zur ausführbaren Datei', 'Linker'],
      ],
      explain: 'Compiler übersetzt vorab, Interpreter zur Laufzeit, Linker setzt zusammen.',
    },
    {
      id: 'q46',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Warum läuft ein Java-Programm ohne neue Übersetzung auf Windows und Linux?',
      options: [
        'Es wird in Bytecode übersetzt, den die Java Virtual Machine auf jedem System ausführt.',
        'Java wird nie übersetzt.',
        'Windows und Linux haben denselben Maschinencode.',
        'Der Linker erzeugt beide Versionen gleichzeitig.',
      ],
      answer: 0,
      explain: 'Java-Bytecode ist plattformunabhängig. Die JVM des jeweiligen Systems führt ihn aus.',
    },
    {
      id: 'q47',
      tk: 6,
      lv: 1,
      type: 'match',
      q: 'Welcher Datentyp passt?',
      pairs: [
        ['Postleitzahl 01067', 'String'],
        ['Anzahl Lizenzen', 'Integer'],
        ['Ist das Konto gesperrt?', 'Boolean'],
      ],
      explain:
        'Die PLZ als Text, sonst geht die führende 0 verloren. Anzahl ist ganzzahlig. Gesperrt ja oder nein ist Boolean.',
    },
    {
      id: 'q48',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Ein Array hat 8 Elemente und der Index beginnt bei 0. Welchen Index hat das letzte Element?',
      options: ['7', '8', '1', '0'],
      answer: 0,
      explain: 'Bei 8 Elementen laufen die Indizes von 0 bis 7. Index 8 würde einen Laufzeitfehler auslösen.',
    },
    {
      id: 'q49',
      tk: 6,
      lv: 2,
      type: 'match',
      q: 'Welche Schleife oder Struktur passt am besten?',
      pairs: [
        ['alle 12 Monate eines Jahres durchgehen', 'for-Schleife'],
        ['Eingabe wiederholen, bis sie gültig ist', 'do-while-Schleife'],
        ['Zeilen lesen, solange die Datei noch Zeilen hat', 'while-Schleife'],
        ['je nach Wochentag eine andere Meldung', 'switch/case'],
      ],
      explain:
        'Feste Anzahl: for. Mindestens einmal: do-while. Vielleicht gar nicht: while. Viele Fälle eines Werts: switch/case.',
    },
    {
      id: 'q50',
      tk: 6,
      lv: 1,
      type: 'match',
      q: 'Ordne das Zeichen der Sichtbarkeit im Klassendiagramm zu.',
      pairs: [
        ['+', 'public'],
        ['−', 'private'],
        ['#', 'protected'],
      ],
      explain: '+ public (alle), − private (nur die Klasse), # protected (Klasse und Unterklassen).',
    },
    {
      id: 'q51',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Warum macht man Attribute einer Klasse meist private?',
      options: [
        'Damit sie nur über Methoden geändert werden, die ungültige Werte verhindern (Kapselung)',
        'Damit das Programm schneller läuft',
        'Weil der Compiler public nicht kennt',
        'Damit man keine Objekte erzeugen kann',
      ],
      answer: 0,
      explain: 'Kapselung schützt die Daten. Setter-Methoden können prüfen, ob ein Wert erlaubt ist.',
    },
    {
      id: 'q52',
      tk: 6,
      lv: 2,
      type: 'match',
      q: 'Ordne die Fehlerart zu.',
      pairs: [
        ['Fehlende schließende Klammer, Programm startet nicht', 'Syntaxfehler'],
        ['Division durch null bricht das Programm ab', 'Laufzeitfehler'],
        ['Rabatt wird bei 100 € statt ab 100 € gewährt', 'logischer Fehler'],
      ],
      explain:
        'Syntaxfehler meldet der Compiler. Laufzeitfehler treten beim Ausführen auf. Logische Fehler liefern still ein falsches Ergebnis.',
    },
    {
      id: 'q53',
      tk: 6,
      lv: 1,
      type: 'mc',
      q: 'Was ist ein Haltepunkt (Breakpoint) im Debugger?',
      options: [
        'Eine Stelle, an der das Programm anhält, damit man Variablen prüfen kann',
        'Ein Syntaxfehler',
        'Das Ende des Programms',
        'Eine Lizenzbedingung',
      ],
      answer: 0,
      explain:
        'Am Haltepunkt stoppt das Programm. Dann kann man Schritt für Schritt weitergehen und Variablen beobachten.',
    },
    {
      id: 'q54',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Ein Administrator will jeden Abend automatisch alte Logdateien löschen. Welche Sprache ist dafür typisch?',
      options: ['Eine Skriptsprache wie Bash oder PowerShell', 'HTML', 'UML', 'SQL'],
      answer: 0,
      explain:
        'Skriptsprachen automatisieren Aufgaben im Betriebssystem. HTML beschreibt Webseiten, UML ist eine Modellierungssprache.',
    },
    {
      id: 'q55',
      tk: 6,
      lv: 1,
      type: 'mc',
      q: 'Was unterscheidet ein Framework von einer Bibliothek?',
      options: [
        'Ein Framework gibt das Gerüst vor und ruft den eigenen Code auf.',
        'Ein Framework ist eine einzelne Funktion.',
        'Bibliotheken gibt es nur für Python.',
        'Frameworks werden nie aktualisiert.',
      ],
      answer: 0,
      explain: 'Eine Bibliothek ruft man selbst auf. Beim Framework ist es umgekehrt (Umkehr der Steuerung).',
    },
    {
      id: 'q56',
      tk: 6,
      lv: 3,
      type: 'mc',
      q: 'Was ist der Unterschied zwischen Klasse und Objekt?',
      options: [
        'Die Klasse ist der Bauplan, das Objekt ein konkretes Exemplar mit eigenen Werten.',
        'Ein Objekt enthält mehrere Klassen.',
        'Klassen gibt es nur in prozeduralen Sprachen.',
        'Es gibt keinen Unterschied.',
      ],
      answer: 0,
      explain: 'Aus einer Klasse erzeugt man beliebig viele Objekte (Instanzen), jedes mit eigenen Attributwerten.',
    },
    // ---------------- TK 7: Programmierwerkzeuge
    {
      id: 'q57',
      tk: 7,
      lv: 2,
      type: 'num',
      q: `Welcher Wert wird ausgegeben?<pre>a ← 3
b ← 5
WENN a &gt; b DANN
    c ← a − b
SONST
    c ← b − a
ENDE WENN
AUSGABE c * 2</pre>`,
      answer: 4,
      tol: 0,
      explain: '3 > 5 ist falsch, also c ← 5 − 3 = 2. Ausgabe 2 × 2 = 4.',
    },
    {
      id: 'q58',
      tk: 7,
      lv: 2,
      type: 'num',
      q: `Führe einen Schreibtischtest durch. Welchen Wert hat summe am Ende?<pre>summe ← 0
FÜR i ← 1 BIS 5
    summe ← summe + i * i
ENDE FÜR</pre>`,
      answer: 55,
      tol: 0,
      explain: '1 + 4 + 9 + 16 + 25 = 55.',
    },
    {
      id: 'q59',
      tk: 7,
      lv: 3,
      type: 'num',
      q: `Wie oft wird „Hallo“ ausgegeben?<pre>i ← 10
SOLANGE i &gt; 0
    AUSGABE "Hallo"
    i ← i − 3
ENDE SOLANGE</pre>`,
      answer: 4,
      tol: 0,
      explain:
        'i nimmt die Werte 10, 7, 4, 1 an, jedes Mal wird „Hallo“ ausgegeben. Danach ist i = −2, die Bedingung ist falsch.',
    },
    {
      id: 'q60',
      tk: 7,
      lv: 3,
      type: 'mc',
      q: `Der Code soll zählen, wie viele Werte im Array größer als 50 sind. Was ist falsch?<pre>anzahl ← 0
FÜR i ← 0 BIS länge(werte) − 1
    WENN werte[i] &gt; 50 DANN
        anzahl ← 1
    ENDE WENN
ENDE FÜR</pre>`,
      options: [
        'Statt anzahl ← 1 muss es anzahl ← anzahl + 1 heißen.',
        'Die Schleife muss bei 1 beginnen.',
        'Es muss werte[i] < 50 heißen.',
        'anzahl muss mit 1 starten.',
      ],
      answer: 0,
      explain: 'anzahl wird bei jedem Treffer auf 1 gesetzt statt hochgezählt. Am Ende steht höchstens 1 da.',
    },
    {
      id: 'q61',
      tk: 7,
      lv: 3,
      type: 'mc',
      q: `Der Code soll die Zahlen 1 bis 5 ausgeben, hängt aber für immer. Warum?<pre>i ← 1
SOLANGE i ≤ 5
    AUSGABE i
ENDE SOLANGE</pre>`,
      options: [
        'i wird in der Schleife nie erhöht, die Bedingung bleibt immer wahr.',
        'Die Bedingung muss i ≥ 5 lauten.',
        'AUSGABE ist kein gültiger Befehl.',
        'i muss mit 0 starten.',
      ],
      answer: 0,
      explain: 'Es fehlt i ← i + 1 im Schleifenkörper. Ohne Änderung bleibt i = 1, die Schleife endet nie.',
    },
    {
      id: 'q62',
      tk: 7,
      lv: 1,
      type: 'match',
      q: 'Ordne das UML-Diagramm seinem Zweck zu.',
      pairs: [
        ['Wer nutzt das System wofür?', 'Anwendungsfalldiagramm'],
        ['Welche Klassen mit welchen Attributen und Beziehungen gibt es?', 'Klassendiagramm'],
        ['Wie läuft ein Prozess Schritt für Schritt ab?', 'Aktivitätsdiagramm'],
      ],
      explain:
        'Use Case zeigt Akteure und Funktionen, das Klassendiagramm die Struktur, das Aktivitätsdiagramm den Ablauf.',
    },
    {
      id: 'q63',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Bei jedem „Geld abheben“ am Geldautomaten muss die PIN geprüft werden. Wie modellierst du das im Anwendungsfalldiagramm?',
      options: [
        '„Geld abheben“ «include» „PIN prüfen“',
        '„PIN prüfen“ «extend» „Geld abheben“',
        'Als Vererbung',
        'Als Komposition',
      ],
      answer: 0,
      explain: 'Die PIN-Prüfung findet immer statt. Das ist «include».',
    },
    {
      id: 'q64',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Was bedeutet die Multiplizität 1..* an einer Assoziation?',
      options: ['mindestens eins', 'genau eins', 'keins oder eins', 'höchstens eins'],
      answer: 0,
      explain: '1..* heißt: eins oder mehr, also mindestens eins.',
    },
    {
      id: 'q65',
      tk: 7,
      lv: 3,
      type: 'mc',
      q: 'Ein Haus besteht aus Räumen. Wird das Haus abgerissen, gibt es auch die Räume nicht mehr. Welche Beziehung zeichnest du im Klassendiagramm?',
      options: ['Komposition (gefüllte Raute am Haus)', 'Aggregation (leere Raute am Haus)', 'Vererbung', '«include»'],
      answer: 0,
      explain:
        'Die Teile existieren nicht ohne das Ganze. Das ist eine Komposition mit gefüllter Raute auf der Seite des Ganzen.',
    },
    {
      id: 'q66',
      tk: 7,
      lv: 1,
      type: 'match',
      q: 'Ordne das Symbol im Aktivitätsdiagramm zu.',
      pairs: [
        ['gefüllter Kreis', 'Start'],
        ['Raute', 'Verzweigung'],
        ['Rechteck mit runden Ecken', 'Aktion'],
        ['Kreis mit Punkt in der Mitte', 'Ende'],
      ],
      explain:
        'Start ist ein gefüllter Kreis, Ende ein Kreis mit Punkt, Entscheidungen sind Rauten, Aktionen abgerundete Rechtecke.',
    },
    {
      id: 'q67',
      tk: 7,
      lv: 2,
      type: 'multi',
      q: 'Welche Gestaltungsregeln machen eine Eingabemaske ergonomisch?',
      options: [
        'Felder in logischer Reihenfolge und sinnvoll gruppiert',
        'Fehlermeldungen direkt am Feld mit Hinweis zur Lösung',
        'möglichst viele Farben und Schriftarten',
        'Pflichtfelder nur durch rote Farbe kennzeichnen',
      ],
      answer: [0, 1],
      explain:
        'Ordnung und hilfreiche Fehlermeldungen unterstützen die Nutzer. Viele Farben lenken ab, und Farbe allein ist nicht barrierefrei.',
    },
    {
      id: 'q68',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Ein Formular löscht beim Klick auf „Löschen“ sofort alle Daten ohne Rückfrage. Gegen welchen Grundsatz der ISO 9241-110 verstößt es vor allem?',
      options: ['Robustheit gegen Benutzungsfehler', 'Erlernbarkeit', 'Corporate Identity', 'Aufgabenangemessenheit'],
      answer: 0,
      explain:
        'Ein versehentlicher Klick hat schwere Folgen. Eine Sicherheitsabfrage oder „Rückgängig“ würde den Fehler verhindern.',
    },
    {
      id: 'q69',
      tk: 7,
      lv: 1,
      type: 'num',
      q: 'Welches Kontrastverhältnis (x : 1) fordern die WCAG mindestens für normalen Text?',
      answer: 4.5,
      tol: 0,
      unit: ': 1',
      explain: 'Normaler Text braucht mindestens 4,5 : 1, großer Text mindestens 3 : 1.',
    },
    {
      id: 'q70',
      tk: 7,
      lv: 3,
      type: 'multi',
      q: 'Du prüfst eine Anmeldemaske auf Barrierefreiheit. Was ist ein Mangel?',
      options: [
        'Die Felder haben nur Platzhaltertext, keine Beschriftung.',
        'Der Anmelden-Knopf ist nur mit der Maus erreichbar.',
        'Das CAPTCHA gibt es nur als Bild.',
        'Die Fehlermeldung nennt das Feld und was fehlt.',
      ],
      answer: [0, 1, 2],
      explain:
        'Fehlende Labels, fehlende Tastaturbedienung und Bild-CAPTCHAs schließen Menschen aus. Eine klare Fehlermeldung ist gerade richtig.',
    },
    {
      id: 'q71',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Die Hausfarbe eines Kunden ist ein helles Gelb. Text in dieser Farbe auf Weiß ist kaum lesbar. Was tust du?',
      options: [
        'Eine dunklere Variante der Hausfarbe oder dunklen Text nutzen und den Kontrast prüfen',
        'Die Hausfarbe trotzdem für Text verwenden, CI geht vor',
        'Den Text kleiner machen',
        'Die Farbe nur für Fehlermeldungen nutzen',
      ],
      answer: 0,
      explain:
        'Lesbarkeit und Barrierefreiheit gehen vor. Die CI bleibt erkennbar, wenn man eine kontrastreiche Variante nutzt.',
    },
    // ---------------- TK 8: Relationale Datenbanken
    {
      id: 'q72',
      tk: 8,
      lv: 1,
      type: 'match',
      q: 'Ordne den Begriff aus der relationalen Datenbank zu.',
      pairs: [
        ['eine Zeile der Tabelle', 'Datensatz'],
        ['eine Spalte der Tabelle', 'Attribut'],
        ['kennzeichnet jede Zeile eindeutig', 'Primärschlüssel'],
        ['verweist auf eine andere Tabelle', 'Fremdschlüssel'],
      ],
      explain:
        'Zeilen sind Datensätze, Spalten Attribute. Der Primärschlüssel identifiziert, der Fremdschlüssel verbindet.',
    },
    {
      id: 'q73',
      tk: 8,
      lv: 1,
      type: 'match',
      q: 'Ordne das Symbol im ER-Modell (Chen) zu.',
      pairs: [
        ['Rechteck', 'Entitätstyp'],
        ['Ellipse', 'Attribut'],
        ['Raute', 'Beziehung'],
      ],
      explain: 'Entitätstypen sind Rechtecke, Attribute Ellipsen, Beziehungen Rauten.',
    },
    {
      id: 'q74',
      tk: 8,
      lv: 2,
      type: 'match',
      q: 'Bestimme die Kardinalität.',
      pairs: [
        ['Ein Mitarbeiter hat genau einen Dienstausweis, jeder Ausweis gehört einem Mitarbeiter.', '1:1'],
        ['Eine Abteilung hat viele Mitarbeiter, ein Mitarbeiter gehört zu einer Abteilung.', '1:n'],
        ['Ein Projekt hat viele Mitarbeiter, ein Mitarbeiter arbeitet in vielen Projekten.', 'n:m'],
      ],
      explain: 'Frage beide Richtungen: Wie viele B hat ein A, wie viele A hat ein B?',
    },
    {
      id: 'q75',
      tk: 8,
      lv: 2,
      type: 'mc',
      q: 'Zwischen Abteilung und Mitarbeiter besteht eine 1:n-Beziehung. Wo steht der Fremdschlüssel?',
      options: [
        'In der Tabelle Mitarbeiter (AbteilungsNr)',
        'In der Tabelle Abteilung (MitarbeiterNr)',
        'In einer Zwischentabelle',
        'In beiden Tabellen',
      ],
      answer: 0,
      explain:
        'Bei 1:n kommt der Fremdschlüssel auf die n-Seite. Jeder Mitarbeiter speichert, zu welcher Abteilung er gehört.',
    },
    {
      id: 'q76',
      tk: 8,
      lv: 3,
      type: 'multi',
      q: 'Schüler belegen Kurse (n:m), jede Belegung hat eine Note. Welche Attribute gehören in die Zwischentabelle „Belegung“?',
      options: ['SchuelerNr als Fremdschlüssel', 'KursNr als Fremdschlüssel', 'Note', 'Name des Schülers'],
      answer: [0, 1, 2],
      explain:
        'Die Zwischentabelle verbindet über beide Fremdschlüssel. Die Note gehört zur Belegung. Der Name steht nur in der Tabelle Schüler.',
    },
    {
      id: 'q77',
      tk: 8,
      lv: 2,
      type: 'mc',
      q: 'Warum speichert man die Kundenadresse nicht in jeder Bestellung mit?',
      options: [
        'Um Redundanz und widersprüchliche Daten (Anomalien) zu vermeiden',
        'Weil Adressen nicht gespeichert werden dürfen',
        'Weil Tabellen keine Texte speichern können',
        'Weil Bestellungen keinen Primärschlüssel haben',
      ],
      answer: 0,
      explain:
        'Doppelte Daten müssen bei Änderungen überall geändert werden. Vergisst man eine Stelle, widersprechen sich die Daten.',
    },
    {
      id: 'q78',
      tk: 8,
      lv: 1,
      type: 'mc',
      q: 'Welche Eigenschaft muss ein Primärschlüssel haben?',
      options: ['eindeutig und nicht leer', 'immer ein Text', 'in jeder Zeile gleich', 'immer aus zwei Spalten'],
      answer: 0,
      explain:
        'Der Primärschlüssel muss jeden Datensatz eindeutig kennzeichnen und darf nicht leer sein. Er kann aus einer oder mehreren Spalten bestehen.',
    },
    {
      id: 'q79',
      tk: 8,
      lv: 3,
      type: 'num',
      q: 'Ein ER-Modell hat die Entitätstypen Kunde, Artikel und Lager. Kunde – Artikel ist n:m, Artikel – Lager ist n:m. Wie viele Tabellen entstehen bei der Überführung?',
      answer: 5,
      tol: 0,
      unit: 'Tabellen',
      explain:
        'Drei Tabellen für die Entitätstypen und je eine Zwischentabelle für die beiden n:m-Beziehungen: 3 + 2 = 5.',
    },
    {
      id: 'qx1',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Welche Anforderung ist so formuliert, dass man sie bei der Abnahme prüfen kann?',
      options: [
        'Das Notebook soll schnell sein',
        'Der Akku hält bei Büroarbeit mindestens 8 Stunden',
        'Das Gerät soll modern aussehen',
        'Es soll genug Speicher haben',
      ],
      answer: 1,
      explain: 'Eine gute Anforderung ist messbar. „Schnell“, „modern“ und „genug“ versteht jeder anders.',
    },
    {
      id: 'qx2',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein PC hat die Adresse 192.168.5.100/27. Wie lautet seine Netzadresse?',
      options: ['192.168.5.0', '192.168.5.64', '192.168.5.96', '192.168.5.100'],
      answer: 2,
      explain:
        '/27 = 255.255.255.224, Schrittweite 256 − 224 = 32. Netze: .0, .32, .64, .96, .128 … 100 liegt zwischen 96 und 127, also 192.168.5.96.',
    },
    {
      id: 'qx3',
      tk: 1,
      lv: 3,
      type: 'mc',
      q: 'Ein PC mit 10.0.4.20/24 erreicht den Drucker 10.0.4.50, aber keine Webseite und keine IP im Internet. Eingetragenes Gateway: 10.0.40.1. Was ist falsch?',
      options: [
        'Der DNS-Server fehlt',
        'Das Gateway liegt nicht im eigenen Netz',
        'Der Drucker blockiert das Netz',
        'Die IP-Adresse ist öffentlich',
      ],
      answer: 1,
      explain:
        'Das Gateway 10.0.40.1 liegt nicht im Netz 10.0.4.0/24. Richtig wäre zum Beispiel 10.0.4.1. Der Drucker geht, weil er im selben Netz ist.',
    },
    {
      id: 'qx4',
      tk: 1,
      lv: 2,
      type: 'mc',
      q: 'Du willst eine 6 GB große Videodatei auf einem USB-Stick zwischen Windows und macOS austauschen. Welches Dateisystem passt?',
      options: ['FAT32', 'exFAT', 'ext4', 'NTFS'],
      answer: 1,
      explain:
        'FAT32 speichert höchstens 4 GiB pro Datei. exFAT kann größere Dateien und wird von beiden Systemen gelesen und beschrieben. macOS kann NTFS ohne Zusatzprogramm nur lesen.',
    },
    {
      id: 'qx5',
      tk: 2,
      lv: 2,
      type: 'multi',
      q: 'Ein Außendienst-Notebook könnte gestohlen werden. Welche Maßnahmen schützen die Daten darauf?',
      options: [
        'Datenträger verschlüsseln',
        'Bildschirmsperre mit starkem Passwort',
        'Fernlöschung über eine Geräteverwaltung (MDM)',
        'größerer Monitor',
      ],
      answer: [0, 1, 2],
      explain:
        'Verschlüsselung, Sperre und Fernlöschung schützen die Daten. Ein größerer Monitor hat damit nichts zu tun.',
    },
    {
      id: 'qx6',
      tk: 4,
      lv: 3,
      type: 'num',
      q: 'In einem Callcenter arbeiten 90 Personen in drei Schichten zu je 30 an 30 PCs. Es gibt Lizenzen pro Benutzer oder pro Gerät zum gleichen Preis. Wie viele Lizenzen brauchst du mindestens?',
      answer: 30,
      tol: 0,
      unit: 'Lizenzen',
      explain: 'Pro Benutzer wären es 90, pro Gerät nur 30. Gerätelizenzen sind hier günstiger.',
    },
    {
      id: 'qx7',
      tk: 5,
      lv: 2,
      type: 'num',
      q: 'ls -l zeigt für eine Datei die Rechte -rw-r-----. Welcher chmod-Zahl entspricht das?',
      answer: 640,
      tol: 0,
      explain: 'Besitzer rw- = 4 + 2 = 6, Gruppe r-- = 4, andere --- = 0. Also 640.',
    },
    {
      id: 'qx8',
      tk: 5,
      lv: 1,
      type: 'mc',
      q: 'Du bist unter Linux im Ordner /home/anna/bilder. In welchen Ordner bringt dich cd ..?',
      options: ['/home/anna', '/home', '/', '/home/anna/bilder/..txt'],
      answer: 0,
      explain: '.. steht für den übergeordneten Ordner, also /home/anna.',
    },
    {
      id: 'qx9',
      tk: 5,
      lv: 3,
      type: 'mc',
      q: 'Nach dem Einbau eines Druckers mit fester IP-Adresse meldet ein PC einen IP-Adresskonflikt. Was ist die wahrscheinlichste Ursache?',
      options: [
        'Der DNS-Server ist aus',
        'Die feste Adresse liegt im DHCP-Bereich und wurde doppelt vergeben',
        'Das Kabel ist zu lang',
        'Der Drucker hat keinen Toner',
      ],
      answer: 1,
      explain:
        'Liegt die feste Adresse im DHCP-Bereich, kann der Server sie noch einmal vergeben. Man wählt eine Adresse außerhalb des Bereichs oder legt eine Reservierung an.',
    },
    {
      id: 'qx10',
      tk: 6,
      lv: 2,
      type: 'num',
      q: 'Was ist das Ergebnis von 17 MOD 5?',
      answer: 2,
      tol: 0,
      explain: '5 passt dreimal in 17 (15), der Rest ist 2.',
    },
    {
      id: 'qx11',
      tk: 6,
      lv: 3,
      type: 'num',
      q: 'Welcher Rabatt wird bei betrag = 1200 gesetzt?<pre>WENN betrag ≥ 500 DANN\n  rabatt ← 5\nSONST WENN betrag ≥ 1000 DANN\n  rabatt ← 10\nSONST\n  rabatt ← 0\nENDE WENN</pre>',
      answer: 5,
      tol: 0,
      explain:
        '1200 ≥ 500 ist schon wahr, also wird 5 gesetzt. Der zweite Zweig wird nie erreicht. Das ist ein logischer Fehler: Die größere Grenze muss zuerst geprüft werden.',
    },
    {
      id: 'qx12',
      tk: 6,
      lv: 2,
      type: 'mc',
      q: 'Wie oft wird „Test“ ausgegeben?<pre>i ← 5\nMACHE\n  AUSGABE "Test"\n  i ← i + 1\nSOLANGE i ≤ 3</pre>',
      options: ['nie', 'einmal', 'dreimal', 'endlos'],
      answer: 1,
      explain: 'Die Schleife ist fußgesteuert: Sie läuft einmal, dann ist i = 6 und die Bedingung falsch.',
    },
    {
      id: 'qx13',
      tk: 7,
      lv: 3,
      type: 'num',
      q: 'werte = [3, 8, 5, 8]. Was wird ausgegeben?<pre>z ← 0\nFÜR i ← 0 BIS 3\n  WENN werte[i] = 8 DANN\n    z ← z + i\n  ENDE WENN\nENDE FÜR\nAUSGABE z</pre>',
      answer: 4,
      tol: 0,
      explain: 'Die 8 steht an Index 1 und 3. Addiert wird der Index i, nicht der Wert: 1 + 3 = 4.',
    },
    {
      id: 'qx14',
      tk: 7,
      lv: 2,
      type: 'match',
      q: 'Welche Struktur im Pseudocode passt zu der Formulierung im Aufgabentext?',
      pairs: [
        ['Für jeden Artikel im Lager …', 'Zählschleife (FÜR)'],
        ['Falls der Bestand unter 10 liegt …', 'Verzweigung (WENN)'],
        ['Eingabe wiederholen, bis sie gültig ist …', 'fußgesteuerte Schleife'],
      ],
      explain:
        '„Für jeden“ heißt feste Anzahl. „Falls“ ist eine Verzweigung. „So lange wiederholen, bis“ mit mindestens einer Eingabe ist fußgesteuert.',
    },
    {
      id: 'qx15',
      tk: 7,
      lv: 3,
      type: 'mc',
      q: '„Eine Rechnung hat mindestens eine Position. Jede Position gehört zu genau einer Rechnung.“ Welche Multiplizitäten sind richtig?',
      options: [
        'Rechnung 1 — 1..* Position',
        'Rechnung 1..* — 1 Position',
        'Rechnung 0..1 — 0..* Position',
        'Rechnung * — * Position',
      ],
      answer: 0,
      explain:
        'Man fragt: Wie viele Positionen hat eine Rechnung? 1..*, das steht bei Position. Wie viele Rechnungen hat eine Position? 1, das steht bei Rechnung.',
    },
    {
      id: 'qx16',
      tk: 7,
      lv: 2,
      type: 'mc',
      q: 'Im Aktivitätsdiagramm müssen „Konto anlegen“ und „Notebook einrichten“ beide fertig sein, bevor es weitergeht. Was zeichnest du davor und danach?',
      options: ['zwei Rauten', 'zwei dicke Balken (Gabelung und Vereinigung)', 'zwei Endknoten', 'zwei Akteure'],
      answer: 1,
      explain: 'Gabelung und Vereinigung sind dicke Balken. Bei der Raute würde nur einer der Wege genommen.',
    },
    {
      id: 'qx17',
      tk: 8,
      lv: 3,
      type: 'mc',
      q: 'Die Tabelle Bestellung enthält eine KundenNr 99. In der Tabelle Kunde gibt es keine 99. Welche Regel ist verletzt?',
      options: ['Referenzielle Integrität', 'Softwareergonomie', 'Copyleft', 'Kapselung'],
      answer: 0,
      explain: 'Referenzielle Integrität: Jeder Fremdschlüssel muss auf einen vorhandenen Datensatz zeigen.',
    },
  ],
  cards: [
    {
      id: 'c1',
      tk: 1,
      f: 'Schritte einer Bedarfsanalyse?',
      b: 'Ist-Zustand aufnehmen, Schwachstellen finden, Soll-Zustand festlegen, Anforderungen ableiten und priorisieren.',
    },
    {
      id: 'c2',
      tk: 1,
      f: 'Lastenheft: wer und was?',
      b: 'Vom Auftraggeber. Beschreibt WAS gefordert ist (Anforderungen aus Kundensicht).',
    },
    {
      id: 'c3',
      tk: 1,
      f: 'Pflichtenheft: wer und was?',
      b: 'Vom Auftragnehmer. Beschreibt WIE die Anforderungen umgesetzt werden.',
    },
    {
      id: 'c4',
      tk: 1,
      f: 'Funktionale vs. nicht-funktionale Anforderung?',
      b: 'Funktional: was das System tut. Nicht-funktional: wie gut (Leistung, Sicherheit, Bedienbarkeit).',
    },
    {
      id: 'c5',
      tk: 1,
      f: 'Formel nutzbare IPv4-Hosts?',
      b: '2^(32 − Präfix) − 2 (Netz- und Broadcastadresse abziehen).',
    },
    { id: 'c6', tk: 1, f: 'Private IPv4-Bereiche?', b: '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.' },
    {
      id: 'c7',
      tk: 1,
      f: 'IPv6-Adresse kürzen?',
      b: 'Führende Nullen je Block weglassen, eine Folge von Null-Blöcken einmal durch :: ersetzen.',
    },
    {
      id: 'c8',
      tk: 1,
      f: 'MBR vs. GPT?',
      b: 'MBR: alt, BIOS, max. 2 TB, 4 primäre Partitionen. GPT: UEFI, über 2 TB, bis 128 Partitionen.',
    },
    { id: 'c9', tk: 1, f: 'Ports RDP und SSH?', b: 'RDP 3389, SSH 22. Von außen nur über VPN.' },
    {
      id: 'c10',
      tk: 2,
      f: 'Thin Client?',
      b: 'Schlankes Endgerät, Programme und Daten laufen auf dem Server. Zentral verwaltet, sparsam, braucht Netz.',
    },
    {
      id: 'c11',
      tk: 2,
      f: 'LAN vs. WLAN?',
      b: 'LAN: schneller, stabiler, sicherer. WLAN: mobil, ohne Kabel, störanfälliger.',
    },
    {
      id: 'c12',
      tk: 2,
      f: 'Hilfsmittel für Blinde am PC?',
      b: 'Screenreader, Braillezeile, Lautsprecher oder Headset.',
    },
    { id: 'c13', tk: 2, f: 'All-in-One-PC?', b: 'Rechner im Monitorgehäuse. Platzsparend, aber schlecht aufrüstbar.' },
    {
      id: 'c14',
      tk: 3,
      f: 'Aufgaben eines Betriebssystems?',
      b: 'Hardware ansprechen, Prozesse und Speicher, Dateien, Benutzer und Rechte verwalten, Oberfläche bereitstellen.',
    },
    {
      id: 'c15',
      tk: 3,
      f: 'Freigabe- und NTFS-Rechte gleichzeitig?',
      b: 'Über das Netz gilt die strengere der beiden.',
    },
    {
      id: 'c16',
      tk: 3,
      f: 'Standard- vs. Individualsoftware?',
      b: 'Standard: günstig, sofort, erprobt, passt nicht genau. Individual: maßgeschneidert, teuer, dauert.',
    },
    {
      id: 'c17',
      tk: 3,
      f: 'Open Source vs. proprietär?',
      b: 'Open Source: Quelltext offen, anpassbar. Proprietär: Quelltext geheim, Herstellerlizenz, Lock-in.',
    },
    {
      id: 'c18',
      tk: 3,
      f: 'Kriterien für die Softwareauswahl?',
      b: 'Funktionsumfang, Anpassbarkeit, Wartbarkeit, Schnittstellen, Kosten, Kompatibilität, Ergonomie, Datenschutz, Support.',
    },
    {
      id: 'c19',
      tk: 4,
      f: 'Wann entsteht Urheberrecht an Software?',
      b: 'Automatisch mit dem Programmieren, ohne Anmeldung (§§ 69a ff. UrhG).',
    },
    { id: 'c20', tk: 4, f: 'Wie lange gilt das Urheberrecht?', b: '70 Jahre nach dem Tod des Urhebers.' },
    {
      id: 'c21',
      tk: 4,
      f: '§ 69b UrhG?',
      b: 'Programme von Angestellten: Der Arbeitgeber hat die wirtschaftlichen Nutzungsrechte.',
    },
    { id: 'c22', tk: 4, f: 'OEM-Lizenz?', b: 'Mit neuer Hardware verkauft, an das Gerät gebunden.' },
    {
      id: 'c23',
      tk: 4,
      f: 'GNU GPL?',
      b: 'Frei nutzen, ändern, weitergeben. Copyleft: Weitergabe der Änderungen nur unter GPL mit Quelltext.',
    },
    { id: 'c24', tk: 4, f: 'Pay-per-Use?', b: 'Bezahlt wird nach tatsächlicher Nutzung (Stunden, GB, Seiten).' },
    {
      id: 'c25',
      tk: 5,
      f: 'Linux-Rechte r, w, x als Zahl?',
      b: 'r = 4, w = 2, x = 1. Reihenfolge: Besitzer, Gruppe, andere. Beispiel 754.',
    },
    { id: 'c26', tk: 5, f: 'Befehlssyntax?', b: 'Befehl, Parameter (Optionen), Argument. Hilfe: /? oder --help, man.' },
    {
      id: 'c27',
      tk: 5,
      f: 'dir / ls, copy / cp, del / rm?',
      b: 'Inhalt anzeigen, kopieren, löschen (Windows / Linux).',
    },
    {
      id: 'c28',
      tk: 5,
      f: 'Was macht alias?',
      b: "Legt eine Abkürzung für einen längeren Befehl an, z. B. alias ll='ls -l'.",
    },
    { id: 'c29', tk: 5, f: 'DHCP-Ablauf?', b: 'DORA: Discover, Offer, Request, Acknowledge. UDP 67/68.' },
    {
      id: 'c30',
      tk: 5,
      f: 'PSK vs. Enterprise?',
      b: 'PSK: ein Passwort für alle. Enterprise (802.1X): eigene Anmeldung pro Person über RADIUS.',
    },
    {
      id: 'c31',
      tk: 5,
      f: 'ping, tracert, nslookup, arp?',
      b: 'Erreichbarkeit; Weg über Router; DNS-Abfrage; IP-zu-MAC im lokalen Netz.',
    },
    {
      id: 'c32',
      tk: 5,
      f: 'ipconfig vs. ip a?',
      b: 'Eigene IP-Konfiguration anzeigen: ipconfig unter Windows, ip a (iproute2) unter Linux, früher ifconfig.',
    },
    {
      id: 'c33',
      tk: 6,
      f: 'Compiler vs. Interpreter?',
      b: 'Compiler übersetzt vorab alles (schnell). Interpreter führt zur Laufzeit Zeile für Zeile aus (plattformunabhängig).',
    },
    {
      id: 'c34',
      tk: 6,
      f: 'Aufgabe des Linkers?',
      b: 'Verbindet Objektdateien und Bibliotheken zu einer ausführbaren Datei.',
    },
    {
      id: 'c35',
      tk: 6,
      f: 'Prozedural vs. objektorientiert?',
      b: 'Prozedural: Anweisungen und Funktionen, Daten getrennt. OOP: Objekte bündeln Daten und Methoden.',
    },
    {
      id: 'c36',
      tk: 6,
      f: 'for, while, do-while?',
      b: 'for: feste Anzahl. while: Prüfung vorher (0..n). do-while: Prüfung nachher (mindestens einmal).',
    },
    { id: 'c37', tk: 6, f: 'Prozedur vs. Funktion?', b: 'Funktion gibt einen Wert zurück, Prozedur nicht.' },
    { id: 'c38', tk: 6, f: 'Sichtbarkeiten + − # ~?', b: 'public, private, protected, package.' },
    {
      id: 'c39',
      tk: 6,
      f: 'Bibliothek vs. Framework?',
      b: 'Bibliothek: dein Code ruft sie auf. Framework: gibt Gerüst vor und ruft deinen Code auf.',
    },
    {
      id: 'c40',
      tk: 6,
      f: 'Formaler vs. inhaltlicher Fehler?',
      b: 'Formal (Syntax): Compiler meldet ihn. Inhaltlich (logisch): läuft, aber falsches Ergebnis.',
    },
    {
      id: 'c41',
      tk: 7,
      f: 'Schreibtischtest?',
      b: 'Code von Hand ausführen, alle Variablen nach jedem Schritt in einer Tabelle notieren.',
    },
    {
      id: 'c42',
      tk: 7,
      f: 'Typische Fehler im Quellcode?',
      b: '< statt ≤, falscher Startwert, Zähler nicht erhöht, Anweisung in statt nach der Schleife.',
    },
    {
      id: 'c43',
      tk: 7,
      f: '«include» vs. «extend»?',
      b: 'include: wird immer mit ausgeführt. extend: nur unter einer Bedingung.',
    },
    {
      id: 'c44',
      tk: 7,
      f: 'Aggregation vs. Komposition?',
      b: 'Aggregation (leere Raute): Teil existiert allein. Komposition (gefüllte Raute): Teil stirbt mit dem Ganzen.',
    },
    {
      id: 'c45',
      tk: 7,
      f: 'Symbole im Aktivitätsdiagramm?',
      b: 'Start: gefüllter Kreis. Aktion: abgerundetes Rechteck. Entscheidung: Raute. Parallel: Balken. Ende: Kreis mit Punkt.',
    },
    {
      id: 'c46',
      tk: 7,
      f: 'Grundsätze ISO 9241-110?',
      b: 'Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Erlernbarkeit, Steuerbarkeit, Robustheit gegen Benutzungsfehler, Benutzerbindung.',
    },
    {
      id: 'c47',
      tk: 7,
      f: 'WCAG-Prinzipien?',
      b: 'Wahrnehmbar, bedienbar, verständlich, robust. Textkontrast mind. 4,5 : 1.',
    },
    {
      id: 'c48',
      tk: 8,
      f: 'Primär- und Fremdschlüssel?',
      b: 'PK: identifiziert jeden Datensatz eindeutig. FK: verweist auf den PK einer anderen Tabelle.',
    },
    {
      id: 'c49',
      tk: 8,
      f: 'ER-Symbole nach Chen?',
      b: 'Rechteck = Entitätstyp, Ellipse = Attribut (Schlüssel unterstrichen), Raute = Beziehung.',
    },
    {
      id: 'c50',
      tk: 8,
      f: '1:n und n:m in Tabellen?',
      b: '1:n: Fremdschlüssel auf die n-Seite. n:m: Zwischentabelle mit beiden Fremdschlüsseln.',
    },
    {
      id: 'cx1',
      tk: 1,
      f: 'Netzadresse schnell finden?',
      b: 'Schrittweite = 256 − letzte Zahl der Maske. Das Netz beginnt beim größten Vielfachen, das nicht über der Adresse liegt. Beispiel .77/26: Schritt 64, Netz .64.',
    },
    {
      id: 'cx2',
      tk: 1,
      f: 'FAT32, exFAT, NTFS, ext4?',
      b: 'FAT32: höchstens 4 GiB pro Datei. exFAT: große Dateien auf USB-Sticks. NTFS: Windows mit Rechten. ext4: Linux mit Rechten.',
    },
    {
      id: 'cx3',
      tk: 1,
      f: 'Woran erkennt man eine gute Anforderung?',
      b: 'Sie ist messbar. „Akku mindestens 8 Stunden“ statt „langer Akku“.',
    },
    {
      id: 'cx4',
      tk: 4,
      f: 'Unter- und Überlizenzierung?',
      b: 'Unter: mehr Installationen als Lizenzen, ein Verstoß. Über: bezahlte Lizenzen, die niemand nutzt.',
    },
    { id: 'cx5', tk: 5, f: '-rwxr-x--- als Zahl?', b: 'Besitzer 7, Gruppe 5, andere 0: chmod 750.' },
    {
      id: 'cx6',
      tk: 5,
      f: 'IP-Konflikt: Ursache?',
      b: 'Zwei Geräte haben dieselbe Adresse, oft weil eine feste Adresse im DHCP-Bereich liegt.',
    },
    { id: 'cx7', tk: 6, f: 'MOD und DIV?', b: 'DIV: ganzzahlige Division (7 DIV 2 = 3). MOD: Rest (7 MOD 2 = 1).' },
    {
      id: 'cx8',
      tk: 7,
      f: 'Raute oder Balken im Aktivitätsdiagramm?',
      b: 'Raute: nur ein Weg wird genommen. Balken: alle Wege laufen gleichzeitig.',
    },
    {
      id: 'cx9',
      tk: 8,
      f: 'Referenzielle Integrität?',
      b: 'Jeder Fremdschlüssel zeigt auf einen Datensatz, den es wirklich gibt.',
    },
  ],
  map: {
    l1: ['c1', 'c2', 'c3', 'c4', 'q1', 'q2', 'q3', 'q10', 'qx1', 'cx3'],
    l2: ['c5', 'c6', 'c7', 'c8', 'c9', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'qx2', 'qx3', 'qx4', 'cx1', 'cx2'],
    l3: ['c10', 'c11', 'c12', 'c13', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'qx5'],
    l4: ['c14', 'c15', 'c16', 'c17', 'c18', 'q18', 'q19', 'q20', 'q21', 'q22', 'q23', 'q24'],
    l5: [
      'c19',
      'c20',
      'c21',
      'c22',
      'c23',
      'c24',
      'q25',
      'q26',
      'q27',
      'q28',
      'q29',
      'q30',
      'q31',
      'q32',
      'qx6',
      'cx4',
    ],
    l6: ['c25', 'c26', 'c27', 'c28', 'q33', 'q34', 'q35', 'q42', 'q44', 'qx7', 'qx8', 'cx5'],
    l7: ['c29', 'c30', 'c31', 'c32', 'q36', 'q37', 'q38', 'q39', 'q40', 'q41', 'q43', 'qx9', 'cx6'],
    l8: ['c33', 'c34', 'c35', 'q45', 'q46', 'q54'],
    l9: ['c36', 'c37', 'q47', 'q48', 'q49', 'qx10', 'qx11', 'qx12', 'cx7'],
    l10: ['c38', 'c39', 'c40', 'q50', 'q51', 'q52', 'q53', 'q55', 'q56'],
    l11: ['c41', 'c42', 'q57', 'q58', 'q59', 'q60', 'q61', 'qx13', 'qx14'],
    l12: ['c43', 'c44', 'c45', 'q62', 'q63', 'q64', 'q65', 'q66', 'qx15', 'qx16', 'cx8'],
    l13: ['c46', 'c47', 'q67', 'q68', 'q69', 'q70', 'q71'],
    l14: ['c48', 'c49', 'c50', 'q72', 'q73', 'q74', 'q75', 'q76', 'q77', 'q78', 'q79', 'qx17', 'cx9'],
  },
};

export default fk04;
