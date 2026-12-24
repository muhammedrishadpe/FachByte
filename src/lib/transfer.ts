// Lernstand zwischen eigenen Geräten übertragen, ohne Server.
// Der Stand wird komprimiert und in kleine Teile zerlegt. Jeder Teil wird als QR-Code gezeigt,
// das andere Gerät liest die Teile mit der Kamera ein und setzt sie wieder zusammen.

const PREFIX = 'FB1';
/** Zeichen pro QR-Code: klein genug, dass eine Handykamera ihn vom Bildschirm sicher liest */
export const CHUNK = 600;

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(text: string): Uint8Array {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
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

/** Zerlegt den Text in nummerierte Teile: FB1|<Kennung>|<Nr>|<Anzahl>|<Inhalt> */
export function toFrames(payload: string, size = CHUNK): string[] {
  const id = Math.random().toString(36).slice(2, 6);
  const n = Math.max(1, Math.ceil(payload.length / size));
  return Array.from(
    { length: n },
    (_, i) => `${PREFIX}|${id}|${i + 1}|${n}|${payload.slice(i * size, (i + 1) * size)}`,
  );
}

/** Sammelt eingelesene Teile, bis alle da sind. */
export class FrameCollector {
  private id = '';
  private parts: string[] = [];
  total = 0;
  got = 0;

  /** true, wenn der Text ein gültiger Teil war */
  add(text: string): boolean {
    const m = /^FB1\|([a-z0-9]{1,8})\|(\d{1,4})\|(\d{1,4})\|([A-Za-z0-9_-]*)$/.exec(text);
    if (!m) return false;
    const [, id, nr, n, body] = m;
    const i = Number(nr) - 1;
    const total = Number(n);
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
