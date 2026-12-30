// Hell, Dunkel und Automatisch
import { clickText, go, PHONE } from '../helpers.mjs';

export const title = 'Hell, Dunkel und Automatisch';

export default async function ({ newPage, check }) {
  {
    const p = await newPage({ state: PHONE });
    await go(p, '/');
    await clickText(p, 'Dunkel', '.side');
    check((await p.evaluate(() => document.documentElement.dataset.theme)) === 'dark', 'Schalter Dunkel wirkt sofort');
    const bg = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
    check(bg !== 'rgb(244, 241, 251)', 'dunkler Hintergrund');
    await p.reload({ waitUntil: 'networkidle0' });
    check(
      (await p.evaluate(() => document.documentElement.dataset.theme)) === 'dark',
      'Farbschema bleibt nach Neuladen erhalten',
    );
    // Automatisch und Hell: jede Farbe muss in beiden Farbschemata ankommen
    const colors = () =>
      p.evaluate(() => {
        const body = getComputedStyle(document.body);
        return [body.backgroundColor, body.color].join(' ');
      });
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await clickText(p, 'Hell', '.side');
    check((await colors()) === 'rgb(244, 241, 251) rgb(29, 24, 48)', 'Hell gilt auch, wenn das Gerät dunkel ist');
    await clickText(p, 'Auto', '.side');
    check((await colors()) === 'rgb(17, 14, 26) rgb(239, 235, 249)', 'Auto: dunkel auf dunklem Gerät');
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    check((await colors()) === 'rgb(244, 241, 251) rgb(29, 24, 48)', 'Auto: hell auf hellem Gerät');
    const css = await p.evaluate(async () => {
      const files = [...document.querySelectorAll('link[rel=stylesheet]')].map((l) =>
        fetch(l.href).then((r) => r.text()),
      );
      return (await Promise.all(files)).join('');
    });
    check(
      css.length > 1000 && !css.includes('light-dark('),
      'Farben funktionieren auch auf älteren iPhones (ohne light-dark)',
    );
    check(
      (await p.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem('fachbyte-theme')])).every(
        (v) => v == null,
      ),
      'Auto: folgt wieder dem Gerät, nichts gespeichert',
    );
    // Laptop: Umschalter oben in der Seitenleiste, ohne Scrollen sichtbar
    const l = await newPage({ state: PHONE, width: 1366, height: 700 });
    await go(l, '/');
    const bottom = await l.evaluate(
      () => document.querySelector('.side .theme-switch')?.getBoundingClientRect().bottom ?? 9999,
    );
    check(bottom < 300, 'Laptop: Hell/Dunkel oben in der Seitenleiste sichtbar');
    await l.close();
    // Handy: runder Knopf oben rechts wechselt Hell → Dunkel → Auto
    const m = await newPage({ state: PHONE, width: 390, height: 844 });
    await go(m, '/');
    await m.click('.theme-fab');
    const t1 = await m.evaluate(() => document.documentElement.dataset.theme);
    await m.click('.theme-fab');
    const t2 = await m.evaluate(() => document.documentElement.dataset.theme);
    check(t1 === 'light' && t2 === 'dark', 'Handy: Farbschema-Knopf oben rechts wechselt');
    await m.close();
  }
}
