// Lernstand zwischen eigenen Geräten übertragen, ohne Server.
// Der Stand wird komprimiert und in kleine Teile zerlegt. Jeder Teil wird als QR-Code gezeigt,
// das andere Gerät liest die Teile mit der Kamera ein und setzt sie wieder zusammen.

// Jeder QR-Code ist ein Link auf die App: <Adresse>#/s/FB2.<Kennung>.<Nr>.<Anzahl>.<Inhalt>
// So öffnet die normale Handy-Kamera FachByte direkt. Die Daten stehen nur nach dem #,
// diesen Teil schickt der Browser nie an den Webserver.

const PREFIX = 'FB2';
/** Zeichen pro QR-Code, wenn mehrere nötig sind: klein genug für eine Handykamera am Bildschirm */
export const CHUNK = 600;
/** Bis zu dieser Länge passt alles in einen einzigen, noch gut lesbaren QR-Code */
export const SINGLE = 1000;

export function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function fromBase64Url(text: string): Uint8Array {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/** Weit mehr als ein voller Lernstand. Schützt vor winzigen Daten, die beim Entpacken den Speicher füllen („ZIP-Bombe“). */
const MAX_UNPACKED = 5_000_000;

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(stream).getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_UNPACKED) {
      await reader.cancel();
      throw new Error('Daten zu groß');
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

const canCompress = () => typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

/** Beliebige Daten → kurzer Text (z = komprimiert, j = unkomprimiert) */
export async function pack(value: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  if (!canCompress()) return 'j' + toBase64Url(bytes);
  return 'z' + toBase64Url(await pipe(bytes, new CompressionStream('deflate-raw')));
}

/** Gegenstück zu pack. Wirft bei kaputten Daten einen Fehler. */
export async function unpack(text: string): Promise<unknown> {
  const kind = text[0];
  let bytes = fromBase64Url(text.slice(1));
  if (kind === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
  else if (kind !== 'j') throw new Error('unbekanntes Format');
  return JSON.parse(new TextDecoder().decode(bytes));
}

/** Adresse der App ohne # (Ziel der Links in den QR-Codes) */
export const appBase = () => location.origin + location.pathname;

/** Zerlegt den Text in nummerierte Teile, jeder als Link: <base>#/s/FB2.<Kennung>.<Nr>.<Anzahl>.<Inhalt> */
export function toFrames(payload: string, base = appBase()): string[] {
  const id = Math.random().toString(36).slice(2, 6);
  const size = payload.length <= SINGLE ? SINGLE : CHUNK;
  const n = Math.max(1, Math.ceil(payload.length / size));
  return Array.from(
    { length: n },
    (_, i) => `${base}#/s/${PREFIX}.${id}.${i + 1}.${n}.${payload.slice(i * size, (i + 1) * size)}`,
  );
}

// Teil am Ende eines Links oder als reiner Text. FB1 (mit |) ist das ältere Format ohne Link.
const FRAME = /(?:^|\/)FB([12])([.|])([a-z0-9]{1,8})\2(\d{1,4})\2(\d{1,4})\2([A-Za-z0-9_-]*)$/;

/** Liest einen Teil aus einem gescannten Text oder Link. null, wenn es kein FachByte-Teil ist. */
export function parseFrame(text: string) {
  let t = text.trim();
  try {
    t = decodeURIComponent(t);
  } catch {
    // ungültige %-Folge: Text unverändert prüfen
  }
  const m = FRAME.exec(t);
  if (!m || (m[1] === '1') !== (m[2] === '|')) return null;
  const [, , , id, nr, n, body] = m;
  return { id, i: Number(nr) - 1, total: Number(n), body };
}

/** Sammelt eingelesene Teile, bis alle da sind. */
export class FrameCollector {
  private id = '';
  private parts: string[] = [];
  total = 0;
  got = 0;

  /** true, wenn der Text ein gültiger Teil war */
  add(text: string): boolean {
    const f = parseFrame(text);
    if (!f) return false;
    const { id, i, total, body } = f;
    if (total < 1 || i < 0 || i >= total) return false;
    if (id !== this.id) {
      // neue Übertragung gestartet: von vorn sammeln
      this.id = id;
      this.parts = new Array<string>(total);
      this.total = total;
      this.got = 0;
    }
    if (this.parts[i] === undefined) {
      this.parts[i] = body;
      this.got++;
    }
    return true;
  }

  get done() {
    return this.total > 0 && this.got === this.total;
  }

  payload(): string {
    return this.parts.join('');
  }
}
