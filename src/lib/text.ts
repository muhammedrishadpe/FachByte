// HTML aus den eigenen Lerninhalten in einfachen Text umwandeln (für KI-Fragen und die Suche).

const ENTITIES: Record<string, string> = { '&nbsp;': ' ', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&amp;': '&' };

export const plainText = (html: string) =>
  html
    .replace(/<br\s*\/?>|<\/(p|div|li|tr|pre|h\d)>/g, '\n')
    .replace(/<\/t[dh]>/g, ' | ')
    // nur echte Tags entfernen, damit „a < b“ in Aufgaben erhalten bleibt
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&(nbsp|lt|gt|quot|amp);/g, (e) => ENTITIES[e])
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ ?\n\s*/g, '\n')
    .trim();

/** Name einer Sprache auf Deutsch, z. B. „Englisch“ */
export function germanLanguageName(code: string): string {
  try {
    return new Intl.DisplayNames(['de'], { type: 'language' }).of(code) ?? code;
  } catch {
    return code;
  }
}
