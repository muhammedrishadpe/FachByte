// Zustand des KI-Chats. Der Verlauf bleibt nur im Arbeitsspeicher und ist nach dem Neuladen weg.
import { create } from 'zustand';
import type { AskTopic } from '@/lib/askAi';
import { useStore } from '@/state/store';
import { LIMITS, type ChatMessage, type ChatRequest } from './prompt';
import { findSections, getSection, type Section } from './sections';
import { ask, ChatError, type ChatErrorCode } from './transport';

export interface Turn {
  id: number;
  question: string;
  topic?: AskTopic;
  answer: string;
  state: 'running' | 'done' | 'stopped' | ChatErrorCode;
  truncated?: boolean;
  /** passende Abschnitte zum Nachlesen */
  sections: Section[];
}

interface ChatStore {
  open: boolean;
  /** Thema, zu dem gerade gefragt wird */
  topic?: AskTopic;
  turns: Turn[];
  show(topic?: AskTopic): void;
  close(): void;
  clearTopic(): void;
  reset(): void;
  send(question: string): Promise<void>;
  stop(): void;
}

let controller: AbortController | null = null;
let nextId = 1;

export const useChat = create<ChatStore>()((set, get) => ({
  open: false,
  turns: [],
  show: (topic) => set((s) => ({ open: true, topic: topic ?? s.topic })),
  close: () => set({ open: false }),
  clearTopic: () => set({ topic: undefined }),
  reset() {
    controller?.abort();
    set({ turns: [], topic: undefined });
  },
  stop: () => controller?.abort(),
  async send(question) {
    const { turns, topic } = get();
    if (turns.at(-1)?.state === 'running') return;
    const sections = relevantSections(question, topic, turns.at(-1));
    const turn: Turn = { id: nextId++, question, topic, answer: '', state: 'running', sections };
    const update = (change: Partial<Turn>) =>
      set((s) => ({ turns: s.turns.map((t) => (t.id === turn.id ? { ...t, ...change } : t)) }));
    set({ turns: [...turns, turn] });
    const mine = (controller = new AbortController());
    try {
      const request: ChatRequest = {
        messages: buildMessages(turns, turn),
        sections: sections.map((s) => s.id),
        lang: useStore.getState().data.lang || 'de',
      };
      const answer = await ask(request, (text) => !mine.signal.aborted && update({ answer: text }), mine.signal);
      update({ answer: answer.text, truncated: answer.truncated, state: 'done' });
    } catch (e) {
      update({ state: mine.signal.aborted ? 'stopped' : e instanceof ChatError ? e.code : 'failed' });
    }
  },
}));

/** Abschnitt des Themas zuerst, dann Treffer zur Frage. Kurze Nachfragen („und warum?“) nutzen die letzten Treffer. */
export function relevantSections(question: string, topic?: AskTopic, last?: Turn): Section[] {
  const own = topic?.section ? getSection(topic.section) : undefined;
  const found = findSections(own ? question : `${question} ${topic?.context ?? ''}`);
  const base = found.length || topic !== last?.topic ? found : (last?.sections ?? []);
  return [...new Set([...(own ? [own] : []), ...base])].slice(0, LIMITS.sections);
}

const cut = (text: string, max: number) => (text.length > max ? text.slice(0, max) + ' …' : text);

/** Verlauf für die KI: die letzten Fragen und Antworten, gekürzt, und die neue Frage mit ihrem Thema */
export function buildMessages(earlier: Turn[], turn: Turn): ChatMessage[] {
  const history = earlier
    .filter((t) => t.answer)
    .slice(-(LIMITS.messages - 1) / 2)
    .flatMap((t): ChatMessage[] => [
      { role: 'user', content: cut(t.question, 500) },
      { role: 'assistant', content: cut(t.answer, 1200) },
    ]);
  const isNewTopic = turn.topic && earlier.at(-1)?.topic !== turn.topic;
  const content = isNewTopic ? `${cut(turn.topic!.context, 2200)}\n\nMeine Frage: ${turn.question}` : turn.question;
  return [...history, { role: 'user', content }];
}
