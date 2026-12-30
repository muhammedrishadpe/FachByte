// Rechnen: alle Rechenarten mit Anleitung und Übung
import { EXAM, clickText, go, text } from '../helpers.mjs';

export const title = 'Rechnen: alle Rechenarten mit Anleitung und Übung';

export default async function ({ newPage, check }) {
  {
    const p = await newPage({ state: { v: 1, exam: { date: EXAM }, lang: 'de' } });
    await go(p, '/rechnen');
    const items = await p.$$eval('.calc-item', (x) => x.map((a) => a.getAttribute('href')));
    check(items.length >= 15, `Liste mit ${items.length} Rechenarten`);
    let solved = 0;
    for (const href of items) {
      await go(p, href.replace(/^#/, ''));
      const guide = await text(p, '.lsec .body');
      const qt = await text(p, '.calc-q .qt');
      if (guide.length < 200 || !qt) {
        check(false, `Rechenart ${href}: Anleitung und Aufgabe vorhanden`);
        continue;
      }
      await p.type('.calc-q input.num', '987654321');
      await clickText(p, 'Prüfen', '.calc-q');
      const first = await text(p, '.calc-q .res');
      await p.$eval('.calc-q input.num', (e) => (e.value = ''));
      await p.click('.calc-q input.num', { clickCount: 3 });
      await p.type('.calc-q input.num', '987654322');
      await clickText(p, 'Prüfen', '.calc-q');
      const second = await text(p, '.calc-q .res');
      const steps = (await p.$$('.calc-steps li')).length;
      if (first.startsWith('Noch nicht richtig') && second.includes('Lösung:') && steps > 0) solved++;
      // richtige Lösung aus der Anzeige übernehmen und an einer neuen Aufgabe nicht prüfen, nur „Neue Aufgabe“
      await clickText(p, 'Neue Aufgabe', '.calc-q');
      const fresh = await p.$eval('.calc-q input.num', (e) => !e.disabled && e.value === '');
      if (!fresh) solved -= 100;
    }
    check(
      solved === items.length,
      `jede Rechenart: erst Hinweis, dann Lösung mit Lösungsweg, dann neue Aufgabe (${solved}/${items.length})`,
    );
    const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
    check(
      Object.keys(stored.answers).filter((k) => k.startsWith('calc:')).length === items.length,
      'Ergebnisse je Rechenart gespeichert',
    );
    await p.close();
  }
}
