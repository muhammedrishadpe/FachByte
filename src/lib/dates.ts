// Datumsfunktionen. Alle Tage werden als ISO-Text "JJJJ-MM-TT" in lokaler Zeit gespeichert.

export type IsoDate = string;

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (d: Date): IsoDate => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function parseIso(iso: IsoDate): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export const isIsoDate = (s: unknown): s is IsoDate => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

export const today = (): IsoDate => toIso(new Date());

export function addDays(iso: IsoDate, n: number): IsoDate {
  const d = parseIso(iso);
  d.setDate(d.getDate() + n);
  return toIso(d);
}

/** Anzahl Kalendertage von a nach b (negativ, wenn b vor a liegt). */
export function daysBetween(a: IsoDate, b: IsoDate): number {
  const utc = (iso: IsoDate) => {
    const [y, m, d] = iso.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((utc(b) - utc(a)) / 864e5);
}

/** Montag der Woche, in der der Tag liegt. */
export function mondayOf(iso: IsoDate): IsoDate {
  const d = parseIso(iso);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return toIso(d);
}

/** Kalenderwoche nach ISO 8601, z. B. "2027-3". */
export function isoWeekKey(iso: IsoDate): string {
  const d = parseIso(iso);
  const thursday = new Date(d);
  thursday.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 3);
  const firstThursday = new Date(thursday.getFullYear(), 0, 4);
  const week =
    1 + Math.round((daysBetween(toIso(firstThursday), toIso(thursday)) - 3 + ((firstThursday.getDay() + 6) % 7)) / 7);
  return `${thursday.getFullYear()}-${week}`;
}

export const WEEKDAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

/** 24.02.2027 */
export const formatDate = (iso: IsoDate) => iso.split('-').reverse().join('.');
/** 24.02. */
export const formatShort = (iso: IsoDate) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.`;
/** Mittwoch, 24.02.2027 */
export const formatLong = (iso: IsoDate) => `${WEEKDAYS[parseIso(iso).getDay()]}, ${formatDate(iso)}`;
