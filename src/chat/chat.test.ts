import { describe, expect, it } from 'vitest';
import { cardTopic, sectionTopic } from '@/lib/askAi';
import { parseBlocks } from '@/components/AiText';
import { buildMessages, relevantSections, type Turn } from './chat';
import { LIMITS, systemPrompt } from './prompt';
import { findSections, getSection } from './sections';
import { readStream } from './transport';

const turn = (id: number, more: Partial<Turn> = {}): Turn => ({
  id,
  question: `Frage ${id}`,
  answer: `Antwort ${id}`,
  state: 'done',
  sections: [],
  ...more,
});

describe('Suche in den Lektionen', () => {
  it.each([
    ['Was bedeutet Schutzbedarf?', 'Schutzbedarf'],
    ['Was ist der Unterschied zwischen RAID 1 und RAID 5?', 'RAID'],
    ['Erkläre mir das OSI-Modell', 'OSI'],
    ['was ist ein lastenheft', 'Lastenheft'],
    ['Was ist Scrum', 'Scrum'],
  ])('%s', (question, title) => expect(findSections(question)[0].title).toContain(title));

  it.each(['Wie koche ich Nudeln?', 'wer ist der bundeskanzler', 'Gib mir ein Beispiel', ''])(
    'findet nichts Unpassendes: %s',
    (question) => expect(findSections(question)).toEqual([]),
  );

  it('nimmt zuerst den Abschnitt, aus dem gefragt wird, und merkt ihn sich für Nachfragen', () => {
    const topic = { ...sectionTopic('Lektion', 'Abschnitt'), section: 'fk06/l1/0' };
    expect(relevantSections('Gib mir ein Beispiel', topic)[0].id).toBe('fk06/l1/0');
    const sections = findSections('Was ist RAID?');
    expect(relevantSections('und warum?', undefined, turn(1, { sections }))).toEqual(sections);
  });
});

describe('Anfrage an die KI', () => {
  it('bleibt auch bei langen Texten in den Grenzen des Servers', () => {
    const long = { question: 'f'.repeat(500), answer: 'a'.repeat(9000) };
    const topic = cardTopic('x'.repeat(5000), 'y');
    const messages = buildMessages(
      [1, 2, 3, 4, 5].map((i) => turn(i, long)),
      turn(6, { ...long, topic }),
    );
    expect(messages.length).toBe(LIMITS.messages);
    expect(messages.map((m) => m.role).join()).toBe('user,assistant,user,assistant,user,assistant,user');
    expect(Math.max(...messages.map((m) => m.content.length))).toBeLessThanOrEqual(LIMITS.message);
    expect(messages.reduce((n, m) => n + m.content.length, 0)).toBeLessThanOrEqual(LIMITS.total);
  });

  it('nennt das Thema nur bei der ersten Frage dazu und lässt fehlgeschlagene Fragen weg', () => {
    const topic = cardTopic('Was ist RAID?', 'Verbund');
    expect(buildMessages([], turn(1, { topic })).at(-1)!.content).toContain('Meine Frage: Frage 1');
    expect(buildMessages([turn(1, { topic })], turn(2, { topic })).at(-1)!.content).toBe('Frage 2');
    expect(buildMessages([turn(1, { answer: '', state: 'failed' })], turn(2))).toHaveLength(1);
  });

  it('gibt der KI Lerntext und Sprache mit', () => {
    const text = systemPrompt({ sections: ['fk06/l1/0', 'fk99/l1/0'], lang: 'en' });
    expect(text).toContain(getSection('fk06/l1/0')!.title);
    expect(text).toContain('Englisch');
    expect(systemPrompt({ sections: [], lang: 'de' })).not.toContain('Auszüge');
  });
});

describe('Antwort lesen', () => {
  const stream = (text: string, size: number) => {
    const bytes = new TextEncoder().encode(text);
    return new ReadableStream<Uint8Array>({
      start(c) {
        for (let i = 0; i < bytes.length; i += size) c.enqueue(bytes.slice(i, i + size));
        c.close();
      },
    });
  };
  const event = (content: string, finish_reason: string | null = null) =>
    `data: ${JSON.stringify({ choices: [{ delta: { content }, finish_reason }] })}\n\n`;

  it.each([1, 7, 1000])('setzt sie auch aus Stücken von %i Byte richtig zusammen', async (size) => {
    const seen: string[] = [];
    const body = event('Schlüssel ') + event('für 5 €') + event('', 'length') + 'data: [DONE]\n\n';
    expect(await readStream(stream(body, size), (t) => seen.push(t))).toEqual({
      text: 'Schlüssel für 5 €',
      truncated: true,
    });
    expect(seen).toEqual(['Schlüssel ', 'Schlüssel für 5 €']);
  });

  it('versteht auch das ältere Format und übergeht kaputte Zeilen', async () => {
    const body = 'data: {"response":"Hal"}\n\ndata: {"resp\n\ndata: {"response":"lo"}';
    expect(await readStream(stream(body, 5), () => {})).toEqual({ text: 'Hallo', truncated: false });
  });

  it('erkennt Absätze, Listen und Code', () => {
    const text = 'Hallo\nWelt\n\n1. eins\n2. zwei\n\n- a\n* b\n\n```\nx = 1\n\ny = 2\n```\n## Titel';
    expect(parseBlocks(text).map((b) => b.kind)).toEqual(['p', 'ol', 'ul', 'code', 'p']);
    // Während des Schreibens ist ein Codeblock noch offen
    expect(parseBlocks('```\nx')).toEqual([{ kind: 'code', text: 'x' }]);
  });
});
