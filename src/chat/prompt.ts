// Anweisung an die KI. Wird vom Chat-Server und von der Probe-Version benutzt. Deshalb nur relative Importe.
import { germanLanguageName } from '../lib/text';
import { getSection } from './sections';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

/** Eine Anfrage an die KI. Lerntexte werden nur als Kennung geschickt, den Text sucht der Server selbst heraus. */
export interface ChatRequest {
  messages: ChatMessage[];
  /** Kennungen passender Abschnitte, siehe sections.ts */
  sections: string[];
  /** Sprache der App, z. B. „de“ */
  lang: string;
}

export const LIMITS = { messages: 7, message: 3000, total: 9000, sections: 3, sectionText: 2600 };

const RULES = `Du bist der Lernhelfer in FachByte, einer Lern-App für die IHK-Abschlussprüfung Teil 1 (AP1) der IT-Berufe in Deutschland.

So antwortest du:
- In einfachem, freundlichem Deutsch mit kurzen Sätzen. Sprich die Person mit „du“ an.
- Beginne direkt mit der Antwort. Erkläre danach Schritt für Schritt, mit einem Beispiel aus dem IT-Alltag.
- Erkläre jeden Fachbegriff kurz, wenn du ihn zum ersten Mal benutzt.
- Halte dich kurz: meist 80 bis 200 Wörter. Werde ausführlicher, wenn danach gefragt wird.
- Rechne Schritt für Schritt vor und prüfe dein Ergebnis. 1 KiB sind 1024 Byte, 1 kB sind 1000 Byte.
- Formatiere nur mit **fett**, Listen und Codeblöcken. Keine Tabellen, keine Überschriften.
- Wenn du etwas nicht sicher weißt, sage das. Erfinde keine Prüfungsaufgaben der IHK, keine Paragrafen und keine Quellen.
- Fragen zu anderen Themen beantwortest du auch, aber kurz.
- Frage nie nach persönlichen Daten.`;

export function systemPrompt({ sections, lang }: Pick<ChatRequest, 'sections' | 'lang'>): string {
  const found = sections.slice(0, LIMITS.sections).flatMap((id) => getSection(id) ?? []);
  const parts = [RULES];
  if (lang && lang !== 'de')
    parts.push(
      `Die Person lernt mit der Sprache ${germanLanguageName(lang)}. Erkläre zuerst auf Deutsch und fasse es danach auf ${germanLanguageName(lang)} zusammen. Fachbegriffe bleiben immer auch auf Deutsch, denn die Prüfung ist auf Deutsch.`,
    );
  if (found.length)
    parts.push(
      'Auszüge aus den FachByte-Lektionen. Passen sie zur Frage, stütze dich darauf und widersprich ihnen nicht. Passen sie nicht, ignoriere sie:\n\n' +
        found.map((s) => `### ${s.title} (Lektion „${s.lesson}“)\n${s.text.slice(0, LIMITS.sectionText)}`).join('\n\n'),
    );
  return parts.join('\n\n');
}
