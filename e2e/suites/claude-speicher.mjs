// Speichern im privaten Bereich bei Claude (simuliert)
import { EXAM, go, sleep, text } from '../helpers.mjs';

export const title = 'Speichern im privaten Bereich bei Claude (simuliert)';

export default async function ({ browser, check }) {
  {
    const c = await browser.newPage();
    await c.setViewport({ width: 1280, height: 900 });
    await c.evaluateOnNewDocument((EXAM) => {
      const store = (window.__cloud = { doc: null, path: '' });
      window.claude = {
        use: async (name) =>
          name === 'user'
            ? { id: async () => 'user-123' }
            : {
                doc: (path) => (
                  (store.path = path),
                  {
                    get: async () => ({ exists: !!store.doc, data: () => store.doc, metadata: { fromCache: false } }),
                    set: async (v) => void (store.doc = JSON.parse(JSON.stringify(v))),
                    delete: async () => void (store.doc = null),
                  }
                ),
              },
      };
      localStorage.setItem('ap1-state-v1', JSON.stringify({ v: 1, xp: 77, exam: { date: EXAM }, lang: 'de' }));
    }, EXAM);
    await go(c, '/');
    await sleep(1200);
    check((await text(c, '.savestate')) === 'privat gespeichert', 'Anzeige „privat gespeichert“');
    const cloud = await c.evaluate(() => window.__cloud);
    check(cloud.path === 'data/users/user-123/state', 'Speicherort ist der private Bereich des eigenen Kontos');
    check(cloud.doc?.s?.xp === 77, 'vorhandener lokaler Fortschritt wird übernommen');
    await c.close();
  }
}
