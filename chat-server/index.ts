// Chat-Server für FachByte (Cloudflare Worker). Nimmt eine Frage an, prüft sie und fragt die KI von Cloudflare.
// Der Server speichert nichts und schreibt keine Fragen in Protokolle.
import { LIMITS, systemPrompt, type ChatMessage, type ChatRequest } from '../src/chat/prompt';

const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const MAX_ANSWER_TOKENS = 900;
const MAX_BODY = 40_000;

export interface Env {
  /** Adressen, von denen der Chat benutzt werden darf, mit Komma getrennt */
  ORIGINS: string;
  AI: { run(model: string, input: object): Promise<ReadableStream<Uint8Array>> };
  LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('origin') ?? '';
    if (!env.ORIGINS.split(',').includes(origin)) return new Response(null, { status: 403 });
    const headers = {
      'access-control-allow-origin': origin,
      vary: 'origin',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    };
    const fail = (status: number, error: string) => Response.json({ error }, { status, headers });

    if (request.method === 'OPTIONS')
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          'access-control-allow-methods': 'POST',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '86400',
        },
      });
    if (request.method !== 'POST') return fail(405, 'method');

    const { success } = await env.LIMITER.limit({ key: visitorKey(request.headers.get('cf-connecting-ip') ?? '') });
    if (!success) return fail(429, 'busy');

    const chat = await readRequest(request);
    if (!chat) return fail(400, 'invalid');

    try {
      const answer = await env.AI.run(MODEL, {
        messages: [{ role: 'system', content: systemPrompt(chat) }, ...chat.messages],
        max_completion_tokens: MAX_ANSWER_TOKENS,
        // Ohne langes Nachdenken: schneller, und das Tageslimit reicht für mehr Fragen
        chat_template_kwargs: { enable_thinking: false },
        stream: true,
      });
      return new Response(answer, { headers: { ...headers, 'content-type': 'text/event-stream; charset=utf-8' } });
    } catch (e) {
      const error = errorCode(e);
      return fail(error === 'failed' ? 502 : 429, error);
    }
  },
};

/** Ein Anschluss zählt als eine Person. Bei IPv6 hat jeder Anschluss sehr viele Adressen mit gleichem Anfang (/64). */
export function visitorKey(ip: string): string {
  if (!ip.includes(':')) return ip;
  const [start = '', end = ''] = ip.split('::');
  const head = start.split(':').filter(Boolean);
  const tail = end.split(':').filter(Boolean);
  const zeros = Array<string>(Math.max(0, 8 - head.length - tail.length)).fill('0');
  return [...head, ...zeros, ...tail]
    .slice(0, 4)
    .map((part) => part.replace(/^0+(?=.)/, ''))
    .join(':');
}

/** Meldungen von Workers AI: 3036 = Tageslimit verbraucht, 3040 = gerade überlastet */
export function errorCode(e: unknown): 'limit' | 'busy' | 'failed' {
  const text = e instanceof Error ? `${e.name} ${e.message}` : String(e);
  if (/\b3036\b|daily free allocation/i.test(text)) return 'limit';
  if (/\b3040\b|out of capacity/i.test(text)) return 'busy';
  return 'failed';
}

async function readRequest(request: Request): Promise<ChatRequest | null> {
  const size = Number(request.headers.get('content-length') ?? NaN);
  if (!(size <= MAX_BODY)) return null;
  try {
    return parseRequest(await request.json());
  } catch {
    return null;
  }
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/** Lässt nur genau das durch, was die App sendet. Alles andere ergibt null. */
export function parseRequest(value: unknown): ChatRequest | null {
  if (!isObject(value)) return null;
  const { messages, sections, lang } = value;

  if (!Array.isArray(messages) || messages.length > LIMITS.messages || messages.length % 2 === 0) return null;
  const clean: ChatMessage[] = [];
  for (const [i, m] of messages.entries()) {
    // Frage und Antwort wechseln sich ab, am Anfang und am Ende steht eine Frage
    const role = i % 2 === 0 ? 'user' : 'assistant';
    if (!isObject(m) || m.role !== role || typeof m.content !== 'string') return null;
    if (!m.content.trim() || m.content.length > LIMITS.message) return null;
    clean.push({ role, content: m.content });
  }
  if (clean.reduce((sum, m) => sum + m.content.length, 0) > LIMITS.total) return null;

  if (!Array.isArray(sections) || sections.length > LIMITS.sections) return null;
  if (!sections.every((s): s is string => typeof s === 'string' && /^fk\d\d\/[a-z0-9-]{1,20}\/\d{1,2}$/.test(s)))
    return null;

  if (typeof lang !== 'string' || !/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(lang)) return null;
  return { messages: clean, sections, lang };
}
