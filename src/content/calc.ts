// Rechenarten der AP1: zu jeder Art eine Anleitung von 0 bis Z und ein Aufgaben-Generator.
// Jede Aufgabe wird mit neuen Zahlen erzeugt und bringt ihren vollständigen Lösungsweg mit.
// Eigene Übungsaufgaben, keine Original-IHK-Aufgaben.
import { formatNumber as f } from '@/lib/numbers';

export interface CalcTask {
  /** Aufgabentext (HTML erlaubt) */
  q: string;
  answer: number;
  /** erlaubte Abweichung */
  tol: number;
  unit: string;
  /** Lösungsweg, ein Schritt pro Eintrag (HTML erlaubt) */
  steps: string[];
}

export interface CalcKind {
  id: string;
  title: string;
  /** Wo kommt das im Prüfungskatalog vor? */
  fk: string;
  /** passende Lektion zum Nachlesen */
  lesson?: string;
  /** Kurzbeschreibung für die Liste */
  short: string;
  /** Anleitung von 0 bis Z (HTML) */
  guide: string;
  make(random?: () => number): CalcTask;
}

type Rnd = () => number;
const int = (r: Rnd, min: number, max: number) => min + Math.floor(r() * (max - min + 1));
const pick = <T>(r: Rnd, list: readonly T[]): T => list[Math.floor(r() * list.length)];
const round = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

export const CALC: CalcKind[] = [
  // ------------------------------------------------------------------ Zahlensysteme
  {
    id: 'zahlensysteme',
    title: 'Zahlensysteme: binär, dezimal, hexadezimal',
    fk: 'FK 03 / FK 04',
    short: 'Zahlen zwischen Dezimal, Binär und Hex umrechnen',
    guide: `<p>Computer rechnen im <b>Binärsystem</b> (Basis 2, Ziffern 0 und 1). Hexadezimal (Basis 16, Ziffern 0–9 und A–F) ist eine kurze Schreibweise dafür: <b>4 Bit = 1 Hex-Ziffer</b>.</p>
<table class="t"><thead><tr><th>Stelle</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr></thead><tbody><tr><td>Bit</td><td>2⁷</td><td>2⁶</td><td>2⁵</td><td>2⁴</td><td>2³</td><td>2²</td><td>2¹</td><td>2⁰</td></tr></tbody></table>
<p><b>Binär → dezimal:</b> Die Stellenwerte aller Einsen addieren. 1011 0010 = 128 + 32 + 16 + 2 = <b>178</b>.</p>
<p><b>Dezimal → binär:</b> Von links den größten Stellenwert abziehen, der noch passt, dort eine 1 schreiben. 200 = 128 + 64 + 8 → 1100 1000.</p>
<p><b>Hex → dezimal:</b> erste Ziffer × 16 + zweite Ziffer. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. 0x3C = 3 × 16 + 12 = <b>60</b>.</p>
<p><b>Binär ↔ hex:</b> In Vierergruppen teilen: 1011 0010 → B 2 → 0xB2.</p>
<div class="fehler"><b>Typischer Fehler:</b> Stellenwerte von links statt von rechts zählen. Die rechte Stelle ist immer 1.</div>`,
    make(r = Math.random) {
      const n = int(r, 17, 254);
      const bin = n.toString(2).padStart(8, '0');
      const binTxt = `${bin.slice(0, 4)} ${bin.slice(4)}`;
      const hex = n.toString(16).toUpperCase().padStart(2, '0');
      const ones = [...bin]
        .map((b, i) => (b === '1' ? 2 ** (7 - i) : 0))
        .filter(Boolean)
        .join(' + ');
      const kind = int(r, 0, 1);
      if (kind === 0)
        return {
          q: `Rechne die Binärzahl <b translate="no">${binTxt}</b> in eine Dezimalzahl um.`,
          answer: n,
          tol: 0,
          unit: '',
          steps: [`Stellenwerte der Einsen: ${ones}`, `Summe = <b>${n}</b>`],
        };
      const hi = parseInt(hex[0], 16);
      const lo = parseInt(hex[1], 16);
      return {
        q: `Rechne die Hexadezimalzahl <b translate="no">0x${hex}</b> in eine Dezimalzahl um.`,
        answer: n,
        tol: 0,
        unit: '',
        steps: [
          `Erste Ziffer ${hex[0]} = ${hi}, zweite Ziffer ${hex[1]} = ${lo}`,
          `${hi} × 16 + ${lo} = ${hi * 16} + ${lo} = <b>${n}</b>`,
          `Kontrolle binär: ${binTxt}`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Subnetze
  {
    id: 'subnetz',
    title: 'Subnetze: Hosts und Präfix',
    fk: 'FK 04, TK 1',
    lesson: '/lernen/fk04/l2',
    short: 'Nutzbare Hosts berechnen und passendes Präfix finden',
    guide: `<p>Eine IPv4-Adresse hat <b>32 Bit</b>. Das Präfix (z. B. /26) sagt, wie viele Bit zum Netz gehören. Der Rest sind <b>Hostbits</b>.</p>
<div class="formel">Hostbits = 32 − Präfix</div>
<div class="formel">nutzbare Hosts = 2<sup>Hostbits</sup> − 2</div>
<p>Minus 2, weil die erste Adresse die <b>Netzadresse</b> und die letzte die <b>Broadcastadresse</b> ist.</p>
<p><b>Umgekehrt (Präfix für n Hosts):</b> Die kleinste Zweierpotenz suchen, für die 2<sup>h</sup> − 2 ≥ n gilt. Präfix = 32 − h.</p>
<div class="bsp"><b>Beispiel:</b> 50 Hosts. 2⁵ − 2 = 30 reicht nicht, 2⁶ − 2 = 62 reicht. h = 6, Präfix = 32 − 6 = <b>/26</b>.</div>
<table class="t"><thead><tr><th>Präfix</th><th>/24</th><th>/25</th><th>/26</th><th>/27</th><th>/28</th><th>/29</th><th>/30</th></tr></thead><tbody><tr><td>Hosts</td><td>254</td><td>126</td><td>62</td><td>30</td><td>14</td><td>6</td><td>2</td></tr></tbody></table>
<div class="fehler"><b>Typischer Fehler:</b> Die −2 vergessen oder bei der Präfix-Suche 2<sup>h</sup> statt 2<sup>h</sup> − 2 vergleichen.</div>`,
    make(r = Math.random) {
      if (int(r, 0, 1) === 0) {
        const p = int(r, 20, 30);
        const h = 32 - p;
        const hosts = 2 ** h - 2;
        return {
          q: `Wie viele Hosts kann man in einem Netz mit dem Präfix <b>/${p}</b> adressieren?`,
          answer: hosts,
          tol: 0,
          unit: 'Hosts',
          steps: [
            `Hostbits = 32 − ${p} = ${h}`,
            `2<sup>${h}</sup> = ${f(2 ** h)} Adressen`,
            `${f(2 ** h)} − 2 = <b>${f(hosts)}</b>`,
          ],
        };
      }
      const n = int(r, 3, 900);
      let h = 2;
      while (2 ** h - 2 < n) h++;
      return {
        q: `In einem Subnetz sollen <b>${n} Geräte</b> eine Adresse bekommen. Welches Präfix (nur die Zahl) ist am kleinsten passend?`,
        answer: 32 - h,
        tol: 0,
        unit: '',
        steps: [
          h > 2
            ? `2<sup>${h - 1}</sup> − 2 = ${2 ** (h - 1) - 2} reicht nicht für ${n}`
            : `kleinste Möglichkeit prüfen`,
          `2<sup>${h}</sup> − 2 = ${2 ** h - 2} ≥ ${n}, also ${h} Hostbits`,
          `Präfix = 32 − ${h} = <b>/${32 - h}</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Übertragungszeit
  {
    id: 'uebertragung',
    title: 'Übertragungszeit',
    fk: 'FK 03, TK 3',
    short: 'Wie lange dauert eine Datei bei x Mbit/s?',
    guide: `<p>Dateigrößen werden in <b>Byte</b> angegeben, Datenraten in <b>Bit pro Sekunde</b>. Also zuerst umrechnen: <b>1 Byte = 8 Bit</b>.</p>
<div class="formel">Zeit (s) = Datenmenge (Bit) ÷ Datenrate (Bit/s)</div>
<ol><li>Datenmenge in Bit umrechnen: MB × 8 = Mbit (GB × 8 = Gbit).</li>
<li>Gleiche Einheiten: Mbit durch Mbit/s.</li>
<li>Sekunden bei Bedarf in Minuten umrechnen (÷ 60).</li></ol>
<div class="bsp"><b>Beispiel:</b> 600 MB bei 50 Mbit/s. 600 × 8 = 4.800 Mbit. 4.800 ÷ 50 = <b>96 s</b> = 1,6 min.</div>
<p>In der Prüfung steht oft, ob mit 1000 (Dezimalpräfix: MB, GB) oder 1024 (Binärpräfix: MiB, GiB) gerechnet wird. Ohne Angabe rechne mit 1000.</p>
<div class="fehler"><b>Typischer Fehler:</b> Den Faktor 8 vergessen. Dann ist das Ergebnis achtmal zu klein.</div>`,
    make(r = Math.random) {
      const gb = int(r, 0, 1) === 1;
      const size = gb ? pick(r, [1.5, 2, 4, 6, 8, 12, 25]) : pick(r, [120, 250, 400, 600, 750, 900, 1200]);
      const rate = pick(r, [16, 25, 50, 100, 250, 400, 1000]);
      const mbit = (gb ? size * 1000 : size) * 8;
      const sec = mbit / rate;
      return {
        q: `Eine Datei mit <b>${f(size)} ${gb ? 'GB' : 'MB'}</b> wird über eine Leitung mit <b>${rate} Mbit/s</b> übertragen. Wie viele Sekunden dauert das (ohne Overhead, 1 GB = 1.000 MB)?`,
        answer: round(sec, 2),
        tol: 0.5,
        unit: 's',
        steps: [
          gb ? `${f(size)} GB = ${f(size * 1000)} MB` : `Datenmenge ${f(size)} MB`,
          `× 8 = ${f(mbit)} Mbit`,
          `${f(mbit)} Mbit ÷ ${rate} Mbit/s = <b>${f(sec)} s</b>${sec >= 120 ? ` (≈ ${f(sec / 60, 1)} min)` : ''}`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Bild
  {
    id: 'bild',
    title: 'Speicherbedarf eines Bildes',
    fk: 'FK 03, TK 3',
    short: 'Pixel × Farbtiefe → Megabyte',
    guide: `<p>Ein unkomprimiertes Bild besteht aus Pixeln. Jedes Pixel braucht so viele Bit, wie die <b>Farbtiefe</b> angibt (z. B. 24 Bit für True Color).</p>
<div class="formel">Bit = Breite × Höhe × Farbtiefe</div>
<ol><li>Pixel zählen: Breite × Höhe.</li><li>× Farbtiefe in Bit.</li><li>÷ 8 = Byte, ÷ 1.000.000 = MB (bzw. ÷ 1024 ÷ 1024 = MiB).</li></ol>
<div class="bsp"><b>Beispiel:</b> 1920 × 1080 Pixel, 24 Bit. 1920 × 1080 = 2.073.600 Pixel. × 24 = 49.766.400 Bit. ÷ 8 = 6.220.800 Byte ≈ <b>6,22 MB</b>.</div>
<p>Für ein <b>Video</b> mal Bilder pro Sekunde mal Sekunden. Deshalb werden Videos immer komprimiert.</p>
<div class="fehler"><b>Typischer Fehler:</b> Farbtiefe in Byte und Bit verwechseln. 24 Bit = 3 Byte.</div>`,
    make(r = Math.random) {
      const [w, h] = pick(r, [
        [800, 600],
        [1280, 720],
        [1920, 1080],
        [2560, 1440],
        [3840, 2160],
        [4000, 3000],
      ] as const);
      const depth = pick(r, [8, 16, 24, 32]);
      const px = w * h;
      const bytes = (px * depth) / 8;
      const mb = bytes / 1e6;
      return {
        q: `Ein unkomprimiertes Bild hat <b>${w} × ${h} Pixel</b> und eine Farbtiefe von <b>${depth} Bit</b>. Wie viele MB braucht es (1 MB = 1.000.000 Byte, auf 2 Stellen)?`,
        answer: round(mb, 2),
        tol: 0.01,
        unit: 'MB',
        steps: [
          `${w} × ${h} = ${f(px)} Pixel`,
          `× ${depth} Bit = ${f(px * depth)} Bit`,
          `÷ 8 = ${f(bytes)} Byte`,
          `÷ 1.000.000 = <b>${f(mb)} MB</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Scans (dpi)
  {
    id: 'scan',
    title: 'Datenvolumen von Scans: cm, dpi und Tagesmenge',
    fk: 'FK 03, TK 3',
    lesson: '/lernen/fk03',
    short: 'Aufnahmen pro Tag → MiB pro Scan → TiB pro Tag',
    guide: `<p>Eine Kamera prüft eine laufende Bahn (z. B. Stoff, Folie oder Papier) und macht ein Bild nach dem anderen. Gefragt ist fast immer: <b>Wie viele Bilder × wie groß ist ein Bild?</b></p>
<table class="t"><thead><tr><th>Schritt</th><th>Gesucht</th><th>Rechnung</th></tr></thead><tbody>
<tr><td>1</td><td>Aufnahmen pro Minute</td><td>Geschwindigkeit in cm/min ÷ Länge eines Scans in cm</td></tr>
<tr><td>2</td><td>Aufnahmen pro Tag</td><td>Schritt 1 × 60 × Stunden pro Tag</td></tr>
<tr><td>3</td><td>Breite und Länge in Zoll (Inch)</td><td>cm ÷ 2,54</td></tr>
<tr><td>4</td><td>Breite und Länge in Pixel</td><td>Zoll × dpi</td></tr>
<tr><td>5</td><td>Pixel pro Scan</td><td>Pixel Breite × Pixel Länge</td></tr>
<tr><td>6</td><td>Bit pro Scan</td><td>Pixel × Farbtiefe</td></tr>
<tr><td>7</td><td>MiB pro Scan</td><td>Bit ÷ 8 ÷ 1.024 ÷ 1.024</td></tr>
<tr><td>8</td><td>TiB pro Tag</td><td>Aufnahmen pro Tag × MiB ÷ 1.024 ÷ 1.024</td></tr></tbody></table>
<p><b>dpi</b> (dots per inch) sagt, wie viele Pixel auf ein Zoll kommen. 1 Zoll = 2,54 cm.</p>
<div class="formel">Bit → (÷ 8) Byte → (÷ 1.024) KiB → (÷ 1.024) MiB → (÷ 1.024) GiB → (÷ 1.024) TiB</div>
<div class="bsp"><b>Beispiel:</b> Stoffbahn mit 10,16 m/min, 16 Stunden pro Tag. Ein Scan ist 40,64 cm breit und 25,4 cm lang, 300 dpi, 24 Bit.<br>
<b>Aufnahmen:</b> 1.016 cm ÷ 25,4 cm = 40 pro Minute. 40 × 60 × 16 = <b>38.400</b> pro Tag.<br>
<b>Pixel:</b> 40,64 ÷ 2,54 = 16 Zoll × 300 = 4.800. 25,4 ÷ 2,54 = 10 Zoll × 300 = 3.000. 4.800 × 3.000 = 14.400.000 Pixel.<br>
<b>Ein Scan:</b> 14.400.000 × 24 = 345.600.000 Bit ÷ 8 ÷ 1.024 ÷ 1.024 ≈ <b>41,20 MiB</b>.<br>
<b>Ein Tag:</b> 38.400 × 41,20 = 1.582.080 MiB ÷ 1.024 ÷ 1.024 ≈ 1,51 TiB, aufgerundet <b>2 TiB</b>.</div>
<div class="merke"><b>Merke:</b> „Auf volle TiB aufrunden“ heißt immer nach oben, denn der Speicher muss reichen. Auch 5,03 TiB werden zu 6 TiB.</div>
<div class="fehler"><b>Typische Fehler:</b> m und cm mischen, cm nicht in Zoll umrechnen, ÷ 8 vergessen, mit 1.000 statt 1.024 rechnen (MiB und TiB sind Binärpräfixe).</div>`,
    make(r = Math.random) {
      // Maße als ganze Zoll, damit Pixel und Aufnahmen pro Minute glatt aufgehen
      const wIn = pick(r, [8, 10, 12, 16, 20]);
      const lIn = pick(r, [8, 10, 12, 16, 20]);
      const wCm = round(wIn * 2.54);
      const lCm = round(lIn * 2.54);
      const dpi = pick(r, [200, 300, 400, 600]);
      const depth = pick(r, [8, 16, 24]);
      // Vielfache von 25, damit die Geschwindigkeit mit 2 Nachkommastellen exakt bleibt
      const perMin = pick(r, [25, 50, 75, 100]);
      const speed = round((perMin * lCm) / 100);
      const hours = pick(r, [8, 10, 12, 16, 24]);

      const perDay = perMin * 60 * hours;
      const wPx = wIn * dpi;
      const lPx = lIn * dpi;
      const px = wPx * lPx;
      const mib = round((px * depth) / 8 / 1024 ** 2);
      const dayMib = perDay * mib;
      const tib = dayMib / 1024 ** 2;

      const line = `Eine Kamera prüft eine Materialbahn, die mit <b>${f(speed)} m/min</b> läuft, an <b>${hours} Stunden</b> pro Tag.`;
      const scan = `Ein Scan ist <b>${f(wCm)} cm</b> breit und <b>${f(lCm)} cm</b> lang, Auflösung <b>${dpi} dpi</b>, Farbtiefe <b>${depth} Bit</b> (1 Zoll = 2,54 cm).`;
      const daySteps = [
        `${f(speed)} m = ${f(speed * 100)} cm; ${f(speed * 100)} ÷ ${f(lCm)} = ${perMin} Aufnahmen pro Minute`,
        `${perMin} × 60 × ${hours} = <b>${f(perDay)} Aufnahmen pro Tag</b>`,
      ];
      const scanSteps = [
        `Breite: ${f(wCm)} ÷ 2,54 = ${wIn} Zoll × ${dpi} = ${f(wPx)} Pixel`,
        `Länge: ${f(lCm)} ÷ 2,54 = ${lIn} Zoll × ${dpi} = ${f(lPx)} Pixel`,
        `${f(wPx)} × ${f(lPx)} = ${f(px)} Pixel; × ${depth} = ${f(px * depth)} Bit`,
        `÷ 8 ÷ 1.024 ÷ 1.024 = <b>${f(mib)} MiB pro Scan</b>`,
      ];

      const kind = int(r, 0, 2);
      if (kind === 0)
        return {
          q: `${line} Ein Scan erfasst <b>${f(lCm)} cm</b> der Länge. Wie viele Aufnahmen entstehen pro Tag?`,
          answer: perDay,
          tol: 0,
          unit: 'Aufnahmen',
          steps: daySteps,
        };
      if (kind === 1)
        return {
          q: `${scan} Wie viele MiB braucht ein Scan unkomprimiert (auf 2 Stellen)?`,
          answer: mib,
          tol: 0.01,
          unit: 'MiB',
          steps: scanSteps,
        };
      return {
        q: `${line} ${scan} Wie viele TiB fallen pro Tag an (auf volle TiB aufrunden)?`,
        answer: Math.ceil(tib),
        tol: 0,
        unit: 'TiB',
        steps: [
          ...daySteps,
          ...scanSteps,
          `${f(perDay)} × ${f(mib)} MiB = ${f(dayMib)} MiB`,
          `÷ 1.024 ÷ 1.024 = ${f(tib)} TiB, aufgerundet <b>${Math.ceil(tib)} TiB</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Audio
  {
    id: 'audio',
    title: 'Speicherbedarf von Audio',
    fk: 'FK 03, TK 3',
    short: 'Abtastrate × Auflösung × Kanäle × Zeit',
    guide: `<p>Unkomprimiertes Audio (z. B. WAV) wird so oft pro Sekunde gemessen, wie die <b>Abtastrate</b> sagt (44,1 kHz = 44.100 Messungen pro Sekunde). Jede Messung hat eine <b>Auflösung</b> in Bit (z. B. 16 Bit). Stereo hat 2 Kanäle.</p>
<div class="formel">Bit = Abtastrate × Auflösung × Kanäle × Sekunden</div>
<div class="bsp"><b>Beispiel:</b> 3 min Stereo, 44,1 kHz, 16 Bit. 44.100 × 16 × 2 × 180 = 254.016.000 Bit ÷ 8 = 31.752.000 Byte ≈ <b>31,75 MB</b>.</div>
<div class="fehler"><b>Typischer Fehler:</b> Minuten nicht in Sekunden umrechnen oder die Kanäle vergessen.</div>`,
    make(r = Math.random) {
      const rate = pick(r, [44100, 48000]);
      const bits = pick(r, [16, 24]);
      const ch = pick(r, [1, 2]);
      const min = int(r, 1, 8);
      const total = rate * bits * ch * min * 60;
      const mb = total / 8 / 1e6;
      return {
        q: `Eine unkomprimierte Aufnahme dauert <b>${min} min</b>, ${ch === 2 ? 'Stereo' : 'Mono'}, <b>${f(rate / 1000, 1)} kHz</b>, <b>${bits} Bit</b>. Wie viele MB sind das (1 MB = 1.000.000 Byte, auf 2 Stellen)?`,
        answer: round(mb, 2),
        tol: 0.01,
        unit: 'MB',
        steps: [
          `${min} min = ${min * 60} s`,
          `${f(rate)} × ${bits} × ${ch} × ${min * 60} = ${f(total)} Bit`,
          `÷ 8 = ${f(total / 8)} Byte`,
          `÷ 1.000.000 = <b>${f(mb)} MB</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ RAID
  {
    id: 'raid',
    title: 'RAID: nutzbare Kapazität',
    fk: 'FK 06, TK 4',
    lesson: '/lernen/fk06/l8',
    short: 'Wie viel Platz bleibt bei RAID 0, 1, 5, 6, 10?',
    guide: `<p>Ein RAID verbindet mehrere gleich große Festplatten. Je nach Level geht Platz für Sicherheit verloren:</p>
<table class="t"><thead><tr><th>Level</th><th>nutzbar</th><th>min. Platten</th><th>darf ausfallen</th></tr></thead><tbody>
<tr><td>RAID 0 (Striping)</td><td>n × Größe</td><td>2</td><td>keine</td></tr>
<tr><td>RAID 1 (Spiegelung)</td><td>1 × Größe</td><td>2</td><td>alle bis auf eine</td></tr>
<tr><td>RAID 5 (Parität)</td><td>(n − 1) × Größe</td><td>3</td><td>1</td></tr>
<tr><td>RAID 6 (doppelte Parität)</td><td>(n − 2) × Größe</td><td>4</td><td>2</td></tr>
<tr><td>RAID 10 (Spiegel + Striping)</td><td>n ÷ 2 × Größe</td><td>4</td><td>1 je Spiegelpaar</td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> RAID 5 mit 4 × 4 TB: (4 − 1) × 4 TB = <b>12 TB</b> nutzbar.</div>
<div class="merke"><b>Merke:</b> RAID ersetzt kein Backup. Es schützt vor Plattenausfall, nicht vor Löschen, Viren oder Brand.</div>`,
    make(r = Math.random) {
      const level = pick(r, [0, 1, 5, 6, 10]);
      const size = pick(r, [1, 2, 4, 6, 8, 12, 16]);
      const n = level === 1 ? 2 : level === 10 ? pick(r, [4, 6, 8]) : int(r, level === 6 ? 4 : 3, 8);
      const net =
        level === 0
          ? n * size
          : level === 1
            ? size
            : level === 5
              ? (n - 1) * size
              : level === 6
                ? (n - 2) * size
                : (n / 2) * size;
      const rule = {
        0: `${n} × ${size}`,
        1: `1 × ${size}`,
        5: `(${n} − 1) × ${size}`,
        6: `(${n} − 2) × ${size}`,
        10: `${n} ÷ 2 × ${size}`,
      }[level];
      const why = {
        0: 'Alle Festplatten zählen, es gibt keine Sicherheit',
        1: 'Alle Festplatten haben den gleichen Inhalt, also zählt nur eine',
        5: 'Der Platz von einer Festplatte geht für die Parität verloren',
        6: 'Der Platz von zwei Festplatten geht für die doppelte Parität verloren',
        10: 'Jede Festplatte ist gespiegelt, also zählt nur die Hälfte',
      }[level];
      return {
        q: `Ein Server hat <b>${n} Festplatten zu je ${size} TB</b> im <b>RAID ${level}</b>. Wie viele TB sind nutzbar?`,
        answer: net,
        tol: 0,
        unit: 'TB',
        steps: [`RAID ${level}: ${why}.`, `${rule} TB = <b>${net} TB</b>`],
      };
    },
  },
  // ------------------------------------------------------------------ Energiekosten
  {
    id: 'strom',
    title: 'Energieverbrauch und Stromkosten',
    fk: 'FK 03, TK 3',
    lesson: '/lernen/fk03',
    short: 'Watt × Stunden → kWh → Euro',
    guide: `<p>Strom wird in <b>Kilowattstunden</b> (kWh) bezahlt. 1 kWh = 1.000 Watt eine Stunde lang.</p>
<div class="formel">kWh = Leistung (W) × Stunden ÷ 1.000</div>
<div class="formel">Kosten = kWh × Preis pro kWh</div>
<ol><li>Betriebsstunden im Zeitraum bestimmen: Stunden pro Tag × Tage.</li><li>Leistung × Stunden = Wh, ÷ 1.000 = kWh.</li><li>× Strompreis.</li><li>Bei mehreren Geräten: Ergebnis × Anzahl.</li></ol>
<div class="bsp"><b>Beispiel:</b> 10 PCs mit 65 W, 8 h am Tag, 220 Tage, 0,32 €/kWh. 65 × 8 × 220 = 114.400 Wh = 114,4 kWh pro PC. × 10 = 1.144 kWh. × 0,32 € = <b>366,08 €</b>.</div>
<div class="fehler"><b>Typischer Fehler:</b> Durch 1.000 teilen vergessen oder Arbeitstage und Kalendertage verwechseln.</div>`,
    make(r = Math.random) {
      const n = int(r, 1, 25);
      const w = pick(r, [15, 25, 35, 45, 65, 90, 120, 180, 250]);
      const h = pick(r, [4, 6, 8, 9, 10, 24]);
      const days = pick(r, [200, 220, 230, 250, 365]);
      const price = pick(r, [0.28, 0.3, 0.32, 0.35, 0.38]);
      const kwh = (w * h * days * n) / 1000;
      const cost = kwh * price;
      return {
        q: `${n === 1 ? 'Ein Gerät' : `<b>${n} Geräte</b>`} mit je <b>${w} W</b> laufen <b>${h} h</b> am Tag an <b>${days} Tagen</b> im Jahr. Strompreis <b>${f(price)} €/kWh</b>. Wie hoch sind die Stromkosten pro Jahr in Euro?`,
        answer: round(cost, 2),
        tol: 0.05,
        unit: '€',
        steps: [
          `${w} W × ${h} h × ${days} Tage = ${f(w * h * days)} Wh = ${f((w * h * days) / 1000)} kWh pro Gerät`,
          n > 1 ? `× ${n} Geräte = ${f(kwh)} kWh` : `${f(kwh)} kWh`,
          `${f(kwh)} kWh × ${f(price)} € = <b>${f(cost)} €</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Leistung, Spannung, Strom
  {
    id: 'leistung',
    title: 'Leistung, Spannung, Stromstärke',
    fk: 'FK 03, TK 3',
    short: 'P = U × I sicher umstellen',
    guide: `<p>Elektrische <b>Leistung</b> P (Watt) ist Spannung U (Volt) mal Stromstärke I (Ampere).</p>
<div class="formel">P = U × I &nbsp;&nbsp; I = P ÷ U &nbsp;&nbsp; U = P ÷ I</div>
<p>Merkhilfe: Das Dreieck mit P oben, U und I unten. Halte die gesuchte Größe zu, dann siehst du die Formel.</p>
<div class="bsp"><b>Beispiel:</b> Ein Netzteil gibt 12 V bei 5 A ab. P = 12 × 5 = <b>60 W</b>. Ein Gerät mit 2.300 W an 230 V zieht I = 2.300 ÷ 230 = <b>10 A</b>.</div>
<div class="fehler"><b>Typischer Fehler:</b> mA nicht in A umrechnen (500 mA = 0,5 A).</div>`,
    make(r = Math.random) {
      const kind = int(r, 0, 2);
      if (kind === 0) {
        const u = pick(r, [5, 12, 19, 20, 48]);
        const i = pick(r, [0.5, 1.5, 2, 3, 3.25, 4.5, 5]);
        return {
          q: `Ein Netzteil liefert <b>${u} V</b> bei <b>${f(i)} A</b>. Welche Leistung in Watt gibt es ab?`,
          answer: round(u * i, 2),
          tol: 0.01,
          unit: 'W',
          steps: [`P = U × I`, `${u} V × ${f(i)} A = <b>${f(u * i)} W</b>`],
        };
      }
      if (kind === 1) {
        const p = pick(r, [460, 690, 920, 1150, 1840, 2300, 3680]);
        return {
          q: `Ein Gerät mit <b>${f(p)} W</b> hängt an <b>230 V</b>. Welchen Strom in Ampere zieht es?`,
          answer: round(p / 230, 2),
          tol: 0.01,
          unit: 'A',
          steps: [`I = P ÷ U`, `${f(p)} W ÷ 230 V = <b>${f(p / 230)} A</b>`],
        };
      }
      const ma = pick(r, [500, 900, 1500, 2000, 3000]);
      const u = 5;
      return {
        q: `Ein USB-Gerät braucht <b>${f(ma)} mA</b> bei <b>${u} V</b>. Wie viel Watt sind das?`,
        answer: round((ma / 1000) * u, 2),
        tol: 0.01,
        unit: 'W',
        steps: [`${f(ma)} mA = ${f(ma / 1000)} A`, `P = ${u} V × ${f(ma / 1000)} A = <b>${f((ma / 1000) * u)} W</b>`],
      };
    },
  },
  // ------------------------------------------------------------------ Wirkungsgrad
  {
    id: 'wirkungsgrad',
    title: 'Wirkungsgrad eines Netzteils',
    fk: 'FK 03, TK 3',
    short: 'Aufgenommene Leistung und Verlust berechnen',
    guide: `<p>Ein Netzteil wandelt Strom aus der Steckdose um. Dabei geht Energie als Wärme verloren. Der <b>Wirkungsgrad</b> η (eta) sagt, wie viel ankommt.</p>
<div class="formel">η = P<sub>ab</sub> ÷ P<sub>zu</sub> &nbsp;&nbsp; P<sub>zu</sub> = P<sub>ab</sub> ÷ η</div>
<p>P<sub>ab</sub> = abgegebene Leistung (was der PC braucht), P<sub>zu</sub> = aufgenommene Leistung (was aus der Steckdose kommt). Verlust = P<sub>zu</sub> − P<sub>ab</sub>.</p>
<div class="bsp"><b>Beispiel:</b> Der PC braucht 300 W, das Netzteil hat 88 %. P<sub>zu</sub> = 300 ÷ 0,88 = <b>340,91 W</b>. Verlust = 40,91 W.</div>
<p>Netzteil-Siegel wie <b>80 PLUS</b> Bronze, Gold, Platinum stehen für steigenden Wirkungsgrad.</p>
<div class="fehler"><b>Typischer Fehler:</b> Mal statt geteilt rechnen. Die aufgenommene Leistung ist immer <b>größer</b> als die abgegebene.</div>`,
    make(r = Math.random) {
      const pab = pick(r, [150, 200, 250, 300, 350, 450, 500, 650]);
      const eta = pick(r, [80, 82, 85, 87, 88, 90, 92, 94]);
      const pzu = pab / (eta / 100);
      return {
        q: `Ein PC braucht <b>${pab} W</b>. Das Netzteil hat einen Wirkungsgrad von <b>${eta} %</b>. Wie viel Watt nimmt es aus der Steckdose auf (auf 2 Stellen)?`,
        answer: round(pzu, 2),
        tol: 0.01,
        unit: 'W',
        steps: [
          `${eta} % = ${f(eta / 100)}`,
          `P<sub>zu</sub> = ${pab} W ÷ ${f(eta / 100)} = <b>${f(pzu)} W</b>`,
          `Verlust als Wärme: ${f(pzu - pab)} W`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Netzteile vergleichen
  {
    id: 'netzteilvergleich',
    title: 'Netzteile vergleichen: Stromkosten und Amortisation',
    fk: 'FK 03, TK 3',
    lesson: '/lernen/fk03/l8',
    short: 'Wirkungsgrad → Watt → Euro pro Monat → Monate bis zur Amortisation',
    guide: `<p>Zwei PCs sind fast gleich. Einer hat ein besseres Netzteil: Er kostet mehr, braucht aber weniger Strom. Die Frage ist: <b>Ab wann lohnt sich der höhere Preis?</b> Du brauchst dafür immer dieselben 5 Schritte.</p>
<ol><li><b>Leistung aus dem Stromnetz:</b> benötigte Leistung ÷ Wirkungsgrad. Prozent vorher als Kommazahl schreiben: 90 % = 0,9.</li>
<li><b>Stunden pro Monat:</b> Stunden pro Tag × Arbeitstage.</li>
<li><b>Kosten pro Monat:</b> Watt ÷ 1.000 × Stunden × Preis pro kWh. Cent vorher in Euro umrechnen: 35 Cent = 0,35 €.</li>
<li><b>Ersparnis pro Monat:</b> höhere Kosten − niedrigere Kosten.</li>
<li><b>Amortisation:</b> Mehrpreis ÷ Ersparnis pro Monat, dann auf volle Monate <b>aufrunden</b>.</li></ol>
<div class="formel">P<sub>zu</sub> = P<sub>ab</sub> ÷ η</div>
<div class="formel">Amortisationszeit = Mehrpreis ÷ Ersparnis pro Monat</div>
<p><b>Amortisiert</b> heißt: Die Ersparnis hat den Mehrpreis wieder hereingeholt.</p>
<div class="bsp"><b>Beispiel:</b> Beide PCs brauchen 90 W, 8 h am Tag, 21 Arbeitstage im Monat, 35 Cent pro kWh. PC B kostet 45 € mehr.
<table class="t"><thead><tr><th>Schritt</th><th>PC A (60 %)</th><th>PC B (90 %)</th></tr></thead><tbody>
<tr><td>1. Leistung</td><td>90 ÷ 0,6 = 150 W</td><td>90 ÷ 0,9 = 100 W</td></tr>
<tr><td>2. Stunden</td><td>8 × 21 = 168 h</td><td>168 h</td></tr>
<tr><td>3. Kosten</td><td>0,15 kW × 168 h × 0,35 € = 8,82 €</td><td>0,1 kW × 168 h × 0,35 € = 5,88 €</td></tr></tbody></table>
4. Ersparnis: 8,82 € − 5,88 € = 2,94 € pro Monat<br>
5. 45 € ÷ 2,94 € = 15,31, aufgerundet <b>16 Monate</b></div>
<p><b>Warum aufrunden?</b> Nach 15 Monaten sind erst 15 × 2,94 € = 44,10 € gespart, also noch keine 45 €. Nach 16 Monaten sind es 47,04 €.</p>
<p><b>Englische Angaben:</b> Efficiency = Wirkungsgrad, useful power output = abgegebene Leistung, total power input = aufgenommene Leistung aus dem Stromnetz.</p>
<p><b>Schnelle Kontrolle:</b> Die Leistung aus dem Stromnetz muss größer sein als die benötigte. Das Gerät mit dem besseren Wirkungsgrad muss weniger kosten.</p>
<div class="fehler"><b>Typische Fehler:</b> mit dem Wirkungsgrad malnehmen statt teilen, die ÷ 1.000 vergessen, mit 35 statt 0,35 rechnen oder den Mehrpreis durch die Kosten eines PCs teilen statt durch die <b>Ersparnis</b>.</div>`,
    make(r = Math.random) {
      const pab = pick(r, [70, 75, 80, 90, 100, 110, 120]);
      const etaA = pick(r, [50, 55, 60, 65]);
      const etaB = pick(r, [82, 85, 88, 90, 92]);
      const h = pick(r, [8, 10, 12]);
      const days = pick(r, [19, 21, 22]);
      const cent = pick(r, [28, 32, 34, 35, 38]);
      const hours = h * days;
      const wattA = round(pab / (etaA / 100));
      const wattB = round(pab / (etaB / 100));
      const cost = (watt: number) => round((watt / 1000) * hours * (cent / 100));
      const costA = cost(wattA);
      const costB = cost(wattB);
      const save = round(costA - costB);
      const usage = `Betrieb: <b>${h} h</b> pro Tag an <b>${days} Arbeitstagen</b> im Monat. Eine kWh kostet <b>${cent} Cent</b>.`;
      const costStep = (watt: number, euro: number) =>
        `${f(watt)} W ÷ 1.000 × ${hours} h × ${f(cent / 100)} €/kWh = <b>${f(euro)} €</b>`;
      const kind = int(r, 0, 2);

      if (kind === 0)
        return {
          q: `Die Bauteile eines PCs brauchen <b>${pab} W</b>. Das Netzteil hat einen Wirkungsgrad von <b>${etaA} %</b>. ${usage} Wie hoch sind die Energiekosten pro Monat in Euro (auf 2 Stellen)?`,
          answer: costA,
          tol: 0.05,
          unit: '€',
          steps: [
            `Leistung aus dem Stromnetz: ${pab} W ÷ ${f(etaA / 100)} = ${f(wattA)} W`,
            `Stunden pro Monat: ${h} × ${days} = ${hours} h`,
            costStep(wattA, costA),
          ],
        };

      // Mehrpreis so wählen, dass Runden in den Zwischenschritten die Zahl der Monate nicht ändert
      const price = (months: number) => Math.round(save * (months - 0.5));
      const isSafe = (euro: number) => Math.ceil(euro / (save + 0.015)) === Math.ceil(euro / (save - 0.015));
      let months = int(r, 6, 36);
      while (months > 2 && !isSafe(price(months))) months--;
      const extra = price(months);
      const x = Math.ceil(extra / save);
      const payback = [
        `Ersparnis pro Monat: ${f(costA)} € − ${f(costB)} € = ${f(save)} €`,
        `Mehrpreis ÷ Ersparnis: ${extra} € ÷ ${f(save)} € = ${f(extra / save)}`,
        `aufrunden auf volle Monate: <b>${x} Monate</b>`,
      ];
      if (kind === 1)
        return {
          q: `PC A verursacht <b>${f(costA)} €</b> Energiekosten pro Monat, PC B nur <b>${f(costB)} €</b>. PC B kostet in der Anschaffung <b>${extra} €</b> mehr. Nach wie vielen vollen Monaten hat sich PC B amortisiert?`,
          answer: x,
          tol: 0,
          unit: 'Monate',
          steps: payback,
        };
      return {
        q: `Zwei PCs brauchen je <b>${pab} W</b>. Das Netzteil von PC A hat <b>${etaA} %</b> Wirkungsgrad, das von PC B <b>${etaB} %</b>. ${usage} PC B kostet <b>${extra} €</b> mehr. Nach wie vielen vollen Monaten hat sich PC B amortisiert?`,
        answer: x,
        tol: 0,
        unit: 'Monate',
        steps: [
          `Leistung A: ${pab} W ÷ ${f(etaA / 100)} = ${f(wattA)} W, Leistung B: ${pab} W ÷ ${f(etaB / 100)} = ${f(wattB)} W`,
          `Stunden pro Monat: ${h} × ${days} = ${hours} h`,
          `Kosten A: ${costStep(wattA, costA)}`,
          `Kosten B: ${costStep(wattB, costB)}`,
          ...payback,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Angebotskalkulation
  {
    id: 'bezugspreis',
    title: 'Bezugspreis (Einkaufskalkulation)',
    fk: 'FK 02 / FK 03',
    short: 'Listenpreis − Rabatt − Skonto + Bezugskosten',
    guide: `<p>Der <b>Bezugspreis</b> ist, was eine Ware wirklich kostet, bis sie im Lager ist. Man rechnet immer in dieser Reihenfolge:</p>
<table class="t"><tbody>
<tr><td>Listeneinkaufspreis</td><td></td></tr>
<tr><td>− Liefererrabatt</td><td>% vom Listenpreis</td></tr>
<tr><td>= Zieleinkaufspreis</td><td></td></tr>
<tr><td>− Liefererskonto</td><td>% vom Zieleinkaufspreis</td></tr>
<tr><td>= Bareinkaufspreis</td><td></td></tr>
<tr><td>+ Bezugskosten</td><td>Versand, Verpackung, Zoll</td></tr>
<tr><td>= <b>Bezugspreis</b></td><td></td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> 1.200 € Liste, 10 % Rabatt, 2 % Skonto, 25 € Versand. 1.200 − 120 = 1.080. 1.080 − 21,60 = 1.058,40. + 25 = <b>1.083,40 €</b>.</div>
<div class="fehler"><b>Typischer Fehler:</b> Skonto vom Listenpreis rechnen. Skonto gilt immer auf den Betrag <b>nach</b> dem Rabatt.</div>`,
    make(r = Math.random) {
      const list = pick(r, [480, 650, 899, 1200, 1450, 2400, 3100]);
      const rab = pick(r, [5, 8, 10, 12, 15, 20]);
      const sk = pick(r, [2, 3]);
      const bk = pick(r, [0, 12.5, 19.9, 25, 40]);
      const ziel = list * (1 - rab / 100);
      const bar = ziel * (1 - sk / 100);
      const bez = bar + bk;
      return {
        q: `Listeneinkaufspreis <b>${f(list)} €</b>, Rabatt <b>${rab} %</b>, Skonto <b>${sk} %</b>, Bezugskosten <b>${f(bk)} €</b>. Wie hoch ist der Bezugspreis?`,
        answer: round(bez, 2),
        tol: 0.02,
        unit: '€',
        steps: [
          `Rabatt: ${f(list)} × ${rab} % = ${f((list * rab) / 100)} € → Zieleinkaufspreis ${f(ziel)} €`,
          `Skonto: ${f(ziel)} × ${sk} % = ${f((ziel * sk) / 100)} € → Bareinkaufspreis ${f(bar)} €`,
          `+ Bezugskosten ${f(bk)} € = <b>${f(bez)} €</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Verkaufspreis
  {
    id: 'verkaufspreis',
    title: 'Angebotspreis mit Zuschlägen und Umsatzsteuer',
    fk: 'FK 02 / FK 07',
    short: 'Selbstkosten + Gewinn + 19 % USt',
    guide: `<p>Vom Einkauf zum Preis für den Kunden:</p>
<table class="t"><tbody>
<tr><td>Bezugspreis (Einstandspreis)</td><td></td></tr>
<tr><td>+ Handlungskostenzuschlag</td><td>% vom Bezugspreis</td></tr>
<tr><td>= Selbstkosten</td><td></td></tr>
<tr><td>+ Gewinnzuschlag</td><td>% von den Selbstkosten</td></tr>
<tr><td>= Nettoverkaufspreis</td><td></td></tr>
<tr><td>+ Umsatzsteuer 19 %</td><td>vom Nettopreis</td></tr>
<tr><td>= <b>Bruttoverkaufspreis</b></td><td></td></tr></tbody></table>
<div class="bsp"><b>Beispiel:</b> Bezugspreis 800 €, 25 % Handlungskosten, 10 % Gewinn. 800 + 200 = 1.000. 1.000 + 100 = 1.100 netto. × 1,19 = <b>1.309 €</b> brutto.</div>
<div class="fehler"><b>Typischer Fehler:</b> Alle Prozentsätze auf den Bezugspreis rechnen oder einfach addieren (25 % + 10 % + 19 %). Jeder Zuschlag bezieht sich auf das Zwischenergebnis davor.</div>`,
    make(r = Math.random) {
      const bp = pick(r, [350, 480, 620, 800, 950, 1250, 1600]);
      const hk = pick(r, [15, 20, 25, 30]);
      const gw = pick(r, [5, 8, 10, 12, 15]);
      const sk = bp * (1 + hk / 100);
      const net = sk * (1 + gw / 100);
      const brutto = net * 1.19;
      return {
        q: `Bezugspreis <b>${f(bp)} €</b>, Handlungskostenzuschlag <b>${hk} %</b>, Gewinnzuschlag <b>${gw} %</b>, Umsatzsteuer 19 %. Wie hoch ist der Bruttoverkaufspreis?`,
        answer: round(brutto, 2),
        tol: 0.02,
        unit: '€',
        steps: [
          `Selbstkosten: ${f(bp)} × 1,${String(hk).padStart(2, '0')} = ${f(sk)} €`,
          `Netto: ${f(sk)} × ${f(1 + gw / 100)} = ${f(net)} €`,
          `Brutto: ${f(net)} × 1,19 = <b>${f(brutto)} €</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Kostenvergleich
  {
    id: 'kostenvergleich',
    title: 'Kostenvergleich: Kauf oder Leasing',
    fk: 'FK 03, TK 4',
    short: 'Gesamtkosten über die Nutzungsdauer vergleichen',
    guide: `<p>Um Angebote fair zu vergleichen, rechnest du die <b>Gesamtkosten über die gleiche Nutzungsdauer</b>.</p>
<ul><li><b>Kauf:</b> Anschaffungspreis + laufende Kosten (Wartung, Strom) × Monate</li>
<li><b>Leasing / Miete:</b> Rate × Monate (+ evtl. Sonderzahlung). Wartung oft inklusive.</li>
<li><b>Pay-per-Use:</b> Preis pro Einheit × Menge</li></ul>
<div class="formel">Differenz = Kosten Angebot A − Kosten Angebot B</div>
<div class="bsp"><b>Beispiel:</b> Kauf 3.600 € + 20 € Wartung im Monat, oder Leasing 130 € im Monat, je 36 Monate. Kauf: 3.600 + 720 = 4.320 €. Leasing: 4.680 €. Kauf ist <b>360 €</b> günstiger.</div>
<p>Neben dem Preis zählen auch qualitative Punkte: Liquidität (Leasing schont das Konto), aktuelle Technik, Service. Dafür gibt es die Nutzwertanalyse.</p>`,
    make(r = Math.random) {
      const price = pick(r, [1800, 2400, 3600, 4800, 6000]);
      const maint = pick(r, [0, 10, 15, 20, 30]);
      const rate = pick(r, [60, 75, 90, 110, 130, 150, 180]);
      const months = pick(r, [24, 36, 48]);
      const buy = price + maint * months;
      const lease = rate * months;
      const diff = Math.abs(buy - lease);
      return {
        q: `Kauf: <b>${f(price)} €</b> plus <b>${maint} €</b> Wartung pro Monat. Leasing: <b>${rate} €</b> pro Monat inklusive Wartung. Nutzung <b>${months} Monate</b>. Um wie viel Euro ist die günstigere Variante billiger?`,
        answer: diff,
        tol: 0,
        unit: '€',
        steps: [
          `Kauf: ${f(price)} + ${maint} × ${months} = ${f(buy)} €`,
          `Leasing: ${rate} × ${months} = ${f(lease)} €`,
          `Differenz: <b>${f(diff)} €</b>, günstiger ist ${buy < lease ? 'der Kauf' : buy > lease ? 'das Leasing' : 'keins (gleich teuer)'}`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Break-even
  {
    id: 'breakeven',
    title: 'Break-even: ab wann lohnt es sich?',
    fk: 'FK 03 / FK 01',
    short: 'Fixkosten ÷ Ersparnis pro Einheit',
    guide: `<p>Oft hat eine Lösung <b>höhere Anschaffungskosten</b>, spart aber laufend Geld. Der <b>Break-even</b> (Gewinnschwelle) ist der Punkt, ab dem sich die Mehrkosten bezahlt gemacht haben.</p>
<div class="formel">Break-even = Mehrkosten ÷ Ersparnis pro Monat (oder pro Stück)</div>
<div class="bsp"><b>Beispiel:</b> Ein sparsamer Drucker kostet 240 € mehr, spart aber 0,02 € pro Seite. 240 ÷ 0,02 = <b>12.000 Seiten</b>. Druckt der Kunde mehr, lohnt sich der teurere Drucker.</div>
<p>Allgemein mit Fixkosten und variablen Kosten: Gleichsetzen K<sub>A</sub> = K<sub>B</sub>, also fix<sub>A</sub> + var<sub>A</sub> × x = fix<sub>B</sub> + var<sub>B</sub> × x, nach x auflösen.</p>
<div class="fehler"><b>Typischer Fehler:</b> Ergebnis nicht aufrunden. Bei Monaten oder Stück gilt: Erst ab der nächsten ganzen Einheit ist man im Plus.</div>`,
    make(r = Math.random) {
      if (int(r, 0, 1) === 0) {
        const extra = pick(r, [120, 180, 240, 300, 450, 600]);
        const save = pick(r, [0.01, 0.015, 0.02, 0.025, 0.03]);
        const x = extra / save;
        return {
          q: `Drucker A kostet <b>${extra} €</b> mehr als Drucker B, ist aber pro Seite <b>${f(save, 3)} €</b> günstiger. Ab wie vielen Seiten hat sich A bezahlt gemacht?`,
          answer: round(x, 0),
          tol: 1,
          unit: 'Seiten',
          steps: [
            `Break-even = Mehrkosten ÷ Ersparnis pro Seite`,
            `${extra} € ÷ ${f(save, 3)} € = <b>${f(x, 0)} Seiten</b>`,
          ],
        };
      }
      const extra = pick(r, [600, 900, 1200, 1800, 2400]);
      const save = pick(r, [25, 40, 50, 60, 75, 100]);
      const x = Math.ceil(extra / save);
      return {
        q: `Eine neue Lösung kostet einmalig <b>${f(extra)} €</b>, spart aber <b>${save} €</b> pro Monat. Nach wie vielen vollen Monaten ist sie bezahlt?`,
        answer: x,
        tol: 0,
        unit: 'Monate',
        steps: [`${f(extra)} € ÷ ${save} € = ${f(extra / save)}`, `aufrunden auf volle Monate: <b>${x} Monate</b>`],
      };
    },
  },
  // ------------------------------------------------------------------ Nutzwertanalyse
  {
    id: 'nutzwert',
    title: 'Nutzwertanalyse',
    fk: 'FK 02 / FK 03',
    short: 'Gewichtete Punkte addieren',
    guide: `<p>Mit der <b>Nutzwertanalyse</b> vergleicht man Angebote auch nach Kriterien, die kein Geld sind (Service, Ergonomie, Datenschutz).</p>
<ol><li>Kriterien festlegen und <b>gewichten</b> (zusammen 100 %).</li><li>Jedes Angebot pro Kriterium bewerten (z. B. 1 bis 10 Punkte).</li><li>Punkte × Gewicht = gewichtete Punkte.</li><li>Alle gewichteten Punkte addieren = <b>Nutzwert</b>. Der höchste gewinnt.</li></ol>
<div class="formel">Nutzwert = Σ (Gewicht × Punkte)</div>
<div class="bsp"><b>Beispiel:</b> Preis 40 % × 8 = 3,2. Leistung 35 % × 6 = 2,1. Service 25 % × 9 = 2,25. Nutzwert = <b>7,55</b>.</div>
<div class="fehler"><b>Typischer Fehler:</b> Gewichte, die nicht 100 % ergeben, oder Prozent nicht durch 100 teilen.</div>`,
    make(r = Math.random) {
      const names = ['Preis', 'Leistung', 'Service', 'Ergonomie', 'Energieverbrauch'];
      const k = int(r, 3, 4);
      const crit = names.slice(0, k);
      const weights = pick(
        r,
        k === 3
          ? [
              [50, 30, 20],
              [40, 35, 25],
              [30, 40, 30],
            ]
          : [
              [40, 30, 20, 10],
              [30, 30, 25, 15],
              [25, 25, 25, 25],
            ],
      );
      const pts = crit.map(() => int(r, 2, 10));
      const parts = crit.map((_, i) => (weights[i] / 100) * pts[i]);
      const total = parts.reduce((a, b) => a + b, 0);
      return {
        q: `Berechne den Nutzwert eines Angebots: ${crit.map((c, i) => `<b>${c}</b> (Gewicht ${weights[i]} %): ${pts[i]} Punkte`).join(', ')}.`,
        answer: round(total, 2),
        tol: 0.01,
        unit: '',
        steps: [
          ...crit.map((c, i) => `${c}: ${f(weights[i] / 100)} × ${pts[i]} = ${f(parts[i])}`),
          `Summe = <b>${f(total)}</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Netzplan
  {
    id: 'netzplan',
    title: 'Netzplan: Projektdauer und Puffer',
    fk: 'FK 01, TK 1',
    lesson: '/lernen/fk01/l3',
    short: 'Kritischen Weg und Gesamtpuffer bestimmen',
    guide: `<p>Im Netzplan rechnet man zuerst <b>vorwärts</b> (früheste Zeiten), dann <b>rückwärts</b> (späteste Zeiten).</p>
<div class="formel">FEZ = FAZ + Dauer, FAZ = größter FEZ aller Vorgänger</div>
<div class="formel">SAZ = SEZ − Dauer, SEZ = kleinster SAZ aller Nachfolger</div>
<div class="formel">Gesamtpuffer GP = SAZ − FAZ</div>
<p>Die <b>Projektdauer</b> ist der größte FEZ. Der <b>kritische Weg</b> besteht aus allen Vorgängen mit GP = 0. Verzögert sich dort etwas, verschiebt sich das ganze Projekt.</p>
<div class="bsp"><b>Kurzweg ohne Tabelle:</b> Bei einfachen Netzen alle Wege vom Start zum Ende addieren. Der längste Weg ist der kritische Weg und gibt die Projektdauer. Puffer eines Vorgangs auf einem kürzeren Weg = Projektdauer − Länge dieses Wegs.</div>
<p>Ausführlich mit Schritt-für-Schritt-Rechner in der Lektion „Netzplan“.</p>`,
    make(r = Math.random) {
      // A → (B → C | D) → E: zwei parallele Wege
      const a = int(r, 1, 4);
      const b = int(r, 2, 6);
      const c = int(r, 1, 5);
      const d = int(r, 2, 9);
      const e = int(r, 1, 4);
      const top = b + c;
      const total = a + Math.max(top, d) + e;
      const askBuffer = top !== d && int(r, 0, 1) === 1;
      const shortOne = top < d ? 'B' : 'D';
      const buffer = Math.abs(top - d);
      const q = `Vorgänge: <b>A</b> (${a} Tage, Start), <b>B</b> (${b} Tage, nach A), <b>C</b> (${c} Tage, nach B), <b>D</b> (${d} Tage, nach A), <b>E</b> (${e} Tage, nach C und D).`;
      return askBuffer
        ? {
            q: `${q} Wie viele Tage Gesamtpuffer hat Vorgang <b>${shortOne}</b>?`,
            answer: buffer,
            tol: 0,
            unit: 'Tage',
            steps: [
              `Weg A-B-C-E: ${a} + ${b} + ${c} + ${e} = ${a + top + e}`,
              `Weg A-D-E: ${a} + ${d} + ${e} = ${a + d + e}`,
              `Projektdauer = längster Weg = ${total} Tage`,
              `${shortOne} liegt auf dem kürzeren Weg: Puffer = ${Math.max(top, d)} − ${Math.min(top, d)} = <b>${buffer} Tage</b>`,
            ],
          }
        : {
            q: `${q} Wie viele Tage dauert das Projekt mindestens?`,
            answer: total,
            tol: 0,
            unit: 'Tage',
            steps: [
              `Weg A-B-C-E: ${a} + ${b} + ${c} + ${e} = ${a + top + e}`,
              `Weg A-D-E: ${a} + ${d} + ${e} = ${a + d + e}`,
              `Der längste Weg ist der kritische Weg: <b>${total} Tage</b>`,
            ],
          };
    },
  },
  // ------------------------------------------------------------------ Kalkulation Budget
  {
    id: 'budget',
    title: 'Projektkalkulation und Budget',
    fk: 'FK 01, TK 2',
    lesson: '/lernen/fk01/l5',
    short: 'Material + Arbeit vs. Budget, Reserve in Prozent',
    guide: `<p>In der <b>Vorkalkulation</b> schätzt man die Kosten eines Projekts und prüft sie gegen das <b>Budget</b>.</p>
<ol><li>Materialkosten: Stückzahl × Stückpreis, alles addieren.</li><li>Personalkosten: Stunden × Stundensatz.</li><li>Summe bilden.</li><li>Reserve = Budget − Summe. In Prozent: Reserve ÷ Budget × 100.</li></ol>
<div class="bsp"><b>Beispiel:</b> Budget 20.000 €. 10 Notebooks à 1.250 € = 12.500 €, Software 2.800 €, 40 h à 65 € = 2.600 €. Summe 17.900 €. Reserve 2.100 € = <b>10,5 %</b>.</div>
<p>In der <b>Nachkalkulation</b> vergleicht man nach dem Projekt die echten Kosten mit der Vorkalkulation: Abweichung = Ist − Plan.</p>`,
    make(r = Math.random) {
      const n = int(r, 4, 15);
      const unit = pick(r, [650, 820, 950, 1100, 1250, 1490]);
      const lic = pick(r, [800, 1200, 1500, 2400, 3000]);
      const h = pick(r, [16, 24, 32, 40, 50]);
      const rate = pick(r, [55, 60, 65, 70, 85]);
      const sum = n * unit + lic + h * rate;
      const budget = Math.ceil((sum * (1 + int(r, 3, 20) / 100)) / 500) * 500;
      const reserve = budget - sum;
      return {
        q: `Budget <b>${f(budget)} €</b>. Geplant: <b>${n} PCs à ${f(unit)} €</b>, Lizenzen <b>${f(lic)} €</b>, <b>${h} h</b> Arbeit à <b>${rate} €</b>. Wie viel Prozent des Budgets bleiben als Reserve (auf 2 Stellen)?`,
        answer: round((reserve / budget) * 100, 2),
        tol: 0.01,
        unit: '%',
        steps: [
          `PCs: ${n} × ${f(unit)} = ${f(n * unit)} €`,
          `Arbeit: ${h} × ${rate} = ${f(h * rate)} €`,
          `Summe: ${f(n * unit)} + ${f(lic)} + ${f(h * rate)} = ${f(sum)} €`,
          `Reserve: ${f(budget)} − ${f(sum)} = ${f(reserve)} €`,
          `${f(reserve)} ÷ ${f(budget)} × 100 = <b>${f((reserve / budget) * 100)} %</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Abschreibung
  {
    id: 'abschreibung',
    title: 'Lineare Abschreibung',
    fk: 'FK 03 / FK 07',
    short: 'Anschaffungskosten ÷ Nutzungsdauer',
    guide: `<p>Teure Geräte verlieren über die Jahre an Wert. Bei der <b>linearen Abschreibung</b> (AfA) wird jedes Jahr der gleiche Betrag abgeschrieben.</p>
<div class="formel">Abschreibung pro Jahr = Anschaffungskosten ÷ Nutzungsdauer</div>
<div class="formel">Restbuchwert = Anschaffungskosten − Jahre × Abschreibung</div>
<div class="bsp"><b>Beispiel:</b> Server für 9.000 €, Nutzungsdauer 5 Jahre (die Nutzungsdauer steht in der AfA-Tabelle oder in der Aufgabe). 9.000 ÷ 5 = 1.800 € pro Jahr. Nach 3 Jahren: 9.000 − 3 × 1.800 = <b>3.600 €</b>.</div>
<p>Hinweis: Computerhardware und Software dürfen in Deutschland seit 2021 auch über <b>ein Jahr</b> abgeschrieben werden. In Aufgaben steht, mit welcher Nutzungsdauer du rechnen sollst.</p>`,
    make(r = Math.random) {
      const cost = pick(r, [3000, 4500, 6000, 7200, 9000, 12000, 15000]);
      const years = pick(r, [3, 4, 5, 6, 8]);
      const after = int(r, 1, years - 1);
      const per = cost / years;
      const rest = cost - after * per;
      return {
        q: `Eine Anlage kostet <b>${f(cost)} €</b> und wird linear über <b>${years} Jahre</b> abgeschrieben. Wie hoch ist der Restbuchwert nach <b>${after} ${after === 1 ? 'Jahr' : 'Jahren'}</b>?`,
        answer: round(rest, 2),
        tol: 0.01,
        unit: '€',
        steps: [
          `Abschreibung pro Jahr: ${f(cost)} ÷ ${years} = ${f(per)} €`,
          `${f(cost)} − ${after} × ${f(per)} = <b>${f(rest)} €</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Druckkosten
  {
    id: 'seitenpreis',
    title: 'Kosten pro Druckseite',
    fk: 'FK 03, TK 4',
    short: 'Tonerpreis ÷ Reichweite',
    guide: `<p>Beim Druckerkauf zählen nicht nur der Gerätepreis, sondern die <b>Kosten pro Seite</b> (Total Cost of Ownership).</p>
<div class="formel">Kosten pro Seite = Preis Verbrauchsmaterial ÷ Reichweite (Seiten)</div>
<p>Bei Farbe die Kosten aller Patronen pro Seite addieren. Für die Gesamtkosten: Gerätepreis + Seiten × Kosten pro Seite.</p>
<div class="bsp"><b>Beispiel:</b> Toner 89 € für 3.000 Seiten: 89 ÷ 3.000 = 0,0297 € ≈ <b>2,97 Cent</b> pro Seite. Bei 20.000 Seiten im Jahr: 593,33 €.</div>`,
    make(r = Math.random) {
      const price = pick(r, [39, 59, 69, 89, 119, 149]);
      const range = pick(r, [1500, 2000, 3000, 5000, 8000, 10000]);
      const pages = pick(r, [5000, 10000, 15000, 20000, 30000]);
      const per = price / range;
      const total = per * pages;
      return {
        q: `Ein Toner kostet <b>${price} €</b> und reicht für <b>${f(range)} Seiten</b>. Wie viel Euro kostet der Toner für <b>${f(pages)} Seiten</b> im Jahr?`,
        answer: round(total, 2),
        tol: 0.05,
        unit: '€',
        steps: [
          `Kosten pro Seite: ${price} ÷ ${f(range)} = ${f(per, 4)} €`,
          `× ${f(pages)} Seiten = <b>${f(total)} €</b>`,
        ],
      };
    },
  },
  // ------------------------------------------------------------------ Verfügbarkeit
  {
    id: 'verfuegbarkeit',
    title: 'Verfügbarkeit und Ausfallzeit',
    fk: 'FK 07, TK 1',
    lesson: '/lernen/fk07/l2',
    short: '99,9 % → wie viele Stunden Ausfall im Jahr?',
    guide: `<p>In Verträgen (SLA) wird eine <b>Verfügbarkeit</b> in Prozent zugesagt. Daraus ergibt sich die erlaubte Ausfallzeit.</p>
<div class="formel">Ausfallzeit = Gesamtzeit × (100 % − Verfügbarkeit)</div>
<p>Ein Jahr hat 365 × 24 = <b>8.760 Stunden</b>, ein Monat (30 Tage) 720 Stunden.</p>
<div class="bsp"><b>Beispiel:</b> 99,9 % im Jahr: 8.760 × 0,001 = <b>8,76 h</b> Ausfall erlaubt. 99,99 %: nur 0,876 h ≈ 53 Minuten.</div>
<div class="fehler"><b>Typischer Fehler:</b> 0,1 % als 0,1 statt 0,001 rechnen.</div>`,
    make(r = Math.random) {
      const av = pick(r, [95, 98, 99, 99.5, 99.9, 99.95, 99.99]);
      const month = int(r, 0, 1) === 1;
      const hours = month ? 720 : 8760;
      const down = hours * (1 - av / 100);
      return {
        q: `Ein Dienstleister sagt <b>${f(av)} %</b> Verfügbarkeit pro ${month ? 'Monat (30 Tage)' : 'Jahr (365 Tage)'} zu. Wie viele Stunden Ausfall sind höchstens erlaubt (auf 2 Stellen)?`,
        answer: round(down, 2),
        tol: 0.01,
        unit: 'h',
        steps: [
          `Gesamtzeit: ${month ? '30 × 24 = 720' : '365 × 24 = 8.760'} h`,
          `100 % − ${f(av)} % = ${f(100 - av)} % = ${f((100 - av) / 100, 4)}`,
          `${f(hours)} × ${f((100 - av) / 100, 4)} = <b>${f(down)} h</b>`,
        ],
      };
    },
  },
];

export const getCalc = (id: string) => CALC.find((c) => c.id === id);
