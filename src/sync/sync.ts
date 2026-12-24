// Live-Abgleich des Lernstands zwischen eigenen Geräten.
// Der Lernstand liegt weiter in jedem Browser. Online liegt nur eine verschlüsselte Kopie.
// Ablauf: eigene Änderung → kurz sammeln → verschlüsselt speichern → andere Geräte hören die neue Fassung,
// laden sie und führen sie mit ihrem Stand zusammen. Ohne Internet wird später nachgeholt.
import { create } from 'zustand';
import { mergeFromBase, mergeStates, sameData } from '@/state/merge';
import { useStore } from '@/state/store';
import { sanitize, type LearnState } from '@/state/types';
import { deriveKeys, hex, newCode, open, seal, type Keys } from './crypto';
import { createDoc, deleteDoc, fetchDoc, fetchRev, listen, putDoc, syncAvailable } from './remote';

export type SyncStatus = 'off' | 'busy' | 'live' | 'offline' | 'full' | 'error';

/** Was dieses Gerät sich über die Verbindung merkt */
interface Saved {
  code: string;
  /** zuletzt gemeinsame Fassung und ihr Inhalt */
  rev: string;
  base: LearnState | null;
  /** abgeschickte Fassung, deren Bestätigung noch fehlt */
  sent?: { rev: string; state: LearnState };
}

const KEY = 'fachbyte-sync-v1';
const COLLECT_MS = 500;
const RETRY_MS = 30_000;
const RETRY_FULL_MS = 15 * 60_000;

/** Heute wurden schon so viele neue Speicherplätze angelegt, wie die Datenbank pro Tag erlaubt */
class DailyLimitError extends Error {}

export const useSync = create<{ status: SyncStatus; code: string }>()(() => ({ status: 'off', code: '' }));
const setStatus = (status: SyncStatus) => useSync.setState({ status });

let saved: Saved | null = null;
let keys: Keys | null = null;
let stopListening: (() => void) | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let running: Promise<void> | null = null;
let again = false;

function readSaved(): Saved | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Saved> | null;
    if (!raw || typeof raw.code !== 'string') return null;
    const sent = raw.sent && typeof raw.sent.rev === 'string' ? raw.sent : undefined;
    return {
      code: raw.code,
      rev: typeof raw.rev === 'string' ? raw.rev : '',
      base: raw.base ? sanitize(raw.base) : null,
      ...(sent ? { sent: { rev: sent.rev, state: sanitize(sent.state) } } : {}),
    };
  } catch {
    return null;
  }
}

function persist() {
  if (!saved) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    /* Speicher voll oder gesperrt: Abgleich läuft bis zum Schließen weiter */
  }
}

/** Verbindung auf diesem Gerät vergessen. Der Lernstand bleibt. */
function forget() {
  saved = null;
  keys = null;
  clearTimeout(timer);
  stopListening?.();
  stopListening = null;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nichts zu tun */
  }
  useSync.setState({ status: 'off', code: '' });
}

function schedule(ms: number) {
  clearTimeout(timer);
  timer = setTimeout(() => void syncNow(), ms);
}

/** Gleicht jetzt ab. Läuft schon ein Abgleich, folgt danach noch einer. */
export function syncNow(): Promise<void> {
  if (!saved || !keys) return Promise.resolve();
  clearTimeout(timer);
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    setStatus('busy');
    try {
      let rounds = 0;
      do {
        again = false;
        if (++rounds > 8) throw new Error('kein gemeinsamer Stand');
        await round();
      } while (again && saved);
      if (saved) setStatus('live');
    } catch (e) {
      if (!saved) return;
      if (e instanceof DailyLimitError) {
        setStatus('full');
        schedule(RETRY_FULL_MS);
        return;
      }
      // fetch meldet fehlende Verbindung als TypeError, Zeitüberschreitung als TimeoutError
      const offline = e instanceof TypeError || (e instanceof DOMException && e.name === 'TimeoutError');
      setStatus(offline ? 'offline' : 'error');
      schedule(RETRY_MS);
    } finally {
      running = null;
    }
  })();
  return running;
}

async function round() {
  const link = saved!;
  const k = keys!;
  const mine = useStore.getState().data;

  // Eigene Änderungen direkt speichern. Klappt nur, wenn online noch die bekannte Fassung liegt.
  if (link.rev && link.base && !link.sent && !sameData(mine, link.base) && (await push(link, k, mine))) return;

  const head = await fetchRev(k.id);
  if (saved !== link) return;
  if (head === null) {
    if (link.rev) {
      // Kopie wurde auf einem anderen Gerät gelöscht: nicht neu anlegen, Lernstand hier behalten
      forget();
      useStore.getState().toast('Der Abgleich wurde beendet. Dein Lernstand bleibt auf diesem Gerät.');
      return;
    }
    delete link.sent;
    if (await push(link, k, mine)) return;
    // Abgelehnt: Entweder war ein anderes Gerät schneller, oder die Tagesgrenze ist erreicht
    if ((await fetchRev(k.id)) === null) throw new DailyLimitError();
    again = true;
    return;
  }

  if (link.sent?.rev === head) return confirmSent(link);
  if (head !== link.rev) {
    const doc = await fetchDoc(k.id);
    if (saved !== link) return;
    if (!doc) return void (again = true);
    const other = sanitize(await open(k, doc.d));
    if (saved !== link) return;
    // Das andere Gerät hat schon auf unserer unbestätigten Fassung aufgebaut
    const base = link.sent && doc.p === link.sent.rev ? link.sent.state : link.base;
    const current = useStore.getState().data;
    // Neu verbundenes Gerät: Prüfungsdatum und Sprache kommen vom schon verbundenen Gerät
    const merged = base ? mergeFromBase(base, current, other) : mergeStates(other, current);
    link.base = other;
    link.rev = doc.r;
    delete link.sent;
    if (sameData(merged, current)) persist();
    else useStore.getState().replace(merged);
  } else if (link.sent) {
    // Die Fassung kam nie an
    delete link.sent;
    persist();
  }
  if (!sameData(useStore.getState().data, link.base)) again = true;
}

async function push(link: Saved, k: Keys, state: LearnState): Promise<boolean> {
  const rev = hex(crypto.getRandomValues(new Uint8Array(16)));
  const d = await seal(k, state);
  if (saved !== link) return true;
  link.sent = { rev, state };
  persist();
  const doc = { r: rev, p: link.rev, d };
  const ok = await (link.rev ? putDoc(k.id, doc) : createDoc(k.id, doc));
  if (saved !== link) return true;
  if (ok) confirmSent(link);
  else {
    delete link.sent;
    persist();
  }
  return ok;
}

function confirmSent(link: Saved) {
  link.rev = link.sent!.rev;
  link.base = link.sent!.state;
  delete link.sent;
  persist();
  if (!sameData(useStore.getState().data, link.base)) again = true;
}

/** Live-Verbindung nur, solange die Seite sichtbar ist. Das spart Akku und die begrenzten freien Verbindungen. */
function updateListening() {
  const wanted = !!keys && document.visibilityState === 'visible';
  if (wanted && !stopListening) {
    stopListening = listen(
      keys!.id,
      (rev) => {
        if (saved && rev !== saved.rev && rev !== saved.sent?.rev) void syncNow();
      },
      () => {
        stopListening = null;
        // z. B. alle freien Verbindungen belegt: regelmäßig nachsehen statt live zuhören
        setTimeout(() => {
          updateListening();
          if (keys && document.visibilityState === 'visible') void syncNow();
        }, RETRY_MS);
      },
    );
  } else if (!wanted && stopListening) {
    stopListening();
    stopListening = null;
  }
}

async function connect(next: Saved) {
  stopListening?.();
  stopListening = null;
  keys = await deriveKeys(next.code);
  saved = next;
  persist();
  useSync.setState({ status: 'busy', code: next.code });
  updateListening();
  await syncNow();
}

let watching = false;
function watch() {
  if (watching) return;
  watching = true;
  // Ausgangsstand immer zusammen mit dem Lernstand speichern, damit beide auch bei mehreren Tabs zueinander passen
  useStore.subscribe((now, before) => {
    if (!saved || now.data === before.data) return;
    persist();
    if (!sameData(now.data, saved.base)) schedule(COLLECT_MS);
  });
  document.addEventListener('visibilitychange', () => {
    updateListening();
    void syncNow();
  });
  addEventListener('online', () => void syncNow());
  // In einem anderen Tab verbunden oder getrennt
  addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    const next = readSaved();
    if (!next && saved) forget();
    else if (next && next.code !== saved?.code) void connect({ code: next.code, rev: '', base: null });
  });
}

/**
 * Beim Start der App: bestehende Verbindung fortsetzen.
 * hadState = false: Der Lernstand fehlt auf diesem Gerät. Das darf nicht als „alles gelöscht“ zu anderen Geräten gehen.
 */
export async function resumeSync(hadState: boolean) {
  if (!syncAvailable) return;
  watch();
  const found = readSaved();
  if (found) await connect(hadState ? found : { code: found.code, rev: '', base: null });
}

/** Abgleich auf dem ersten Gerät einschalten */
export async function enableSync() {
  watch();
  await connect({ code: newCode(), rev: '', base: null });
}

/** Dieses Gerät mit einem vorhandenen Code verbinden. false = Code unbekannt. Wirft ohne Verbindung einen Fehler. */
export async function joinSync(code: string): Promise<boolean> {
  const { id } = await deriveKeys(code);
  if ((await fetchRev(id)) === null) return false;
  watch();
  await connect({ code, rev: '', base: null });
  return true;
}

export const disconnectSync = forget;

/** Online-Kopie löschen. Alle Geräte behalten ihren Lernstand, der Abgleich endet überall. */
export async function deleteOnlineCopy() {
  if (!keys) return;
  const { id } = keys;
  await running;
  await deleteDoc(id);
  forget();
}
