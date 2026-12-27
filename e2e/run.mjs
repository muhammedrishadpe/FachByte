// Kompletter Browser-Test der fertigen App (vorher: npm run build).
// Spielt alles durch wie eine echte Person: jede Lektion, jede Kontrollfrage, alle Übungsarten,
// beide Mini-Prüfungen, Lernplan, Profil, Zurücksetzen, Sprachauswahl mit Übersetzung,
// Handy-Ansicht, Barrierefreiheit (axe) und Sicherheit (keine fremden Server, CSP, kein Speichern von Fremddaten).
//
// Aufruf: node e2e/run.mjs   (Chrome-Pfad über CHROME_PATH änderbar)
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { deflateRawSync, inflateRawSync } from 'node:zlib';
import { encode as qrEncode } from 'uqr';
import { createRequire } from 'node:module';
import puppeteer from 'puppeteer-core';
import { createServer, preview } from 'vite';

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const fails = [];
const log = (...a) => console.log(...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (ok, msg) => (ok ? log('  ✓', msg) : (fails.push(msg), log('  ✗', msg)));

// ---- Lerninhalte direkt aus dem Quellcode laden (damit der Test die richtigen Antworten kennt)
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { readyFks } = await vite.ssrLoadModule('/src/content/catalog.ts');
const FKS = readyFks().map((f) => ({ id: f.id, nr: f.nr, data: f.data }));
await vite.close();
// Vergleich unabhängig von der simulierten Übersetzung (EN⟨GROSSBUCHSTABEN⟩)
const norm = (s) =>
  s
    .replace(/^EN⟨|⟩$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
const strip = (h) =>
  h
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
const QUESTIONS = new Map();
for (const f of FKS) {
  for (const q of f.data.questions) QUESTIONS.set(norm(strip(q.q)), q);
  for (const l of f.data.lessons)
    for (const s of l.sections) if (s.check) QUESTIONS.set(norm(strip(s.check.q)), s.check);
}

// ---- Server und Browser
const server = await preview({ preview: { port: 4317, strictPort: true }, logLevel: 'error' });
const BASE = 'http://localhost:4317/';
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-component-update', '--no-first-run', '--disable-background-networking'],
});
const errors = [];
const foreign = [];

async function newPage({ state, translator, width = 1280, height = 900 } = {}) {
  const p = await browser.newPage();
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
const go = async (p, route) => {
  await p.goto(BASE + '#' + route, { waitUntil: 'networkidle0' });
  await sleep(80);
};
async function clickText(p, text, root = 'body') {
  const handles = await p.$$(`${root} button, ${root} a`);
  for (const h of handles) {
    const t = await h.evaluate((e) => e.textContent.replace(/\s+/g, ' ').trim());
    const visible = await h.evaluate((e) => !!e.offsetParent && !e.disabled);
    if (visible && (t === text || t.startsWith(text))) {
      await h.click();
      await sleep(60);
      return true;
    }
  }
  throw new Error(`Knopf nicht gefunden: ${text} in ${root}`);
}
const text = (p, sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim()).catch(() => '');

/** Beantwortet die Aufgabe in root richtig (oder absichtlich falsch) und gibt die Rückmeldung zurück */
async function answer(p, root, { wrong = false } = {}) {
  const qt = await text(p, `${root} .qt`);
  const q = QUESTIONS.get(norm(qt));
  if (!q) throw new Error('Unbekannte Aufgabe: ' + qt);
  if (q.type === 'mc' || q.type === 'multi') {
    let want = q.type === 'mc' ? [q.answer] : q.answer;
    if (wrong)
      want =
        q.type === 'mc' ? [(q.answer + 1) % q.options.length] : [q.options.findIndex((_, i) => !q.answer.includes(i))];
    const labels = want.map((i) => norm(strip(q.options[i])));
    const opts = await p.$$(`${root} .opt`);
    for (const o of opts) if (labels.includes(norm(await o.evaluate((e) => e.textContent)))) await o.click();
  } else if (q.type === 'num') {
    await p.type(`${root} input.num`, wrong ? '999999' : String(q.answer).replace('.', ','));
  } else if (q.type === 'match') {
    const sels = await p.$$(`${root} select`);
    for (let i = 0; i < sels.length; i++) await sels[i].select(String(wrong ? (i + 1) % sels.length : i));
  } else if (q.type === 'order') {
    for (let pos = 0; pos < q.items.length && !wrong; pos++) {
      for (let guard = 0; guard < 20; guard++) {
        const order = await p.$$eval(`${root} .order li`, (x) => x.map((li) => Number(li.dataset.k)));
        const at = order.indexOf(pos);
        if (at === pos) break;
        const lis = await p.$$(`${root} .order li`);
        await (await lis[at].$('button[aria-label="nach oben"]')).click();
      }
    }
  }
  const btns = await p.$$(`${root} .q .row .btn`);
  await btns[0].click();
  await sleep(60);
  return text(p, `${root} .res`);
}

// ======================================================================= 1. Erster Start
log('\n1. Erster Start: Sprache, Prüfungsdatum, Lernplan');
{
  const p = await newPage();
  await go(p, '/');
  check(!!(await p.$('dialog[open]')), 'Sprachfenster erscheint beim ersten Öffnen');
  const box = await p.$eval('dialog[open]', (e) => e.getBoundingClientRect().toJSON());
  check(Math.abs(box.x + box.width / 2 - 640) < 2 && box.y > 100, 'Fenster steht mittig auf dem Bildschirm');
  check((await p.$$eval('dialog[open] option', (o) => o.length)) >= 40, 'mindestens 40 Sprachen auswählbar');
  await p.select('dialog[open] select', 'de');
  await clickText(p, 'Weiter · Continue');
  await sleep(150);
  check(
    (await text(p, 'dialog[open] h2')) === 'Willkommen! Wann ist deine AP1?',
    'danach fragt die App nach dem Prüfungsdatum',
  );
  await p.keyboard.press('Escape');
  await p.keyboard.press('Escape');
  await sleep(100);
  check(!!(await p.$('dialog[open]')), 'Pflichtfenster lässt sich nicht mit Escape schließen');
  await clickText(p, 'Speichern und loslegen');
  check((await text(p, 'dialog[open] .err')).includes('Prüfungsdatum'), 'ohne Datum: verständliche Fehlermeldung');
  await p.$eval('dialog[open] [name=date]', (e) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    set.call(e, '2027-02-24');
    e.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await sleep(100);
  const sum = await text(p, 'dialog[open] .psum');
  check(
    /Std\./.test(sum) && /Min\./.test(sum) && /fertig/.test(sum),
    'Live-Berechnung zeigt Stunden, Minuten pro Tag und Fertig-Datum',
  );
  await clickText(p, 'Speichern und loslegen');
  await sleep(150);
  check(!(await p.$('dialog[open]')), 'Fenster schließt nach dem Speichern');
  const hero = await text(p, '.count');
  check(
    /Tage bis zu deiner AP1/.test(hero) && /Mittwoch, 24\.02\.2027/.test(hero),
    'Countdown und Datum auf der Startseite',
  );
  const s1 = await text(p, '.cd');
  await sleep(1100);
  check(s1 !== (await text(p, '.cd')), 'Countdown läuft sekündlich');
  check(/Diese Woche/.test(hero), 'Wochenplan „Diese Woche“ sichtbar');
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(saved.exam.date === '2027-02-24' && saved.lang === 'de', 'Einstellungen im Browser gespeichert');
  check(
    Object.keys(saved).every((k) =>
      [
        'v',
        'xp',
        'xpDay',
        'days',
        'lessons',
        'answers',
        'srs',
        'later',
        'exams',
        'badges',
        'exam',
        'lang',
        'stats',
      ].includes(k),
    ),
    'nur Lernstand gespeichert, keine persönlichen Daten',
  );
  await p.reload({ waitUntil: 'networkidle0' });
  check(!(await p.$('dialog[open]')), 'nach Neuladen keine Fragen mehr');
  await p.close();
}

// ======================================================================= 2. Alle Lektionen
const START = { v: 1, exam: { date: '2027-02-24', start: '2026-12-21', days: 5, mins: 0 }, lang: 'de' };
const p = await newPage({ state: START });
log('\n2. Alle Lektionen mit allen Kontrollfragen');
let lessonCount = 0;
for (const f of FKS) {
  for (const l of f.data.lessons) {
    await go(p, `/lernen/${f.id}/${l.id}`);
    for (let i = 0; i < l.sections.length; i++) {
      await p.waitForSelector(`#sec${i}`, { timeout: 5000 }).catch(() => {
        throw new Error(`${f.id} ${l.id}: Abschnitt ${i + 1} erscheint nicht`);
      });
      if (l.sections[i].check) {
        const fb = await answer(p, `#sec${i} .check`);
        if (!fb.startsWith('Richtig')) fails.push(`${f.id} ${l.id} Abschnitt ${i + 1}: ${fb.slice(0, 80)}`);
        if (i + 1 < l.sections.length) await clickText(p, 'Weiter zum nächsten Abschnitt', `#sec${i}`);
      }
    }
    const fin = await text(p, '.finish');
    if (l.sum && !fin.includes('Das Wichtigste in Kürze')) fails.push(`${f.id} ${l.id}: Zusammenfassung fehlt`);
    if (l.feyn) {
      await clickText(p, 'Musterlösung zeigen', '.finish');
      if (!(await text(p, '.model')).includes('Musterlösung')) fails.push(`${f.id} ${l.id}: Musterlösung fehlt`);
    }
    await clickText(p, 'Lektion abschließen');
    await sleep(80);
    if (!(await text(p, '.finish')).includes('Lektion erledigt')) fails.push(`${f.id} ${l.id}: nicht abgeschlossen`);
    lessonCount++;
  }
}
check(fails.length === 0, `${lessonCount} Lektionen durchgearbeitet, alle Kontrollfragen richtig bewertet`);
{
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  const done = Object.values(s.lessons).filter((x) => x.done).length;
  check(done === lessonCount, `alle ${done} Lektionen als erledigt gespeichert`);
  check(Object.keys(s.srs).length > 50, `${Object.keys(s.srs).length} Karteikarten in der Wiederholung`);
  check(s.badges.first && s.badges.fk01 && s.badges.fk03, 'Erfolge für erste Lektion, FK01 und FK03 freigeschaltet');
  const taskMax = FKS.flatMap((f) => f.data.questions).reduce((sum, q) => sum + q.lv, 0);
  const [earned, max] = (await text(p, '.score-badge .sb-num'))
    .replace(/\./g, '')
    .split('/')
    .map((x) => Number(x.trim()));
  check(
    earned === lessonCount * 5 && max === lessonCount * 5 + taskMax,
    `Gesamtpunkte nach allen Lektionen ${earned} / ${max} (je Lektion 5, Aufgaben bis ${taskMax})`,
  );
}

// Gesperrte Abschnitte: frische Lektion ohne Fortschritt
log('\n3. Lektion: Sperre, falsche Antwort, Widgets');
{
  const q = await newPage({ state: START });
  await go(q, '/lernen/fk03/' + FKS.find((f) => f.id === 'fk03').data.lessons[0].id);
  check((await q.$$('.lsec')).length === 1, 'neue Lektion zeigt nur den ersten Abschnitt');
  check((await q.$$('.toc a.lock')).length > 0, 'weitere Abschnitte im Inhaltsverzeichnis gesperrt');
  await clickText(q, 'Prüfen', '#sec0');
  check((await text(q, '#sec0 .warn')).includes('Bitte zuerst'), 'ohne Antwort: Hinweis statt Bewertung');
  const first = await answer(q, '#sec0 .check', { wrong: true });
  check(
    first.startsWith('Noch nicht richtig') && !first.includes('Richtige Antwort'),
    'erste falsche Antwort: Hinweis zum Nachlesen, Lösung noch verborgen',
  );
  check(!(await q.$('#sec0 .check > .row .btn')), 'nach erstem Fehlversuch noch kein Weiter');
  await clickText(q, 'Nochmal versuchen', '#sec0');
  const fb = await answer(q, '#sec0 .check', { wrong: true });
  check(
    fb.startsWith('Nicht ganz') && fb.includes('Richtige Antwort'),
    'zweite falsche Antwort: Lösung und Erklärung werden gezeigt',
  );
  // KI fragen: fertige Frage, Links zu den Diensten, Kopieren
  await q.click('#sec0 > .ask-btn');
  await q.waitForSelector('dialog[open] .ask-services');
  const topic = await text(q, '#sec0 h2');
  const hrefs = () => q.$$eval('.ask-services a', (x) => x.map((a) => a.href));
  const asked = (await hrefs()).slice(0, 2).map((h) => new URL(h).searchParams.get('q') ?? '');
  check(
    asked.every((t) => t.includes(topic.replace(/^1\. /, ''))) &&
      (await hrefs())[2] === 'https://gemini.google.com/app',
    'KI fragen: ChatGPT und Claude bekommen das Thema im Link, Gemini öffnet leer',
  );
  check(
    await q.$$eval('.ask-services a', (x) => x.every((a) => a.target === '_blank' && a.rel.includes('noopener'))),
    'KI-Dienste öffnen sich getrennt in einem neuen Tab',
  );
  await q.type('dialog[open] textarea', 'Was heißt das & warum?');
  check(
    new URL((await hrefs())[0]).searchParams.get('q').includes('Meine Frage: Was heißt das & warum?'),
    'eigene Frage wird übernommen',
  );
  await q.evaluate(() => {
    document.addEventListener('copy', () => (window.__copied = document.activeElement.value));
    document.querySelector('.ask-services').addEventListener('click', (e) => e.preventDefault());
  });
  await (await q.$$('.ask-services a'))[2].click();
  await sleep(100);
  check(
    (await q.evaluate(() => window.__copied ?? '')).includes('Meine Frage: Was heißt das & warum?') &&
      (await text(q, '.ask-status')).startsWith('Frage kopiert'),
    'Frage wird beim Öffnen kopiert, mit Rückmeldung',
  );
  await clickText(q, 'Schließen', 'dialog[open]');
  check(
    !(await q.$('dialog[open]')) && !!(await q.$('#sec0 .check .ask-btn')),
    'nach der Lösung gibt es „KI fragen“ auch zur Aufgabe',
  );
  await q.close();
}
{
  // Widgets in erledigten Lektionen prüfen (alle Abschnitte sichtbar)
  const widgets = {
    osi: '.osi',
    transfer: '.calc',
    power: '.calc',
    breakeven: '.be-chart',
    gantt: '.gantt',
    netzplan: '.np',
  };
  for (const f of FKS)
    for (const l of f.data.lessons) {
      const names = l.sections.flatMap((s) => [...s.body.matchAll(/data-w="(\w+)"/g)].map((m) => m[1]));
      if (!names.length) continue;
      await go(p, `/lernen/${f.id}/${l.id}`);
      for (const n of names) check(!!(await p.$(`.widget ${widgets[n]}`)), `Widget ${n} in ${f.id} ${l.id}`);
      if (names.includes('osi')) {
        await clickText(p, 'Daten senden');
        await sleep(200);
        check((await text(p, '.osi-info')).includes('Schicht'), 'OSI: Kapselung startet');
      }
      if (names.includes('transfer')) {
        const t = await text(p, '.widget .steps');
        check(
          t.includes('16.000.000.000 Bit') && t.includes('160 s'),
          'Rechner Übertragungszeit: 2 GB bei 100 Mbit/s = 160 s',
        );
      }
      if (names.includes('power')) {
        const all = await p.$$eval('.widget .steps', (x) => x.map((e) => e.textContent));
        check(
          all.some((t) => t.includes('211,2 kWh') && t.includes('63,36 €')),
          'Rechner Stromkosten: 120 W, 8 h, 220 Tage = 63,36 €',
        );
      }
      if (names.includes('breakeven')) {
        const all = await p.$$eval('.widget .steps', (x) => x.map((e) => e.textContent));
        check(
          all.some((t) => t.includes('12.000 Stück')),
          'Rechner kritische Menge = 12.000 Stück',
        );
      }
      if (names.includes('netzplan')) {
        for (let k = 0; k < 4; k++) await clickText(p, 'Nächster Schritt');
        check(
          (await p.$$('.nk.crit')).length === 4 && (await text(p, '.np-t')).includes('13 Tage'),
          'Netzplan: kritischer Weg A-B-E-G, 13 Tage',
        );
      }
    }
}

// ======================================================================= 4. Üben
log('\n4. Alle Übungsarten');
/** XP von heute aus dem Punktestand in der Seitenleiste */
const badgeXp = async (pg) =>
  Number((await text(pg, '.score-badge .sb-goal .sb-row span:last-child')).split('/')[0].trim());
/** Gesamtpunkte [erreicht, Maximum] aus der Seitenleiste */
const badgeTotal = async (pg) =>
  (await text(pg, '.score-badge .sb-num'))
    .replace(/\./g, '')
    .split('/')
    .map((x) => Number(x.trim()));
for (const r of ['/', '/lernen', '/lernen/fk01/l1', '/ueben', '/pruefung', '/plan', '/profil']) {
  await go(p, r);
  const visible = await p.$eval('.score-badge', (e) => !!e.offsetParent).catch(() => false);
  const [earned, max] = await badgeTotal(p);
  check(visible && max > 0 && earned >= 0 && earned <= max, `Punktestand in der Seitenleiste sichtbar: ${r}`);
}
async function runPractice(tile, { wrongEvery = 0 } = {}) {
  await go(p, '/ueben');
  await clickText(p, tile);
  let n = 0;
  let wrongCount = 0;
  let points = 0;
  let max = null;
  const panelPoints = async () => (await text(p, '.score-panel .sp-num')).replace(/\s+/g, '');
  const xpBefore = await badgeXp(p);
  const totalBefore = (await badgeTotal(p))[0];
  for (let k = 0; k < 60; k++) {
    if (await p.$('.score')) break;
    max ??= (await panelPoints()).split('/')[1];
    if (await p.$('.card')) {
      await clickText(p, 'Antwort zeigen', '.stage');
      await clickText(p, 'Gut', '.stage');
      n++;
      points += 1;
      if (!(await p.$('.score')) && (await panelPoints()) !== `${points}/${max}`)
        fails.push(`${tile}: Punktestand nach Karte ${n} falsch (${await panelPoints()}, erwartet ${points}/${max})`);
      continue;
    }
    const wrong = wrongEvery && n % wrongEvery === 0;
    const q = QUESTIONS.get(norm(await text(p, '.stage .qt')));
    const fb = await answer(p, '.stage', { wrong });
    if (wrong) wrongCount++;
    else if (!fb.startsWith('Richtig')) fails.push(`${tile}: ${fb.slice(0, 80)}`);
    if (!wrong) points += q.lv;
    n++;
    if ((await panelPoints()) !== `${points}/${max}`)
      fails.push(`${tile}: Punktestand nach Aufgabe ${n} falsch (${await panelPoints()}, erwartet ${points}/${max})`);
    const nextBtn = (await p.$$('.stage > .row .btn')).at(-1);
    await nextBtn.click();
    await sleep(50);
  }
  const score = await text(p, '.score');
  if (!score.includes(`${points} von ${max} Punkten`))
    fails.push(`${tile}: Punkte in der Auswertung falsch (${score})`);
  const gained = Number(score.match(/\+(\d+) XP/)?.[1] ?? NaN);
  if ((await badgeXp(p)) !== xpBefore + gained)
    fails.push(
      `${tile}: Punkte in der Seitenleiste nicht um ${gained} XP gestiegen (${xpBefore} → ${await badgeXp(p)})`,
    );
  const totalAfter = (await badgeTotal(p))[0];
  if (totalAfter < totalBefore) fails.push(`${tile}: Gesamtpunkte sind gesunken`);
  if (tile === 'Aufgabenmix' && !wrongEvery && totalAfter <= totalBefore)
    fails.push(`${tile}: Gesamtpunkte sind nach richtig gelösten Aufgaben nicht gestiegen`);
  log(`  ${tile}: ${n} Aufgaben/Karten, Ergebnis ${score}`);
  return { n, score, wrongCount };
}
for (const t of ['Aufgabenmix', 'Rechentrainer', 'Karteikarten', 'Fällige Wiederholungen']) {
  const r = await runPractice(t);
  check(r.n > 0 && /\+\d+ XP/.test(r.score), `${t} läuft bis zur Auswertung`);
}
{
  const r = await runPractice('Aufgabenmix', { wrongEvery: 2 });
  check(r.wrongCount > 0, 'falsche Antworten im Aufgabenmix werden gezählt');
  await go(p, '/ueben');
  const weak = await p.$$eval('.tile', (x) => x.find((t) => t.textContent.includes('Schwächen'))?.disabled);
  check(weak === false, '„Schwächen trainieren“ wird nach Fehlern freigeschaltet');
  const w = await runPractice('Schwächen trainieren');
  check(w.n > 0, 'Schwächen trainieren läuft');
}

// ======================================================================= 5. Prüfungen
log('\n5. Mini-Prüfungen');
for (const f of FKS) {
  await go(p, '/pruefung');
  await clickText(p, `Mini-Prüfung ${f.nr}`);
  await p.waitForSelector('.clock');
  check(/^(30:00|29:5\d)$/.test(await text(p, '.clock')), `Prüfung ${f.nr}: Timer startet bei 30 Minuten`);
  const n = (await p.$$('.jump button')).length;
  const nums = [];
  let maxPts = 0;
  let lost = 0;
  const panel = await text(p, '.score-panel');
  check(
    panel.includes('–') && panel.includes('nach der Abgabe'),
    'Prüfung: Punkte erst nach der Abgabe, Höchstpunktzahl sichtbar',
  );
  for (let k = 0; k < n; k++) {
    await (await p.$$('.jump button'))[k].click();
    await sleep(40);
    const qt = await text(p, '.stage .qt');
    const q = QUESTIONS.get(norm(qt));
    nums.push(q.type);
    maxPts += q.lv;
    if (k === 0) lost = q.lv;
    await answer(p, '.stage', { wrong: k === 0 });
    check(!(await p.$('.stage .res, .ask-btn')), `Aufgabe ${k + 1}: keine Rückmeldung und keine KI in der Prüfung`);
  }
  check(n === 15 && nums.filter((t) => t === 'num').length >= 4, `15 Aufgaben, davon mindestens 4 Rechenaufgaben`);
  check(
    (await text(p, '.score-panel .sp-num')).replace(/\s+/g, '') === '–/' + maxPts,
    'Seitenleiste zeigt die Höchstpunktzahl der Prüfung',
  );
  await clickText(p, 'Abgeben', '.sbar');
  check((await text(p, '.confirm')).includes('Wirklich abgeben'), 'Abgabe muss bestätigt werden');
  await clickText(p, 'Abgeben', '.confirm');
  await p.waitForSelector('.score');
  const score = await text(p, '.score');
  const pct = Math.round(((maxPts - lost) / maxPts) * 100);
  check(
    score.includes(`${maxPts - lost} von ${maxPts} Punkten`) && score.includes(`${pct} %`),
    `Auswertung ${f.nr}: Punkte nach Schwierigkeit, eine Aufgabe falsch = ${pct} % (${score})`,
  );
  check((await p.$$('.review li')).length === 15, 'alle Aufgaben mit Lösung in der Auswertung');
}
await go(p, '/pruefung');
check((await p.$$('table.t tbody tr')).length === FKS.length, 'Ergebnisse in der Tabelle gespeichert');

// ======================================================================= 6. Plan
log('\n6. Lernplan');
await go(p, '/plan');
const setVal = async (sel, v) =>
  p.$eval(
    sel,
    (e, v) => {
      const proto = e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v);
      e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    },
    v,
  );
check(
  (await p.$$('.fkp')).length === 7 && (await p.$$('.weeks li')).length > 5,
  'Zeitplan für 7 Fragenkomplexe und Wochenliste',
);
await setVal('[name=mins]', '15');
await sleep(100);
check(
  (await p.$eval('.psum', (e) => e.className)).match(/warn|bad|ok/) !== null,
  'Zusammenfassung reagiert auf Lernzeit',
);
await setVal('[name=date]', '2020-01-01');
await sleep(100);
check((await text(p, '.err')).includes('Zukunft'), 'Datum in der Vergangenheit wird abgelehnt');
await setVal('[name=date]', '2027-02-24');
await setVal('[name=mins]', '0');
await sleep(800);
check(
  (await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')).exam.mins)) === 0,
  'Änderungen werden automatisch gespeichert',
);

// ======================================================================= 7. Profil, Datenschutz, Zurücksetzen
log('\n7. Profil, Daten, Zurücksetzen');
await go(p, '/profil');
check((await p.$$('.badge.got')).length >= 5, `Erfolge sichtbar (${(await p.$$('.badge.got')).length})`);
await clickText(p, 'Meine Daten anzeigen');
await sleep(150);
const exported = await p.$eval('textarea', (e) => e.value);
check(JSON.parse(exported).v === 1, 'Export zeigt gültige Daten');
await clickText(p, 'Alles zurücksetzen');
await clickText(p, 'Ja, zurücksetzen');
await sleep(200);
check((await text(p, 'dialog[open] h2')).includes('Willkommen'), 'nach dem Zurücksetzen: Frage nach dem Prüfungsdatum');
const after = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
check(after.xp === 0 && Object.keys(after.lessons).length === 0, 'Fortschritt vollständig gelöscht');
await p.close();

// ======================================================================= 7b. Rechnen
log('\n7b. Rechnen: alle Rechenarten mit Anleitung und Übung');
{
  const p = await newPage({ state: { v: 1, exam: { date: '2027-02-24' }, lang: 'de' } });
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

// ======================================================================= 7c. Merkliste
log('\n7c. Merkliste: vormerken, überspringen, wiederfinden, entfernen');
{
  const [l1, l2] = FKS[0].data.lessons;
  const p = await newPage({ state: { ...START, lessons: { [`fk01:${l1.id}`]: { sec: 9, done: '2026-12-21' } } } });
  const later = () => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('ap1-state-v1')).later));
  await go(p, '/merkliste');
  check((await text(p, '.later-empty')).includes('Noch nichts vorgemerkt'), 'leere Merkliste erklärt sich selbst');
  await go(p, `/lernen/fk01/${l2.id}`);
  await clickText(p, 'Für später merken');
  check((await later()).join() === `l:fk01:${l2.id}`, 'Lektion vorgemerkt und gespeichert');
  await go(p, '/');
  check(!(await text(p, '.task.main')).includes(l2.title), '„Weiterlernen“ schlägt eine andere Lektion vor');
  check((await text(p, '.todo')).includes('1 vorgemerkt'), 'Startseite erinnert an die Merkliste');
  await go(p, '/rechnen/raid');
  await clickText(p, 'Für später merken');
  await go(p, '/ueben');
  await clickText(p, 'Aufgabenmix');
  const count = async () => Number((await text(p, '.sbar > span')).split(' von ')[1]);
  const before = await count();
  await clickText(p, 'Für später merken', '.stage');
  const skipped = await text(p, '.stage .qt');
  await clickText(p, 'Überspringen', '.stage');
  check(
    (await count()) === before - 1 && (await text(p, '.stage .qt')) !== skipped,
    'vorgemerkte Aufgabe lässt sich ohne Antwort überspringen',
  );
  await go(p, '/merkliste');
  check((await p.$$('.later-list li')).length === 3, 'Merkliste zeigt Lektion, Rechenart und Aufgabe');
  await clickText(p, 'Jetzt üben');
  check((await text(p, '.stage .qt')) === skipped, 'vorgemerkte Aufgabe wird geübt');
  await answer(p, '.stage');
  check(!(await text(p, '.stage-head')).includes('Überspringen'), 'nach der Antwort kein Überspringen mehr');
  await clickText(p, 'Vorgemerkt', '.stage');
  check((await later()).length === 2, 'verstandene Aufgabe direkt in der Übung heruntergenommen');
  await go(p, '/merkliste');
  await clickText(p, 'Verstanden');
  await clickText(p, 'Verstanden');
  check((await later()).length === 0, 'mit „Verstanden“ verschwinden die Einträge');
  // letzte Aufgabe überspringen: Auswertung statt leerer Seite
  await go(p, '/ueben');
  await clickText(p, 'Aufgabenmix');
  for (let k = 0; k < before; k++) {
    await clickText(p, 'Für später merken', '.stage');
    await clickText(p, 'Überspringen', '.stage');
  }
  check((await text(p, '.score .big')) === '0 / 0', 'alles übersprungen: Übung endet ohne Fehler');
  await p.close();
}

// ======================================================================= 8. Übersetzung
log('\n8. Sprachauswahl und Übersetzung (simulierte Browser-Übersetzung)');
{
  const t = await newPage({ state: { ...START, lang: '' }, translator: true });
  await go(t, '/');
  await t.select('dialog[open] select', 'en');
  await clickText(t, 'Weiter · Continue');
  await sleep(600);
  check((await text(t, '.nav a:nth-child(2) span')).startsWith('EN⟨'), 'Navigation wird übersetzt');
  check(!(await text(t, '.big')).includes('EN⟨'), 'Zahlen im Countdown bleiben unverändert');
  await go(t, '/lernen/fk01/l1');
  await sleep(800);
  const lead = await text(t, '#sec0 .body p');
  check(lead.includes('EN⟨'), 'Lerninhalt wird übersetzt');
  const chip = await t.$('.de-terms');
  check(!!chip, 'Fachbegriffe bleiben zusätzlich auf Deutsch sichtbar');
  const fb = await answer(t, '#sec0 .check');
  check(norm(fb).startsWith('RICHTIG.'), `Antworten werden auch übersetzt richtig bewertet (${fb.slice(0, 40)})`);
  await t.select('.sidelang select', 'de');
  await sleep(400);
  check(
    !(await text(t, '#sec0 .body')).includes('EN⟨') && !(await text(t, '.nav')).includes('EN⟨'),
    'zurück auf Deutsch: Originaltext wiederhergestellt',
  );
  check((await t.evaluate(() => document.documentElement.lang)) === 'de', 'Sprachattribut der Seite stimmt');
  await t.close();
}
{
  const t = await newPage({ state: { ...START, lang: 'ml' } });
  await go(t, '/profil');
  await sleep(300);
  check(
    (await text(t, '.langmsg')).includes('Übersetzung deines Browsers'),
    'ohne Übersetzungsfunktion: Anleitung für Browser-Übersetzung',
  );
  await t.close();
}

// ======================================================================= 9. Handy, dunkel, Barrierefreiheit
log('\n9. Handy-Ansicht, dunkles Design, Barrierefreiheit');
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
    '/pruefung',
    '/plan',
    '/profil',
    '/datenschutz',
    '/rechnen',
    '/rechnen/netzplan',
    '/empfangen',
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
  await m.screenshot({ path: 'e2e/out-mobile-exam.png' });
  await go(m, '/');
  const navOk = await m.evaluate(() => {
    const spans = [...document.querySelectorAll('.nav a span')].map((e) => e.getBoundingClientRect());
    const fits = [...document.querySelectorAll('.nav a span')].every((e) => e.scrollWidth <= e.clientWidth + 1);
    const apart = spans.every((r, i) => i === 0 || r.left >= spans[i - 1].right - 0.5);
    const legal = document.querySelector('.side .legal-link');
    return fits && apart && spans.length === 7 && (!legal || !legal.offsetParent);
  });
  check(navOk, 'Handy: alle 7 Menüpunkte lesbar, nichts überlappt');
  await m.screenshot({ path: 'e2e/out-mobile.png' });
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
  // Fenster „KI fragen“ auf Handy und Laptop
  await go(m, '/rechnen/netzplan');
  await m.bringToFront();
  await m.click('.ask-btn');
  await m.waitForSelector('dialog[open] .ask');
  check(
    await m.$eval('dialog[open]', (e) => e.scrollWidth <= e.clientWidth && e.getBoundingClientRect().right <= 390),
    'Handy: Fenster „KI fragen“ passt auf den Bildschirm',
  );
  await go(d, '/rechnen/netzplan');
  await d.addScriptTag({ content: AXE });
  await d.bringToFront();
  await d.click('.ask-btn');
  await d.waitForSelector('dialog[open] .ask');
  await d.click('.ask summary');
  const ask = await d.evaluate(async () => {
    const r = await window.axe.run('dialog[open]', { runOnly: ['wcag2a', 'wcag2aa'] });
    return r.violations.map((v) => v.id);
  });
  check(ask.length === 0, `Barrierefreiheit WCAG AA Fenster „KI fragen“ ${ask.join(', ')}`);
  await go(d, '/');
  await d.screenshot({ path: 'e2e/out-desktop.png' });
  await m.close();
  await d.close();
}

// ======================================================================= 10. Sicherheit
log('\n10. Sicherheit');
{
  const s = await newPage({ state: START });
  await go(s, '/');
  const csp = await s.$eval('meta[http-equiv="Content-Security-Policy"]', (e) => e.content).catch(() => '');
  check(csp.includes("script-src 'self'") && csp.includes("object-src 'none'"), 'Content-Security-Policy aktiv');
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
// ======================================================================= 11. Speichern im Claude-Konto
log('\n11. Speichern im privaten Bereich bei Claude (simuliert)');
{
  const c = await browser.newPage();
  await c.setViewport({ width: 1280, height: 900 });
  await c.evaluateOnNewDocument(() => {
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
    localStorage.setItem('ap1-state-v1', JSON.stringify({ v: 1, xp: 77, exam: { date: '2027-02-24' }, lang: 'de' }));
  });
  await go(c, '/');
  await sleep(1200);
  check((await text(c, '.savestate')) === 'privat gespeichert', 'Anzeige „privat gespeichert“');
  const cloud = await c.evaluate(() => window.__cloud);
  check(cloud.path === 'data/users/user-123/state', 'Speicherort ist der private Bereich des eigenen Kontos');
  check(cloud.doc?.s?.xp === 77, 'vorhandener lokaler Fortschritt wird übernommen');
  await c.close();
}

// ======================================================================= 12. Anderes Gerät
log('\n12. Auf anderem Gerät weiterlernen (QR-Code und Datei)');
const LAPTOP = {
  v: 1,
  xp: 120,
  xpDay: { '2027-01-04': 120 },
  days: ['2027-01-04'],
  lessons: { 'fk01:l1': { sec: 4, done: '2027-01-04' }, 'fk01:l2': { sec: 2 } },
  answers: { 'q:fk01:q1': { h: [0, 1], t: '2027-01-04' } },
  srs: { 'q:fk01:q1': { s: 4, d: 5, reps: 2, lapses: 1, last: '2027-01-04', due: '2027-01-08' } },
  later: { 'l:fk01:l2': '2027-01-04' },
  exams: [],
  badges: {},
  exam: { date: '2027-02-24' },
  lang: 'de',
  stats: { calcOk: 0, reviews: 2, correct: 1, wrong: 1 },
};
// viele Einträge, damit die Übertragung mehrere QR-Codes braucht
for (let i = 2; i <= 160; i++) {
  const day = `2027-01-${String((i % 9) + 1).padStart(2, '0')}`;
  LAPTOP.answers[`q:fk0${(i % 3) + 1}:q${i}`] = { h: [i % 2, 1, (i >> 1) % 2], t: day };
  LAPTOP.srs[`q:fk0${(i % 3) + 1}:q${i}`] = {
    s: Math.round(((i * 37) % 997) * 1.37) / 100,
    d: Math.round(((i * 53) % 900) + 100) / 100,
    reps: (i % 7) + 1,
    lapses: i % 3,
    last: day,
    due: `2027-02-${String((i % 27) + 1).padStart(2, '0')}`,
  };
}
const PHONE = {
  v: 1,
  xp: 30,
  xpDay: { '2027-01-05': 30 },
  days: ['2027-01-05'],
  lessons: { 'fk02:l1': { sec: 3 } },
  exam: { date: '2027-02-24' },
  lang: 'de',
};
const qrFrames = [];
{
  // Senden: jeden QR-Code vom Bildschirm einlesen, wie eine Kamera es tut
  const p = await newPage({ state: LAPTOP });
  await p.setBypassCSP(true);
  await go(p, '/profil');
  await p.addScriptTag({ content: readFileSync(require.resolve('jsqr/dist/jsQR.js'), 'utf8') });
  await clickText(p, 'Senden');
  await p.waitForSelector('svg.qr');
  let total = 0;
  for (let t = 0; t < 200 && (!total || qrFrames.filter(Boolean).length < total); t++) {
    const read = await p.evaluate(async () => {
      const svg = document.querySelector('svg.qr');
      const img = new Image();
      img.src = 'data:image/svg+xml;base64,' + btoa(new XMLSerializer().serializeToString(svg));
      await img.decode();
      const c = document.createElement('canvas');
      c.width = c.height = 600;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, 600, 600);
      const code = window.jsQR(ctx.getImageData(0, 0, 600, 600).data, 600, 600);
      return code?.data ?? null;
    });
    const m = read && /#\/s\/FB2\.\w+\.(\d+)\.(\d+)\./.exec(read);
    if (m) {
      total = Number(m[2]);
      qrFrames[Number(m[1]) - 1] = read;
    }
    await sleep(120);
  }
  check(total > 2 && qrFrames.filter(Boolean).length === total, `alle QR-Codes lesbar (${total} Teile)`);
  check(
    qrFrames.every((f) => f.startsWith(BASE + '#/s/FB2.') && !new URL(f).search),
    'jeder QR-Code ist ein Link auf FachByte, Daten nur nach dem #',
  );
  const payload = qrFrames.map((f) => f.slice(f.indexOf('#/s/') + 4).split('.')[4]).join('');
  const bytes = Buffer.from(payload.slice(1).replace(/-/g, '+').replace(/_/g, '/'), 'base64');
  const decoded = JSON.parse(inflateRawSync(bytes).toString('utf8'));
  const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  const same = JSON.stringify(decoded) === JSON.stringify(stored);
  check(same, 'QR-Codes enthalten genau den gespeicherten Lernstand');
  await p.close();
}
{
  // Ohne Kamera: verständlicher Hinweis statt Fehler
  const p = await newPage({ state: PHONE });
  await go(p, '/profil');
  await clickText(p, 'Empfangen');
  await sleep(800);
  check((await text(p, '.scan .warn')).includes('Datei'), 'ohne Kamera: Hinweis auf die Datei-Übertragung');
  // Datei laden
  const file = join(tmpdir(), 'fachbyte-lernstand-test.json');
  writeFileSync(file, JSON.stringify({ app: 'FachByte', v: 1, s: LAPTOP }));
  const input = await p.$('input[type=file]');
  await input.uploadFile(file);
  await sleep(400);
  const merged = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(
    merged.lessons['fk01:l1']?.done && merged.lessons['fk02:l1']?.sec === 3 && merged.xp === 150,
    'Datei laden: beide Stände zusammengeführt, nichts verloren',
  );
  writeFileSync(file, '{kaputt');
  await input.uploadFile(file);
  await sleep(300);
  check((await text(p, '.toast')).includes('nicht gelesen'), 'kaputte Datei: Hinweis, Stand bleibt erhalten');
  await p.close();
}
{
  // Empfangen mit echter (simulierter) Kamera: Video zeigt nacheinander die QR-Codes vom Laptop
  const W = 640;
  const H = 480;
  const y4m = [Buffer.from(`YUV4MPEG2 W${W} H${H} F10:1 Ip A1:1 C420jpeg\n`)];
  for (const f of qrFrames) {
    const qr = qrEncode(f, { ecc: 'L', border: 2 });
    const scale = Math.floor(440 / qr.size);
    const off = [(W - qr.size * scale) >> 1, (H - qr.size * scale) >> 1];
    const Y = Buffer.alloc(W * H, 235);
    for (let y = 0; y < qr.size * scale; y++)
      for (let x = 0; x < qr.size * scale; x++)
        if (qr.data[(y / scale) | 0][(x / scale) | 0]) Y[(off[1] + y) * W + off[0] + x] = 16;
    const UV = Buffer.alloc((W * H) / 2, 128);
    for (let r = 0; r < 4; r++) y4m.push(Buffer.from('FRAME\n'), Y, UV);
  }
  const video = join(tmpdir(), 'fachbyte-qr.y4m');
  writeFileSync(video, Buffer.concat(y4m));
  const cam = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: [
      '--no-sandbox',
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream',
      `--use-file-for-fake-video-capture=${video}`,
    ],
  });
  const p = await cam.newPage();
  p.on('pageerror', (e) => errors.push('Seitenfehler: ' + e.message));
  await p.evaluateOnNewDocument((s) => localStorage.setItem('ap1-state-v1', JSON.stringify(s)), PHONE);
  await go(p, '/profil');
  await clickText(p, 'Empfangen');
  let ok = false;
  for (let t = 0; t < 60 && !ok; t++) {
    await sleep(500);
    ok = (await p.$eval('.toast', (e) => e.textContent).catch(() => '')).includes('Lernstand übernommen');
  }
  check(ok, 'Empfangen mit Kamera: alle Teile gelesen und übernommen');
  const merged = await p.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(
    merged.lessons['fk01:l1']?.done && merged.lessons['fk02:l1']?.sec === 3 && merged.answers['q:fk01:q1'],
    'Kamera-Übertragung: Laptop- und Handy-Stand zusammengeführt',
  );
  check(!(await p.$('.scan video')), 'Kamera wird danach geschlossen');
  // Link aus dem ersten QR-Code öffnen (wie die Handy-Kamera es tut): Rest wird direkt weitergescannt
  const q = await cam.newPage();
  q.on('pageerror', (e) => errors.push('Seitenfehler: ' + e.message));
  await q.evaluateOnNewDocument((s) => localStorage.setItem('ap1-state-v1', JSON.stringify(s)), PHONE);
  await q.goto(qrFrames[0], { waitUntil: 'networkidle0' });
  await sleep(300);
  check(
    (await q.evaluate(() => location.hash)) === '#/empfangen',
    'QR-Link: Daten sofort aus Adresszeile und Verlauf entfernt',
  );
  check(!(await q.$('dialog[open]')), 'QR-Link: keine Startfragen vor der Übertragung');
  let asked = false;
  for (let t = 0; t < 60 && !asked; t++) {
    await sleep(500);
    asked = (await q.$eval('h1', (e) => e.textContent).catch(() => '')).includes('übernehmen?');
  }
  check(asked, 'QR-Link: Kamera liest die restlichen Teile, dann Rückfrage');
  const before = await q.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(!before.lessons['fk01:l1'], 'QR-Link: nichts übernommen ohne Bestätigung');
  await clickText(q, 'Übernehmen');
  await sleep(400);
  const after = await q.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(
    after.lessons['fk01:l1']?.done && after.lessons['fk02:l1']?.sec === 3,
    'QR-Link: nach „Übernehmen“ beide Stände zusammengeführt',
  );
  await cam.close();
}

{
  // Kleiner Lernstand: ein einziger QR-Code, Link öffnen genügt
  const p = await newPage({ state: PHONE });
  await go(p, '/profil');
  await clickText(p, 'Senden');
  await p.waitForSelector('svg.qr');
  await sleep(200);
  check((await text(p, '.qrbox')).includes('Ein Teil'), 'kleiner Lernstand: ein einziger QR-Code');
  await p.close();
  // Link wie die App bauen: komprimierter Lernstand nach dem #
  const stateLink = `${BASE}#/s/FB2.test.1.1.z${deflateRawSync(Buffer.from(JSON.stringify(PHONE))).toString('base64url')}`;
  const q = await newPage();
  await q.goto(stateLink, { waitUntil: 'networkidle0' });
  await sleep(300);
  check((await text(q, 'h1')).includes('übernehmen?'), 'Ein-Teil-Link: sofort Rückfrage, ohne Kamera');
  await clickText(q, 'Übernehmen');
  await sleep(300);
  const got = await q.evaluate(() => JSON.parse(localStorage.getItem('ap1-state-v1')));
  check(got.lessons['fk02:l1']?.sec === 3 && got.xp === 30, 'Ein-Teil-Link: Lernstand übernommen');
  // kaputter Link: verständliche Meldung
  await q.goto(`${BASE}#/s/FB2.bad1.1.1.zAAAA`, { waitUntil: 'networkidle0' });
  await sleep(300);
  check((await text(q, '.warn')).includes('beschädigt'), 'kaputter QR-Link: Hinweis statt Absturz');
  await q.close();
}
{
  log('\n13. Hell / Dunkel');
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

check(
  foreign.length === 0,
  `keine Anfragen an fremde Server${foreign.length ? ': ' + foreign.slice(0, 3).join(', ') : ''}`,
);
const realErrors = errors.filter(
  (e) =>
    !e.includes('example.com') &&
    !e.includes('Refused to execute inline script') &&
    !e.includes('Content Security Policy'),
);
check(
  realErrors.length === 0,
  `keine JavaScript-Fehler${realErrors.length ? ': ' + realErrors.slice(0, 5).join(' | ') : ''}`,
);

await browser.close();
await server.close();
log(`\n${fails.length ? '✗ ' + fails.length + ' Fehler' : '✓ Alles bestanden'}`);
if (fails.length) {
  log(fails.join('\n'));
  process.exit(1);
}
