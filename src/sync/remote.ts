// Zugriff auf die Firebase Realtime Database über ihre einfache Web-Schnittstelle (REST).
// Bewusst ohne Firebase-Bibliothek: kein Fremdcode, keine Cookies, keine Gerätekennung, keine Analyse.

export interface RemoteDoc {
  /** Kennung dieser Fassung */
  r: string;
  /** Kennung der Fassung davor. Die Datenbank lehnt ab, wenn inzwischen ein anderes Gerät geschrieben hat. */
  p: string;
  /** verschlüsselter Lernstand */
  d: string;
}

export const syncAvailable = __SYNC_URL__ !== '';

const url = (id: string, field = '') => `${__SYNC_URL__}/v/${id}${field}.json`;

async function call(address: string, init: RequestInit = {}): Promise<Response> {
  const res = await fetch(address, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    signal: AbortSignal.timeout(20_000),
    ...init,
  });
  if (!res.ok && res.status !== 401) throw new Error(`Datenbank antwortet mit ${res.status}`);
  return res;
}

async function read<T>(address: string): Promise<T | null> {
  const res = await call(address);
  if (!res.ok) throw new Error('Lesen abgelehnt');
  return (await res.json()) as T | null;
}

export const fetchDoc = (id: string) => read<RemoteDoc>(url(id));
export const fetchRev = (id: string) => read<string>(url(id, '/r'));

const serverTime = { '.sv': 'timestamp' };

async function write(address: string, method: 'PUT' | 'PATCH', value: unknown): Promise<boolean> {
  const body = JSON.stringify(value);
  // keepalive: wird auch dann noch gesendet, wenn die Seite gerade geschlossen wird (Browser erlauben bis 64 KB)
  const res = await call(`${address}?print=silent`, { method, body, keepalive: body.length < 60_000 });
  return res.ok;
}

/** Neue Fassung speichern. false = abgelehnt, weil es inzwischen eine andere Fassung gibt */
export const putDoc = (id: string, doc: RemoteDoc) => write(url(id), 'PUT', { ...doc, t: serverTime });

/**
 * Neuen Speicherplatz anlegen. false = abgelehnt: Es gibt ihn schon, oder die Tagesgrenze ist erreicht.
 * Die Regeln verlangen, dass dieselbe Anfrage den Tageszähler erhöht. So kann niemand die Datenbank mit Einträgen füllen.
 */
export async function createDoc(id: string, doc: RemoteDoc): Promise<boolean> {
  const createWith = (count: unknown) =>
    write(`${__SYNC_URL__}/.json`, 'PATCH', {
      [`v/${id}`]: { ...doc, t: serverTime },
      n: { c: count, t: serverTime, id },
    });
  return (
    (await createWith({ '.sv': { increment: 1 } })) ||
    // Der erste Eintrag des Tages beginnt wieder bei 1. Ob das der Fall ist, entscheidet die Uhr der Datenbank.
    (await createWith(1)) ||
    // Regeln ohne Tageszähler: gilt nur, bis die neuen Regeln in Firebase veröffentlicht sind
    putDoc(id, doc)
  );
}

export async function deleteDoc(id: string): Promise<void> {
  const res = await call(url(id), { method: 'DELETE' });
  if (!res.ok) throw new Error('Löschen abgelehnt');
}

/** Meldet sofort jede neue Fassung (null = gelöscht). Übertragen wird nur die kurze Kennung. */
export function listen(id: string, onRev: (rev: string | null) => void, onLost: () => void): () => void {
  const source = new EventSource(url(id, '/r'));
  source.addEventListener('put', (e) => {
    try {
      onRev((JSON.parse((e as MessageEvent<string>).data) as { data: string | null }).data);
    } catch {
      /* unverständliche Nachricht: der nächste Abgleich holt den Stand */
    }
  });
  source.addEventListener('error', () => source.readyState === EventSource.CLOSED && onLost());
  source.addEventListener('cancel', () => {
    source.close();
    onLost();
  });
  return () => source.close();
}
