import { FKS, makePlan, addD, diffD, isLearnDay, fkMinutes, FACTOR, fk, ready } from './catalog.js';
import { store, init, save, wipe, onChange, addXP, streak, record, score } from './store.js';
import { review, today, daysBetween, isDue } from './srs.js';
import { mountWidgets } from './widgets.js';
import { CODES, langName, availability, setLang, supported, tr } from './i18n.js';

const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const S = () => store.state;
const de = (n, d = 2) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: d });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtDate = iso => { const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };
const fmtShort = iso => { const [, m, d] = iso.split('-'); return `${d}.${m}.`; };
const DAILY = 60;
const XPQ = { 1: 10, 2: 15, 3: 20 };
const LEVELS = { 1: 'Grundlagen', 2: 'Anwendung', 3: 'Prüfungsniveau' };

let session = null; // laufende Übung oder Prüfung
let timer = null;

// ------------------------------------------------------------ Daten-Helfer
const lkey = (f, l) => f + ':' + l;
const lessonState = (f, l) => S().lessons[lkey(f, l)] || {};
const lessonDone = (f, l) => !!lessonState(f, l).done;
function fkProgress(f) {
  const d = fk(f).data; if (!d) return 0;
  return d.lessons.filter(l => lessonDone(f, l.id)).length / d.lessons.length;
}
function itemsOf(f) {
  const d = fk(f).data;
  const qs = d.questions.map(q => ({ ...q, kind: 'q', key: 'q:' + f + ':' + q.id, fk: f }));
  const cs = d.cards.map(c => ({ ...c, kind: 'c', key: 'c:' + f + ':' + c.id, fk: f }));
  return { qs, cs };
}
function lessonOfItem(f, id) {
  const m = fk(f).data.map; for (const l in m) if (m[l].includes(id)) return l; return null;
}
function learned(item) { const l = lessonOfItem(item.fk, item.id); return l ? lessonDone(item.fk, l) : false; }
function allItems() { return ready().flatMap(f => { const { qs, cs } = itemsOf(f.id); return [...qs, ...cs]; }); }
function dueItems() { const s = S().srs; return allItems().filter(i => s[i.key] && isDue(s[i.key])); }
function tkStats(f, tk) {
  const qs = itemsOf(f).qs.filter(q => q.tk === tk);
  const sc = qs.map(q => score(q.key)).filter(x => x !== null);
  return { n: qs.length, tried: sc.length, v: sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : null };
}
function allTk() {
  return ready().flatMap(f => Object.keys(f.data.tks).map(tk => ({ f: f.id, nr: f.nr, tk: +tk, name: f.data.tks[tk], ...tkStats(f.id, +tk) })));
}
const label = v => v === null ? ['offen', 'n'] : v >= 0.8 ? ['stark', 'g'] : v >= 0.6 ? ['mittel', 'm'] : ['schwach', 'w'];

function nextLesson() {
  for (const f of FKS) {
    if (!f.data) continue;
    const l = f.data.lessons.find(x => !lessonDone(f.id, x.id)); if (l) return { f: f.id, l };
  }
  return null;
}
// ------------------------------------------------------------ Einstellungen und Lernplan (für jede Person eigen)
const ISO = /^\d{4}-\d{2}-\d{2}$/;
function cfg() {
  const e = S().exam || {};
  return { date: ISO.test(e.date || '') ? e.date : null, start: ISO.test(e.start || '') ? e.start : today(), days: [2, 3, 4, 5, 6, 7].includes(+e.days) ? +e.days : 5, mins: +e.mins >= 0 ? +e.mins : 0 };
}
const hasExam = () => !!cfg().date;
function examISO() { return cfg().date || addD(today(), 90); }
function leftMinutes() {
  const o = {};
  for (const f of FKS) o[f.id] = f.data ? f.data.lessons.filter(l => !lessonDone(f.id, l.id)).reduce((a, l) => a + l.min, 0) : fkMinutes(f);
  return o;
}
function planFor(c) { return makePlan({ exam: c.date || examISO(), start: c.start, today: today(), days: c.days, mins: c.mins, left: leftMinutes() }); }
const plan = () => planFor(cfg());
const fkFrom = id => plan().spans[id]?.from;
const hrs = m => { const h = m / 60; return h < 10 ? de1(h) : String(Math.round(h)); };
const de1 = n => n.toLocaleString('de-DE', { maximumFractionDigits: 1 });
function weekNow() {
  const t = today(), W = plan().weeks;
  return W.find(p => t >= p.from && t <= p.to) || (W.length && t < W[0].from ? W[0] : null);
}

// ------------------------------------------------------------ Erfolge
const BADGES = [
  { id: 'first', name: 'Erster Schritt', text: 'Erste Lektion abgeschlossen', test: s => Object.values(s.lessons).some(l => l.done) },
  { id: 'fk03', name: 'Systemkenner', text: 'Alle Lektionen von Fragenkomplex 03', test: () => fkProgress('fk03') === 1 },
  { id: 's3', name: 'Dranbleiber', text: '3 Tage Lernserie', test: () => streak() >= 3 },
  { id: 's7', name: 'Eine Woche', text: '7 Tage Lernserie', test: () => streak() >= 7 },
  { id: 's14', name: 'Gewohnheit', text: '14 Tage Lernserie', test: () => streak() >= 14 },
  { id: 'calc10', name: 'Rechenprofi', text: '10 Rechenaufgaben richtig', test: s => (s.stats.calcOk || 0) >= 10 },
  { id: 'rev50', name: 'Gedächtnistrainer', text: '50 Wiederholungen', test: s => (s.stats.reviews || 0) >= 50 },
  { id: 'xp500', name: '500 XP', text: '500 Erfahrungspunkte gesammelt', test: s => s.xp >= 500 },
  { id: 'xp2000', name: '2.000 XP', text: '2.000 Erfahrungspunkte gesammelt', test: s => s.xp >= 2000 },
  { id: 'pass', name: 'Bestanden', text: 'Mini-Prüfung mit mindestens 50 %', test: s => s.exams.some(e => e.pct >= 50) },
  { id: 'top', name: 'Prüfungsreif', text: 'Mini-Prüfung mit mindestens 81 % (Note gut)', test: s => s.exams.some(e => e.pct >= 81) }
];
function checkBadges() {
  const s = S(); const fresh = [];
  for (const b of BADGES) if (!s.badges[b.id] && b.test(s)) { s.badges[b.id] = today(); fresh.push(b); }
  fresh.forEach(b => toast(`Erfolg freigeschaltet: ${b.name}`));
}
function toast(t) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = t;
  document.body.append(el); setTimeout(() => el.remove(), 3200);
}

// ------------------------------------------------------------ Aufgaben-Komponente
function parseNum(s) {
  s = String(s).replace(/[\s€%]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const v = parseFloat(s); return isFinite(v) ? v : null;
}
function answerText(q) {
  if (q.type === 'mc') return q.options[q.answer];
  if (q.type === 'multi') return q.answer.map(i => q.options[i]).join(', ');
  if (q.type === 'num') return `${de(q.answer, 4)} ${q.unit || ''}`.trim();
  if (q.type === 'match') return q.pairs.map(p => `${p[0]} → ${p[1]}`).join('; ');
  if (q.type === 'order') return q.items.join(' → ');
  return '';
}

// Zeichnet eine Aufgabe in el. done(ok) wird nach dem Prüfen aufgerufen. opts.exam: keine Rückmeldung
function renderQ(el, q, done, opts = {}) {
  const id = 'q' + Math.random().toString(36).slice(2, 8);
  let body = '';
  if (q.type === 'mc' || q.type === 'multi') {
    const order = shuffle(q.options.map((t, i) => i));
    body = `<div class="opts" role="${q.type === 'mc' ? 'radiogroup' : 'group'}">` + order.map(i => `<button class="opt" data-i="${i}" role="${q.type === 'mc' ? 'radio' : 'checkbox'}" aria-checked="false"><span class="box"></span><span>${q.options[i]}</span></button>`).join('') + '</div>';
  } else if (q.type === 'num') {
    body = `<div class="numrow"><input id="${id}-n" class="num" type="text" inputmode="decimal" autocomplete="off" aria-label="Deine Antwort"><span class="unit">${q.unit || ''}</span></div><p class="hint">Komma oder Punkt als Dezimalzeichen ist beides möglich.</p>`;
  } else if (q.type === 'match') {
    const rights = shuffle(q.pairs.map((p, k) => k));
    body = '<div class="match">' + q.pairs.map((p, i) => `<label class="mrow"><span>${p[0]}</span><select id="${id}-m${i}" data-i="${i}"><option value="">bitte wählen</option>${rights.map(k => `<option value="${k}">${q.pairs[k][1]}</option>`).join('')}</select></label>`).join('') + '</div>';
  } else if (q.type === 'order') {
    let items = shuffle(q.items); if (items.join() === q.items.join()) items = items.slice().reverse();
    body = '<ol class="order">' + items.map(t => `<li data-k="${q.items.indexOf(t)}"><span>${t}</span><span class="mv"><button class="ib" data-d="-1" aria-label="nach oben">↑</button><button class="ib" data-d="1" aria-label="nach unten">↓</button></span></li>`).join('') + '</ol>';
  }
  const lv = q.lv ? `<span class="tag">${LEVELS[q.lv]}</span>` : '';
  el.innerHTML = `<div class="q">${lv}<p class="qt">${q.q}</p>${body}<div class="row"><button class="btn" data-a="check">${opts.exam ? 'Antwort speichern' : 'Prüfen'}</button></div><div class="fb" aria-live="polite"></div></div>`;
  const opts$ = [...el.querySelectorAll('.opt')];
  opts$.forEach(b => b.addEventListener('click', () => {
    if (el.dataset.locked) return;
    if (q.type === 'mc') opts$.forEach(o => o.setAttribute('aria-checked', o === b ? 'true' : 'false'));
    else b.setAttribute('aria-checked', b.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
  }));
  el.querySelectorAll('.order .ib').forEach(b => b.addEventListener('click', () => {
    if (el.dataset.locked) return;
    const li = b.closest('li'), d = +b.dataset.d;
    if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
    if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
    b.focus();
  }));
  const numIn = el.querySelector('.num');
  if (numIn) numIn.addEventListener('keydown', e => { if (e.key === 'Enter') el.querySelector('[data-a=check]').click(); });
  el.querySelector('[data-a=check]').addEventListener('click', () => {
    if (el.dataset.locked) return;
    let ok = false, empty = false;
    if (q.type === 'mc') {
      const sel = opts$.find(o => o.getAttribute('aria-checked') === 'true');
      if (!sel) empty = true; else ok = +sel.dataset.i === q.answer;
    } else if (q.type === 'multi') {
      const sel = opts$.filter(o => o.getAttribute('aria-checked') === 'true').map(o => +o.dataset.i).sort();
      if (!sel.length) empty = true; else ok = sel.join() === q.answer.slice().sort().join();
    } else if (q.type === 'num') {
      const v = parseNum(numIn.value);
      if (v === null) empty = true; else ok = Math.abs(v - q.answer) <= Math.max(q.tol || 0, 1e-9);
    } else if (q.type === 'match') {
      const sels = [...el.querySelectorAll('select')];
      if (sels.some(s => !s.value)) empty = true; else ok = sels.every(s => q.pairs[+s.value][1] === q.pairs[+s.dataset.i][1]);
    } else if (q.type === 'order') {
      ok = [...el.querySelectorAll('.order li')].map(li => q.items[+li.dataset.k]).join('|') === q.items.join('|');
    }
    const fb = el.querySelector('.fb');
    if (empty) { fb.innerHTML = '<p class="warn">Bitte zuerst eine Antwort geben.</p>'; return; }
    el.dataset.locked = 1;
    el.querySelectorAll('button.opt, select, input, .ib').forEach(x => x.disabled = true);
    el.querySelector('[data-a=check]').remove();
    if (!opts.exam) {
      if (q.type === 'mc' || q.type === 'multi') {
        const right = q.type === 'mc' ? [q.answer] : q.answer;
        opts$.forEach(o => { const i = +o.dataset.i, on = o.getAttribute('aria-checked') === 'true'; if (right.includes(i)) o.classList.add('right'); else if (on) o.classList.add('wrong'); });
      }
      fb.innerHTML = ok
        ? `<div class="res ok"><b>Richtig.</b> ${q.explain}</div>`
        : `<div class="res no"><b>Nicht ganz.</b> Richtige Antwort: ${answerText(q)}<br>${q.explain}</div>`;
    }
    done(ok);
  });
}

// ------------------------------------------------------------ Ansichten
// ------------------------------------------------------------ Prüfungstermin
function examAt() {
  return new Date(`${examISO()}T00:00:00`);
}
const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const fmtLong = d => `${WD[d.getDay()]}, ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
let cdTimer = null;
function cdTick() {
  const el = $('#cd-d'); if (!el) { clearInterval(cdTimer); cdTimer = null; return; }
  let ms = Math.max(0, examAt() - Date.now());
  const d = Math.floor(ms / 864e5); ms -= d * 864e5; const h = Math.floor(ms / 36e5); ms -= h * 36e5; const m = Math.floor(ms / 6e4); const sec = Math.floor((ms - m * 6e4) / 1e3);
  el.textContent = d; $('#cd-h').textContent = h; $('#cd-m').textContent = m; $('#cd-s').textContent = sec;
}
function startCountdown() { clearInterval(cdTimer); cdTick(); cdTimer = setInterval(cdTick, 1000); }
// Formular für die Einstellungen: im Startfenster und auf der Seite „Plan“
const MINS = [0, 15, 20, 30, 45, 60, 75, 90, 120, 150, 180];
function settingsFields(c) {
  return `<div class="fields set">
<label>Prüfungsdatum<input type="date" name="date" required min="${addD(today(), 1)}" max="${addD(today(), 1100)}" value="${c.date || ''}"></label>
<label>Lernstart<input type="date" name="start" required value="${c.start}"></label>
<label>Lerntage pro Woche<select name="days">${[2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === c.days ? 'selected' : ''}>${n} Tage</option>`).join('')}</select></label>
<label>Lernzeit pro Lerntag<select name="mins">${MINS.map(n => `<option value="${n}" ${n === c.mins ? 'selected' : ''}>${n ? n + ' Minuten' : 'automatisch berechnen'}</option>`).join('')}</select></label></div>`;
}
function readFields(root) {
  const v = n => root.querySelector(`[name=${n}]`).value;
  return { date: ISO.test(v('date')) ? v('date') : null, start: ISO.test(v('start')) ? v('start') : today(), days: +v('days'), mins: +v('mins') };
}
function checkCfg(c) {
  if (!c.date) return 'Bitte trage dein Prüfungsdatum ein.';
  if (c.date <= today()) return 'Das Prüfungsdatum muss in der Zukunft liegen.';
  if (diffD(today(), c.date) > 1100) return 'Bitte prüfe das Jahr des Prüfungsdatums.';
  if (c.start >= c.date) return 'Der Lernstart muss vor der Prüfung liegen.';
  return '';
}
// Ergebnis der Berechnung in Worten
function planSummary(c) {
  const err = checkCfg(c); if (err) return `<p class="err">${err}</p>`;
  const p = planFor(c), L = { ok: 'ok', tight: 'warn', late: 'bad', done: 'ok' }[p.status];
  const lead = {
    done: 'Du hast alle Themen gelernt. Jetzt heißt es wiederholen und Prüfungen simulieren.',
    ok: `Du bist am <b>${fmtDate(p.finish)}</b> mit allen Themen fertig. Danach bleiben <b>${diffD(p.finish, c.date) - 1} Tage</b> für Wiederholung und Prüfungssimulationen.`,
    tight: `Du wirst erst am <b>${fmtDate(p.finish)}</b> fertig. Dann bleiben nur ${diffD(p.finish, c.date) - 1} Tage zum Wiederholen. Empfohlen: <b>${p.needMins} Minuten</b> pro Lerntag.`,
    late: `So reicht die Zeit nicht: Du wärst erst am ${fmtDate(p.finish)} fertig, nach der Prüfung. Empfohlen: <b>${p.needMins} Minuten</b> pro Lerntag oder mehr Lerntage pro Woche.`
  }[p.status];
  return `<div class="psum ${L}"><div class="nums">
<div><b>${hrs(p.sum)} Std.</b><span>Lernzeit für alles, was offen ist</span></div>
<div><b>${p.mins} Min.</b><span>pro Lerntag${p.auto ? ' (berechnet)' : ''}</span></div>
<div><b>${p.learnDays}</b><span>Lerntage bis zum Lernziel ${fmtShort(p.target)}</span></div></div><p>${lead}</p></div>`;
}
function examDialog() {
  if ($('#examdlg')) return;
  const c = cfg(), first = !c.date;
  const dlg = document.createElement('dialog'); dlg.id = 'examdlg'; dlg.className = 'dlg';
  dlg.innerHTML = `<form method="dialog" novalidate><h2>${first ? 'Willkommen! Wann ist deine AP1?' : 'Prüfung und Lernzeit'}</h2>
<p class="muted">Das Datum steht in deiner Einladung der IHK. Die App berechnet daraus, wie viel du pro Tag lernen musst, und plant alle Themen für dich.</p>
${settingsFields(c)}<div class="live" aria-live="polite"></div>
<div class="row"><button class="btn" value="ok">Speichern und loslegen</button>${first ? '' : '<button class="btn sec" value="cancel">Abbrechen</button>'}</div></form>`;
  document.body.append(dlg);
  const live = dlg.querySelector('.live'), upd = () => { live.innerHTML = planSummary(readFields(dlg)); };
  dlg.addEventListener('input', upd); dlg.addEventListener('change', upd); upd();
  dlg.addEventListener('cancel', ev => { if (!hasExam()) ev.preventDefault(); });
  dlg.querySelector('form').addEventListener('submit', ev => {
    if (ev.submitter?.value !== 'ok') return;
    const n = readFields(dlg); if (checkCfg(n)) { ev.preventDefault(); upd(); return; }
    S().exam = n; save();
  });
  dlg.addEventListener('close', () => { dlg.remove(); if (!session) render(); });
  dlg.showModal();
}

// ------------------------------------------------------------ Sprache
const curLang = () => (CODES.includes(S().lang) ? S().lang : null);
function langOptions(sel) { return CODES.map(c => `<option value="${c}" ${c === sel ? 'selected' : ''}>${langName(c)}${c === 'de' ? ' (Original)' : ''}</option>`).join(''); }
const HOWTO = `<div class="howto"><p>Dein Browser kann diese Sprache nicht direkt in der App übersetzen. Du kannst aber die Übersetzung deines Browsers nutzen:</p><ul>
<li><b>Chrome, Edge:</b> Rechtsklick auf die Seite, dann „Übersetzen“</li><li><b>Safari:</b> in der Adressleiste auf „aA“ und „Übersetzen“</li><li><b>Firefox:</b> auf das Übersetzungs-Symbol in der Adressleiste</li></ul>
<p>Die Lerninhalte bleiben so lange auf Deutsch.</p></div>`;
async function applyLang(c, fromClick) {
  const msg = $('#langmsg');
  const show = h => { document.querySelectorAll('.langmsg').forEach(m => m.innerHTML = h); };
  S().lang = c; save();
  document.querySelectorAll('.lang-pick select').forEach(x => x.value = c);
  if (c === 'de') { await setLang('de'); if (!session) render(); show(''); return; }
  if (!session) render(); // erst Deutsch zeichnen, dann übersetzen
  show('<p class="muted">Übersetzung wird vorbereitet …</p>');
  const slow = setTimeout(() => show('<p class="muted">Das Sprachpaket lädt noch. Das kann beim ersten Mal einige Minuten dauern.</p>' + HOWTO), 25000);
  const r = await setLang(c, p => show(`<p class="muted">Sprachpaket wird einmalig geladen: ${Math.round(p * 100)} %</p>`));
  clearTimeout(slow);
  if (r === 'ok') show('<p class="muted">Maschinell übersetzt, direkt auf deinem Gerät. Fachbegriffe stehen zusätzlich auf Deutsch, denn die Prüfung ist auf Deutsch.</p>');
  else if (r === 'needs-click') show(`<button class="btn sm" data-a="lang-go">Übersetzung starten</button>`);
  else show(HOWTO);
  document.querySelectorAll('[data-a=lang-go]').forEach(b => b.addEventListener('click', () => applyLang(c, true)));
}
function langPick() {
  return `<label class="lang-pick"><span>Sprache</span><select aria-label="Sprache">${langOptions(curLang() || 'de')}</select></label><div class="langmsg"></div>`;
}
function bindLangPick(root) { root.querySelectorAll('.lang-pick select').forEach(x => x.addEventListener('change', () => applyLang(x.value, true))); }
function langDialog(next) {
  const nav = (navigator.language || 'de').toLowerCase(), guess = CODES.find(c => c.toLowerCase() === nav) || CODES.find(c => c === nav.split('-')[0]) || 'de';
  const dlg = document.createElement('dialog'); dlg.className = 'dlg'; dlg.id = 'langdlg'; dlg.setAttribute('translate', 'no');
  dlg.innerHTML = `<form method="dialog"><h2>Sprache · Language</h2>
<p class="muted">Die Prüfung ist auf Deutsch. Du kannst die App trotzdem in deiner Sprache lesen. · The exam is in German. You can still read the app in your language.</p>
<div class="fields set"><label>Sprache · Language<select name="lang">${langOptions(guess)}</select></label></div>
<div class="row"><button class="btn" value="ok">Weiter · Continue</button></div></form>`;
  document.body.append(dlg);
  dlg.addEventListener('cancel', e => e.preventDefault());
  dlg.addEventListener('close', () => { const c = dlg.querySelector('select').value; dlg.remove(); applyLang(c, true); next(); });
  dlg.showModal();
}

// ------------------------------------------------------------ Seite „Plan“
function vPlan() {
  shell('plan');
  const c = cfg();
  main.innerHTML = `<section class="band"><h1>Dein Lernplan</h1><p class="lead">Stelle ein, wann deine Prüfung ist und wie viel Zeit du hast. Der Plan rechnet sofort neu und passt sich jeden Tag an deinen Fortschritt an.</p>
<form class="setform" novalidate>${settingsFields(c)}</form><div class="live" aria-live="polite"></div><p class="saved muted" aria-live="polite"></p></section>
<section class="band"><h2>Fragenkomplexe</h2><div class="fkplan"></div></section>
<section class="band"><h2>Woche für Woche</h2><ol class="weeks"></ol></section>`;
  const form = $('.setform', main), live = $('.live', main), saved = $('.saved', main);
  const draw = () => {
    const n = readFields(form); live.innerHTML = planSummary(n);
    if (checkCfg(n)) return;
    const p = planFor(n), t = today(), left = leftMinutes();
    $('.fkplan', main).innerHTML = FKS.map(f => { const sp = p.spans[f.id], m = Math.round(left[f.id] * FACTOR), pr = fkProgress(f.id);
      return `<div class="fkp" style="--h:${f.hue}"><span class="nr">${f.nr}</span><span class="nm"><b>${f.title}</b><span>${sp ? `${fmtShort(sp.from)} bis ${fmtShort(sp.to)} · noch ca. ${hrs(m)} Std.` : 'erledigt'}</span></span><span class="bar"><i style="width:${pr * 100}%"></i></span></div>`; }).join('');
    $('.weeks', main).innerHTML = p.weeks.map(w => { const cur = t >= w.from && t <= w.to, past = w.to < t;
      return `<li class="${cur ? 'cur' : past ? 'past' : ''} ${w.fks.length ? '' : 'rev'}"><span class="wd">${fmtShort(w.from)} bis ${fmtShort(w.to)}${cur ? ' · diese Woche' : ''}</span><b>${w.text}</b></li>`; }).join('');
  };
  let tm;
  form.addEventListener('input', () => { draw(); clearTimeout(tm); tm = setTimeout(() => { const n = readFields(form); if (!checkCfg(n)) { S().exam = n; save(); saved.textContent = 'Gespeichert.'; setTimeout(() => saved.textContent = '', 1500); } }, 500); });
  form.addEventListener('change', () => form.dispatchEvent(new Event('input')));
  draw();
}

function shell(active) {
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.v === active));
}

function todayLine(P, C) {
  const t = today();
  if (P.status === 'done') return 'Alle Themen gelernt. Jetzt wiederholen und Prüfungen simulieren.';
  if (C.start > t) return `Dein Lernstart ist am ${fmtDate(C.start)}. Bis dahin kannst du schon reinschauen.`;
  const warn = P.status === 'ok' ? '' : ` <a class="linkbtn" href="#plan">Achtung: Zeit wird knapp, Plan ansehen</a>`;
  return (isLearnDay(t, C.days) ? `Heute: ca. <b>${P.mins} Minuten</b> lernen.` : 'Heute ist laut deinem Plan ein freier Tag.') + ` Fertig mit allen Themen am ${fmtDate(P.finish)}.` + warn;
}
function vHome() {
  shell('heute');
  const s = S(), t = today(), ex = examAt(), P = plan(), C = cfg();
  const due = dueItems().length, nx = nextLesson(), wk = weekNow(), xpToday = s.xpDay[t] || 0, st = streak();
  const tks = allTk().filter(x => x.v !== null).sort((a, b) => a.v - b.v);
  const weak = tks.slice(0, 3), strong = tks.slice(-3).reverse().filter(x => x.v >= 0.8);
  main.innerHTML = `
<section class="hero">
  <div class="count">${hasExam() ? `<div class="big" id="cd-d">0</div><div class="cap">Tage bis zu deiner AP1</div>
  <div class="cd" aria-label="Restzeit bis zur Prüfung"><span><b id="cd-h">0</b>Std.</span><span><b id="cd-m">0</b>Min.</span><span><b id="cd-s">0</b>Sek.</span></div>
  <p class="when">${fmtLong(ex)} <button class="linkbtn" data-a="exam-edit">ändern</button></p>
  <p class="sub">${todayLine(P, C)}</p>
  ${wk ? `<div class="week"><span>Diese Woche · ${fmtShort(wk.from)} bis ${fmtShort(wk.to)}</span><b>${wk.text}</b><a class="linkbtn" href="#plan">ganzen Lernplan ansehen</a></div>` : ''}` : `<div class="cap">Trage dein Prüfungsdatum ein. Dann berechnet die App deinen Lernplan.</div><div class="row"><button class="btn" data-a="exam-edit">Prüfungsdatum eintragen</button></div>`}</div>
  <div class="todo">
    <h2>Heute</h2>
    ${nx ? `<a class="task main" href="#${nx.f}-${nx.l.id}"><span class="k">Weiterlernen · ${fk(nx.f).nr} ${fk(nx.f).title}</span><b>${nx.l.title}</b><span class="m">ca. ${nx.l.min} Minuten</span></a>` : '<div class="task"><b>Alle verfügbaren Lektionen erledigt.</b><span class="m">Übe und wiederhole, bis neue Inhalte da sind.</span></div>'}
    <button class="task" data-go="due" ${due ? '' : 'disabled'}><span class="k">Wiederholen</span><b>${due ? `${due} fällig` : 'Nichts fällig'}</b><span class="m">${due ? 'Kurz bevor du es vergisst' : 'Neue Wiederholungen entstehen, wenn du Lektionen abschließt'}</span></button>
    <div class="goal"><div class="gl"><span>Tagesziel</span><span>${xpToday} / ${DAILY} XP</span></div><div class="bar"><i style="width:${Math.min(100, xpToday / DAILY * 100)}%"></i></div>
    <div class="gl"><span>Lernserie</span><span>${st} ${st === 1 ? 'Tag' : 'Tage'}</span></div></div>
  </div>
</section>
<section class="band">
  <h2>Fortschritt pro Fragenkomplex</h2>
  <div class="prog">${FKS.map(f => { const p = fkProgress(f.id); return `<a class="pr ${f.data ? '' : 'soon'}" href="#${f.data ? f.id : 'lernen'}" style="--h:${f.hue}"><span class="nr">${f.nr}</span><span class="nm">${f.title}</span><span class="bar"><i style="width:${p * 100}%"></i></span><span class="pc">${f.data ? Math.round(p * 100) + ' %' : 'ab ' + fmtShort(fkFrom(f.id))}</span></a>`; }).join('')}</div>
</section>
<section class="band two">
  <div><h2>Schwächen</h2>${weak.length ? `<ul class="tkl">${weak.map(tkRow).join('')}</ul><button class="btn sec" data-go="weak">Schwächen trainieren</button>` : '<p class="muted">Sobald du Aufgaben gelöst hast, siehst du hier deine schwächsten Themen.</p>'}</div>
  <div><h2>Stärken</h2>${strong.length ? `<ul class="tkl">${strong.map(tkRow).join('')}</ul>` : '<p class="muted">Ein Thema gilt als stark ab 80 % richtig in den letzten Versuchen.</p>'}</div>
</section>`;
  main.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => startPractice(b.dataset.go)));
  main.querySelector('[data-a=exam-edit]')?.addEventListener('click', examDialog);
  if (hasExam()) startCountdown();
}
function tkRow(x) {
  const [t, c] = label(x.v);
  return `<li><span class="nr">${x.nr}.${x.tk}</span><span>${x.name}</span><span class="pill ${c}">${t}${x.v !== null ? ' · ' + Math.round(x.v * 100) + ' %' : ''}</span></li>`;
}

function vLearn() {
  shell('lernen');
  const nx = nextLesson();
  main.innerHTML = `<section class="band"><h1>Lernpfad</h1><p class="lead">Die 7 Fragenkomplexe in der Reihenfolge des IHK-Prüfungskatalogs. Gehe Schritt für Schritt vor: Die nächste Lektion ist markiert.</p>
<ol class="path">${FKS.map(f => { const p = fkProgress(f.id);
    const head = `<div class="ph"><span class="pn">${f.nr}</span><div><b>${f.full}</b><span>${f.lf}${f.data ? ` · ${f.data.lessons.length} Lektionen · ${Math.round(p * 100)} % erledigt` : ''}</span></div></div>`;
    if (!f.data) return `<li class="pfk soon" style="--h:${f.hue}">${head}<p class="muted">Inhalte werden gerade erstellt. In deinem Lernplan ab ${fmtShort(fkFrom(f.id))}</p></li>`;
    return `<li class="pfk ${p === 1 ? 'full' : ''}" style="--h:${f.hue}">${head}<ol class="lessons">${f.data.lessons.map((l, i) => { const st = lessonState(f.id, l.id), cur = nx && nx.f === f.id && nx.l.id === l.id;
      return `<li class="${st.done ? 'done' : cur ? 'cur' : st.sec ? 'part' : ''}"><a href="#${f.id}-${l.id}"><span class="no">${i + 1}</span><span class="tt"><b>${l.title}</b><span>Themenkreis ${l.tk} · ca. ${l.min} min</span></span><span class="st">${st.done ? 'erledigt' : cur ? 'Als Nächstes' : st.sec ? 'begonnen' : ''}</span></a></li>`; }).join('')}</ol>
<div class="row"><a class="btn sec sm" href="#${f.id}">Übersicht, Üben, Prüfung</a></div></li>`; }).join('')}</ol></section>`;
}

function vFk(id) {
  const f = fk(id); if (!f || !f.data) return vLearn();
  shell('lernen');
  const d = f.data;
  main.innerHTML = `<section class="band fkhead" style="--h:${f.hue}"><a class="back" href="#lernen">← Alle Fragenkomplexe</a><span class="nr">Fragenkomplex ${f.nr} · ${f.lf}</span><h1>${f.full}</h1>
<div class="row"><button class="btn" data-go="mix:${id}">Aufgaben üben</button><button class="btn sec" data-go="cards:${id}">Karteikarten</button><button class="btn sec" data-go="calc:${id}">Rechentrainer</button><a class="btn sec" href="#pruefung">Mini-Prüfung</a></div></section>
<section class="band"><h2>Lektionen</h2><ol class="lessons">${d.lessons.map((l, i) => { const st = lessonState(id, l.id), on = st.done ? 'done' : st.sec ? 'part' : '';
    return `<li class="${on}"><a href="#${id}-${l.id}"><span class="no">${i + 1}</span><span class="tt"><b>${l.title}</b><span>Themenkreis ${l.tk}: ${d.tks[l.tk]} · ca. ${l.min} min</span></span><span class="st">${st.done ? 'erledigt' : st.sec ? 'begonnen' : ''}</span></a></li>`; }).join('')}</ol></section>
<section class="band"><h2>Themenkreise</h2><ul class="tkl">${Object.keys(d.tks).map(tk => tkRow({ nr: f.nr, tk: +tk, name: d.tks[tk], ...tkStats(id, +tk) })).join('')}</ul></section>`;
  main.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => startPractice(b.dataset.go)));
}

function vLesson(id, lid) {
  const f = fk(id); const d = f && f.data; const l = d && d.lessons.find(x => x.id === lid);
  if (!l) return vFk(id);
  shell('lernen');
  const key = lkey(id, lid);
  const st = S().lessons[key] || (S().lessons[key] = { sec: 0 });
  const idx = d.lessons.indexOf(l), next = d.lessons[idx + 1];
  const open = st.done ? l.sections.length : Math.min(st.sec || 0, l.sections.length);
  main.innerHTML = `<section class="band lesson" style="--h:${f.hue}"><a class="back" href="#${id}">← ${f.nr} ${f.title}</a>
<span class="nr">Lektion ${idx + 1} von ${d.lessons.length} · Themenkreis ${l.tk}</span><h1>${l.title}</h1><p class="lead">${l.goal}</p>
<div class="lgrid"><nav class="toc" aria-label="Abschnitte">${l.sections.map((s, i) => `<a href="#${id}-${lid}" data-s="${i}" class="${i <= open ? '' : 'lock'}">${i + 1}. ${s.h}</a>`).join('')}</nav>
<div class="secs"></div></div></section>`;
  const secs = $('.secs', main);
  const addSec = i => {
    const s = l.sections[i];
    const el = document.createElement('article'); el.className = 'lsec'; el.id = 'sec' + i;
    el.innerHTML = `<h2>${i + 1}. ${s.h}</h2><div class="body">${s.body}</div>${s.check ? '<div class="check"><h3>Kontrollfrage</h3><div class="qbox"></div></div>' : ''}`;
    secs.append(el); mountWidgets(el);
    const after = () => {
      if (i + 1 < l.sections.length) { if ((st.sec || 0) <= i) { st.sec = i + 1; save(); } if (!secs.querySelector('#sec' + (i + 1))) { addSec(i + 1); $('.toc a[data-s="' + (i + 1) + '"]', main)?.classList.remove('lock'); } }
      else finishBtn();
    };
    if (s.check) {
      renderQ($('.qbox', el), s.check, ok => {
        addXP(ok ? 5 : 1); S().stats[ok ? 'correct' : 'wrong'] = (S().stats[ok ? 'correct' : 'wrong'] || 0) + 1; save();
        const nb = document.createElement('div'); nb.className = 'row';
        nb.innerHTML = i + 1 < l.sections.length ? '<button class="btn">Weiter zum nächsten Abschnitt</button>' : '';
        $('.check', el).append(nb);
        const b = nb.querySelector('button'); if (b) b.addEventListener('click', () => { after(); b.remove(); $('#sec' + (i + 1), main)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
        else after();
      });
    } else after();
  };
  const finishBtn = () => {
    if (secs.querySelector('.finish')) return;
    const box = document.createElement('div'); box.className = 'finish';
    if (st.done) box.innerHTML = `<p><b>Lektion erledigt.</b> Die Karteikarten dazu sind in deiner Wiederholung.</p><div class="row">${next ? `<a class="btn" href="#${id}-${next.id}">Nächste Lektion: ${next.title}</a>` : `<a class="btn" href="#${id}">Zur Übersicht</a>`}<button class="btn sec" data-go="lesson:${id}:${lid}">Aufgaben zu dieser Lektion</button></div>`;
    else box.innerHTML = `${l.feyn ? `<div class="feyn"><h3>Erkläre es in eigenen Worten</h3><p>${l.feyn.q}</p><textarea id="feyn-${id}-${lid}" rows="5" placeholder="Schreibe deine Erklärung so, als würdest du sie einem Kunden oder Mitschüler erklären." aria-label="Deine Erklärung"></textarea><p class="hint">Wird nicht gespeichert. Es geht ums Formulieren: Was du erklären kannst, hast du verstanden.</p><div class="row"><button class="btn sec" data-a="model">Musterlösung zeigen</button></div><div class="model" hidden><p><b>Musterlösung:</b> ${l.feyn.a}</p><p class="muted">Vergleiche: Hast du die Kernpunkte genannt? Was fehlt dir noch?</p></div></div>` : ''}
<p>Du hast alle Abschnitte bearbeitet.</p><div class="row"><button class="btn" data-a="done">Lektion abschließen (+40 XP)</button></div>`;
    if (l.sum) box.insertAdjacentHTML('afterbegin', `<div class="sum"><h3>Das Wichtigste in Kürze</h3><ul>${l.sum.map(x => `<li>${x}</li>`).join('')}</ul></div>`);
    secs.append(box);
    box.querySelector('[data-a=model]')?.addEventListener('click', e => { box.querySelector('.model').hidden = false; e.currentTarget.remove(); });
    box.querySelector('[data-a=done]')?.addEventListener('click', () => {
      st.done = today(); st.sec = l.sections.length; addXP(40);
      // Karteikarten dieser Lektion in die Wiederholung aufnehmen
      for (const cid of d.map[lid] || []) if (cid.startsWith('c')) { const k = 'c:' + id + ':' + cid; if (!S().srs[k]) S().srs[k] = { due: today(), reps: 0 }; }
      checkBadges(); save(); toast('Lektion abgeschlossen. Karteikarten sind jetzt in deiner Wiederholung.');
      box.remove(); finishBtn();
    });
    box.querySelector('[data-go]')?.addEventListener('click', e => startPractice(e.currentTarget.dataset.go));
  };
  for (let i = 0; i <= Math.min(open, l.sections.length - 1); i++) {
    if (i < open) { // bereits bearbeitete Abschnitte ohne erneute Pflichtfrage zeigen
      const s = l.sections[i]; const el = document.createElement('article'); el.className = 'lsec'; el.id = 'sec' + i;
      el.innerHTML = `<h2>${i + 1}. ${s.h}</h2><div class="body">${s.body}</div>${s.check ? '<details class="check"><summary>Kontrollfrage nochmal beantworten</summary><div class="qbox"></div></details>' : ''}`;
      secs.append(el); mountWidgets(el);
      if (s.check) renderQ($('.qbox', el), s.check, ok => { addXP(ok ? 2 : 0); save(); });
    } else addSec(i);
  }
  if (open >= l.sections.length) finishBtn();
  $('.toc', main).addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); if (a.classList.contains('lock')) return; $('#sec' + a.dataset.s, main)?.scrollIntoView(); });
}

function vPractice() {
  shell('ueben');
  const items = allItems(), lq = items.filter(i => i.kind === 'q' && learned(i)), lc = items.filter(i => i.kind === 'c' && learned(i));
  const due = dueItems().length, calc = lq.filter(q => q.type === 'num').length, weakTk = allTk().filter(x => x.v !== null && x.v < 0.8).length;
  const tile = (go, t, d, n) => `<button class="tile" data-go="${go}" ${n ? '' : 'disabled'}><b>${t}</b><span>${d}</span><span class="n">${n} verfügbar</span></button>`;
  main.innerHTML = `<section class="band"><h1>Üben</h1><p class="lead">Geübt wird nur, was du schon gelernt hast. Falsche Antworten kommen bald wieder, richtige in größer werdenden Abständen.</p>
<div class="tiles">
${tile('due', 'Fällige Wiederholungen', 'Karten und Aufgaben, die heute dran sind', due)}
${tile('mix', 'Aufgabenmix', '10 gemischte Aufgaben, schwache Themen häufiger', lq.length)}
${tile('cards', 'Karteikarten', 'Begriffe und Formeln abfragen', lc.length)}
${tile('calc', 'Rechentrainer', 'Übertragung, Strom, Kosten, Angebote', calc)}
${tile('weak', 'Schwächen trainieren', 'Nur Themen unter 80 %', weakTk ? lq.filter(q => (score(q.key) ?? 1) < 0.8).length : 0)}
</div>${!lq.length ? '<p class="muted">Schließe zuerst eine Lektion ab, dann erscheinen hier die passenden Aufgaben.</p>' : ''}</section>`;
  main.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => startPractice(b.dataset.go)));
}

// Gewichtete Auswahl: schwache und unbearbeitete Aufgaben häufiger
function pickWeighted(list, n) {
  const pool = list.map(q => { const v = score(q.key); return { q, w: v === null ? 2 : 0.4 + (1 - v) * 2.6 }; });
  const out = [];
  while (out.length < n && pool.length) {
    const sum = pool.reduce((a, b) => a + b.w, 0); let r = Math.random() * sum, i = 0;
    for (; i < pool.length - 1; i++) { r -= pool[i].w; if (r <= 0) break; }
    out.push(pool.splice(i, 1)[0].q);
  }
  return out;
}

function startPractice(spec) {
  const [mode, fid, lid] = spec.split(':');
  let items = allItems().filter(i => !fid || i.fk === fid);
  let title = '';
  if (mode === 'due') { items = dueItems().slice(0, 30); items = shuffle(items); title = 'Wiederholung'; }
  else if (mode === 'cards') { items = items.filter(i => i.kind === 'c' && learned(i)); const s = S().srs; items.sort((a, b) => (s[a.key]?.due || '0') < (s[b.key]?.due || '0') ? -1 : 1); items = items.slice(0, 20); title = 'Karteikarten'; }
  else if (mode === 'calc') { items = pickWeighted(items.filter(i => i.kind === 'q' && i.type === 'num' && learned(i)), 8); title = 'Rechentrainer'; }
  else if (mode === 'weak') { items = pickWeighted(items.filter(i => i.kind === 'q' && learned(i) && (score(i.key) ?? 1) < 0.8), 10); title = 'Schwächen trainieren'; }
  else if (mode === 'lesson') { const ids = fk(fid).data.map[lid] || []; items = shuffle(items.filter(i => i.kind === 'q' && ids.includes(i.id))).sort((a, b) => a.lv - b.lv); title = 'Aufgaben zur Lektion'; }
  else { items = pickWeighted(items.filter(i => i.kind === 'q' && learned(i)), 10).sort((a, b) => a.lv - b.lv); title = 'Aufgabenmix'; }
  if (!items.length) { toast(mode === 'due' ? 'Gerade ist nichts fällig.' : 'Schließe zuerst eine Lektion ab.'); return; }
  session = { type: 'practice', title, items, i: 0, ok: 0, xp: 0, back: location.hash || '#ueben' };
  history.replaceState(null, '', '#ueben');
  vSession();
}

function vSession() {
  shell('ueben');
  const s = session, it = s.items[s.i];
  main.innerHTML = `<section class="band sess"><div class="sbar"><b>${s.title}</b><span>${s.i + 1} von ${s.items.length}</span><button class="btn sec sm" data-a="quit">Beenden</button></div>
<div class="bar"><i style="width:${s.i / s.items.length * 100}%"></i></div><div class="stage"></div></section>`;
  $('[data-a=quit]', main).addEventListener('click', endSession);
  const stage = $('.stage', main);
  const meta = `<p class="meta">${fk(it.fk).nr}.${it.tk} · ${fk(it.fk).data.tks[it.tk]}</p>`;
  const nextBtn = () => { const r = document.createElement('div'); r.className = 'row'; r.innerHTML = `<button class="btn">${s.i + 1 < s.items.length ? 'Nächste' : 'Auswertung'}</button>`; stage.append(r); const b = r.querySelector('button'); b.focus(); b.addEventListener('click', () => { s.i++; s.i < s.items.length ? vSession() : endSession(); }); };
  if (it.kind === 'c') {
    stage.innerHTML = `${meta}<div class="card"><p class="front">${it.f}</p><div class="back" hidden><p>${it.b}</p></div></div><div class="row"><button class="btn" data-a="show">Antwort zeigen</button></div><div class="rate" hidden><p class="muted">Wie gut wusstest du es?</p><div class="row">${['Nochmal', 'Schwer', 'Gut', 'Leicht'].map((t, i) => `<button class="btn ${i ? 'sec' : 'warnb'}" data-g="${i + 1}">${t}</button>`).join('')}</div></div>`;
    $('[data-a=show]', stage).addEventListener('click', e => { e.currentTarget.parentNode.remove(); $('.back', stage).hidden = false; $('.rate', stage).hidden = false; $('[data-g="3"]', stage).focus(); });
    stage.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      const g = +b.dataset.g; S().srs[it.key] = review(S().srs[it.key], g); S().stats.reviews = (S().stats.reviews || 0) + 1;
      if (g > 1) s.ok++; addXP(3); s.xp += 3; checkBadges(); save(); s.i++; s.i < s.items.length ? vSession() : endSession();
    }));
  } else {
    const box = document.createElement('div'); stage.innerHTML = meta; stage.append(box);
    renderQ(box, it, ok => {
      record(it.key, ok); S().srs[it.key] = review(S().srs[it.key], ok ? 3 : 1);
      const x = ok ? XPQ[it.lv || 1] : 2; addXP(x); s.xp += x; if (ok) s.ok++;
      S().stats[ok ? 'correct' : 'wrong'] = (S().stats[ok ? 'correct' : 'wrong'] || 0) + 1;
      if (ok && it.type === 'num') S().stats.calcOk = (S().stats.calcOk || 0) + 1;
      checkBadges(); save(); nextBtn();
    });
  }
}
function endSession() {
  const s = session; session = null; if (!s) return render();
  const done = s.i;
  main.innerHTML = `<section class="band sess"><h1>${s.title}: fertig</h1><div class="score"><div class="big">${s.ok} / ${done}</div><div class="cap">${s.items[0].kind === 'c' ? 'gewusst' : 'richtig'} · +${s.xp} XP</div></div>
<div class="row"><a class="btn" href="#ueben">Weiter üben</a><a class="btn sec" href="#heute">Zur Startseite</a></div></section>`;
}

// ------------------------------------------------------------ Prüfung
const NOTE = p => p >= 92 ? 'sehr gut (1)' : p >= 81 ? 'gut (2)' : p >= 67 ? 'befriedigend (3)' : p >= 50 ? 'ausreichend (4)' : p >= 30 ? 'mangelhaft (5)' : 'ungenügend (6)';

function vExam() {
  shell('pruefung');
  const ex = S().exams.slice().reverse();
  main.innerHTML = `<section class="band"><h1>Prüfung</h1><p class="lead">Simuliere die Prüfung unter Zeitdruck. Rückmeldung gibt es erst am Ende, wie in der echten AP1. Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil.</p>
<div class="tiles">${ready().map(f => `<button class="tile" data-ex="${f.id}"><b>Mini-Prüfung ${f.nr}: ${f.title}</b><span>15 Aufgaben aus allen Themenkreisen · 30 Minuten</span><span class="n">Bestanden ab 50 %</span></button>`).join('')}
<div class="tile off"><b>Gesamtsimulation AP1</b><span>90 Minuten, alle 7 Fragenkomplexe</span><span class="n">Wird freigeschaltet, sobald alle Fragenkomplexe fertig sind</span></div></div></section>
${ex.length ? `<section class="band"><h2>Bisherige Ergebnisse</h2><div class="scroll"><table class="t stack"><thead><tr><th>Datum</th><th>Prüfung</th><th>Ergebnis</th><th>Note (IHK-Schlüssel)</th></tr></thead><tbody>${ex.map(e => `<tr><td>${fmtDate(e.d)}</td><td>${esc(e.name)}</td><td>${e.pts} / ${e.max} · ${e.pct} %</td><td>${NOTE(e.pct)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`;
  main.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => startExam(b.dataset.ex)));
}

function startExam(fid) {
  const f = fk(fid), d = f.data;
  const all = itemsOf(fid).qs;
  // je Themenkreis anteilig, mindestens 4 Rechenaufgaben
  const byTk = {}; all.forEach(q => (byTk[q.tk] = byTk[q.tk] || []).push(q));
  let pick = [];
  const calc = shuffle(all.filter(q => q.type === 'num')).slice(0, 4); pick.push(...calc);
  const rest = all.filter(q => !calc.includes(q));
  const tkKeys = Object.keys(byTk);
  while (pick.length < 15) {
    for (const tk of tkKeys) { if (pick.length >= 15) break; const c = shuffle(rest.filter(q => q.tk === +tk && !pick.includes(q))); if (c[0]) pick.push(c[0]); }
    if (rest.every(q => pick.includes(q))) break;
  }
  pick = shuffle(pick);
  session = { type: 'exam', fid, name: `Mini-Prüfung ${f.nr}`, items: pick, ans: {}, i: 0, end: Date.now() + 30 * 60 * 1000 };
  history.replaceState(null, '', '#pruefung');
  clearInterval(timer); timer = setInterval(tick, 1000);
  vExamQ();
}
function tick() {
  if (!session || session.type !== 'exam') { clearInterval(timer); return; }
  const left = Math.max(0, session.end - Date.now()), el = $('.clock', main);
  if (el) { const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); el.textContent = `${m}:${String(s).padStart(2, '0')}`; el.classList.toggle('late', left < 5 * 60000); }
  if (!left) finishExam();
}
function vExamQ() {
  shell('pruefung');
  const s = session, it = s.items[s.i];
  main.innerHTML = `<section class="band sess"><div class="sbar"><b>${s.name}</b><span>Aufgabe ${s.i + 1} von ${s.items.length}</span><span class="clock" aria-label="verbleibende Zeit"></span><button class="btn sec sm" data-a="end">Abgeben</button></div>
<div class="bar"><i style="width:${Object.keys(s.ans).length / s.items.length * 100}%"></i></div><div class="stage"></div>
<div class="jump">${s.items.map((q, i) => `<button class="${i === s.i ? 'on' : ''} ${q.key in s.ans ? 'done' : ''}" data-j="${i}" aria-label="Aufgabe ${i + 1}">${i + 1}</button>`).join('')}</div></section>`;
  tick();
  $('[data-a=end]', main).addEventListener('click', () => {
    const open = s.items.length - Object.keys(s.ans).length;
    const bar = $('.sbar', main);
    if (bar.querySelector('.confirm')) return;
    const c = document.createElement('div'); c.className = 'confirm';
    c.innerHTML = `<span>${open ? `${open} Aufgaben sind noch offen. ` : ''}Wirklich abgeben?</span><button class="btn sm" data-a="yes">Abgeben</button><button class="btn sec sm" data-a="no">Weiter bearbeiten</button>`;
    bar.after(c);
    c.querySelector('[data-a=yes]').addEventListener('click', finishExam);
    c.querySelector('[data-a=no]').addEventListener('click', () => c.remove());
  });
  main.querySelectorAll('[data-j]').forEach(b => b.addEventListener('click', () => { s.i = +b.dataset.j; vExamQ(); }));
  const stage = $('.stage', main);
  if (it.key in s.ans) {
    stage.innerHTML = `<div class="q"><p class="qt">${it.q}</p><p class="muted">Antwort gespeichert. Ergebnis siehst du nach der Abgabe.</p></div><div class="row"><button class="btn" data-a="next">${s.i + 1 < s.items.length ? 'Nächste Aufgabe' : 'Zur ersten offenen Aufgabe'}</button></div>`;
  } else {
    const box = document.createElement('div'); stage.append(box);
    renderQ(box, it, ok => { s.ans[it.key] = ok; const r = document.createElement('div'); r.className = 'row'; r.innerHTML = '<button class="btn" data-a="next">Weiter</button>'; stage.append(r); r.querySelector('button').focus(); r.querySelector('button').addEventListener('click', goNext); }, { exam: true });
  }
  stage.querySelector('[data-a=next]')?.addEventListener('click', goNext);
  function goNext() {
    const open = s.items.findIndex((q, i) => i > s.i && !(q.key in s.ans));
    const first = s.items.findIndex(q => !(q.key in s.ans));
    if (open >= 0) s.i = open; else if (first >= 0) s.i = first; else { finishExam(); return; }
    vExamQ();
  }
}
function finishExam() {
  clearInterval(timer);
  const s = session; if (!s || s.type !== 'exam') return;
  session = null;
  const f = fk(s.fid), d = f.data;
  const pts = s.items.filter(q => s.ans[q.key]).length, max = s.items.length, pct = Math.round(pts / max * 100);
  s.items.forEach(q => { if (q.key in s.ans) { record(q.key, s.ans[q.key]); S().srs[q.key] = review(S().srs[q.key], s.ans[q.key] ? 3 : 1); } });
  const byTk = {};
  s.items.forEach(q => { const b = byTk[q.tk] = byTk[q.tk] || { ok: 0, n: 0 }; b.n++; if (s.ans[q.key]) b.ok++; });
  S().exams.push({ d: today(), name: s.name, fk: s.fid, pts, max, pct, tk: byTk });
  if (S().exams.length > 60) S().exams = S().exams.slice(-60);
  addXP(Math.round(pct / 2)); checkBadges(); save();
  const weakTk = Object.entries(byTk).map(([tk, b]) => ({ tk: +tk, r: b.ok / b.n })).sort((a, b) => a.r - b.r).filter(x => x.r < 0.8);
  const recs = weakTk.map(x => { const ls = d.lessons.filter(l => l.tk === x.tk); return `<li><b>${f.nr}.${x.tk} ${d.tks[x.tk]}</b> (${Math.round(x.r * 100)} %): Lektion${ls.length > 1 ? 'en' : ''} ${ls.map(l => `<a href="#${f.id}-${l.id}">${l.title}</a>`).join(', ')} wiederholen, dann „Schwächen trainieren“.</li>`; });
  main.innerHTML = `<section class="band sess"><h1>${s.name}: Auswertung</h1>
<div class="score"><div class="big">${pct} %</div><div class="cap">${pts} von ${max} Aufgaben richtig · Note nach IHK-Schlüssel: ${NOTE(pct)}</div></div>
<h2>Nach Themenkreis</h2><ul class="tkbars">${Object.entries(byTk).map(([tk, b]) => { const r = b.ok / b.n; const [, c] = label(r); return `<li><span>${f.nr}.${tk} ${d.tks[tk]}</span><span class="bar ${c}"><i style="width:${r * 100}%"></i></span><span>${b.ok}/${b.n}</span></li>`; }).join('')}</ul>
<h2>Empfehlung</h2>${recs.length ? `<ul class="recs">${recs.join('')}</ul>` : '<p>Alle Themenkreise mindestens 80 %. Halte das Niveau mit den täglichen Wiederholungen.</p>'}
<h2>Alle Aufgaben mit Lösung</h2><ol class="review">${s.items.map(q => `<li class="${s.ans[q.key] ? 'ok' : 'no'}"><p class="qt">${q.q}</p><p><b>${s.ans[q.key] ? 'Richtig' : q.key in s.ans ? 'Falsch' : 'Nicht beantwortet'}.</b> Lösung: ${answerText(q)}</p><p class="muted">${q.explain}</p></li>`).join('')}</ol>
<div class="row"><a class="btn" href="#pruefung">Zurück</a></div></section>`;
}

// ------------------------------------------------------------ Profil
function vProfile() {
  shell('profil');
  const s = S(), st = streak(), acc = (s.stats.correct || 0) + (s.stats.wrong || 0);
  const where = { cloud: 'In deinem privaten Speicherbereich auf claude.ai. Nur dein Konto kann ihn lesen. Er ist auf allen deinen Geräten verfügbar.', local: 'Nur in diesem Browser auf diesem Gerät. Melde dich bei claude.ai an, damit dein Fortschritt geräteübergreifend gespeichert wird.', none: 'Speichern ist gerade nicht möglich. Dein Fortschritt geht beim Schließen verloren.', loading: 'Speicher wird verbunden …' }[store.where];
  main.innerHTML = `<section class="band"><h1>Profil</h1>
<div class="stats"><div><b>${s.xp}</b><span>XP gesamt</span></div><div><b>${st}</b><span>Tage Lernserie</span></div><div><b>${s.days.length}</b><span>Lerntage</span></div><div><b>${acc ? Math.round((s.stats.correct || 0) / acc * 100) + ' %' : '–'}</b><span>richtig (${acc} Antworten)</span></div></div>
<p class="muted">Lernserie: Pro Kalenderwoche darf ein Tag ausfallen, ohne dass die Serie reißt.</p></section>
<section class="band"><h2>Stärken und Schwächen</h2><ul class="tkl">${allTk().map(tkRow).join('')}</ul></section>
<section class="band"><h2>Sprache</h2>${langPick()}</section>
<section class="band"><h2>Erfolge</h2><div class="badges">${BADGES.map(b => `<div class="badge ${s.badges[b.id] ? 'got' : ''}"><b>${b.name}</b><span>${b.text}</span>${s.badges[b.id] ? `<span class="d">${fmtDate(s.badges[b.id])}</span>` : ''}</div>`).join('')}</div></section>
<section class="band" id="datenschutz"><h2>Deine Daten</h2>
<p><b>Wo:</b> ${where}</p>
<p><b>Was:</b> Nur dein Lernstand: erledigte Lektionen, Antworten (richtig oder falsch), Wiederholungstermine, XP, Lerntage, Prüfungsergebnisse und Erfolge. Kein Name, keine E-Mail-Adresse, keine Gerätedaten.</p>
<p><b>Nicht:</b> Keine Werbung, kein Tracking, keine Analyse-Tools, keine Weitergabe. Alle Dateien, auch die Schriften, liegen in der App selbst. Es werden keine fremden Server kontaktiert.</p>
<div class="row"><button class="btn sec" data-a="export">Meine Daten anzeigen und kopieren</button><button class="btn warnb" data-a="wipe">Alles zurücksetzen</button></div>
<div class="out"></div></section>
<section class="band"><h2>Quellen und Hinweise</h2><p class="muted">Themen nach dem IHK-Prüfungskatalog AP1 „Einrichten eines IT-gestützten Arbeitsplatzes“ (Fachinformatiker AO 2020). Alle Aufgaben sind eigene Übungsaufgaben im IHK-Stil, keine Original-Prüfungsaufgaben. Dauer der Prüfung: 90 Minuten.</p></section>`;
  const out = $('.out', main);
  $('[data-a=export]', main).addEventListener('click', async () => {
    const json = JSON.stringify(S(), null, 1);
    out.innerHTML = '<textarea id="exp" readonly rows="8" aria-label="Deine Daten als JSON"></textarea><p class="muted cp"></p>';
    $('#exp', out).value = json;
    try { await navigator.clipboard.writeText(json); $('.cp', out).textContent = 'In die Zwischenablage kopiert.'; }
    catch { $('.cp', out).textContent = 'Markiere den Text und kopiere ihn mit Strg+C.'; }
  });
  $('[data-a=wipe]', main).addEventListener('click', () => {
    out.innerHTML = '<div class="confirm"><span>Wirklich alles zurücksetzen? Fortschritt, Wiederholungen, Prüfungsergebnisse, Erfolge und dein Prüfungstermin werden gelöscht. Das kann nicht rückgängig gemacht werden.</span><button class="btn warnb sm" data-a="yes">Ja, zurücksetzen</button><button class="btn sec sm" data-a="no">Abbrechen</button></div>';
    $('[data-a=yes]', out).addEventListener('click', async () => { await wipe(); toast('Alles zurückgesetzt.'); location.hash = '#heute'; render(); examDialog(); });
    $('[data-a=no]', out).addEventListener('click', () => out.innerHTML = '');
  });
}

// ------------------------------------------------------------ Router
function render() {
  if (session && session.type === 'exam' && location.hash === '#pruefung') return vExamQ();
  if (session && session.type === 'practice' && location.hash === '#ueben') return vSession();
  if (session && session.type === 'exam') { clearInterval(timer); }
  session = null;
  const h = (location.hash || '#heute').slice(1);
  const m = h.match(/^(fk0\d)(?:-(l\d+))?$/);
  if (m) m[2] ? vLesson(m[1], m[2]) : vFk(m[1]);
  else if (h === 'lernen') vLearn();
  else if (h === 'ueben') vPractice();
  else if (h === 'pruefung') vExam();
  else if (h === 'plan') vPlan();
  else if (h === 'profil' || h === 'datenschutz') vProfile();
  else vHome();
  bindLangPick(main);
  window.scrollTo(0, 0);
  updateSave();
}
function updateSave() {
  const el = $('#savestate'); if (!el) return;
  el.textContent = { cloud: 'privat gespeichert', local: 'nur in diesem Browser', none: 'nicht gespeichert', loading: 'verbinde …' }[store.where];
  el.dataset.w = store.where;
}

addEventListener('hashchange', render);
// Klick auf den Menüpunkt der aktuellen Seite: Seite neu anzeigen (z. B. nach einer Auswertung)
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#heute')) { e.preventDefault(); render(); } });
let lastWhere = store.where;
onChange(() => { updateSave(); if (store.where !== lastWhere) { lastWhere = store.where; if (!session) render(); } });
render();
init().then(() => {
  checkBadges();
  const side = $('#sidelang'); if (side) { side.innerHTML = langPick(); bindLangPick(side); }
  const go = () => { if (!hasExam()) examDialog(); };
  if (!curLang()) langDialog(go); else { if (curLang() !== 'de') applyLang(curLang(), false); go(); }
});
