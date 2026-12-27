// KI-Chat: auf dem Laptop rechts neben dem Lerninhalt, auf dem Handy über den ganzen Bildschirm.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useChat, type Turn } from '@/chat/chat';
import { chatAvailable } from '@/chat/transport';
import type { AskTopic } from '@/lib/askAi';
import { AiText } from './AiText';
import { AskDialog } from './AskAi';
import { AskIcon } from './Icons';

const EXAMPLES = ['Was ist der Unterschied zwischen RAID 1 und RAID 5?', 'Was bedeutet Schutzbedarf?', 'Frag mich ab!'];
const TOPIC_EXAMPLES = ['Erkläre es mir ganz einfach', 'Gib mir ein Beispiel', 'Welche Fehler sind typisch?'];

/** Ersatzthema, wenn ohne Lektion gefragt wird und die Person zu ChatGPT & Co. wechselt */
const GENERAL: AskTopic = { title: 'AP1', context: 'Thema: AP1 allgemein.', task: 'Hilf mir beim Lernen.' };

const ERRORS = {
  limit: 'Das kostenlose Tageslimit ist erreicht. Morgen geht es hier weiter.',
  busy: 'Gerade kommen zu viele Fragen an. Warte bitte eine Minute.',
  denied: 'Die KI ist hier nicht freigegeben.',
  failed: 'Die KI ist gerade nicht erreichbar. Prüfe deine Internetverbindung und versuche es noch einmal.',
};

export function Chat() {
  const open = useChat((s) => s.open);
  const { pathname } = useLocation();
  const button = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) button.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // In der Prüfung gibt es keine Hilfe, wie in der echten AP1
  if (!chatAvailable || pathname.startsWith('/pruefung/')) return null;
  if (open) return <ChatPanel />;
  return (
    <button ref={button} type="button" className="chat-fab" onClick={() => useChat.getState().show()}>
      <AskIcon />
      <span>KI-Chat</span>
    </button>
  );
}

function ChatPanel() {
  const { topic, turns, close, clearTopic, reset, send, stop } = useChat();
  const [text, setText] = useState('');
  const [elsewhere, setElsewhere] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const last = turns.at(-1);
  const running = last?.state === 'running';

  // Auf dem Handy nicht sofort die Tastatur öffnen
  useEffect(() => {
    if (matchMedia('(min-width: 901px)').matches) input.current?.focus();
  }, [topic]);
  // Neue Frage nach oben holen, danach ruhig stehen lassen, damit man beim Schreiben mitlesen kann
  useEffect(() => {
    if (last) document.getElementById(`turn${last.id}`)?.scrollIntoView({ block: 'start' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [last?.id]);
  // Eine Fehlermeldung kann unter dem Rand liegen, also ganz ins Bild holen
  useEffect(() => {
    log.current?.querySelector('.turn:last-of-type .chat-error')?.scrollIntoView({ block: 'nearest' });
  }, [last?.state]);

  const submit = (question: string) => {
    if (!question.trim() || running) return;
    setText('');
    void send(question.trim());
  };

  return (
    <section
      className="chat"
      role="dialog"
      aria-label="KI-Chat"
      onKeyDown={(e) => e.key === 'Escape' && !elsewhere && close()}
    >
      <header className="chat-head">
        <h2>KI-Chat</h2>
        {turns.length > 0 && (
          <button type="button" className="chat-link" onClick={reset}>
            Neuer Chat
          </button>
        )}
        <button type="button" className="ib" aria-label="Chat schließen" onClick={close}>
          ✕
        </button>
      </header>

      <div className="chat-log" ref={log}>
        {turns.length === 0 && (
          <>
            <p>
              {topic ? 'Was möchtest du dazu wissen?' : 'Frag, was du nicht verstehst. Auch Fragen ohne Lektion gehen.'}
            </p>
            {__ARTIFACT__ && (
              <p className="chat-note">
                Probe-Version: Hier antwortet Claude über dein eigenes Claude-Konto. Auf der Website antwortet später
                eine andere KI, deshalb können die Antworten dort anders sein.
              </p>
            )}
          </>
        )}
        {turns.map((t) => (
          <TurnView key={t.id} turn={t} onElsewhere={() => setElsewhere(true)} />
        ))}
        {!running && (turns.length === 0 || topic !== last?.topic) && (
          <div className="chat-examples">
            {(topic ? TOPIC_EXAMPLES : EXAMPLES).map((x) => (
              <button key={x} type="button" onClick={() => submit(x)}>
                {x}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {running ? 'Die KI schreibt.' : last?.state === 'done' ? 'Die Antwort ist fertig.' : ''}
      </p>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
      >
        {topic && (
          <p className="chat-topic">
            <span>
              Thema: <b>{topic.title}</b>
            </span>
            <button type="button" className="ib" aria-label="Thema entfernen" onClick={clearTopic}>
              ✕
            </button>
          </p>
        )}
        <div className="chat-input">
          <textarea
            ref={input}
            rows={2}
            maxLength={500}
            aria-label="Deine Frage"
            placeholder="Deine Frage …"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              submit(text);
            }}
          />
          {running ? (
            <button type="button" className="btn sec" onClick={stop}>
              Stopp
            </button>
          ) : (
            <button type="submit" className="btn" disabled={!text.trim()}>
              Senden
            </button>
          )}
        </div>
        <p className="chat-legal">
          KI kann sich irren. Nichts Persönliches eingeben: Die Frage geht an{' '}
          {__ARTIFACT__ ? 'Claude (Anthropic)' : 'Cloudflare'}. <Link to="/datenschutz">Datenschutz</Link>{' '}
          <button type="button" className="chat-link" onClick={() => setElsewhere(true)}>
            Lieber ChatGPT, Claude oder Gemini?
          </button>
        </p>
      </form>
      {elsewhere && (
        <AskDialog
          topic={topic ?? last?.topic ?? GENERAL}
          question={text || last?.question}
          onClose={() => setElsewhere(false)}
        />
      )}
    </section>
  );
}

function TurnView({ turn: t, onElsewhere }: { turn: Turn; onElsewhere(): void }) {
  const failed = t.state in ERRORS ? (t.state as keyof typeof ERRORS) : null;
  return (
    <article className="turn" id={`turn${t.id}`} aria-busy={t.state === 'running'}>
      <p className="turn-q" translate="no">
        {t.question}
      </p>
      {t.answer ? (
        <div translate="no">
          <AiText text={t.answer} />
        </div>
      ) : (
        t.state === 'running' && <p className="muted">Die KI denkt nach …</p>
      )}
      {t.truncated && <p className="hint">Die Antwort war zu lang und ist gekürzt. Frag einfach nach dem Rest.</p>}
      {t.state === 'stopped' && <p className="hint">Gestoppt.</p>}
      {failed && (
        <div className="chat-error">
          <p>{ERRORS[failed]}</p>
          <button type="button" className="btn sec sm" onClick={onElsewhere}>
            Mit ChatGPT, Claude oder Gemini weiter
          </button>
        </div>
      )}
      {!failed && t.state !== 'running' && t.sections.length > 0 && (
        <div className="turn-read">
          <span>Zum Nachlesen:</span>
          {[...new Map(t.sections.map((s) => [s.path, s])).values()].map((s) => (
            <Link key={s.path} to={s.path} onClick={closeOnPhone}>
              {s.lesson}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}

/** Auf dem Handy verdeckt der Chat die Seite, also beim Öffnen einer Lektion schließen */
function closeOnPhone() {
  if (matchMedia('(max-width: 900px)').matches) useChat.getState().close();
}
