// Speichern des Lernstands.
// 1. Bei Claude (als Artifact): privater Bereich data/users/<id>/state, nur für das eigene Konto lesbar.
// 2. Sonst (GitHub Pages, lokal): nur im Browser (localStorage).
import { blankState, sanitize, type LearnState } from './types';
import { clearAttempt } from './attempt';
import { useTheme } from '@/lib/theme';

export type StorageWhere = 'loading' | 'cloud' | 'local' | 'none';

const LOCAL_KEY = 'ap1-state-v1';
/** Geräte-Code und Kopie des früheren Live-Abgleichs. Wird nicht mehr gebraucht und beim Start gelöscht. */
const OLD_SYNC_KEY = 'fachbyte-sync-v1';

function readLocal(): LearnState | null {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? sanitize(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function writeLocal(state: LearnState): boolean {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function removeOldSync() {
  try {
    localStorage.removeItem(OLD_SYNC_KEY);
  } catch {
    /* nichts zu tun */
  }
}

function removeLocal() {
  try {
    localStorage.removeItem(LOCAL_KEY);
  } catch {
    /* nichts zu tun */
  }
}

// ---- Speicher von Claude-Artifacts (nur vorhanden, wenn die App bei Claude läuft) ----
interface CloudDoc {
  get(): Promise<{ exists: boolean; data(): { s?: unknown }; metadata?: { fromCache?: boolean } }>;
  set(value: unknown): Promise<void>;
  delete(): Promise<void>;
}
interface ClaudeRuntime {
  use(name: 'db'): Promise<{ doc(path: string): CloudDoc }>;
  use(name: 'user'): Promise<{ id(): Promise<string> }>;
}
declare global {
  interface Window {
    claude?: ClaudeRuntime;
  }
}

let cloudDoc: CloudDoc | null = null;

/**
 * Lädt den Lernstand. Gibt den Stand und den Speicherort zurück.
 * Ein lokaler Stand wird beim ersten Mal in den Cloud-Speicher übernommen.
 */
export async function loadState(): Promise<{ state: LearnState; where: StorageWhere; needsUpload: boolean }> {
  removeOldSync();
  const local = readLocal();
  const fallback = {
    state: local ?? blankState(),
    where: (local || writeLocal(blankState()) ? 'local' : 'none') as StorageWhere,
    needsUpload: false,
  };
  const runtime = window.claude;
  if (!runtime?.use) return fallback;
  try {
    const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 12_000));
    const api = await Promise.race([Promise.all([runtime.use('db'), runtime.use('user')]), timeout]);
    if (!api) return fallback;
    const [db, user] = api;
    const id = await user.id();
    if (!id) return fallback;
    cloudDoc = db.doc(`data/users/${id}/state`);
    const snap = await cloudDoc.get();
    if (snap.exists) return { state: sanitize(snap.data().s), where: 'cloud', needsUpload: false };
    const fromCache = !!snap.metadata?.fromCache;
    return { state: local ?? blankState(), where: 'cloud', needsUpload: !!local && !fromCache };
  } catch {
    return fallback;
  }
}

let timer: ReturnType<typeof setTimeout> | undefined;
let saving = false;
let pending: LearnState | null = null;

/** Speichert sofort lokal und kurz danach in der Cloud (gebündelt). */
export function saveState(state: LearnState) {
  writeLocal(state);
  if (!cloudDoc) return;
  pending = state;
  clearTimeout(timer);
  timer = setTimeout(flush, 800);
}

async function flush() {
  if (!cloudDoc || saving || !pending) return;
  saving = true;
  const state = pending;
  pending = null;
  try {
    await cloudDoc.set({ s: state, at: Date.now() });
  } catch {
    pending ??= state; // später nochmal versuchen
  }
  saving = false;
  if (pending) timer = setTimeout(flush, 3000);
}

export async function deleteAll() {
  removeLocal();
  clearAttempt();
  useTheme.getState().setTheme('auto');
  pending = null;
  clearTimeout(timer);
  if (cloudDoc) {
    try {
      await cloudDoc.delete();
    } catch {
      /* Fehler beim Löschen in der Cloud: lokal ist trotzdem leer */
    }
  }
}
