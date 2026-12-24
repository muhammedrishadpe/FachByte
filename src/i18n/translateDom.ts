// Übersetzt die angezeigte Seite direkt im DOM, sobald eine andere Sprache als Deutsch aktiv ist.
//
// Zwei Arten von Inhalten:
// 1. Von React gezeichnete Texte: Hier wird nur der Text eines Textknotens ersetzt (nodeValue).
//    React behält seine Knoten und schreibt bei Änderungen wieder Deutsch hinein; das bemerkt der
//    MutationObserver und übersetzt neu.
// 2. Lerninhalte als HTML (Elemente mit data-html): Hier wird Satz für Satz der ganze Absatz übersetzt,
//    damit die Grammatik stimmt. Fett gedruckte Fachbegriffe bleiben zusätzlich auf Deutsch sichtbar.
import { translateAsync, useI18n } from './translator';

const SKIP =
  'script,style,svg,input,textarea,code,.logo,.brand-name,.formel,.mono,.steps,[translate="no"],.cd,.big,.nr,.pn,.no,.np,.gantt,.de-terms,.clock,[data-tr]';
const INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'SPAN', 'A', 'SUB', 'SUP', 'BR', 'SMALL', 'U', 'CODE']);
const ATTRS = ['aria-label', 'placeholder'];
const hasWords = (s: string | null) => !!s && /\p{L}{2,}/u.test(s);

let generation = 0;
const textNodes = new Map<Text, { src: string; out: string }>();
/** übersetzte Absätze: Original-HTML und übersetztes HTML (markiert mit data-tr) */
const blocks = new Map<Element, { original: string; out: string | null }>();
const attrs = new Map<Element, Record<string, { src: string; out: string }>>();

const active = () => useI18n.getState().status === 'on';

function translateTextNode(node: Text) {
  const src = node.nodeValue ?? '';
  const known = textNodes.get(node);
  if (known && src === known.out) return; // eigene Änderung
  if (!hasWords(src)) return;
  const gen = generation;
  const lead = src.match(/^\s*/)![0];
  const tail = src.match(/\s*$/)![0];
  void translateAsync(src.trim()).then((out) => {
    if (gen !== generation || node.nodeValue !== src || out === src.trim()) return;
    const full = lead + out + tail;
    textNodes.set(node, { src, out: full });
    node.nodeValue = full;
  });
}

function translateAttrs(el: Element) {
  for (const name of ATTRS) {
    const src = el.getAttribute(name);
    const known = attrs.get(el)?.[name];
    if (!hasWords(src) || (known && known.out === src)) continue;
    const gen = generation;
    void translateAsync(src!).then((out) => {
      if (gen !== generation || el.getAttribute(name) !== src) return;
      attrs.set(el, { ...attrs.get(el), [name]: { src: src!, out } });
      el.setAttribute(name, out);
    });
  }
}

/** Absatz aus Text und einfachen Inline-Elementen (nur in HTML-Lerninhalten) */
function isTextBlock(el: Element): boolean {
  let ownText = false;
  for (const n of el.childNodes) {
    if (n.nodeType === Node.TEXT_NODE && hasWords(n.nodeValue)) ownText = true;
    if (n.nodeType === Node.ELEMENT_NODE) {
      const c = n as Element;
      if (!INLINE.has(c.tagName) || c.matches(SKIP) || c.querySelector(`${SKIP},input,select,button`)) return false;
    }
  }
  return ownText;
}

function translateBlock(el: Element) {
  if (blocks.has(el)) return;
  const original = el.innerHTML;
  const source = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  // Fachbegriffe: fett, kurz, kein ganzer Satz
  const terms = [...el.querySelectorAll(':scope > b, :scope > strong')]
    .map((b) => b.textContent?.trim() ?? '')
    .filter((t) => hasWords(t) && t.length < 60 && !/[.!?:]$/.test(t));
  const first = el.firstElementChild;
  const leadBold =
    !!first && el.firstChild === first && first.matches('b,strong') && /[.:]$/.test(first.textContent?.trim() ?? '');
  const gen = generation;
  const entry = { original, out: null as string | null };
  blocks.set(el, entry);
  el.setAttribute('data-tr', '');
  void translateAsync(source).then((out) => {
    if (gen !== generation || !el.isConnected || el.innerHTML !== original || out === source) {
      if (blocks.get(el) === entry) {
        blocks.delete(el);
        el.removeAttribute('data-tr');
      }
      return;
    }
    el.textContent = '';
    if (leadBold) {
      // „Merke:“, „Beispiel:“ usw. bleiben fett
      const [head, ...rest] = out.split(/(?<=[.:])\s/);
      const b = document.createElement('b');
      b.textContent = head;
      el.append(b, ' ' + rest.join(' '));
    } else {
      el.textContent = out;
    }
    const missing = terms.filter((t) => !out.includes(t));
    if (missing.length) {
      const chip = document.createElement('span');
      chip.className = 'de-terms';
      chip.lang = 'de';
      chip.translate = false;
      chip.textContent = 'DE: ' + missing.join(' · ');
      el.append(' ', chip);
    }
    entry.out = el.innerHTML;
  });
}

/** Hat React den Inhalt eines übersetzten Absatzes ersetzt? Dann neu übersetzen. */
function blockChanged(el: Element): boolean {
  const entry = blocks.get(el);
  if (!entry || el.innerHTML === entry.out || el.innerHTML === entry.original) return false;
  blocks.delete(el);
  el.removeAttribute('data-tr');
  return true;
}

function visit(node: Node, inHtml: boolean) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!node.parentElement?.closest(SKIP)) translateTextNode(node as Text);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as Element;
  if (el.matches(SKIP) || el.closest(SKIP)) return;
  translateAttrs(el);
  const html = inHtml || el.hasAttribute('data-html');
  if (html && isTextBlock(el)) return translateBlock(el);
  for (const child of el.childNodes) visit(child, html);
}

/** Alles unterhalb von root übersetzen (nur wenn eine Übersetzung aktiv ist) */
export function translateTree(root: Node) {
  if (!active()) return;
  const el = root.nodeType === Node.ELEMENT_NODE ? (root as Element) : root.parentElement;
  visit(root, !!el?.closest('[data-html]'));
}

/** Zurück zum deutschen Original */
export function restoreOriginal() {
  generation++;
  for (const [node, { src, out }] of textNodes) if (node.nodeValue === out) node.nodeValue = src;
  for (const [el, { original, out }] of blocks) {
    if (el.isConnected && out !== null && el.innerHTML === out) el.innerHTML = original;
    el.removeAttribute('data-tr');
  }
  for (const [el, map] of attrs)
    for (const [name, { src, out }] of Object.entries(map))
      if (el.getAttribute(name) === out) el.setAttribute(name, src);
  textNodes.clear();
  blocks.clear();
  attrs.clear();
}

/** Beobachtet die ganze Seite und übersetzt neue oder geänderte Texte */
export function startDomTranslation(root: HTMLElement = document.body) {
  const pending = new Set<Node>();
  let scheduled = false;
  const flush = () => {
    scheduled = false;
    const nodes = [...pending];
    pending.clear();
    for (const n of nodes) if (n.isConnected) translateTree(n);
  };
  const observer = new MutationObserver((records) => {
    if (!active()) return;
    for (const r of records) {
      if (r.type === 'characterData') pending.add(r.target);
      else if (r.target instanceof Element && r.target.hasAttribute('data-tr')) {
        if (blockChanged(r.target)) pending.add(r.target);
      } else r.addedNodes.forEach((n) => pending.add(n));
    }
    if (!scheduled) {
      scheduled = true;
      queueMicrotask(flush);
    }
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  // Sprachwechsel: Original wiederherstellen und neu übersetzen
  let last = useI18n.getState().status;
  const unsubscribe = useI18n.subscribe((s) => {
    if (s.status === last) return;
    last = s.status;
    if (s.status === 'on') translateTree(root);
    else restoreOriginal();
  });
  return () => {
    observer.disconnect();
    unsubscribe();
  };
}
