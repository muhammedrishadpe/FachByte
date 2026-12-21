// Struktur nach dem IHK-Prüfungskatalog AP1 (AO 2020), Teil 1 „Einrichten eines IT-gestützten Arbeitsplatzes“
import fk01 from './content/fk01.js';
import fk03 from './content/fk03.js';


export const FKS = [
  { id: 'fk01', nr: '01', title: 'Arbeitsaufgaben planen', full: 'Planen, Vorbereiten und Durchführen von Arbeitsaufgaben', lf: 'LF 1, 2, 3, 5, 6', hue: 28, data: fk01 },
  { id: 'fk02', nr: '02', title: 'Kunden informieren und beraten', full: 'Informieren und Beraten von Kunden und Kundinnen', lf: 'LF 1, 2', hue: 330 },
  { id: 'fk03', nr: '03', title: 'IT-Systeme beurteilen', full: 'Beurteilen marktgängiger IT-Systeme und kundenspezifischer Lösungen', lf: 'LF 2, 3', hue: 222, data: fk03 },
  { id: 'fk04', nr: '04', title: 'IT-Lösungen entwickeln', full: 'Entwickeln, Erstellen und Betreuen von IT-Lösungen', lf: 'LF 5', hue: 262 },
  { id: 'fk05', nr: '05', title: 'Qualität sichern', full: 'Durchführen und Dokumentieren von qualitätssichernden Maßnahmen', lf: 'LF 3, 5, 6', hue: 170 },
  { id: 'fk06', nr: '06', title: 'IT-Sicherheit und Datenschutz', full: 'Umsetzen, Integrieren und Prüfen von Maßnahmen zur IT-Sicherheit und zum Datenschutz', lf: 'LF 4', hue: 0 },
  { id: 'fk07', nr: '07', title: 'Leistungen erbringen', full: 'Erbringen der Leistungen und Auftragsabschluss', lf: 'LF 2, 3, 6, 7', hue: 45 }
];

// ------------------------------------------------------------ Lernplan
// Wird für jede Person aus ihren Einstellungen berechnet: Prüfungsdatum, Lernstart, Lerntage pro Woche, Minuten pro Tag.
// Gerechnet wird mit dem, was noch offen ist. Erledigte Lektionen zählen nicht mehr, so passt sich der Plan jeden Tag an.
export const FACTOR = 1.5; // Lektion + Übungsaufgaben + Wiederholungen
const EST = { fk01: 200, fk02: 150, fk03: 300, fk04: 320, fk05: 130, fk06: 200, fk07: 160 }; // Lernminuten für noch nicht fertige Inhalte
export const WEEKDAYS = { 7: [0, 1, 2, 3, 4, 5, 6], 6: [1, 2, 3, 4, 5, 6], 5: [1, 2, 3, 4, 5], 4: [1, 2, 4, 5], 3: [1, 3, 5], 2: [2, 4] };
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
export const addD = (s, n) => { const x = day(s); x.setDate(x.getDate() + n); return iso(x); };
export const diffD = (a, b) => Math.round((Date.UTC(...b.split('-').map((v, i) => i === 1 ? v - 1 : +v)) - Date.UTC(...a.split('-').map((v, i) => i === 1 ? v - 1 : +v))) / 864e5);
export const monday = s => { const x = day(s); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return iso(x); };
export const isLearnDay = (s, days) => (WEEKDAYS[days] || WEEKDAYS[5]).includes(day(s).getDay());
export const fkMinutes = f => f.data ? f.data.lessons.reduce((a, l) => a + l.min, 0) : EST[f.id];

// o: { exam, start, today, days, mins, left: { fkId: offene Lernminuten (ohne Faktor) } }
export function makePlan(o) {
  const from = o.start > o.today ? o.start : o.today;
  const total = Math.max(1, diffD(from, o.exam));
  const review = total >= 70 ? 21 : Math.max(Math.min(total - 1, 3), Math.round(total * 0.3));
  const target = addD(o.exam, -review); // bis hier sollten alle Themen einmal gelernt sein
  const need = FKS.map(f => ({ id: f.id, m: Math.round((o.left[f.id] ?? fkMinutes(f)) * FACTOR) }));
  const sum = need.reduce((a, x) => a + x.m, 0);
  let learnDays = 0; for (let x = from; x <= target; x = addD(x, 1)) if (isLearnDay(x, o.days)) learnDays++;
  const needMins = learnDays ? Math.max(15, Math.ceil(sum / learnDays / 5) * 5) : null;
  const mins = o.mins > 0 ? o.mins : (needMins || 60); // 0 = automatisch
  // Tag für Tag mit der eingestellten Lernzeit abarbeiten
  const spans = {}; let k = 0, rest = need[0]?.m || 0, d = from, finish = from, guard = 0;
  while (k < need.length && guard++ < 1500) {
    if (rest <= 0) { k++; rest = need[k]?.m || 0; continue; }
    if (isLearnDay(d, o.days)) {
      let cap = mins;
      while (cap > 0 && k < need.length) {
        if (rest <= 0) { k++; rest = need[k]?.m || 0; continue; }
        const id = need[k].id; spans[id] = spans[id] || { from: d }; spans[id].to = d;
        const t = Math.min(cap, rest); cap -= t; rest -= t; finish = d;
      }
    }
    d = addD(d, 1);
  }
  const status = sum === 0 ? 'done' : finish <= target ? 'ok' : finish < o.exam ? 'tight' : 'late';
  const weeks = [];
  for (let m = monday(from); m < o.exam; m = addD(m, 7)) {
    const a = m < from ? from : m, b = addD(m, 6) >= o.exam ? addD(o.exam, -1) : addD(m, 6);
    const fks = FKS.filter(f => spans[f.id] && spans[f.id].from <= b && spans[f.id].to >= a).map(f => f.id);
    let text = fks.map(id => { const f = FKS.find(x => x.id === id); return `${f.nr} ${f.title}`; }).join(', ');
    const first = Object.values(spans).map(x => x.from).sort()[0];
    if (!fks.length) text = first && b < first ? `Noch frei. Dein Lernplan startet am ${first.slice(8)}.${first.slice(5, 7)}.` : 'Wiederholung nach Schwächen und Prüfungssimulationen';
    else if (sum && finish < b) text += ', danach Wiederholung';
    weeks.push({ from: a, to: b, fks, text });
  }
  return { from, target, review, finish, sum, needMins, mins, auto: !(o.mins > 0), learnDays, status, spans, weeks };
}

export const fk = id => FKS.find(f => f.id === id);
export const ready = () => FKS.filter(f => f.data);

// Alle Lerneinheiten, Aufgaben und Karten mit eindeutigen Schlüsseln
export function allQuestions() {
  return ready().flatMap(f => f.data.questions.map(q => ({ ...q, key: f.id + ':' + q.id, fk: f.id })));
}
export function allCards() {
  return ready().flatMap(f => f.data.cards.map(c => ({ ...c, key: f.id + ':' + c.id, fk: f.id })));
}
export function lessonKey(fkId, lId) { return fkId + ':' + lId; }
