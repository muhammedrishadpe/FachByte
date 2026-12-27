// Zeigt die Antwort der KI an: Absätze, Listen, Fettdruck und Code.
// Baut nur React-Elemente aus Text, nie HTML. So kann eine Antwort nichts in die Seite einschleusen.
import type { ReactNode } from 'react';

type Block =
  { kind: 'p'; text: string } | { kind: 'code'; text: string } | { kind: 'ul' | 'ol'; items: string[]; start?: number };

export function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  let code: string[] | null = null;
  let gap = true;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) {
      if (code) blocks.push({ kind: 'code', text: code.join('\n') });
      code = code ? null : [];
      gap = true;
      continue;
    }
    if (code) {
      code.push(line);
      continue;
    }
    if (!line.trim() || /^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      gap = true;
      continue;
    }
    const last = blocks.at(-1);
    const bullet = line.match(/^\s*[-*•]\s+(.*)/);
    const number = line.match(/^\s*(\d+)[.)]\s+(.*)/);
    if (bullet || number) {
      const kind = bullet ? 'ul' : 'ol';
      const item = bullet ? bullet[1] : number![2];
      if (last?.kind === kind) last.items.push(item);
      else blocks.push({ kind, items: [item], ...(number && { start: Number(number[1]) }) });
    } else if (!gap && last?.kind === 'p') last.text += '\n' + line;
    else if (/^\s+/.test(line) && last && 'items' in last) last.items[last.items.length - 1] += '\n' + line.trim();
    else blocks.push({ kind: 'p', text: line.replace(/^#{1,6}\s+(.*?)\s*#*$/, '**$1**') });
    gap = false;
  }
  if (code) blocks.push({ kind: 'code', text: code.join('\n') });
  return blocks;
}

/** **fett** und `Code` innerhalb einer Zeile */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    if (i % 2 === 0) return part;
    return part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : <b key={i}>{part.slice(2, -2)}</b>;
  });
}

export function AiText({ text }: { text: string }) {
  return (
    <div className="ai-text">
      {parseBlocks(text).map((b, i) => {
        if (b.kind === 'code')
          return (
            <pre key={i} tabIndex={0}>
              {b.text}
            </pre>
          );
        if (b.kind === 'p') return <p key={i}>{inline(b.text)}</p>;
        const List = b.kind;
        return (
          <List key={i} start={b.start}>
            {b.items.map((item, k) => (
              <li key={k}>{inline(item)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
