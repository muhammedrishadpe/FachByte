// Laufende Prüfungssimulation. Sie liegt getrennt vom Lernstand nur auf diesem Gerät,
// damit nach Neuladen oder Schließen keine Antwort verloren geht. Die Uhr läuft dabei weiter, wie in der Prüfung.
import { create } from 'zustand';
import { getSimulation } from '@/content/simulations';
import type { Simulation } from '@/content/types';
import { today } from '@/lib/dates';
import {
  NO_ANSWER,
  partMax,
  partsOf,
  scoreByFk,
  SIM_MINUTES,
  simMax,
  pointsOf,
  suggestMarks,
  type Marks,
  type SimAnswer,
} from '@/lib/simulation';
import type { ExamResult } from './types';

const KEY = 'fachbyte-simulation-v1';
const MAX_TEXT = 5000;
const DURATION = SIM_MINUTES * 60_000;

export interface Attempt {
  id: string;
  /** Beginn und Abgabe als Zeitstempel */
  start: number;
  stop?: number;
  /** run = schreiben, mark = mit Musterlösung bewerten, done = Auswertung */
  phase: 'run' | 'mark' | 'done';
  answers: Record<string, SimAnswer>;
  marks: Record<string, Marks>;
}

export const endOf = (a: Attempt) => a.start + DURATION;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v: unknown) => (typeof v === 'string' ? v.slice(0, MAX_TEXT) : '');

/** Gespeicherten Versuch prüfen: nur bekannte Teilaufgaben, nur erlaubte Punkte */
export function sanitizeAttempt(raw: unknown, now = Date.now()): Attempt | null {
  if (!isObj(raw) || typeof raw.id !== 'string') return null;
  const sim = getSimulation(raw.id);
  const { start, stop, phase } = raw;
  // Ein Beginn in der Zukunft würde mehr als 90 Minuten Zeit geben
  if (!sim || typeof start !== 'number' || !(start > 0 && start <= now)) return null;
  if (phase !== 'run' && phase !== 'mark' && phase !== 'done') return null;
  const answers: Attempt['answers'] = {};
  const marks: Attempt['marks'] = {};
  for (const { key, part } of partsOf(sim)) {
    const a = isObj(raw.answers) ? raw.answers[key] : null;
    if (isObj(a)) answers[key] = { text: text(a.text), value: text(a.value) };
    if (phase === 'run') continue;
    const m = isObj(raw.marks) ? raw.marks[key] : null;
    marks[key] = part.marks.map((c, i) => {
      const v: unknown = Array.isArray(m) ? m[i] : null;
      return typeof v === 'number' && v >= 0 && v <= c.p * (c.n ?? 1) && v % c.p === 0 ? v : null;
    });
  }
  const end = start + DURATION;
  return {
    id: sim.id,
    start,
    ...(phase === 'run' ? {} : { stop: typeof stop === 'number' && stop >= start && stop <= end ? stop : end }),
    phase,
    answers,
    marks,
  };
}

function load(): Attempt | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? sanitizeAttempt(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function store(attempt: Attempt | null) {
  try {
    if (attempt) localStorage.setItem(KEY, JSON.stringify(attempt));
    else localStorage.removeItem(KEY);
  } catch {
    // Speicher nicht verfügbar: Die Simulation läuft, geht aber beim Neuladen verloren
  }
  useAttempt.setState({ attempt });
}

export const useAttempt = create<{ attempt: Attempt | null }>(() => ({ attempt: load() }));

/** Ändert den Versuch, aber nur in der erwarteten Phase */
function change(phase: Attempt['phase'], next: (a: Attempt) => Attempt) {
  const { attempt } = useAttempt.getState();
  if (attempt?.phase === phase) store(next(attempt));
}

export const startAttempt = (id: string) => store({ id, start: Date.now(), phase: 'run', answers: {}, marks: {} });
export const clearAttempt = () => store(null);

export function setAnswer(key: string, input: Partial<SimAnswer>) {
  change('run', (a) => ({
    ...a,
    answers: { ...a.answers, [key]: { ...(a.answers[key] ?? NO_ANSWER), ...input } },
  }));
}

/** Abgeben: Antworten sind fest, die Bewertung beginnt */
export function submitAttempt(sim: Simulation) {
  change('run', (a) => ({
    ...a,
    phase: 'mark',
    stop: Math.min(Date.now(), endOf(a)),
    marks: Object.fromEntries(partsOf(sim).map(({ key, part }) => [key, suggestMarks(part, a.answers[key])])),
  }));
}

export function setMark(key: string, index: number, points: number) {
  change('mark', (a) => ({
    ...a,
    marks: { ...a.marks, [key]: a.marks[key].map((m, i) => (i === index ? points : m)) },
  }));
}

export const simName = (sim: Simulation) => `AP1-Simulation ${sim.id.slice(1)}`;

/** Kennzeichnung der Simulation in den gespeicherten Ergebnissen (statt eines Fragenkomplexes) */
export const SIM_FK = 'sim';

export function resultOf(sim: Simulation, attempt: Attempt): ExamResult {
  const pts = partsOf(sim).reduce((s, { key, part }) => s + Math.min(partMax(part), pointsOf(attempt.marks[key])), 0);
  const max = simMax(sim);
  return {
    d: today(),
    name: simName(sim),
    fk: SIM_FK,
    pts,
    max,
    pct: Math.round((pts / max) * 100),
    tk: Object.fromEntries(scoreByFk(sim, attempt.marks).map((f) => [f.fk, { ok: f.ok, n: f.n }])),
  };
}

/** Bewertung abschließen. Das Ergebnis speichert `saveSimulation` in actions.ts. */
export const closeAttempt = () => change('mark', (a) => ({ ...a, phase: 'done' }));
