// Speichert nur den Lernstand. Kein Name, keine E-Mail, keine Gerätedaten.
// Ort: privater Bereich data/users/<id>/ im Artifact-Speicher (nur für dich lesbar).
// Fallback ohne Anmeldung: nur dieser Browser (localStorage).
import { today, addDays } from './srs.js';

const LS_KEY = 'ap1-state-v1';
const blank = () => ({ v: 1, xp: 0, xpDay: {}, days: [], jokers: {}, lessons: {}, answers: {}, srs: {}, exams: [], badges: {}, exam: {}, lang: '', stats: { calcOk: 0, reviews: 0, correct: 0, wrong: 0 } });

export const store = {
  state: blank(),
  where: 'loading', // 'cloud' | 'local' | 'none' | 'loading'
  listeners: new Set(),
  ref: null,
  saving: false,
  dirty: false
};

const emit = () => store.listeners.forEach(f => f());
export const onChange = f => store.listeners.add(f);

function sane(s) {
  const b = blank();
  if (!s || typeof s !== 'object') return b;
  for (const k of Object.keys(b)) if (typeof s[k] !== typeof b[k] || Array.isArray(s[k]) !== Array.isArray(b[k])) s[k] = b[k];
  return s;
}

function readLocal() {
  try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function writeLocal(s) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)); return true; } catch { return false; }
}

export async function init() {
  const local = readLocal();
  if (local) { store.state = sane(local); store.where = 'local'; emit(); }
  try {
    const timer = new Promise(r => setTimeout(() => r(null), 12000));
    const api = window.claude?.use ? await Promise.race([Promise.all([window.claude.use('db'), window.claude.use('user')]), timer]) : null;
    const [db, user] = api || [];
    const id = db && user ? await user.id() : null;
    if (!db || !id) { store.where = local ? 'local' : (writeLocal(store.state) ? 'local' : 'none'); emit(); return; }
    store.ref = db.doc(`data/users/${id}/state`);
    const snap = await store.ref.get();
    if (snap.exists) {
      store.state = sane(JSON.parse(JSON.stringify(snap.data().s || {})));
    } else if (local && !(snap.metadata && snap.metadata.fromCache)) {
      store.state = sane(local); // lokalen Stand einmal übernehmen
      store.dirty = true;
    }
    store.where = 'cloud';
    emit();
    if (store.dirty) flush();
  } catch (e) {
    store.where = readLocal() ? 'local' : 'none';
    emit();
  }
}

let timerId = null;
export function save() {
  store.dirty = true;
  writeLocal(store.state);
  clearTimeout(timerId);
  timerId = setTimeout(flush, 800);
  emit();
}

async function flush() {
  if (!store.ref || store.saving || !store.dirty) return;
  store.saving = true; store.dirty = false;
  try { await store.ref.set({ s: store.state, at: Date.now() }); }
  catch { store.dirty = true; }
  store.saving = false;
  if (store.dirty) { clearTimeout(timerId); timerId = setTimeout(flush, 3000); }
}

export async function wipe() {
  store.state = blank();
  try { localStorage.removeItem(LS_KEY); } catch {}
  if (store.ref) { try { await store.ref.delete(); } catch {} }
  emit();
}

// ------------------------------------------------------------ Aktivität, XP, Serie
export function addXP(n) {
  const s = store.state, d = today();
  s.xp += n;
  s.xpDay[d] = (s.xpDay[d] || 0) + n;
  if (!s.days.includes(d)) { s.days.push(d); s.days.sort(); if (s.days.length > 400) s.days = s.days.slice(-400); }
  // XP-Verlauf kurz halten
  const keys = Object.keys(s.xpDay).sort();
  if (keys.length > 120) for (const k of keys.slice(0, keys.length - 120)) delete s.xpDay[k];
}

// Serie: aufeinanderfolgende Tage mit Lernen. Pro Kalenderwoche darf ein Tag fehlen (Joker).
export function streak() {
  const s = store.state, set = new Set(s.days);
  let d = today(), n = 0, usedWeeks = new Set();
  if (!set.has(d)) d = addDays(d, -1);
  for (let i = 0; i < 400; i++) {
    if (set.has(d)) { n++; d = addDays(d, -1); continue; }
    const wk = weekKey(d);
    if (!usedWeeks.has(wk) && set.has(addDays(d, -1)) && n > 0) { usedWeeks.add(wk); d = addDays(d, -1); continue; }
    break;
  }
  return n;
}
function weekKey(iso) {
  const [y, m, dd] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, dd));
  const day = (dt.getUTCDay() + 6) % 7;
  dt.setUTCDate(dt.getUTCDate() - day + 3);
  const fy = dt.getUTCFullYear();
  const w = 1 + Math.round(((dt - Date.UTC(fy, 0, 4)) / 864e5 - 3 + ((new Date(Date.UTC(fy, 0, 4)).getUTCDay() + 6) % 7)) / 7);
  return fy + '-' + w;
}

// Antwortverlauf: die letzten 6 Ergebnisse pro Aufgabe
export function record(key, ok) {
  const a = store.state.answers[key] || { h: [] };
  a.h.push(ok ? 1 : 0);
  if (a.h.length > 6) a.h = a.h.slice(-6);
  a.t = today();
  store.state.answers[key] = a;
}
export function score(key) {
  const a = store.state.answers[key];
  if (!a || !a.h.length) return null;
  // neuere Versuche zählen stärker
  let w = 0, t = 0;
  a.h.forEach((v, i) => { const g = i + 1; w += g; t += v * g; });
  return t / w;
}
