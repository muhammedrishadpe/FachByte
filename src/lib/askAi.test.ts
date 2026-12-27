import { describe, expect, it } from 'vitest';
import { readyFks } from '@/content/catalog';
import { AI_SERVICES, buildPrompt, cardTopic, MAX_ENCODED, questionTopic, sectionTopic, serviceUrl } from './askAi';
import { plainText } from './text';

const [chatgpt, , gemini] = AI_SERVICES;

describe('KI fragen', () => {
  it('wandelt Lerninhalte in lesbaren Text um', () => {
    expect(plainText('<p>A &amp; <b>B</b></p><ul><li>eins</li><li>zwei</li></ul>')).toBe('A & B\neins\nzwei');
    expect(plainText('wenn a < b und b > c')).toBe('wenn a < b und b > c');
  });

  it('eigene Frage ersetzt den Standardauftrag', () => {
    const topic = sectionTopic('Schutzziele und Bedrohungen', 'Die drei Schutzziele');
    expect(buildPrompt(topic)).toContain(topic.task);
    const own = buildPrompt(topic, '  Was ist der Unterschied zu Authentizität? ');
    expect(own).toContain('Meine Frage: Was ist der Unterschied zu Authentizität?');
    expect(own).toContain('Die drei Schutzziele');
    expect(own).not.toContain(topic.task);
  });

  it('erklärt bei anderer App-Sprache zusätzlich in dieser Sprache', () => {
    const topic = cardTopic('Was ist RAID?', 'Verbund aus Festplatten');
    expect(buildPrompt(topic, '', 'en')).toContain('auch auf Englisch');
    expect(buildPrompt(topic, '', 'de')).not.toContain('auch auf');
    expect(buildPrompt(topic, '', '')).not.toContain('auch auf');
  });

  it('gibt die Frage im Link mit, wenn der Dienst das kann und sie kurz genug ist', () => {
    expect(new URL(serviceUrl(chatgpt, 'Größe & Maß?')).searchParams.get('q')).toBe('Größe & Maß?');
    expect(serviceUrl(chatgpt, 'ä'.repeat(MAX_ENCODED))).toBe(chatgpt.home);
    expect(serviceUrl(gemini, 'kurz')).toBe(gemini.home);
  });

  it('jeder Abschnitt passt in den Link, Aufgaben enthalten Lösung und kein HTML', () => {
    for (const f of readyFks()) {
      for (const l of f.data.lessons)
        for (const s of l.sections) {
          const url = serviceUrl(chatgpt, buildPrompt(sectionTopic(l.title, plainText(s.h)), '', 'en'));
          expect(url, `${f.id} ${l.id} ${s.h}`).not.toBe(chatgpt.home);
        }
      for (const q of f.data.questions) {
        const { context } = questionTopic(q);
        expect(context, q.id).toMatch(/^Aufgabe: [^]+\nLösung: ./);
        expect(context, q.id).not.toMatch(/<\/?(b|p|pre|br|code|table|td|tr|ul|li|div|span)\b|&(amp|lt|gt|nbsp);/);
      }
    }
  });
});
