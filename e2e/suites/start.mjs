// Erster Start: Sprache, Prüfungsdatum, Lernplan
import { EXAM, clickText, go, sleep, text } from '../helpers.mjs';

export const title = 'Erster Start: Sprache, Prüfungsdatum, Lernplan';

export default async function ({ newPage, check }) {
  {
    const p = await newPage();
    await go(p, '/');
    check(!!(await p.$('dialog[open]')), 'Sprachfenster erscheint beim ersten Öffnen');
    const box = await p.$eval('dialog[open]', (e) => e.getBoundingClientRect().toJSON());
    check(Math.abs(box.x + box.width / 2 - 640) < 2 && box.y > 100, 'Fenster steht mittig auf dem Bildschirm');
    check((await p.$$eval('dialog[open] option', (o) => o.length)) >= 40, 'mindestens 40 Sprachen auswählbar');
    await clickText(p, 'Impressum', 'dialog[open]');
    check(
      (await text(p, '.main h1')) === 'Impressum' && !(await p.$('dialog[open]')),
      'Impressum ist schon vor der ersten Einstellung lesbar',
    );
    await go(p, '/');
    check(!!(await p.$('dialog[open]')), 'danach erscheint das Sprachfenster wieder');
    await p.select('dialog[open] select', 'de');
    await clickText(p, 'Weiter · Continue');
    await sleep(150);
    check(
      (await text(p, 'dialog[open] h2')) === 'Willkommen! Wann ist deine AP1?',
      'danach fragt die App nach dem Prüfungsdatum',
    );
    await p.keyboard.press('Escape');
    await p.keyboard.press('Escape');
    await sleep(100);
    check(!!(await p.$('dialog[open]')), 'Pflichtfenster lässt sich nicht mit Escape schließen');
    await clickText(p, 'Speichern und loslegen');
    check((await text(p, 'dialog[open] .err')).includes('Prüfungsdatum'), 'ohne Datum: verständliche Fehlermeldung');
    await p.$eval(
      'dialog[open] [name=date]',
      (e, date) => {
        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        set.call(e, date);
        e.dispatchEvent(new Event('input', { bubbles: true }));
      },
      EXAM,
    );
    await sleep(100);
    const sum = await text(p, 'dialog[open] .psum');
    check(
      /Std\./.test(sum) && /Min\./.test(sum) && /fertig/.test(sum),
      'Live-Berechnung zeigt Stunden, Minuten pro Tag und Fertig-Datum',
    );
    await clickText(p, 'Speichern und loslegen');
    await sleep(150);
    check(!(await p.$('dialog[open]')), 'Fenster schließt nach dem Speichern');
    const hero = await text(p, '.count');
    check(
      hero.includes('Tage bis zu deiner AP1') && hero.includes(EXAM.split('-').reverse().join('.')),
      'Countdown und Datum auf der Startseite',
    );
    const s1 = await text(p, '.cd');
    await sleep(1100);
    check(s1 !== (await text(p, '.cd')), 'Countdown läuft sekündlich');
    check(/Diese Woche/.test(hero), 'Wochenplan „Diese Woche“ sichtbar');
    const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
    check(saved.exam.date === EXAM && saved.lang === 'de', 'Einstellungen im Browser gespeichert');
    check(
      Object.keys(saved).every((k) =>
        [
          'v',
          'xp',
          'xpDay',
          'days',
          'lessons',
          'answers',
          'srs',
          'later',
          'exams',
          'badges',
          'exam',
          'review',
          'revised',
          'lang',
          'stats',
        ].includes(k),
      ),
      'nur Lernstand gespeichert, keine persönlichen Daten',
    );
    await p.reload({ waitUntil: 'networkidle0' });
    check(!(await p.$('dialog[open]')), 'nach Neuladen keine Fragen mehr');
    await p.close();
  }
}
