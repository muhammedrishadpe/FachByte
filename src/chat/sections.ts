// Alle Abschnitte der Lektionen als einfacher Text, und die Suche darin.
// Wird von der App und vom Chat-Server (chat-server/) benutzt. Deshalb nur relative Importe.
import { readyFks } from '../content/catalog';
import { plainText } from '../lib/text';

export interface Section {
  /** z. B. „fk06/l1/0“ */
  id: string;
  /** Adresse der Lektion in der App */
  path: string;
  lesson: string;
  title: string;
  text: string;
}

export const sectionId = (fk: string, lesson: string, index: number) => `${fk}/${lesson}/${index}`;

const cache = new Map<string, Section>();

/** Ein Abschnitt. Der Text wird erst hier umgewandelt, damit der Chat-Server mit sehr wenig Rechenzeit auskommt. */
export function getSection(id: string): Section | undefined {
  const known = cache.get(id);
  if (known) return known;
  const [fk, lessonId, index] = id.split('/');
  const lesson = readyFks()
    .find((f) => f.id === fk)
    ?.data.lessons.find((l) => l.id === lessonId);
  const section = lesson?.sections[Number(index)];
  if (!lesson || !section) return undefined;
  const result: Section = {
    id,
    path: `/lernen/${fk}/${lessonId}`,
    lesson: lesson.title,
    title: plainText(section.h),
    text: plainText(section.body),
  };
  cache.set(id, result);
  return result;
}

const allSections = () =>
  readyFks().flatMap((f) =>
    f.data.lessons.flatMap((l) => l.sections.map((_, i) => getSection(sectionId(f.id, l.id, i))!)),
  );

// ---- Suche: seltene Wörter zählen mehr, Treffer in der Überschrift auch (vereinfachtes BM25)

const STOP = new Set(
  (
    'ab aber alle als also am an auch auf aus bei beim bin bitte bis da dann das dass dem den denn der des die dies diese ' +
    'dieser dir doch du ein eine einem einen einer eines einfach er erklär erkläre erklären es etwas frag für genau gib gibt ' +
    'hat heißt ich ihr im in ist ja kann kannst können man mehr mein meine mich mir mit nach nicht noch nur ob oder ohne sein ' +
    'sich sie sind so über um und uns unterschied vom von vor war warum was welche welcher welches wenn wer wie wieso ' +
    'wird wo wozu zu zum zur zwischen the is what does mean explain and of to beispiel bedeutet bedeuten thema frage'
  ).split(' '),
);

/** Wort auf eine Grundform kürzen: Umlaute vereinheitlichen, häufige Endungen weg */
const stem = (word: string) => {
  const w = word.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
  return w.length > 5 ? w.replace(/(en|er|es|em|e|n|s)$/, '') : w;
};

export const words = (text: string) =>
  (text.toLowerCase().match(/[\p{L}\d]{2,}/gu) ?? []).filter((w) => !STOP.has(w)).map(stem);

interface Entry {
  section: Section;
  counts: Map<string, number>;
  length: number;
}
let index: { entries: Entry[]; docs: Map<string, number>; average: number } | null = null;

function getIndex() {
  if (index) return index;
  const docs = new Map<string, number>();
  const entries = allSections().map((section) => {
    const list = words(section.text);
    for (const w of words(section.title)) list.push(w, w, w, w);
    for (const w of words(section.lesson)) list.push(w, w);
    const counts = new Map<string, number>();
    for (const w of list) counts.set(w, (counts.get(w) ?? 0) + 1);
    for (const w of counts.keys()) docs.set(w, (docs.get(w) ?? 0) + 1);
    return { section, counts, length: list.length };
  });
  index = { entries, docs, average: entries.reduce((sum, e) => sum + e.length, 0) / entries.length };
  return index;
}

/** Ab diesem Wert passt ein Abschnitt wirklich zur Frage */
const MIN_SCORE = 4;

/** Die passendsten Abschnitte zu einer Frage. Findet sich nichts Passendes, ist die Liste leer. */
export function findSections(query: string, limit = 3): Section[] {
  const { entries, docs, average } = getIndex();
  const terms = [...new Set(words(query))].slice(0, 40).map((term) => {
    // Zusammengesetzte Wörter: „Backup“ findet auch „Backupstrategie“, zählt dann aber weniger
    const forms = new Map([[term, 1]]);
    if (term.length >= 5) for (const w of docs.keys()) if (w !== term && w.includes(term)) forms.set(w, 0.6);
    return forms;
  });
  const scored = entries.map((e) => {
    let score = 0;
    for (const forms of terms) {
      let best = 0;
      for (const [form, weight] of forms) {
        const count = e.counts.get(form);
        if (!count) continue;
        const rare = Math.log(1 + entries.length / docs.get(form)!);
        const often = (count * 2.2) / (count + 1.2 * (0.4 + (0.6 * e.length) / average));
        best = Math.max(best, weight * rare * often);
      }
      score += best;
    }
    return { section: e.section, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const top = scored[0]?.score ?? 0;
  return scored
    .slice(0, limit)
    .filter((s) => s.score >= MIN_SCORE && s.score >= top * 0.45)
    .map((s) => s.section);
}
