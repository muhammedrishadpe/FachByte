// Wiederholungstag: alle gelernten Lektionen, Erinnerung im Kalender
import { inDays, answer, clickText, go, sleep, text, FKS, START } from '../helpers.mjs';

export const title = 'Wiederholungstag: alle gelernten Lektionen, Erinnerung im Kalender';

export default async function ({ newPage, check }) {
  {
    const done = FKS[0].data.lessons.slice(0, 3);
    const lessons = Object.fromEntries(done.map((l) => [`fk01:${l.id}`, { sec: 9, done: '2026-12-01' }]));
    // heute normal geübt: darf nicht als wiederholt gelten
    const now = new Date();
    const iso = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    const answers = Object.fromEntries(
      FKS[0].data.map[done[0].id].filter((id) => id.startsWith('q')).map((id) => [`q:fk01:${id}`, { h: [1], t: iso }]),
    );
    const p = await newPage({ state: { ...START, lessons, answers, review: { day: now.getDay(), time: '18:30' } } });
    await go(p, '/');
    check(
      (await text(p, '.task.main')).includes('Heute ist Wiederholungstag'),
      'Startseite meldet den Wiederholungstag',
    );
    await p.click('.task.main');
    await sleep(100);
    check(
      (await text(p, '.weekly-now')).includes('0 von 3 Lektionen'),
      'alle abgeschlossenen Lektionen sind dabei, normales Üben zählt nicht',
    );
    // Kalenderdatei abfangen
    await p.evaluate(() => {
      const create = URL.createObjectURL;
      URL.createObjectURL = (blob) => ((window.__file = blob.text()), create.call(URL, blob));
      HTMLAnchorElement.prototype.click = function () {
        window.__name = this.download;
      };
    });
    await clickText(p, 'Erinnerung in den Kalender');
    const [name, ics] = await p.evaluate(async () => [window.__name, await window.__file]);
    check(
      name.endsWith('.ics') &&
        /DTSTART:\d{8}T183000/.test(ics) &&
        ics.includes(`UNTIL=${inDays(55).replaceAll('-', '')}T235959`),
      'Kalenderdatei: jede Woche zur gewählten Uhrzeit, bis zur Prüfung',
    );
    await clickText(p, 'Jetzt wiederholen');
    /** bearbeitet die Aufgabe oder Karte auf dem Bildschirm und geht weiter */
    const step = async (wrong) => {
      if (await p.$('.card')) {
        await clickText(p, 'Antwort zeigen', '.stage');
        await clickText(p, wrong ? 'Nochmal' : 'Gut', '.stage');
      } else {
        await answer(p, '.stage', { wrong });
        await (await p.$$('.stage > .row .btn')).at(-1).click();
        await sleep(50);
      }
    };
    // erste Lektion ganz, in der zweiten nur die Aufgabe (falsch), dann unterbrechen
    check((await text(p, '.sbar')).includes('Lektion 1 von 3'), 'Lektion für Lektion');
    await step(false);
    const recap = await text(p, '.recap');
    check(
      [done[0].title, ...done[0].sections.map((s) => s.h)].every((t) => recap.includes(t)) && !(await p.$('.points')),
      'nach der Aufgabe kommen alle Themen derselben Lektion, noch verdeckt',
    );
    for (let k = 1; k <= done[0].sections.length; k++) {
      await clickText(p, 'Aufdecken', '.topics');
      if ((await p.$$('.topics .points')).length !== k) check(false, `Thema ${k} wird aufgedeckt`);
    }
    check(true, 'jedes Thema lässt sich einzeln aufdecken');
    await clickText(p, 'Nächste Lektion');
    await step(true);
    await clickText(p, 'Beenden');
    check((await text(p, '.missed')).includes(done[1].title), 'Auswertung nennt die Lektion, die noch nicht sitzt');
    await clickText(p, 'Den Fehler noch einmal üben');
    await step(false);
    check((await text(p, '.score .big')) === '1 / 1', 'Fehler lässt sich sofort noch einmal üben');
    await go(p, '/wiederholungstag');
    check((await text(p, '.weekly-now')).includes('1 von 3 Lektionen'), 'nur die ganz wiederholte Lektion zählt');
    await clickText(p, 'Weiter wiederholen');
    for (let k = 0; k < 20 && !(await p.$('.score')); k++) {
      if (await p.$('.recap')) {
        await clickText(p, 'Alle Themen aufdecken', '.recap');
        await p.click('.recap > .row .btn');
        await sleep(50);
      } else await step(false);
    }
    await clickText(p, 'Zum Wiederholungstag');
    check((await text(p, '.weekly-now')).startsWith('Geschafft!'), 'alles wiederholt: nächster Termin wird angezeigt');
    await go(p, '/');
    check(!(await text(p, '.todo')).includes('Wiederholungstag'), 'Startseite: Hinweis verschwindet danach');
    await go(p, '/wiederholungstag');
    await p.select('[name=review-day]', '-1');
    await sleep(100);
    check((await text(p, '.weekly-now')).includes('ausgeschaltet'), 'Wiederholungstag lässt sich ausschalten');
    await p.close();
  }
}
