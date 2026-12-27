// Browser-Test des KI-Chats: App und Chat-Server (chat-server/) laufen auf diesem Rechner, nur die KI ist nachgestellt.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { Readable } from 'node:stream';
import puppeteer from 'puppeteer-core';
import { createServer as createVite, preview } from 'vite';

const PORT = 4338;
const OUT = 'dist-chat';
const CHAT = `http://localhost:${PORT + 1}`;
const BASE = `http://localhost:${PORT}/`;
const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const fails = [];
const log = (...a) => console.log(...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (ok, msg) => (ok ? log('  ✓', msg) : (fails.push(msg), log('  ✗', msg)));

// ---- Chat-Server mit nachgestellter KI
const vite = await createVite({
  configFile: false,
  server: { middlewareMode: true, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom',
});
const { default: worker } = await vite.ssrLoadModule('/chat-server/index.ts');
const asked = []; // was die KI bekommt
const traffic = []; // was der Browser sendet
let mode = 'answer';
const ANSWER = [
  '**RAID 1** spiegelt die Daten.\n\n',
  '1. Platte A\n2. Platte B\n\n',
  '<img src=x onerror="window.hacked=1"> `Ende`',
];
const env = {
  ORIGINS: BASE.slice(0, -1),
  LIMITER: { limit: async () => ({ success: mode !== 'busy' }) },
  AI: {
    async run(model, input) {
      asked.push(input);
      if (mode === 'limit') throw new Error('3036: You have used up your daily free allocation of 10,000 neurons');
      return new ReadableStream({
        async start(c) {
          for (const content of ANSWER) {
            c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`));
            await sleep(mode === 'slow' ? 1500 : 30);
          }
          c.close();
        },
      });
    },
  },
};
const chat = createServer(async (req, res) => {
  let body = '';
  for await (const part of req) body += part;
  if (req.method === 'POST') traffic.push(`${JSON.stringify(req.headers)} ${body}`);
  const r = await worker.fetch(
    new Request(CHAT + req.url, { method: req.method, headers: req.headers, body: body || undefined }),
    env,
  );
  res.writeHead(r.status, Object.fromEntries(r.headers));
  if (r.body)
    Readable.fromWeb(r.body)
      .on('error', () => {})
      .pipe(res);
  else res.end();
}).listen(PORT + 1);

log('App bauen …');
execSync(`npx vite build --outDir ${OUT} --logLevel error`, {
  stdio: 'inherit',
  env: { ...process.env, CHAT_URL: CHAT },
});
const app = await preview({ build: { outDir: OUT }, preview: { port: PORT, strictPort: true }, logLevel: 'error' });
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox'] });

const state = { v: 1, exam: { date: '2027-02-24', start: '2026-12-21', days: 5, mins: 0 }, lang: 'de' };
async function open(viewport, dark) {
  const p = await (await browser.createBrowserContext()).newPage();
  await p.setViewport(viewport);
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }]);
  p.on('pageerror', (e) => fails.push(`Fehler auf der Seite: ${e.message}`));
  await p.evaluateOnNewDocument((s) => localStorage.setItem('ap1-state-v1', s), JSON.stringify(state));
  return p;
}
const go = async (p, path, selector) => {
  await p.goto(`${BASE}#${path}`);
  await p.waitForSelector(selector, { timeout: 15000 });
};
const click = (p, selector) => p.$eval(selector, (e) => e.click());
const submit = async (p, text) => {
  await p.focus('.chat textarea');
  await p.keyboard.type(text);
  await p.keyboard.press('Enter');
};
const finished = (p, n) =>
  p.waitForFunction((n) => document.querySelectorAll('.turn[aria-busy=false]').length === n, { timeout: 8000 }, n);
const axe = async (p) => {
  await p.evaluate(AXE);
  return p.evaluate(async () => (await window.axe.run('.chat')).violations.map((v) => `${v.id} ${v.nodes[0].html}`));
};

for (const [name, viewport, dark] of [
  ['Laptop, hell', { width: 1280, height: 800 }, false],
  ['Handy, dunkel', { width: 375, height: 667, isMobile: true, hasTouch: true }, true],
]) {
  log(`\n${name}`);
  mode = 'answer';
  asked.length = 0;
  const p = await open(viewport, dark);
  await p.bringToFront();
  await go(p, '/lernen/fk06/l1', '#sec0 > .ask-btn');
  check(asked.length === 0 && traffic.length === 0, 'ohne Frage wird nichts gesendet');
  await click(p, '#sec0 > .ask-btn');
  await p.waitForSelector('.chat-topic');
  await submit(p, 'Was ist RAID 1?');
  await finished(p, 1);
  const prompt = asked[0].messages;
  check(prompt.at(-1).content.includes('Meine Frage: Was ist RAID 1?'), 'die KI bekommt Frage und Thema');
  check(prompt[0].role === 'system' && prompt[0].content.includes('### '), 'und den passenden Lerntext');
  const shown = await p.$eval('.ai-text', (e) => ({
    bold: e.querySelector('b')?.textContent,
    items: e.querySelectorAll('ol li').length,
    images: e.querySelectorAll('img').length,
    text: e.textContent,
  }));
  check(shown.bold === 'RAID 1' && shown.items === 2, 'Antwort ist formatiert');
  check(
    shown.images === 0 && shown.text.includes('<img') && !(await p.evaluate(() => window.hacked)),
    'HTML in einer Antwort bleibt Text',
  );
  check((await p.$$('.turn-read a')).length > 0, 'Lektionen zum Nachlesen');

  await submit(p, 'Und warum?');
  await finished(p, 2);
  check(asked[1].messages.length === 4, 'Nachfrage: die KI kennt den Verlauf');
  const problems = await axe(p);
  check(problems.length === 0, `barrierefrei ${problems.join(' | ')}`);
  check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'nichts ragt über den Rand');

  mode = 'slow';
  await submit(p, 'Langsam');
  await p.waitForSelector('.turn:nth-of-type(3) .ai-text', { timeout: 8000 });
  await click(p, '.chat-input .btn.sec');
  await finished(p, 3);
  check(
    (await p.$eval('.turn:nth-of-type(3)', (e) => e.textContent)).includes('Gestoppt'),
    'Antwort lässt sich stoppen',
  );

  mode = 'busy';
  await submit(p, 'Zu schnell');
  await finished(p, 4);
  check(
    (await p.$eval('.chat-error', (e) => e.textContent)).includes('Warte'),
    'zu viele Fragen: verständlicher Hinweis',
  );
  mode = 'limit';
  await submit(p, 'Was ist ein Hash?');
  await finished(p, 5);
  const error = await p.$('.turn:nth-of-type(5) .chat-error');
  check((await error.evaluate((e) => e.textContent)).includes('Tageslimit'), 'Tageslimit: verständlicher Hinweis');
  await error.$eval('button', (e) => e.click());
  await p.waitForSelector('dialog[open] textarea');
  check(
    (await p.$eval('dialog textarea', (e) => e.value)) === 'Was ist ein Hash?',
    'weiter mit ChatGPT, Claude oder Gemini, die Frage steht schon da',
  );
  await p.keyboard.press('Escape');

  await p.reload({ waitUntil: 'load' });
  await p.waitForSelector('.chat-fab');
  const stored = await p.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }));
  check(!(await p.$('.turn')) && !stored.includes('Hash?'), 'nach dem Neuladen ist der Chat weg, nichts gespeichert');
  await go(p, '/datenschutz', '.legal');
  check(
    (await p.$eval('.legal', (e) => e.textContent)).includes('Cloudflare, Inc.'),
    'Datenschutzerklärung nennt Cloudflare',
  );
  await go(p, '/pruefung/fk06', 'main');
  await sleep(300);
  check(!(await p.$('.chat-fab')) && !(await p.$('.chat')), 'in der Prüfung gibt es keinen Chat');
  check(!/"(cookie|referer)"/i.test(traffic.join()), 'keine Cookies und keine Herkunftsseite');
  check(!/xpDay|2027-02-24/.test(traffic.join()), 'der Lernstand wird nicht gesendet');
  traffic.length = 0;
  await p.close();
}

await browser.close();
await vite.close();
chat.closeAllConnections();
chat.close();
await app.close();
log(fails.length ? `\n${fails.length} Fehler:\n- ${fails.join('\n- ')}` : '\nAlles bestanden');
process.exit(fails.length ? 1 : 0);
