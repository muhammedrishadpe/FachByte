// Browser-Test der fertigen App (vorher: npm run build).
// Jede Datei in e2e/suites prüft einen Bereich in einem eigenen, leeren Browser-Profil. Mehrere laufen gleichzeitig.
//
//   npm run test:e2e                       alle Bereiche
//   npm run test:e2e -- merkliste rechnen  nur diese Bereiche
//
// Der Pfad zu Chrome lässt sich über CHROME_PATH ändern, die Zahl gleichzeitiger Bereiche über E2E_JOBS.
import { mkdirSync, readdirSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';
import { BASE, PORT } from './helpers.mjs';

const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const JOBS = Number(process.env.E2E_JOBS) || 3;
/** Fehlermeldungen, die der Sicherheitstest absichtlich auslöst */
const EXPECTED = ['example.com', 'Refused to execute inline script', 'Content Security Policy'];

const all = readdirSync(new URL('./suites', import.meta.url)).map((f) => f.replace('.mjs', ''));
const wanted = process.argv.slice(2);
const unknown = wanted.filter((n) => !all.includes(n));
if (unknown.length) {
  console.error(`Unbekannter Bereich: ${unknown.join(', ')}. Es gibt: ${all.join(', ')}`);
  process.exit(1);
}
// der längste Bereich zuerst, damit er nicht am Ende allein läuft
const queue = (wanted.length ? wanted : all).sort((a, b) => Number(b === 'lektionen') - Number(a === 'lektionen'));

mkdirSync('e2e/out', { recursive: true });
const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'error' });
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-component-update', '--no-first-run', '--disable-background-networking'],
});

/** Führt einen Bereich aus und gibt seine Fehler zurück. Die Ausgabe erscheint am Stück, wenn er fertig ist. */
async function runSuite(name) {
  const { default: run, title } = await import(`./suites/${name}.mjs`);
  const context = await browser.createBrowserContext();
  const started = Date.now();
  const lines = [];
  const fails = [];
  const errors = [];
  const foreign = [];
  const log = (line) => lines.push(line);
  const fail = (msg) => {
    fails.push(msg);
    log(`  ✗ ${msg}`);
  };
  const check = (ok, msg) => (ok ? log(`  ✓ ${msg}`) : fail(msg));

  /** Neue Seite, auf Wunsch mit gespeichertem Lernstand oder simulierter Browser-Übersetzung */
  async function newPage({ state, translator, width = 1280, height = 900 } = {}) {
    const p = await context.newPage();
    await p.setViewport({ width, height });
    p.on('pageerror', (e) => errors.push('Seitenfehler: ' + e.message));
    p.on('console', (m) => m.type() === 'error' && errors.push('Konsole: ' + m.text()));
    p.on('request', (r) => !r.url().startsWith(BASE) && !r.url().startsWith('data:') && foreign.push(r.url()));
    await p.evaluateOnNewDocument(
      (state, translator) => {
        if (state && !sessionStorage.getItem('seeded')) {
          localStorage.setItem('ap1-state-v1', JSON.stringify(state));
          sessionStorage.setItem('seeded', '1');
        }
        if (translator) {
          // Ersatz für die Browser-Übersetzung: markiert übersetzten Text sichtbar
          self.Translator = {
            availability: async () => 'available',
            create: async () => ({ translate: async (t) => 'EN⟨' + t.toUpperCase() + '⟩', destroy() {} }),
          };
        }
      },
      state,
      translator,
    );
    return p;
  }

  try {
    await run({ newPage, browser: context, check, fail, fails, log });
  } catch (e) {
    fail(`Abbruch: ${e.message}`);
  }
  const realErrors = errors.filter((e) => !EXPECTED.some((x) => e.includes(x)));
  check(
    !foreign.length,
    `keine Anfragen an fremde Server${foreign.length ? ': ' + foreign.slice(0, 3).join(', ') : ''}`,
  );
  check(
    !realErrors.length,
    `keine JavaScript-Fehler${realErrors.length ? ': ' + realErrors.slice(0, 5).join(' | ') : ''}`,
  );
  await context.close();
  console.log(`\n${title} (${name}, ${Math.round((Date.now() - started) / 1000)} s)\n${lines.join('\n')}`);
  return fails.map((f) => `${name}: ${f}`);
}

const failed = [];
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    while (queue.length) failed.push(...(await runSuite(queue.shift())));
  }),
);

await browser.close();
await server.close();
console.log(`\n${failed.length ? `✗ ${failed.length} Fehler\n${failed.join('\n')}` : '✓ Alles bestanden'}`);
process.exit(failed.length ? 1 : 0);
