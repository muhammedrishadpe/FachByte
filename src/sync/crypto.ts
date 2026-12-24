// Ende-zu-Ende-Verschlüsselung für den Geräte-Abgleich.
// Aus einem zufälligen Geräte-Code (130 Bit) entstehen zwei unabhängige Werte (HKDF-SHA-256):
//   - die Kennung des Speicherplatzes in der Datenbank
//   - der Schlüssel (AES-256-GCM), der die Geräte nie verlässt
// Die Datenbank sieht nur die Kennung und unlesbaren Text. Aus der Kennung lässt sich der Schlüssel nicht berechnen.
import { fromBase64Url, pack, toBase64Url, unpack } from '@/lib/transfer';

// ohne I, L, O und U, damit sich niemand beim Abtippen vertut
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const CODE_LENGTH = 26;

export interface Keys {
  id: string;
  key: CryptoKey;
}

export function newCode(): string {
  // 256 ist durch 32 teilbar, jedes Zeichen ist also gleich wahrscheinlich
  return Array.from(crypto.getRandomValues(new Uint8Array(CODE_LENGTH)), (b) => ALPHABET[b % 32]).join('');
}

/** Eingabe aufräumen (Leerzeichen, Striche, Kleinbuchstaben, verwechselte Zeichen). null = kein gültiger Code */
export function parseCode(text: string): string | null {
  const code = text.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  return code.length === CODE_LENGTH && [...code].every((c) => ALPHABET.includes(c)) ? code : null;
}

/** Zum Ablesen: ABCD-EFGH-… */
export const formatCode = (code: string) => code.match(/.{1,4}/g)!.join('-');

export const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

export async function deriveKeys(code: string): Promise<Keys> {
  const text = new TextEncoder();
  const root = await crypto.subtle.importKey('raw', text.encode(code), 'HKDF', false, ['deriveBits', 'deriveKey']);
  const params = (info: string) => ({
    name: 'HKDF',
    hash: 'SHA-256',
    salt: text.encode('fachbyte-sync-v1'),
    info: text.encode(info),
  });
  const id = await crypto.subtle.deriveBits(params('id'), root, 128);
  const key = await crypto.subtle.deriveKey(params('key'), root, { name: 'AES-GCM', length: 256 }, false, [
    'encrypt',
    'decrypt',
  ]);
  return { id: hex(new Uint8Array(id)), key };
}

// Die Kennung ist mitgesichert: Text aus einem anderen Speicherplatz wird nicht akzeptiert
const algorithm = (iv: Uint8Array, id: string) => ({
  name: 'AES-GCM',
  iv: iv as BufferSource,
  additionalData: new TextEncoder().encode(id),
});

export async function seal({ id, key }: Keys, value: unknown): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plain = new TextEncoder().encode(await pack(value));
  const secret = new Uint8Array(await crypto.subtle.encrypt(algorithm(iv, id), key, plain));
  const out = new Uint8Array(iv.length + secret.length);
  out.set(iv);
  out.set(secret, iv.length);
  return toBase64Url(out);
}

/** Wirft einen Fehler, wenn der Text verändert wurde oder der Schlüssel nicht passt. */
export async function open({ id, key }: Keys, sealed: string): Promise<unknown> {
  const bytes = fromBase64Url(sealed);
  const plain = await crypto.subtle.decrypt(
    algorithm(bytes.subarray(0, 12), id),
    key,
    bytes.subarray(12) as BufferSource,
  );
  return unpack(new TextDecoder().decode(plain));
}
