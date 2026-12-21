// Übersetzung direkt im Browser (Translator API von Chrome und Edge, läuft auf dem Gerät).
// Es werden keine Übersetzungen gespeichert und keine Texte an Server geschickt.
// Fachbegriffe (fett gedruckt) bleiben zusätzlich auf Deutsch sichtbar, Formeln und Abkürzungen werden nicht übersetzt.

const SRC = 'de';
// Sprachen, die Chrome für die Übersetzung anbietet. Welche davon wirklich gehen, prüft der Browser.
export const CODES = ['de', 'en', 'ar', 'bg', 'bn', 'cs', 'da', 'el', 'es', 'fi', 'fr', 'hi', 'hr', 'hu', 'id', 'it', 'he', 'ja', 'kn', 'ko', 'lt', 'ml', 'mr', 'nl', 'no', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'vi', 'zh', 'zh-Hant'];
export const RTL = ['ar', 'he', 'fa', 'ur'];
export const langName = c => { try { const n = new Intl.DisplayNames([c], { type: 'language' }).of(c); return n.charAt(0).toLocaleUpperCase(c) + n.slice(1); } catch { return c; } };
export const supported = () => typeof self !== 'undefined' && 'Translator' in self;

const SKIP = 'script,style,svg,input,textarea,code,.logo,.formel,.mono,.steps,[translate="no"],.cd,.big,.nr,.pn,.no,.np,.gantt,.de-terms,.lang-pick select';
const BLOCK = 'h1,h2,h3,h4,p,li,td,th,dt,dd,label,button,a,summary,option,figcaption,.qt,.k,.m,.cap,.toast,.sub,.lead,.muted,span,b,div';

export const tr = { lang: SRC, on: false, translator: null, cache: new Map(), busy: 0, onBusy: () => {} };
let obs = null, queue = Promise.resolve();

export async function availability(lang) {
  if (lang === SRC) return 'available';
  if (!supported()) return 'unavailable';
  try { return await self.Translator.availability({ sourceLanguage: SRC, targetLanguage: lang }); } catch { return 'unavailable'; }
}

// Muss bei einem Download aus einem Klick heraus aufgerufen werden (Vorgabe des Browsers).
export async function setLang(lang, onProgress) {
  stop();
  tr.lang = SRC; tr.cache.clear();
  document.documentElement.lang = SRC; document.documentElement.dir = 'ltr';
  if (lang === SRC) return 'ok';
  if (!supported()) return 'unsupported';
  const a = await availability(lang);
  if (a === 'unavailable') return 'unavailable';
  try {
    tr.translator = await self.Translator.create({ sourceLanguage: SRC, targetLanguage: lang, monitor(m) { m.addEventListener('downloadprogress', e => onProgress?.(e.loaded)); } });
  } catch (e) { return e?.name === 'NotAllowedError' ? 'needs-click' : 'error'; }
  tr.lang = lang; tr.on = true;
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang.split('-')[0]) ? 'rtl' : 'ltr';
  start(); return 'ok';
}

export function stop() {
  tr.on = false; obs?.disconnect(); obs = null;
  try { tr.translator?.destroy?.(); } catch {}
  tr.translator = null;
}

function start() {
  run(document.body);
  obs = new MutationObserver(ms => { if (!tr.on) return; for (const m of ms) { const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (t) run(t.closest(BLOCK) || t); } });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}

const hasText = s => /\p{L}{2,}/u.test(s);
// Ein Block = Element mit eigenem Text. Inline-Kinder (b, i, a, span ohne Block) gehören zum Block.
const INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'SPAN', 'A', 'SUB', 'SUP', 'BR', 'SMALL', 'U']);
function isBlock(el) {
  if (el.closest(SKIP)) return false;
  let own = false;
  for (const n of el.childNodes) {
    if (n.nodeType === 3 && hasText(n.nodeValue)) own = true;
    else if (n.nodeType === 1 && !INLINE.has(n.tagName)) { if (n.matches(SKIP)) continue; if (n.querySelector(BLOCK) && hasText(n.textContent)) return false; }
  }
  return own;
}

// true, wenn das Element nur Text und einfache Inline-Elemente enthält (dann darf der ganze Text ersetzt werden)
function simple(el) {
  for (const n of el.children) {
    if (!INLINE.has(n.tagName) || n.matches(SKIP) || n.querySelector('input,select,textarea,svg,button,' + SKIP)) return false;
  }
  return true;
}
// sonst: jeden eigenen Textknoten einzeln übersetzen (z. B. Beschriftung vor einem Eingabefeld)
function runNodes(el) {
  for (const n of el.childNodes) {
    if (n.nodeType !== 3 || !hasText(n.nodeValue)) continue;
    const text = n.nodeValue.trim(); if (n.__out === n.nodeValue || n.__pend === n.nodeValue) continue;
    n.__pend = n.nodeValue;
    tr.busy++; tr.onBusy(tr.busy);
    queue = queue.then(() => translate(text)).then(out => { if (tr.on && n.isConnected) { n.nodeValue = n.nodeValue.replace(text, out); n.__out = n.nodeValue; } }).catch(() => {}).finally(() => { tr.busy--; tr.onBusy(tr.busy); });
  }
}

function run(root) {
  if (!tr.on || !root) return;
  const els = [root, ...root.querySelectorAll('*')].filter(e => e.nodeType === 1 && isBlock(e));
  for (const el of els) {
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    if (!text || !hasText(text) || el.__out === text) continue; // schon übersetzt
    if (!simple(el)) { runNodes(el); continue; }
    if (el.__pend === text) continue; // Übersetzung läuft schon
    el.__src = text; el.__pend = text;
    const terms = [...el.querySelectorAll(':scope > b, :scope > strong')].map(b => b.textContent.trim()).filter(t => hasText(t) && t.length < 60 && !/[.!?:]$/.test(t));
    tr.busy++; tr.onBusy(tr.busy);
    queue = queue.then(() => translate(text)).then(out => {
      if (el.__pend === text) el.__pend = null;
      if (!tr.on || el.__src !== text || !el.isConnected) return;
      const head = el.querySelector(':scope > b:first-child, :scope > strong:first-child');
      const lead = head && /[.:]$/.test(head.textContent.trim()) ? head : null; // z. B. „Merke:“ fett lassen
      el.__out = out;
      if (lead) { el.textContent = ''; const b = document.createElement('b'); b.textContent = out.split(/(?<=[.:])\s/)[0] || ''; el.append(b, ' ' + out.slice(b.textContent.length).trim()); }
      else el.textContent = out;
      el.__out = el.textContent.replace(/\s+/g, ' ').trim();
      const extra = terms.filter(t => t !== lead?.textContent.trim() && !out.includes(t));
      if (extra.length) { const s = document.createElement('span'); s.className = 'de-terms'; s.setAttribute('translate', 'no'); s.lang = 'de'; s.textContent = 'DE: ' + extra.join(' · '); el.append(' ', s); }
      el.__out = el.textContent.replace(/\s+/g, ' ').trim();
      for (const d of el.querySelectorAll('*')) d.__out = d.textContent.replace(/\s+/g, ' ').trim();
    }).catch(() => {}).finally(() => { tr.busy--; tr.onBusy(tr.busy); });
  }
}

async function translate(text) {
  if (tr.cache.has(text)) return tr.cache.get(text);
  // Abkürzungen wie FAZ, SMART, RAID, USV schützen
  const keep = []; const masked = text.replace(/\b[A-ZÄÖÜ]{2,}[0-9]*\b|\b\d+([.,]\d+)*\s?(€|%|Mbit\/s|GB|MB|TB|W|kWh|V|A|h|Tage?)?\b/g, m => { keep.push(m); return `[${keep.length - 1}]`; });
  let out = await tr.translator.translate(masked);
  out = out.replace(/\[(\d+)\]/g, (m, i) => keep[+i] ?? m);
  if (/\[\d+\]/.test(out) || keep.some(k => !out.includes(k))) out = await tr.translator.translate(text); // Sicherheitsnetz
  tr.cache.set(text, out); return out;
}
