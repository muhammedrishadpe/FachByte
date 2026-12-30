// Sicherheit: fremde Server, eingeschleuster Code, manipulierte Daten
import { go, sleep, START } from '../helpers.mjs';

export const title = 'Sicherheit: fremde Server, eingeschleuster Code, manipulierte Daten';

export default async function ({ newPage, check }) {
  {
    const s = await newPage({ state: START });
    await go(s, '/');
    const csp = await s.$eval('meta[http-equiv="Content-Security-Policy"]', (e) => e.content).catch(() => '');
    check(csp.includes("script-src 'self'") && csp.includes("object-src 'none'"), 'Content-Security-Policy aktiv');
    const robots = await s.$eval('meta[name=robots]', (e) => e.content).catch(() => '');
    check(robots.includes('noindex'), 'Suchmaschinen sollen die Seite nicht auflisten');
    const blocked = await s.evaluate(async () => {
      try {
        await fetch('https://example.com/');
        return false;
      } catch {
        return true;
      }
    });
    check(blocked, 'Verbindungen zu fremden Servern werden blockiert');
    const inline = await s.evaluate(() => {
      const el = document.createElement('script');
      el.textContent = 'window.__xss = 1';
      document.body.append(el);
      return window.__xss === undefined;
    });
    check(inline, 'eingeschleuste Inline-Skripte werden nicht ausgeführt');
    const framed = await s.evaluate(async () => {
      const f = document.createElement('iframe');
      f.src = location.pathname;
      document.body.append(f);
      await new Promise((r) => (f.onload = r));
      await new Promise((r) => setTimeout(r, 500));
      const found = { app: !!f.contentDocument.querySelector('.app'), text: f.contentDocument.body.innerText };
      f.remove();
      return found;
    });
    check(
      !framed.app && framed.text.includes('eigenen Tab'),
      'eingebettet auf einer anderen Seite startet die App nicht',
    );
    // manipulierte Daten im Speicher dürfen nichts kaputt machen
    await s.evaluate(() =>
      localStorage.setItem(
        'ap1-state-v1',
        '{"xp":"<img src=x onerror=alert(1)>","lessons":5,"exam":{"date":"<script>"}}',
      ),
    );
    await s.reload({ waitUntil: 'networkidle0' });
    await sleep(200);
    check(!!(await s.$('.app')), 'kaputte oder manipulierte gespeicherte Daten: App startet trotzdem');
    check((await s.$$('img')).length === 0, 'kein eingeschleustes HTML aus gespeicherten Daten');
    await s.close();
  }
}
