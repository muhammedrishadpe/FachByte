// Test der Klassen-Seite mit Passwort: startet sie wie bei Cloudflare und spielt die Anmeldung im Browser durch.
//   npm run test:class
import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import puppeteer from 'puppeteer-core';
import { AXE, sleep } from './helpers.mjs';

const PORT = 4318;
const BASE = `http://localhost:${PORT}`;
const PASSWORD = randomBytes(12).toString('hex');
const OUT = 'e2e/out/klasse';
mkdirSync(OUT, { recursive: true });

const server = spawn(
  process.execPath,
  ['node_modules/wrangler/bin/wrangler.js', 'dev', '--port', String(PORT), '--var', `PASSWORD:${PASSWORD}`],
  { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, CI: '1' } },
);
let output = '';
server.stdout.on('data', (d) => (output += d));
server.stderr.on('data', (d) => (output += d));

let failed = 0;
const check = (ok, msg) => {
  console.log(`  ${ok ? '✓' : '✗'} ${msg}`);
  if (!ok) failed++;
};

let browser;
try {
  let ready = false;
  for (let i = 0; i < 180 && !ready && server.exitCode === null; i++) {
    ready = await fetch(BASE).then(
      () => true,
      () => sleep(1000).then(() => false),
    );
  }
  if (!ready) throw new Error(`Server startet nicht:\n${output}`);

  const files = readdirSync('dist-class', { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => `${f.parentPath}/${f.name}`.replace(/^dist-class/, ''));
  const open = [];
  for (const file of files) if ((await fetch(BASE + file)).status !== 401) open.push(file);
  check(
    files.length > 5 && !open.length,
    `alle ${files.length} Dateien sind ohne Passwort gesperrt ${open.join(', ')}`,
  );

  browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  const accessible = async (name) => {
    // über das DevTools-Protokoll, weil die Seite selbst keine Skripte erlaubt
    await page.evaluate(AXE);
    const violations = await page.evaluate(async () => (await window.axe.run()).violations.map((v) => v.id));
    check(!violations.length, `${name}: barrierefrei ${violations.join(', ')}`);
  };
  const signIn = async (password) => {
    await page.type('#password', password);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('button')]);
  };

  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: `${OUT}/anmelden.png` });
  await accessible('Anmeldung');
  await page.goto(`${BASE}/datenschutz`);
  await page.screenshot({ path: `${OUT}/datenschutz.png`, fullPage: true });
  await accessible('Datenschutz');

  await page.goto(BASE);
  await signIn('falsch');
  check(await page.$('.error'), 'falsches Passwort: Meldung erscheint');
  await page.screenshot({ path: `${OUT}/falsch.png` });
  await signIn(PASSWORD);
  check(await page.waitForSelector('.app', { timeout: 10_000 }).catch(() => null), 'richtiges Passwort: App startet');
  await page.screenshot({ path: `${OUT}/app.png` });
  await page.reload({ waitUntil: 'networkidle0' });
  check(await page.$('.app'), 'nach dem Neuladen noch angemeldet');
  await page.goto(`${BASE}/#/datenschutz`, { waitUntil: 'networkidle0' });
  const text = await page.$eval('main, .app', (e) => e.innerText);
  check(
    text.includes('Hosting bei Cloudflare') && !text.includes('Hosting bei GitHub'),
    'Datenschutz nennt Cloudflare',
  );
  check(!text.includes('keine Cookies'), 'Datenschutz verschweigt das Anmelde-Cookie nicht');

  let last;
  for (let i = 0; i < 25; i++) {
    last = await fetch(`${BASE}/anmelden`, { method: 'POST', body: new URLSearchParams({ password: 'x' }) });
  }
  check(last.status === 429, 'zu viele Versuche werden gebremst');
} catch (e) {
  check(false, `Abbruch: ${e.message}`);
} finally {
  await browser?.close();
  server.kill('SIGINT');
}
console.log(failed ? `\n✗ ${failed} Fehler` : '\n✓ Alles bestanden');
process.exit(failed ? 1 : 0);
