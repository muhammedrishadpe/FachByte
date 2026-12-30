// Gemeinsame Hilfen für alle Browser-Tests: Lerninhalte laden, Seiten öffnen, klicken, Aufgaben beantworten
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
/** Prüfwerkzeug für Barrierefreiheit */
export const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
export const PORT = 4317;
export const BASE = `http://localhost:${PORT}/`;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Datum in n Tagen als JJJJ-MM-TT. Mit festen Tagen würde der Test nach der Prüfung nicht mehr funktionieren. */
export const inDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');
};
export const TODAY = inDays(0);
/** Prüfungstermin für alle Tests */
export const EXAM = inDays(56);

/** Lernstand einer Person, die Sprache und Prüfungsdatum schon gewählt hat */
export const START = { v: 1, exam: { date: EXAM, start: inDays(-9), days: 5, mins: 0 }, lang: 'de' };
/** Lernstand mit etwas Fortschritt */
export const PHONE = {
  v: 1,
  xp: 30,
  xpDay: { '2027-01-05': 30 },
  days: ['2027-01-05'],
  lessons: { 'fk02:l1': { sec: 3 } },
  exam: { date: EXAM },
  lang: 'de',
};

// Lerninhalte direkt aus dem Quellcode laden (damit der Test die richtigen Antworten kennt)
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { FRAGENKOMPLEXE } = await vite.ssrLoadModule('/src/content/catalog.ts');
export const FKS = FRAGENKOMPLEXE.map((f) => ({ id: f.id, nr: f.nr, data: f.data }));
await vite.close();
// Vergleich unabhängig von der simulierten Übersetzung (EN⟨GROSSBUCHSTABEN⟩)
export const norm = (s) =>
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
export const QUESTIONS = new Map();
for (const f of FKS) {
  for (const q of f.data.questions) QUESTIONS.set(norm(strip(q.q)), q);
  for (const l of f.data.lessons)
    for (const s of l.sections) if (s.check) QUESTIONS.set(norm(strip(s.check.q)), s.check);
}

export const go = async (p, route) => {
  await p.goto(BASE + '#' + route, { waitUntil: 'networkidle0' });
  await sleep(80);
};
/** Klickt den ersten sichtbaren Knopf oder Link, dessen Text so beginnt */
export async function clickText(p, text, root = 'body') {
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
export const text = (p, sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim()).catch(() => '');

/** Beantwortet die Aufgabe in root richtig (oder absichtlich falsch) und gibt die Rückmeldung zurück */
export async function answer(p, root, { wrong = false } = {}) {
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
