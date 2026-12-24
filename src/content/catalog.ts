// Aufbau nach dem IHK-Prüfungskatalog AP1 (AO 2020), Teil 1 „Einrichten eines IT-gestützten Arbeitsplatzes“.
// Ein neuer Fragenkomplex: Datei in src/content anlegen, hier importieren und bei `data` eintragen.
import fk01 from './fk01';
import fk02 from './fk02';
import fk03 from './fk03';
import fk04 from './fk04';
import fk05 from './fk05';
import fk06 from './fk06';
import fk07 from './fk07';
import type { FkContent } from './types';

export interface Fragenkomplex {
  id: string;
  nr: string;
  title: string;
  full: string;
  /** Lernfelder */
  lf: string;
  /** Farbton für die Farbcodierung (0–360) */
  hue: number;
  /** geschätzte Lernminuten, solange es noch keine Inhalte gibt */
  estimate: number;
  data?: FkContent;
}

export const FRAGENKOMPLEXE: Fragenkomplex[] = [
  {
    id: 'fk01',
    nr: '01',
    title: 'Arbeitsaufgaben planen',
    full: 'Planen, Vorbereiten und Durchführen von Arbeitsaufgaben',
    lf: 'LF 1, 2, 3, 5, 6',
    hue: 28,
    estimate: 200,
    data: fk01,
  },
  {
    id: 'fk02',
    nr: '02',
    title: 'Kunden informieren und beraten',
    full: 'Informieren und Beraten von Kunden und Kundinnen',
    lf: 'LF 1, 2',
    hue: 330,
    estimate: 150,
    data: fk02,
  },
  {
    id: 'fk03',
    nr: '03',
    title: 'IT-Systeme beurteilen',
    full: 'Beurteilen marktgängiger IT-Systeme und kundenspezifischer Lösungen',
    lf: 'LF 2, 3',
    hue: 222,
    estimate: 300,
    data: fk03,
  },
  {
    id: 'fk04',
    nr: '04',
    title: 'IT-Lösungen entwickeln',
    full: 'Entwickeln, Erstellen und Betreuen von IT-Lösungen',
    lf: 'LF 5',
    hue: 262,
    estimate: 500,
    data: fk04,
  },
  {
    id: 'fk05',
    nr: '05',
    title: 'Qualität sichern',
    full: 'Durchführen und Dokumentieren von qualitätssichernden Maßnahmen',
    lf: 'LF 3, 5, 6',
    hue: 170,
    estimate: 215,
    data: fk05,
  },
  {
    id: 'fk06',
    nr: '06',
    title: 'IT-Sicherheit und Datenschutz',
    full: 'Umsetzen, Integrieren und Prüfen von Maßnahmen zur IT-Sicherheit und zum Datenschutz',
    lf: 'LF 4',
    hue: 0,
    estimate: 405,
    data: fk06,
  },
  {
    id: 'fk07',
    nr: '07',
    title: 'Leistungen erbringen',
    full: 'Erbringen der Leistungen und Auftragsabschluss',
    lf: 'LF 2, 3, 6, 7',
    hue: 45,
    estimate: 355,
    data: fk07,
  },
];

export const getFk = (id: string) => FRAGENKOMPLEXE.find((f) => f.id === id);

/** Fragenkomplexe, deren Inhalte schon fertig sind */
export const readyFks = () => FRAGENKOMPLEXE.filter((f): f is Fragenkomplex & { data: FkContent } => !!f.data);

/** Lernminuten eines Fragenkomplexes (aus den Lektionen oder geschätzt) */
export const fkMinutes = (f: Fragenkomplex) =>
  f.data ? f.data.lessons.reduce((sum, l) => sum + l.min, 0) : f.estimate;
