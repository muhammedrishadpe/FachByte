// Beispielprojekt für Gantt-Diagramm und Netzplan (FK01) mit Vorwärts- und Rückwärtsrechnung
export interface Activity {
  id: string;
  t: string;
  d: number;
  p: string[];
}

export const EXAMPLE: Activity[] = [
  { id: 'A', t: 'Anforderungen aufnehmen', d: 2, p: [] },
  { id: 'B', t: 'Hardware bestellen', d: 5, p: ['A'] },
  { id: 'C', t: 'Lizenzen beschaffen', d: 3, p: ['A'] },
  { id: 'D', t: 'Arbeitsplätze vorbereiten', d: 2, p: ['A'] },
  { id: 'E', t: 'Installation', d: 4, p: ['B', 'C'] },
  { id: 'F', t: 'Netzwerk einrichten', d: 3, p: ['D'] },
  { id: 'G', t: 'Test und Übergabe', d: 2, p: ['E', 'F'] },
];

export interface Scheduled extends Activity {
  faz: number;
  fez: number;
  saz: number;
  sez: number;
  /** Gesamtpuffer */
  gp: number;
  /** freier Puffer */
  fp: number;
}

/** Netzplan berechnen. Die Liste muss so sortiert sein, dass Vorgänger vor Nachfolgern stehen. */
export function schedule(list: Activity[]) {
  const r: Record<string, Scheduled> = {};
  for (const v of list) {
    const faz = Math.max(0, ...v.p.map((p) => r[p].fez));
    r[v.id] = { ...v, faz, fez: faz + v.d, saz: 0, sez: 0, gp: 0, fp: 0 };
  }
  const end = Math.max(...list.map((v) => r[v.id].fez));
  const successors = (id: string) => list.filter((v) => v.p.includes(id)).map((v) => r[v.id]);
  for (const v of [...list].reverse()) {
    const o = r[v.id];
    const s = successors(v.id);
    o.sez = s.length ? Math.min(...s.map((x) => x.saz)) : end;
    o.saz = o.sez - v.d;
  }
  for (const v of list) {
    const o = r[v.id];
    const s = successors(v.id);
    o.gp = o.saz - o.faz;
    o.fp = (s.length ? Math.min(...s.map((x) => x.faz)) : end) - o.fez;
  }
  return { r, end };
}
