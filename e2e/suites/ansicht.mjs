// Handy-Ansicht und Barrierefreiheit
import { clickText, go, sleep, START, AXE } from '../helpers.mjs';

export const title = 'Handy-Ansicht und Barrierefreiheit';

export default async function ({ newPage, check }) {
  {
    const m = await newPage({ state: START, width: 390, height: 844 });
    await m.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    const routes = [
      '/',
      '/lernen',
      '/lernen/fk01',
      '/lernen/fk01/l3',
      '/lernen/fk01/l5',
      '/lernen/fk03/l4',
      '/lernen/fk02/l1',
      '/lernen/fk02/l8',
      '/lernen/fk04/l11',
      '/lernen/fk04/l12',
      '/lernen/fk05/l6',
      '/lernen/fk06/l5',
      '/lernen/fk06/l8',
      '/lernen/fk07/l7',
      '/lernen/fk07/l10',
      '/ueben',
      '/merkliste',
      '/wiederholungstag',
      '/pruefung',
      '/plan',
      '/profil',
      '/datenschutz',
      '/impressum',
      '/rechnen',
      '/rechnen/netzplan',
    ];
    for (const r of routes) {
      await go(m, r);
      const sw = await m.evaluate(() => document.documentElement.scrollWidth);
      check(sw <= 391, `kein seitliches Scrollen auf dem Handy: ${r}`);
    }
    await go(m, '/pruefung');
    await clickText(m, 'Mini-Prüfung 01');
    await sleep(100);
    const sw = await m.evaluate(() => document.documentElement.scrollWidth);
    const panelTop = await m.$eval('.score-panel', (e) => e.getBoundingClientRect().top);
    const stageTop = await m.$eval('.stage', (e) => e.getBoundingClientRect().top);
    check(sw <= 391 && panelTop < stageTop, 'Handy: Punktestand als Leiste über der Aufgabe, ohne seitliches Scrollen');
    const badge = await m.$eval('.score-badge', (e) => e.getBoundingClientRect().toJSON());
    const navTop = await m.$eval('.nav', (e) => e.getBoundingClientRect().top);
    check(
      badge.height > 0 && badge.bottom <= navTop + 1 && badge.bottom <= 844 && badge.right <= 391,
      'Handy: Gesamtpunkte immer sichtbar direkt über der unteren Navigation',
    );
    await m.screenshot({ path: 'e2e/out/mobile-exam.png' });
    await go(m, '/');
    const navOk = await m.evaluate(() => {
      const spans = [...document.querySelectorAll('.nav a span')].map((e) => e.getBoundingClientRect());
      const fits = [...document.querySelectorAll('.nav a span')].every((e) => e.scrollWidth <= e.clientWidth + 1);
      const apart = spans.every((r, i) => i === 0 || r.left >= spans[i - 1].right - 0.5);
      const legal = document.querySelector('.side .legal-links');
      return fits && apart && spans.length === 7 && (!legal || !legal.offsetParent);
    });
    check(navOk, 'Handy: alle 7 Menüpunkte lesbar, nichts überlappt');
    const imprint = await m
      .$eval('.page-end a', (e) => !!e.offsetParent && e.textContent === 'Impressum')
      .catch(() => false);
    check(imprint, 'Handy: Impressum am Ende der Seite erreichbar');
    await m.screenshot({ path: 'e2e/out/mobile.png' });
    const d = await newPage({ state: START });
    await d.setBypassCSP(true); // nur damit das Prüfwerkzeug axe geladen werden kann
    for (const r of routes) {
      await go(d, r);
      await d.addScriptTag({ content: AXE });
      const res = await d.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
        return r.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target}`);
      });
      check(res.length === 0, `Barrierefreiheit WCAG AA ${r}${res.length ? ': ' + res.join('; ') : ''}`);
    }
    await go(d, '/');
    await d.screenshot({ path: 'e2e/out/desktop.png' });
    await m.close();
    await d.close();
  }
}
