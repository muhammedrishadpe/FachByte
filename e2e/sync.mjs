// Browser-Test des Live-Abgleichs: zwei getrennte Browser-Profile (Laptop und Handy) lernen gleichzeitig.
// Baut die App mit einer Test-Datenbank auf diesem Rechner. Standard: kleiner Nachbau der Firebase-Schnittstelle.
// Mit EMULATOR=http://127.0.0.1:9000 läuft der Test gegen den echten Firebase-Emulator mit firebase/database.rules.json.
import { execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

// Beide Varianten benutzen eigene Ports und Ordner und können gleichzeitig laufen
const EMULATOR = process.env.EMULATOR;
const PORT = EMULATOR ? 4328 : 4318;
const DB_PORT = PORT + 1;
const OUT = EMULATOR ? 'dist-sync-emulator' : 'dist-sync';
const DB = `http://localhost:${DB_PORT}`;
const BASE = `http://localhost:${PORT}/`;
const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const fails = [];
const log = (...a) => console.log(...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (ok, msg) => (ok ? log('  ✓', msg) : (fails.push(msg), log('  ✗', msg)));
async function until(test, ms = 8000) {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(50)) if (await test()) return true;
  return false;
}

// ---- Test-Datenbank
const docs = new Map();
const listeners = new Map(); // id → offene Live-Verbindungen
const traffic = []; // alles, was die App sendet
let down = false;
const HEX = /^[0-9a-f]{32}$/;
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,PUT,PATCH,DELETE' };

const DAY_LIMIT = 100;
const counter = { c: 0, t: 0 };
const day = (t) => Math.floor(t / 864e5);

function allowed(id, next, counted) {
  const old = docs.get(id);
  if (!next) return true;
  if (!old && !counted) return false;
  const fields = Object.keys(next).sort().join() === 'd,p,r,t' && HEX.test(next.r) && next.d.length <= 200_000;
  return fields && next.p === (old ? old.r : '');
}

const db = createServer(async (req, res) => {
  if (down) return req.socket.destroy();
  if (req.method === 'OPTIONS') return res.writeHead(200, cors).end();
  let body = '';
  for await (const part of req) body += part;
  traffic.push(`${req.method} ${req.url} ${JSON.stringify(req.headers)} ${body}`);
  const stream = req.headers.accept === 'text/event-stream';
  const url = new URL(req.url, DB);
  if (EMULATOR) {
    url.searchParams.set('ns', 'fachbyte');
    const stop = new AbortController();
    res.on('close', () => stop.abort());
    try {
      const r = await fetch(EMULATOR + url.pathname + url.search, {
        method: req.method,
        body: body || undefined,
        headers: stream ? { accept: 'text/event-stream' } : {},
        signal: stop.signal,
      });
      res.writeHead(r.status, { ...cors, 'Content-Type': r.headers.get('content-type') ?? 'application/json' });
      for await (const part of r.body ?? []) res.write(part);
      res.end();
    } catch {
      res.destroy();
    }
    return;
  }
  const send = (status, value) => res.writeHead(status, cors).end(status === 204 ? undefined : JSON.stringify(value));
  // Neuer Speicherplatz: eine Anfrage schreibt Eintrag und Tageszähler zusammen
  if (req.method === 'PATCH' && url.pathname === '/.json') {
    const { n, ...rest } = JSON.parse(body);
    const [path] = Object.keys(rest);
    const newId = path?.slice(2);
    const c = typeof n?.c === 'object' ? counter.c + 1 : n?.c;
    const next = day(counter.t) === day(Date.now()) ? counter.c + 1 : 1;
    const ok = Object.keys(rest).length === 1 && HEX.test(newId) && n?.id === newId && c === next && c <= DAY_LIMIT;
    if (!ok || !allowed(newId, rest[path], true)) return send(401, { error: 'Permission denied' });
    Object.assign(counter, { c, t: Date.now() });
    docs.set(newId, rest[path]);
    for (const tell of listeners.get(newId) ?? []) tell();
    return send(204);
  }
  const [, id, field] = /^\/v\/([^/.]+)(\/r)?\.json$/.exec(url.pathname) ?? [];
  if (!id || !HEX.test(id)) return send(401, { error: 'Permission denied' });
  const value = () => (field ? (docs.get(id)?.r ?? null) : (docs.get(id) ?? null));
  if (stream) {
    res.writeHead(200, { ...cors, 'Content-Type': 'text/event-stream' });
    const tell = () => res.write(`event: put\ndata: ${JSON.stringify({ path: '/', data: value() })}\n\n`);
    if (!listeners.has(id)) listeners.set(id, new Set());
    listeners.get(id).add(tell);
    res.on('close', () => listeners.get(id).delete(tell));
    return tell();
  }
  if (req.method === 'GET') return send(200, value());
  const next = req.method === 'PUT' ? JSON.parse(body) : null;
  if (!allowed(id, next)) return send(401, { error: 'Permission denied' });
  if (next) docs.set(id, next);
  else docs.delete(id);
  for (const tell of listeners.get(id) ?? []) tell();
  send(next ? 204 : 200, null);
}).listen(DB_PORT);

/** Direkter Zugriff auf die Datenbank, wie ihn ein Angreifer versuchen könnte */
const raw = (path, init) => fetch(`${DB}/${path}`, init);

if (EMULATOR) {
  const res = await fetch(`${EMULATOR}/.settings/rules.json?ns=fachbyte`, {
    method: 'PUT',
    headers: { Authorization: 'Bearer owner' },
    body: readFileSync('firebase/database.rules.json'),
  });
  check(res.ok, 'Firebase-Emulator akzeptiert die Regeln');
}

// ---- App bauen und starten
execSync(`npx vite build --outDir ${OUT} --emptyOutDir`, { env: { ...process.env, SYNC_URL: DB }, stdio: 'pipe' });
const server = await preview({
  preview: { port: PORT, strictPort: true },
  build: { outDir: OUT },
  logLevel: 'error',
});
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
const errors = [];

async function device(state, size = { width: 1280, height: 900 }) {
  const context = await browser.createBrowserContext();
  const p = await context.newPage();
  await p.setViewport(size);
  // Im Test gelten beide Geräte als sichtbar, auch wenn der Browser nur einen Tab vorn zeigt
  await p.evaluateOnNewDocument((s) => {
    window.__visible = 'visible';
    Object.defineProperty(document, 'visibilityState', { get: () => window.__visible });
    if (s && !sessionStorage.getItem('seeded')) localStorage.setItem('ap1-state-v1', JSON.stringify(s));
    sessionStorage.setItem('seeded', '1');
  }, state);
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    // Abgelehnte und unterbrochene Anfragen gehören zum Ablauf und werden von der App behandelt
    if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text());
  });
  await p.goto(BASE, { waitUntil: 'load' });
  return p;
}
const go = async (p, route) => {
  await p.evaluate((r) => (location.hash = r), route);
  await sleep(150);
};
const read = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
const body = (p) => p.evaluate(() => document.querySelector('main').innerText);
const status = (p) => p.evaluate(() => document.querySelector('.savestate').textContent.trim());
async function click(p, label) {
  const ok = await p.evaluate((label) => {
    const b = [...document.querySelectorAll('main button, main a')].find((e) => e.textContent.trim() === label);
    b?.click();
    return !!b;
  }, label);
  if (!ok) throw new Error('Knopf nicht gefunden: ' + label);
  await sleep(100);
}
const show = (p, visible) =>
  p.evaluate(
    (v) => {
      window.__visible = v;
      document.dispatchEvent(new Event('visibilitychange'));
    },
    visible ? 'visible' : 'hidden',
  );
/** Eine Rechenaufgabe zweimal falsch beantworten: echte Lernaktion, die immer Punkte für den Versuch gibt */
async function learn(p) {
  await go(p, '/');
  await go(p, '/rechnen/zahlensysteme');
  const before = (await read(p)).xp;
  await p.type('main input.num', '987654321');
  await click(p, 'Prüfen');
  await click(p, 'Prüfen');
  return (await read(p)).xp > before;
}

const start = { v: 1, exam: { date: '2027-02-24', start: '2026-12-21', days: 5, mins: 0 }, lang: 'de' };
const LAPTOP = {
  ...start,
  xp: 100,
  xpDay: { '2027-01-05': 100 },
  days: ['2027-01-05'],
  lessons: { 'fk02:l1': { sec: 4, done: '2027-01-05' } },
};
const PHONE = {
  ...start,
  exam: { ...start.exam, date: '2027-09-20' },
  xp: 30,
  xpDay: { '2027-01-06': 30 },
  days: ['2027-01-06'],
  lessons: { 'fk03:l1': { sec: 2 } },
};

log('\n1. Einschalten und verbinden');
const laptop = await device(LAPTOP);
const phone = await device(PHONE, { width: 390, height: 844 });
check(traffic.length === 0, 'vor dem Einschalten wird nichts gesendet');
await go(laptop, '/profil');
await click(laptop, 'Live-Abgleich einschalten');
check(
  await until(async () => (await status(laptop)) === 'auf allen Geräten aktuell'),
  'Laptop: Abgleich eingeschaltet',
);
await click(laptop, 'Weiteres Gerät verbinden');
const code = await laptop.$eval('.synccode', (e) => e.textContent.trim());
await laptop.screenshot({ path: 'e2e/out-sync-laptop.png', fullPage: true });
await phone.goto(`${BASE}#/verbinden/${code}`);
await until(async () => (await body(phone)).includes('Dieses Gerät verbinden?'));
await phone.screenshot({ path: 'e2e/out-sync-phone.png' });
check((await phone.evaluate(() => location.hash)) === '#/verbinden', 'Code verschwindet sofort aus der Adresszeile');
check(!(await read(phone)).lessons['fk02:l1'], 'ohne Bestätigung wird nichts verbunden');
await click(phone, 'Verbinden');
check(
  await until(async () => {
    const [a, b] = [await read(laptop), await read(phone)];
    return [a, b].every((s) => s.lessons['fk02:l1']?.done && s.lessons['fk03:l1'] && s.exam.date === '2027-02-24');
  }),
  'beide Lernstände zusammengeführt, Prüfungsdatum vom ersten Gerät',
);

log('\n2. Live');
const t0 = Date.now();
check(await learn(laptop), 'am Laptop eine Aufgabe beantwortet');
const xp = (await read(laptop)).xp;
check(
  await until(async () => (await read(phone)).xp === xp),
  `Handy zeigt es nach ${Date.now() - t0} ms, ohne Neuladen`,
);
await go(phone, '/profil');
const count = traffic.length;
await sleep(2500);
check(traffic.length === count, 'danach Ruhe: keine Endlosschleife zwischen den Geräten');

log('\n2b. Einstellungen');
const examDate = async (p) => (await read(p)).exam.date;
const shownDate = (p) => p.$eval('main input[name=date]', (e) => e.value).catch(() => '');
// wie im Datumsfeld: Wert setzen und React darüber informieren
const setDate = (p, date) =>
  p.$eval(
    'main input[name=date]',
    (e, date) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, date);
      e.dispatchEvent(new Event('input', { bubbles: true }));
    },
    date,
  );
await Promise.all([laptop, phone].map((p) => go(p, '/plan')));
for (const [from, to, name, date] of [
  [laptop, phone, 'Laptop → Handy', '2027-03-10'],
  [phone, laptop, 'Handy → Laptop', '2027-03-17'],
]) {
  await setDate(from, date);
  await until(async () => (await shownDate(to)) === date);
  await sleep(2500); // Das offene Gerät darf den alten Wert nicht zurückschreiben
  const all = [await examDate(from), await examDate(to), await shownDate(from), await shownDate(to)];
  check(
    all.every((d) => d === date),
    `Prüfungsdatum ${name}, Plan auf beiden Geräten offen`,
  );
}

log('\n3. Offline auf beiden Geräten gelernt');
down = true;
db.closeAllConnections();
const both = async (f) => Promise.all([laptop, phone].map(f));
const base = (await read(laptop)).xp;
await both((p) => learn(p));
const gained = (await both(read)).map((s) => s.xp - base);
await until(async () => (await status(laptop)).startsWith('offline'));
check((await status(laptop)) === 'offline, wird nachgeholt', 'Hinweis: offline, Lernen geht weiter');
check(
  gained.every((g) => g > 0),
  'ohne Datenbank bleibt der Fortschritt auf jedem Gerät',
);
down = false;
await both((p) => p.evaluate(() => dispatchEvent(new Event('online'))));
check(
  await until(async () => (await both(read)).every((s) => s.xp === base + gained[0] + gained[1])),
  'wieder online: Fortschritt beider Geräte addiert, nichts doppelt',
);

log('\n4. Handy im Hintergrund und App neu geöffnet');
await show(phone, false);
await sleep(300);
const quiet = traffic.length;
await learn(laptop);
await sleep(1500);
check(
  traffic.slice(quiet).every((t) => !t.startsWith('GET') || t.includes('/r.json')),
  'im Hintergrund lädt das Handy nichts',
);
await show(phone, true);
const now = (await read(laptop)).xp;
check(await until(async () => (await read(phone)).xp === now), 'wieder sichtbar: Handy holt den Stand sofort nach');
await phone.reload({ waitUntil: 'load' });
await learn(phone);
const later = (await read(phone)).xp;
check(await until(async () => (await read(laptop)).xp === later), 'nach Neustart bleibt das Gerät verbunden');

log('\n5. Datenschutz und Sicherheit');
const sent = traffic.join('\n');
const compact = code.replace(/-/g, '');
check(!sent.includes(compact) && !sent.includes(code), 'Geräte-Code wird nie gesendet');
// Verschlüsselter Text enthält zufällig auch kurze Wörter wie „fk0“. Geprüft wird darum auf Zeichen, die darin
// nicht vorkommen können, und ob der dekodierte Inhalt irgendwo als lesbarer Text steht.
const sealedTexts = [...sent.matchAll(/"d":"([^"]+)"/g)].map((m) => Buffer.from(m[1], 'base64url').toString('latin1'));
const readable = /"(lessons|xpDay|answers|exam)"|fk0\d:|2027-0\d-\d\d/.exec(sent);
check(
  sealedTexts.length > 3 && !readable && !sealedTexts.some((t) => /[\x20-\x7e]{40}/.test(t)),
  `nur verschlüsselte Daten verlassen das Gerät${readable ? ': ' + readable[0] : ''}`,
);
if (process.env.DEBUG_TRAFFIC) log('    Zeichen:', sent.length, 'fk0-Treffer:', (sent.match(/fk0/g) ?? []).length);
check(!/"cookie"/i.test(sent) && !/"referer"/i.test(sent), 'keine Cookies und keine Herkunftsseite');
const id = /\/v\/([0-9a-f]{32})/.exec(sent)[1];
const hex = () => randomBytes(16).toString('hex');
const doc = (p) => JSON.stringify({ r: hex(), p, d: 'x', t: { '.sv': 'timestamp' } });
check(
  (await raw('v.json')).status === 401 && (await raw('.json')).status === 401,
  'niemand kann alle Einträge auflisten',
);
check(
  (await raw(`v/${id}.json`, { method: 'PUT', body: doc(hex()) })).status === 401,
  'veraltete Fassung wird abgelehnt',
);
check(
  (await raw(`v/${hex()}.json`, { method: 'PUT', body: doc(hex()) })).status === 401,
  'gelöschte Kopie entsteht nicht neu',
);
if (EMULATOR) {
  const t = { '.sv': 'timestamp' };
  const bad = async (name, path, value) => {
    // Neue Einträge mit gültigem Zähler anlegen, damit wirklich die genannte Regel ablehnt
    const [, slot] = /^v\/([^/]+)\.json$/.exec(path) ?? [];
    const n = { c: { '.sv': { increment: 1 } }, t, id: slot };
    const res = await (slot
      ? raw('.json', { method: 'PATCH', body: JSON.stringify({ [`v/${slot}`]: value, n }) })
      : raw(path, { method: 'PUT', body: JSON.stringify(value) }));
    check(res.status === 401, `abgelehnt: ${name}`);
  };
  await bad('zu große Daten', `v/${hex()}.json`, { r: hex(), p: '', d: 'x'.repeat(200_001), t });
  await bad('zusätzliche Felder', `v/${hex()}.json`, { r: hex(), p: '', d: 'x', t, name: 'y' });
  await bad('falsche Kennung', `v/kurz.json`, { r: hex(), p: '', d: 'x', t });
  await bad('erfundener Zeitpunkt', `v/${hex()}.json`, { r: hex(), p: '', d: 'x', t: 1 });
  await bad('anderer Speicherort', `anderes.json`, 'x');
  await bad('nur ein Teil geändert', `v/${id}/d.json`, 'x');
  await bad('Zähler zurücksetzen', 'n.json', { c: 1, t, id: hex() });
  await bad('Zähler löschen', 'n.json', null);
  await bad('Zähler ohne Kennung', 'n.json', { c: { '.sv': { increment: 1 } }, t });
  await bad('Zähler mit zusätzlichen Feldern', 'n.json', { c: { '.sv': { increment: 1 } }, t, id: hex(), x: 'y' });
  check((await raw('n.json')).status === 401, 'Zähler ist nicht lesbar');
}
/** Angriff: Speicherplätze anlegen wie die App, aber ohne sie zu brauchen */
const create = (ids, c = { '.sv': { increment: 1 } }) =>
  raw('.json', {
    method: 'PATCH',
    body: JSON.stringify({
      ...Object.fromEntries(ids.map((x) => [`v/${x}`, JSON.parse(doc(''))])),
      n: { c, t: { '.sv': 'timestamp' }, id: ids[0] },
    }),
  });
check((await raw(`v/${hex()}.json`, { method: 'PUT', body: doc('') })).status === 401, 'kein Anlegen ohne Zähler');
check((await create([hex(), hex()])).status === 401, 'pro Zählerschritt nur ein Eintrag');
let made = 0;
while (made < 200 && (await create([hex()])).ok) made++;
check(made === 99, `Tagesgrenze: nach ${made + 1} neuen Einträgen ist Schluss`);
check((await create([hex()], 1)).status === 401, 'Tagesgrenze lässt sich nicht zurücksetzen');
const xpFull = (await read(laptop)).xp;
await learn(laptop);
check(
  await until(async () => {
    const a = (await read(laptop)).xp;
    return a > xpFull && (await read(phone)).xp === a;
  }),
  'Tagesgrenze erreicht: verbundene Geräte gleichen weiter ab',
);
{
  const late = await device(start);
  await go(late, '/profil');
  await click(late, 'Live-Abgleich einschalten');
  check(
    await until(async () => (await body(late)).includes('Höchstzahl neuer Verbindungen')),
    'Tagesgrenze erreicht: verständlicher Hinweis',
  );
  await late.close();
}
await laptop.setBypassCSP(true);
for (const route of ['/profil', '/verbinden', '/datenschutz']) {
  await go(laptop, route);
  await laptop.reload({ waitUntil: 'load' });
  await sleep(300);
  if (route === '/profil') await click(laptop, 'Weiteres Gerät verbinden');
  await laptop.addScriptTag({ content: AXE });
  const found = await laptop.evaluate(async () =>
    (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(
      (v) => `${v.id}: ${v.nodes[0]?.target}`,
    ),
  );
  check(found.length === 0, `Barrierefreiheit ${route} ${found.join('; ')}`);
}
await go(laptop, '/datenschutz');
check(
  (await body(laptop)).includes('Live-Abgleich zwischen deinen Geräten'),
  'Datenschutzerklärung nennt den Abgleich',
);

log('\n6. Falscher Code, Zurücksetzen, Löschen');
const third = await device(start);
await third.goto(`${BASE}#/verbinden/${'A'.repeat(26)}`);
await sleep(300);
await click(third, 'Verbinden');
check(await until(async () => (await body(third)).includes('keine Daten')), 'unbekannter Code: verständlicher Hinweis');
// Lernstand auf einem Gerät verloren (z. B. Browserdaten teilweise gelöscht): darf die anderen nicht leeren
await phone.evaluate(() => localStorage.removeItem('ap1-state-v1'));
const keep = (await read(laptop)).xp;
await phone.reload({ waitUntil: 'load' });
await sleep(1500);
check(
  (await read(laptop)).xp >= keep && !!(await read(laptop)).lessons['fk02:l1'],
  'verlorener Lernstand löscht nichts auf anderen Geräten',
);
check(
  await until(async () => (await read(phone)).lessons['fk02:l1']?.done),
  'und wird vom anderen Gerät wiederhergestellt',
);
await go(laptop, '/profil');
await click(laptop, 'Alles zurücksetzen');
check((await body(laptop)).includes('auch auf allen verbundenen Geräten'), 'Zurücksetzen warnt: gilt für alle Geräte');
await click(laptop, 'Ja, zurücksetzen');
check(
  await until(async () => (await both(read)).every((s) => s.xp === 0 && !Object.keys(s.lessons).length)),
  'Zurücksetzen gilt auf beiden Geräten',
);
await laptop.reload({ waitUntil: 'load' });
await learn(phone);
const last = (await read(phone)).xp;
await until(async () => (await read(laptop)).xp === last);
await go(phone, '/profil');
await click(phone, 'Online-Kopie löschen');
await click(phone, 'Ja, löschen');
const off = (p) => p.evaluate(() => localStorage.getItem('fachbyte-sync-v1') === null);
check(
  await until(async () => (await off(laptop)) && (await off(phone))),
  'Online-Kopie gelöscht: Abgleich endet auf allen Geräten',
);
check((await (await raw(`v/${id}.json`)).json()) === null, 'in der Datenbank ist nichts mehr');
check(
  (await both(read)).every((s) => s.xp === last && last > 0),
  'Lernstand bleibt auf den Geräten',
);
await learn(laptop);
await sleep(1200);
check((await (await raw(`v/${id}.json`)).json()) === null, 'danach wird nichts mehr gesendet');

check(errors.length === 0, `keine JavaScript-Fehler ${errors.slice(0, 4).join(' | ')}`);
await browser.close();
await server.close();
db.closeAllConnections();
db.close();
log(`\n${fails.length ? '✗ ' + fails.length + ' Fehler' : '✓ Alles bestanden'}`);
if (fails.length) log(fails.join('\n'));
process.exit(fails.length ? 1 : 0);
