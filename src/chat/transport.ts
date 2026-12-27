// Schickt eine Anfrage an die KI und liefert die Antwort Stück für Stück.
// Website: eigener Chat-Server bei Cloudflare (chat-server/). Probe-Version als Artifact: Claude im Konto der Person.
import { systemPrompt, type ChatRequest } from './prompt';

/** limit = Tageslimit erreicht, busy = kurz zu viele Anfragen, denied = nicht erlaubt, failed = alles andere */
export type ChatErrorCode = 'limit' | 'busy' | 'denied' | 'failed';

export class ChatError extends Error {
  constructor(readonly code: ChatErrorCode) {
    super(code);
  }
}

export interface Answer {
  text: string;
  /** Antwort war zu lang und wurde abgeschnitten */
  truncated: boolean;
}

export const chatAvailable = __CHAT_URL__ !== '' || __ARTIFACT__;

type Ask = (request: ChatRequest, onText: (text: string) => void, signal: AbortSignal) => Promise<Answer>;

export const ask: Ask = (...args) => (__ARTIFACT__ ? askClaude(...args) : askServer(...args));

const askServer: Ask = async (request, onText, signal) => {
  let res: Response;
  try {
    res = await fetch(__CHAT_URL__, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      signal,
    });
  } catch (e) {
    if (signal.aborted) throw e;
    throw new ChatError('failed');
  }
  if (!res.ok || !res.body) {
    const { error } = (await res.json().catch(() => ({}))) as { error?: string };
    throw new ChatError(error === 'limit' || error === 'busy' ? error : 'failed');
  }
  const answer = await readStream(res.body, onText);
  if (!answer.text.trim()) throw new ChatError('failed');
  return answer;
};

interface StreamEvent {
  response?: string;
  choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
}

/** Liest „data: {…}“-Zeilen (Server-Sent Events) und setzt die Antwort zusammen */
export async function readStream(body: ReadableStream<Uint8Array>, onText: (text: string) => void): Promise<Answer> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = '';
  let text = '';
  let truncated = false;
  const readLine = (line: string) => {
    if (!line.startsWith('data:')) return;
    const data = line.slice(5).trim();
    if (!data || data === '[DONE]') return;
    let event: StreamEvent;
    try {
      event = JSON.parse(data) as StreamEvent;
    } catch {
      return; // unvollständige Zeile am Ende einer abgebrochenen Verbindung
    }
    const choice = event.choices?.[0];
    if (choice?.finish_reason === 'length') truncated = true;
    const piece = choice?.delta?.content ?? event.response ?? '';
    if (piece) onText((text += piece));
  };
  for (;;) {
    const { done, value } = await reader.read();
    rest += done ? decoder.decode() : decoder.decode(value, { stream: true });
    const lines = rest.split(/\r?\n/);
    rest = done ? '' : lines.pop()!;
    lines.forEach(readLine);
    if (done) return { text, truncated };
  }
}

type Sample = (
  input: { role: 'user' | 'assistant'; content: string }[],
  options: { onText(update: { text: string }): void; signal: AbortSignal; cache: false },
) => Promise<Answer>;

const askClaude: Ask = async (request, onText, signal) => {
  const runtime = window.claude as { use(name: 'sample'): Promise<Sample | null> } | undefined;
  const sample = await runtime?.use('sample');
  if (!sample) throw new ChatError('failed');
  try {
    return await sample([{ role: 'user', content: systemPrompt(request) }, ...request.messages], {
      cache: false,
      signal,
      onText: ({ text }) => onText(text),
    });
  } catch (e) {
    const { code } = e as { code?: string };
    if (code === 'rate_limited') throw new ChatError('busy');
    if (code === 'not_granted' || code === 'sampling_disabled') throw new ChatError('denied');
    throw new ChatError('failed');
  }
};
