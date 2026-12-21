// Übersetzung direkt im Browser mit der eingebauten Translator API (Chrome, Edge).
// Das Sprachmodell läuft auf dem Gerät: Es werden keine Texte an Server geschickt und keine Übersetzungen gespeichert.
// Ausgangssprache ist immer Deutsch, denn die Prüfung ist auf Deutsch.
import { create } from 'zustand';

export const SOURCE_LANG = 'de';

/** Sprachen in der Auswahl. Ob eine davon direkt geht, entscheidet der Browser. */
export const LANGUAGES = [
  'de',
  'en',
  'ar',
  'bg',
  'bn',
  'cs',
  'da',
  'el',
  'es',
  'fi',
  'fr',
  'hi',
  'hr',
  'hu',
  'id',
  'it',
  'he',
  'ja',
  'kn',
  'ko',
  'lt',
  'ml',
  'mr',
  'nl',
  'no',
  'pl',
  'pt',
  'ro',
  'ru',
  'sk',
  'sl',
  'sv',
  'ta',
  'te',
  'th',
  'tr',
  'uk',
  'vi',
  'zh',
  'zh-Hant',
] as const;
const RTL = ['ar', 'he', 'fa', 'ur'];

/** Name einer Sprache in ihrer eigenen Schrift, z. B. „Українська“ */
export function languageName(code: string): string {
  try {
    const name = new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code;
    return name.charAt(0).toLocaleUpperCase(code) + name.slice(1);
  } catch {
    return code;
  }
}

// ---- Typen der Browser-API (noch nicht in TypeScript enthalten) ----
interface BrowserTranslator {
  translate(text: string): Promise<string>;
  destroy?(): void;
}
interface TranslatorApi {
  availability(o: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<'available' | 'downloadable' | 'downloading' | 'unavailable'>;
  create(o: {
    sourceLanguage: string;
    targetLanguage: string;
    monitor?(m: EventTarget): void;
  }): Promise<BrowserTranslator>;
}
const api = (): TranslatorApi | undefined => (globalThis as unknown as { Translator?: TranslatorApi }).Translator;

export type TranslationStatus =
  | 'off' // Deutsch, nichts zu tun
  | 'preparing'
  | 'downloading'
  | 'on'
  | 'needs-click' // Browser verlangt einen Klick, bevor das Sprachpaket lädt
  | 'unsupported'; // Browser oder Sprache wird nicht unterstützt

interface I18nState {
  lang: string;
  status: TranslationStatus;
  progress: number;
}

export const useI18n = create<I18nState>(() => ({ lang: SOURCE_LANG, status: 'off', progress: 0 }));

let translator: BrowserTranslator | null = null;
const cache = new Map<string, string>();
const pending = new Set<string>();
let queue: Promise<unknown> = Promise.resolve();

/** Sprache umschalten. Für einen Download muss das aus einem Klick heraus passieren (Vorgabe des Browsers). */
export async function switchLanguage(lang: string): Promise<TranslationStatus> {
  translator?.destroy?.();
  translator = null;
  cache.clear();
  pending.clear();
  const setStatus = (status: TranslationStatus, extra: Partial<I18nState> = {}) =>
    useI18n.setState({ status, ...extra });
  document.documentElement.lang = SOURCE_LANG;
  document.documentElement.dir = 'ltr';

  if (lang === SOURCE_LANG) {
    setStatus('off', { lang });
    return 'off';
  }
  const browserApi = api();
  if (!browserApi) {
    setStatus('unsupported', { lang });
    return 'unsupported';
  }
  setStatus('preparing', { lang, progress: 0 });
  try {
    const availability = await browserApi.availability({ sourceLanguage: SOURCE_LANG, targetLanguage: lang });
    if (availability === 'unavailable') {
      setStatus('unsupported');
      return 'unsupported';
    }
    translator = await browserApi.create({
      sourceLanguage: SOURCE_LANG,
      targetLanguage: lang,
      monitor(m) {
        m.addEventListener('downloadprogress', (e) =>
          setStatus('downloading', { progress: (e as ProgressEvent).loaded }),
        );
      },
    });
  } catch (e) {
    const status = (e as Error)?.name === 'NotAllowedError' ? 'needs-click' : 'unsupported';
    setStatus(status);
    return status;
  }
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang.split('-')[0]) ? 'rtl' : 'ltr';
  setStatus('on');
  return 'on';
}

// Zahlen, Einheiten und Abkürzungen (FAZ, RAID, USV …) werden vor der Übersetzung geschützt
const PROTECTED = /\{\w+\}|\b[A-ZÄÖÜ]{2,}\d*\b|-?\b\d+(?:[.,]\d+)*\s?(?:€|%|Mbit\/s|GB|MB|TB|kWh|W|V|A)?(?![\w])/g;

async function translateNow(text: string): Promise<string> {
  if (!translator) return text;
  const kept: string[] = [];
  const masked = text.replace(PROTECTED, (m) => {
    kept.push(m);
    return `[${kept.length - 1}]`;
  });
  let out = await translator.translate(masked);
  out = out.replace(/\[(\d+)\]/g, (m, i) => kept[Number(i)] ?? m);
  // Sicherheitsnetz: Wenn ein geschützter Teil verloren ging, ohne Schutz übersetzen
  if (/\[\d+\]/.test(out) || kept.some((k) => !out.includes(k))) out = await translator.translate(text);
  return out;
}

/**
 * Gibt die Übersetzung zurück, wenn sie schon da ist, sonst den deutschen Text.
 * Fehlende Übersetzungen werden im Hintergrund geholt (nacheinander, wie es die API verlangt).
 */
export function translateText(text: string, onReady?: () => void): string {
  if (useI18n.getState().status !== 'on' || !/\p{L}{2,}/u.test(text)) return text;
  const hit = cache.get(text);
  if (hit !== undefined) return hit;
  if (!pending.has(text)) {
    pending.add(text);
    queue = queue
      .then(() => translateNow(text))
      .then((out) => {
        cache.set(text, out);
        onReady?.();
      })
      .catch(() => {
        cache.set(text, text);
        onReady?.();
      })
      .finally(() => pending.delete(text));
  }
  return text;
}

/** Wartet, bis eine Übersetzung da ist (für HTML-Inhalte) */
export function translateAsync(text: string): Promise<string> {
  return new Promise((resolve) => {
    const now = translateText(text, () => resolve(cache.get(text) ?? text));
    if (cache.has(text) || useI18n.getState().status !== 'on') resolve(now);
  });
}
