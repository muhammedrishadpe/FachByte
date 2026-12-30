// Prüfungssimulation: starten, schreiben, neu laden, abgeben, bewerten, Auswertung, Zeitablauf
import { AXE, clickText, go, sleep, START, text } from '../helpers.mjs';

export const title = 'Prüfungssimulation über 90 Minuten';
const KEY = 'fachbyte-simulation-v1';

export default async function ({ newPage, check }) {
  const p = await newPage({ state: START });
  await p.setBypassCSP(true); // nur damit das Prüfwerkzeug axe geladen werden kann
  const a11y = async (name) => {
    await p.addScriptTag({ content: AXE });
    const res = await p.evaluate(async () =>
      (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(
        (v) => `${v.id}: ${v.nodes[0]?.target}`,
      ),
    );
    check(res.length === 0, `Barrierefreiheit WCAG AA ${name} ${res.join('; ')}`);
  };
  const saved = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
  const exams = () => p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')).exams ?? []);

  await go(p, '/pruefung');
  await clickText(p, 'AP1-Simulation 1');
  await a11y('Start');
  await clickText(p, 'Jetzt starten');
  check(/^(90:00|89:5\d)$/.test(await text(p, '.clock')), 'Timer startet bei 90 Minuten');
  check((await p.$$('.sim-tabs button')).length === 4, 'vier Aufgaben');
  await a11y('Schreiben');

  await p.type('[aria-label="Antwort zu 1a"]', 'Einmalig, Ziel, <b>begrenzt</b>');
  await p.type('[aria-label="Ergebnis zu 1b"]', '16');
  await p.type('[aria-label="Ergebnis zu 1d"]', '7');
  await p.reload({ waitUntil: 'networkidle0' });
  check(
    (await p.$eval('[aria-label="Antwort zu 1a"]', (e) => e.value)) === 'Einmalig, Ziel, <b>begrenzt</b>',
    'Antworten sind nach dem Neuladen noch da',
  );
  check((await text(p, '.sim-tabs button')).includes('3 / 7'), 'beantwortete Teilaufgaben werden gezählt');
  check(!(await p.$('.model')), 'keine Musterlösung während der Prüfung');

  await clickText(p, 'Weiter zu Aufgabe 2');
  check((await text(p, '.sim-task h1')).startsWith('Aufgabe 2'), 'Wechsel zu Aufgabe 2');
  await clickText(p, 'Abgeben', '.sim-bar');
  check((await text(p, '.confirm')).includes('Teilaufgaben sind noch leer'), 'Hinweis auf leere Teilaufgaben');
  await clickText(p, 'Ja, abgeben');

  check((await text(p, '.sbar')).includes('4 / 100 Punkte'), 'richtiges Rechenergebnis bekommt volle Punkte');
  check((await text(p, '#part-1d')).includes('stimmt nicht'), 'falsches Rechenergebnis wird markiert');
  check(!(await p.$('.sim-text b')), 'eigene Antwort erscheint als Text, nicht als HTML');
  await a11y('Bewerten');
  await clickText(p, 'Ergebnis anzeigen');
  check(!!(await p.$('.sim-bar .warn')) && (await exams()).length === 0, 'ohne vollständige Bewertung kein Ergebnis');

  const mark = (name, points) =>
    p.$$eval(
      `input[name="${name}"]`,
      (xs, n) => xs.find((x) => x.nextElementSibling.textContent.startsWith(String(n))).click(),
      points,
    );
  await mark('1a-0', 3);
  await mark('1d-0', 1);
  await mark('1d-1', 1);
  await mark('1d-2', 0);
  await sleep(60);
  await clickText(p, 'Ergebnis anzeigen');
  const score = await text(p, '.score');
  check(score.includes('9 von 100 Punkten') && score.includes('ungenügend'), `Auswertung mit Note (${score})`);
  const bars = await p.$$eval('.tkbars', (x) => x.map((u) => u.children.length));
  check(bars.join() === '4,7', 'Punkte je Aufgabe und für alle 7 Fragenkomplexe');
  check((await p.$$('.recs a')).length > 5, 'Empfehlungen verlinken die Lektionen');
  await a11y('Auswertung');
  await p.reload({ waitUntil: 'networkidle0' });
  const list = await exams();
  check(list.length === 1 && list[0].pts === 9 && list[0].max === 100, 'Ergebnis genau einmal gespeichert');
  await go(p, '/pruefung');
  check((await text(p, 'table.t tbody')).includes('AP1-Simulation 1'), 'Ergebnis steht in der Tabelle');

  // Zeit abgelaufen, während die Seite geschlossen war
  await go(p, '/pruefung/simulation/s2');
  await clickText(p, 'Jetzt starten');
  await p.type('[aria-label="Antwort zu 1b"]', 'Lieferzeit');
  await p.evaluate((k) => {
    const a = JSON.parse(localStorage.getItem(k));
    localStorage.setItem(k, JSON.stringify({ ...a, start: a.start - 91 * 60_000 }));
  }, KEY);
  await p.reload({ waitUntil: 'networkidle0' });
  await sleep(100);
  const late = await saved();
  check(late.phase === 'mark' && late.stop - late.start === 90 * 60_000, 'nach 90 Minuten automatisch abgegeben');
  check((await text(p, '#part-1b')).includes('Lieferzeit'), 'Antworten bleiben bei der automatischen Abgabe erhalten');

  // Abbrechen
  await go(p, '/pruefung/simulation/s3');
  check((await text(p, '.confirm')).includes('noch nicht fertig'), 'Warnung vor dem Ersetzen einer offenen Simulation');
  await clickText(p, 'Jetzt starten');
  await clickText(p, 'Simulation abbrechen');
  await clickText(p, 'Ja, abbrechen');
  check((await saved()) === null, 'Abbrechen löscht die Antworten');

  // Handy
  const m = await newPage({ width: 390, height: 844 });
  await go(m, '/pruefung/simulation/s1');
  const fits = () => m.evaluate(() => document.documentElement.scrollWidth <= 391);
  await clickText(m, 'Jetzt starten');
  for (let i = 0; i < 4; i++) {
    await (await m.$$('.sim-tabs button'))[i].click();
    await sleep(60);
    check(await fits(), `Handy: Aufgabe ${i + 1} ohne seitliches Scrollen`);
  }
  await m.evaluate(() => window.scrollTo(0, 1200));
  await sleep(60);
  const top = await m.$eval('.clock', (e) => e.getBoundingClientRect().top);
  check(top >= 0 && top < 120, 'Handy: Uhr bleibt beim Scrollen sichtbar');
  await clickText(m, 'Abgeben', '.sim-bar');
  await clickText(m, 'Ja, abgeben');
  check(await fits(), 'Handy: Bewertung ohne seitliches Scrollen');
  await m.close(); // sonst liegt die erste Seite im Hintergrund und reagiert nicht auf Klicks

  // Zurücksetzen entfernt auch die Simulation
  await go(p, '/pruefung/simulation/s1');
  await clickText(p, 'Jetzt starten');
  await go(p, '/profil');
  await clickText(p, 'Alles zurücksetzen');
  await clickText(p, 'Ja, zurücksetzen');
  await sleep(200);
  check((await saved()) === null, '„Alles zurücksetzen“ löscht auch die Simulation');
}
