// OSI-Modell zum Anklicken, mit Animation der Kapselung beim Senden
import { useEffect, useRef, useState } from 'react';

const LAYERS = [
  {
    n: 7,
    name: 'Anwendung',
    en: 'Application',
    pdu: 'Daten',
    task: 'Schnittstelle zu den Programmen des Nutzers. Hier arbeiten die Dienste, die du direkt nutzt.',
    proto: 'HTTP, HTTPS, DNS, DHCP, SMTP, IMAP, POP3, FTP, SSH',
    dev: 'Gateway, Proxy, Firewall der Anwendungsebene',
  },
  {
    n: 6,
    name: 'Darstellung',
    en: 'Presentation',
    pdu: 'Daten',
    task: 'Bringt Daten in ein einheitliches Format: Zeichenkodierung, Kompression, Verschlüsselung.',
    proto: 'TLS (oft hier eingeordnet), JPEG, MPEG, UTF-8, ASCII',
    dev: 'Gateway',
  },
  {
    n: 5,
    name: 'Sitzung',
    en: 'Session',
    pdu: 'Daten',
    task: 'Baut Sitzungen zwischen zwei Anwendungen auf, hält sie und beendet sie.',
    proto: 'RPC, NetBIOS, Sitzungsverwaltung in Anwendungen',
    dev: 'Gateway',
  },
  {
    n: 4,
    name: 'Transport',
    en: 'Transport',
    pdu: 'Segment (TCP) / Datagramm (UDP)',
    task: 'Ende-zu-Ende-Verbindung zwischen Programmen über Ports. Zerlegt Daten in Segmente, sorgt bei TCP für Zuverlässigkeit.',
    proto: 'TCP, UDP',
    dev: 'Firewall mit Portfilter',
  },
  {
    n: 3,
    name: 'Vermittlung',
    en: 'Network',
    pdu: 'Paket',
    task: 'Logische Adressierung mit IP-Adressen und Wegwahl (Routing) zwischen Netzen.',
    proto: 'IPv4, IPv6, ICMP',
    dev: 'Router, Layer-3-Switch',
  },
  {
    n: 2,
    name: 'Sicherung',
    en: 'Data Link',
    pdu: 'Frame (Rahmen)',
    task: 'Übertragung im selben Netz mit MAC-Adressen, Fehlererkennung über Prüfsumme.',
    proto: 'Ethernet (IEEE 802.3), WLAN (IEEE 802.11), ARP (zwischen 2 und 3)',
    dev: 'Switch, Access Point, Bridge, Netzwerkkarte',
  },
  {
    n: 1,
    name: 'Bitübertragung',
    en: 'Physical',
    pdu: 'Bit',
    task: 'Überträgt Bits als elektrische Signale, Licht oder Funk. Legt Kabel, Stecker und Signale fest.',
    proto: 'Kupferkabel (Cat), Glasfaser, Funk, Stecker RJ45',
    dev: 'Hub, Repeater, Kabel, Medienkonverter',
  },
];
const HEADERS: Record<number, string> = {
  4: 'TCP-Header',
  3: 'IP-Header',
  2: 'Ethernet-Header + Prüfsumme',
  1: 'als Bits auf das Kabel',
};

export function Osi() {
  const [active, setActive] = useState(7);
  const [sending, setSending] = useState(false);
  const [notes, setNotes] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    if (sending) return;
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 1100;
    setSending(true);
    setFinished(false);
    const step = (i: number) => {
      if (i >= LAYERS.length) {
        setFinished(true);
        setSending(false);
        return;
      }
      setActive(LAYERS[i].n);
      setNotes(LAYERS.slice(0, i + 1).map((l) => l.n));
      timer.current = window.setTimeout(() => step(i + 1), delay);
    };
    step(0);
  };

  const l = LAYERS.find((x) => x.n === active)!;
  return (
    <>
      <div className="osi">
        <div className="osi-stack" role="list">
          {LAYERS.map((x) => (
            <button
              key={x.n}
              type="button"
              role="listitem"
              className={`osi-l ${x.n === active ? 'on' : ''}`}
              onClick={() => !sending && setActive(x.n)}
            >
              <span className="osi-n">{x.n}</span>
              <span>{x.name}</span>
              <span className="osi-en">{x.en}</span>
            </button>
          ))}
        </div>
        <div className="osi-info" aria-live="polite">
          <h4>
            Schicht {l.n}: {l.name}
          </h4>
          <p>{l.task}</p>
          <dl>
            <dt>Dateneinheit</dt>
            <dd>{l.pdu}</dd>
            <dt>Protokolle, Beispiele</dt>
            <dd>{l.proto}</dd>
            <dt>Geräte</dt>
            <dd>{l.dev}</dd>
          </dl>
          {(sending || finished) && HEADERS[active] && notes.includes(active) && (
            <p className="osi-cap">
              Beim Senden: {active === 1 ? 'Der Frame geht ' : 'Es kommt hinzu: '}
              <b>{HEADERS[active]}</b>
            </p>
          )}
          {finished && (
            <p className="osi-cap">
              Beim Empfänger läuft es umgekehrt von 1 nach 7: jede Schicht entfernt ihren Header wieder.
            </p>
          )}
        </div>
      </div>
      <div className="row">
        <button type="button" className="btn sec" onClick={send} disabled={sending}>
          Daten senden (Kapselung zeigen)
        </button>
      </div>
    </>
  );
}
