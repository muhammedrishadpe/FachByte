// „KI fragen“: baut aus einem Thema oder einer Aufgabe eine fertige Frage und die Links zu den KI-Diensten.
// Die App selbst sendet nichts. Erst wenn jemand einen Dienst anklickt, öffnet der Browser dessen Seite.
import type { Question } from '@/content/types';
import { solutionText } from './grading';
import { germanLanguageName, plainText } from './text';

/** Wozu wird gefragt? */
export interface AskTopic {
  /** Kurzer Name für Knopf und Fenster */
  title: string;
  /** Worum es geht, als Text für die KI */
  context: string;
  /** Auftrag an die KI, wenn keine eigene Frage gestellt wird */
  task: string;
  /** Kennung des Abschnitts, siehe chat/sections.ts */
  section?: string;
}

export function sectionTopic(lesson: string, title: string, section?: string): AskTopic {
  return {
    title,
    section,
    context: `Thema: „${title}“ aus der Lektion „${lesson}“.`,
    task: 'Erkläre mir das Thema.',
  };
}

export function questionTopic(q: Question): AskTopic {
  const lines = [`Aufgabe: ${plainText(q.q)}`];
  if ('options' in q) lines.push(`Antworten: ${q.options.map(plainText).join(' / ')}`);
  lines.push(`Lösung: ${plainText(solutionText(q))}`);
  return { title: 'Aufgabe', context: lines.join('\n'), task: 'Erkläre mir, warum diese Lösung richtig ist.' };
}

export function cardTopic(front: string, back: string): AskTopic {
  return {
    title: 'Karteikarte',
    context: `Karteikarte: ${plainText(front)}\nAntwort: ${plainText(back)}`,
    task: 'Erkläre mir die Antwort.',
  };
}

export function calcTopic(kind: string, task?: { q: string; steps: string[] }): AskTopic {
  if (!task)
    return { title: kind, context: `Rechenart: ${kind}.`, task: 'Erkläre mir, wie ich das rechne, mit neuen Zahlen.' };
  return {
    title: 'Lösungsweg',
    context: `Rechenaufgabe: ${plainText(task.q)}\nLösungsweg: ${task.steps.map(plainText).join('; ')}`,
    task: 'Erkläre mir den Lösungsweg.',
  };
}

/** Die fertige Frage. lang = Sprache der App: Bei anderen Sprachen erklärt die KI zusätzlich in dieser Sprache. */
export function buildPrompt(topic: AskTopic, ownQuestion = '', lang = 'de'): string {
  const own = ownQuestion.trim();
  return [
    'Ich lerne für die IHK-Abschlussprüfung Teil 1 (AP1) der IT-Berufe.',
    topic.context,
    own ? `Meine Frage: ${own}` : topic.task,
    'Antworte in einfachem Deutsch, Schritt für Schritt und mit einem Beispiel aus dem IT-Alltag. ' +
      'Sag es, wenn du dir nicht sicher bist. Stelle mir am Ende eine kurze Kontrollfrage.',
    ...(lang && lang !== 'de'
      ? [`Erkläre es danach auch auf ${germanLanguageName(lang)}. Nenne die Fachbegriffe immer auf Deutsch.`]
      : []),
  ].join('\n\n');
}

export interface AiService {
  name: string;
  home: string;
  /** Adresse, die die Frage gleich einträgt. Fehlt sie, fügt man die kopierte Frage selbst ein. */
  prefill?: string;
  note?: string;
}

// Die Links mit Frage sind von den Anbietern nicht offiziell dokumentiert und können sich ändern.
// Deshalb wird die Frage immer zusätzlich kopiert. Gemini bietet keinen solchen Link an (Stand Dezember 2026).
export const AI_SERVICES: AiService[] = [
  { name: 'ChatGPT', home: 'https://chatgpt.com/', prefill: 'https://chatgpt.com/?q=' },
  { name: 'Claude', home: 'https://claude.ai/new', prefill: 'https://claude.ai/new?q=', note: 'ab 18 Jahren' },
  { name: 'Gemini', home: 'https://gemini.google.com/app' },
];

/** Längere Adressen nehmen die Dienste nicht zuverlässig an */
export const MAX_ENCODED = 2000;

export function serviceUrl(service: AiService, prompt: string): string {
  const encoded = encodeURIComponent(prompt);
  return service.prefill && encoded.length <= MAX_ENCODED ? service.prefill + encoded : service.home;
}
