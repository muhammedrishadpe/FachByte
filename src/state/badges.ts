// Erfolge (Abzeichen). Jeder Erfolg hat eine Prüfung auf dem Lernstand.
import { streak } from '@/lib/progress';
import { fkProgress } from './selectors';
import type { LearnState } from './types';

export interface Badge {
  id: string;
  name: string;
  text: string;
  test(s: LearnState): boolean;
}

export const BADGES: Badge[] = [
  {
    id: 'first',
    name: 'Erster Schritt',
    text: 'Erste Lektion abgeschlossen',
    test: (s) => Object.values(s.lessons).some((l) => l.done),
  },
  {
    id: 'fk01',
    name: 'Projektplaner',
    text: 'Alle Lektionen von Fragenkomplex 01',
    test: (s) => fkProgress(s, 'fk01') === 1,
  },
  {
    id: 'fk02',
    name: 'Kundenberater',
    text: 'Alle Lektionen von Fragenkomplex 02',
    test: (s) => fkProgress(s, 'fk02') === 1,
  },
  {
    id: 'fk03',
    name: 'Systemkenner',
    text: 'Alle Lektionen von Fragenkomplex 03',
    test: (s) => fkProgress(s, 'fk03') === 1,
  },
  {
    id: 'fk04',
    name: 'Lösungsentwickler',
    text: 'Alle Lektionen von Fragenkomplex 04',
    test: (s) => fkProgress(s, 'fk04') === 1,
  },
  {
    id: 'fk05',
    name: 'Qualitätssicherer',
    text: 'Alle Lektionen von Fragenkomplex 05',
    test: (s) => fkProgress(s, 'fk05') === 1,
  },
  {
    id: 'fk06',
    name: 'Sicherheitsprofi',
    text: 'Alle Lektionen von Fragenkomplex 06',
    test: (s) => fkProgress(s, 'fk06') === 1,
  },
  {
    id: 'fk07',
    name: 'Auftragsprofi',
    text: 'Alle Lektionen von Fragenkomplex 07',
    test: (s) => fkProgress(s, 'fk07') === 1,
  },
  { id: 's3', name: 'Dranbleiber', text: '3 Tage Lernserie', test: (s) => streak(s.days) >= 3 },
  { id: 's7', name: 'Eine Woche', text: '7 Tage Lernserie', test: (s) => streak(s.days) >= 7 },
  { id: 's14', name: 'Gewohnheit', text: '14 Tage Lernserie', test: (s) => streak(s.days) >= 14 },
  { id: 'calc10', name: 'Rechenprofi', text: '10 Rechenaufgaben richtig', test: (s) => s.stats.calcOk >= 10 },
  { id: 'rev50', name: 'Gedächtnistrainer', text: '50 Wiederholungen', test: (s) => s.stats.reviews >= 50 },
  { id: 'xp500', name: '500 XP', text: '500 Erfahrungspunkte gesammelt', test: (s) => s.xp >= 500 },
  { id: 'xp2000', name: '2.000 XP', text: '2.000 Erfahrungspunkte gesammelt', test: (s) => s.xp >= 2000 },
  {
    id: 'pass',
    name: 'Bestanden',
    text: 'Mini-Prüfung mit mindestens 50 %',
    test: (s) => s.exams.some((e) => e.pct >= 50),
  },
  {
    id: 'top',
    name: 'Prüfungsreif',
    text: 'Mini-Prüfung mit mindestens 81 % (Note gut)',
    test: (s) => s.exams.some((e) => e.pct >= 81),
  },
];
