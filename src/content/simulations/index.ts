// Prüfungssimulationen über alle sieben Fragenkomplexe.
// Alle Aufgaben, Unternehmen und Zahlen sind selbst ausgedacht. Es sind keine Original-Prüfungsaufgaben der IHK.
import type { Simulation } from '../types';
import { s1 } from './s1';
import { s2 } from './s2';
import { s3 } from './s3';

export const SIMULATIONS: Simulation[] = [s1, s2, s3];
export const getSimulation = (id: string) => SIMULATIONS.find((s) => s.id === id);
