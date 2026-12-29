// Kalendereintrag für den Wiederholungstag als .ics-Datei (RFC 5545).
// Die Datei entsteht auf dem Gerät. Erinnern übernimmt der eigene Kalender, dafür ist kein Server nötig.
import { addDays, parseIso, type IsoDate } from './dates';

const ICS_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
const compact = (iso: IsoDate) => iso.replaceAll('-', '');
const escapeText = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');

/** Zeilen dürfen höchstens 75 Byte lang sein, längere werden umbrochen und eingerückt. */
function fold(line: string): string {
  const parts: string[] = [];
  let part = '';
  let bytes = 0;
  for (const char of line) {
    const size = new TextEncoder().encode(char).length;
    if (bytes + size > 73) {
      parts.push(part);
      part = '';
      bytes = 0;
    }
    part += char;
    bytes += size;
  }
  return [...parts, part].join('\r\n ');
}

export interface WeeklyEvent {
  first: IsoDate;
  /** Uhrzeit "10:00", gilt in der Ortszeit des Geräts */
  time: string;
  /** Prüfungstag: Die Serie endet am Tag davor */
  exam: IsoDate | null;
  title: string;
  text: string;
  url: string;
  now?: Date;
}

export function weeklyIcs({ first, time, exam, title, text, url, now = new Date() }: WeeklyEvent): string {
  const stamp = now
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d+Z$/, 'Z');
  const until = exam ? `;UNTIL=${compact(addDays(exam, -1))}T235959` : '';
  return (
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//FachByte//Wiederholungstag//DE',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      // feste Kennung mit steigender Nummer: Kalender, die das können, ersetzen den alten Termin
      'UID:wiederholungstag@fachbyte',
      `SEQUENCE:${Math.floor(now.getTime() / 60_000)}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${compact(first)}T${time.replace(':', '')}00`,
      'DURATION:PT1H',
      `RRULE:FREQ=WEEKLY;BYDAY=${ICS_DAYS[parseIso(first).getDay()]}${until}`,
      `SUMMARY:${escapeText(title)}`,
      `DESCRIPTION:${escapeText(text)}`,
      `URL:${url}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:PT0M',
      `DESCRIPTION:${escapeText(title)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .map(fold)
      .join('\r\n') + '\r\n'
  );
}
