// Knopf „KI fragen“: öffnet den KI-Chat zum Thema.
// Ist der Chat nicht eingerichtet oder das Tageslimit erreicht, geht es über das Fenster mit ChatGPT, Claude und Gemini
// weiter. Dort fragt man im eigenen Konto beim Anbieter. FachByte sendet, speichert und liest dabei nichts.
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { useChat } from '@/chat/chat';
import { chatAvailable } from '@/chat/transport';
import { AI_SERVICES, buildPrompt, serviceUrl, type AskTopic } from '@/lib/askAi';
import { useData } from '@/state/store';
import { Dialog } from './Dialog';
import { AskIcon } from './Icons';

export function AskAi({ topic }: { topic: AskTopic }) {
  const [open, setOpen] = useState(false);
  const start = () => (chatAvailable ? useChat.getState().show(topic) : setOpen(true));
  return (
    <>
      <button type="button" className="ask-btn" aria-label={`KI fragen: ${topic.title}`} onClick={start}>
        <AskIcon />
        <span>KI fragen</span>
      </button>
      {open && <AskDialog topic={topic} onClose={() => setOpen(false)} />}
    </>
  );
}

interface AskDialogProps {
  topic: AskTopic;
  /** schon im Chat eingetippte Frage */
  question?: string;
  onClose(): void;
}

export function AskDialog({ topic, question = '', onClose }: AskDialogProps) {
  const { lang } = useData();
  const [own, setOwn] = useState(question);
  const [status, setStatus] = useState('');
  const id = useId();
  const prompt = buildPrompt(topic, own, lang);

  const copy = async (e: React.MouseEvent<HTMLElement>, done: string) => {
    const ok = await copyText(prompt, e.currentTarget.closest('dialog')!);
    setStatus(ok ? done : 'Kopieren hat nicht geklappt. Öffne „Fertige Frage ansehen“ und kopiere sie von dort.');
  };

  return (
    <Dialog label="KI fragen" onCancel={onClose}>
      <div className="ask">
        <h2>KI fragen</h2>
        <p className="muted">
          Thema: <b>{topic.title}</b>
        </p>
        <label htmlFor={id}>Deine Frage (freiwillig)</label>
        <textarea
          id={id}
          rows={3}
          maxLength={500}
          value={own}
          onChange={(e) => setOwn(e.target.value)}
          placeholder="Leer lassen: Die KI erklärt dir das Thema einfach und mit Beispiel."
        />
        <div className="ask-services">
          {AI_SERVICES.map((s) => (
            <a
              key={s.name}
              className="btn"
              href={serviceUrl(s, prompt)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => void copy(e, `Frage kopiert. Ist das Feld bei ${s.name} leer, füge sie dort ein.`)}
            >
              <span translate="no">{s.name}</span>
              {s.note && <small>{s.note}</small>}
            </a>
          ))}
        </div>
        <p className="ask-status" role="status">
          {status || 'Die Frage wird kopiert und der Dienst öffnet sich in einem neuen Tab.'}
        </p>
        <details>
          <summary>Fertige Frage ansehen</summary>
          <pre translate="no" tabIndex={0} aria-label="Fertige Frage">
            {prompt}
          </pre>
          <button type="button" className="btn sec sm" onClick={(e) => void copy(e, 'Frage kopiert.')}>
            Frage kopieren
          </button>
        </details>
        <p className="hint">
          KI kann sich irren, im Zweifel gilt die Lektion. Schreibe nichts Persönliches in die Frage: Sie geht an den
          Anbieter, den du wählst.{' '}
          <Link to="/datenschutz" onClick={onClose}>
            Datenschutz
          </Link>
        </p>
        <button type="button" className="btn sec" onClick={onClose}>
          Schließen
        </button>
      </div>
    </Dialog>
  );
}

/** Sofort kopieren, noch bevor der neue Tab den Fokus bekommt. Sonst lehnen Browser das Kopieren ab. */
async function copyText(text: string, parent: HTMLElement): Promise<boolean> {
  const active = document.activeElement as HTMLElement | null;
  const box = document.createElement('textarea');
  box.value = text;
  box.readOnly = true;
  box.className = 'ask-copy';
  parent.append(box); // im Dialog, denn außerhalb ist die Seite gesperrt
  box.select();
  box.setSelectionRange(0, text.length); // für iPhones
  const ok = document.execCommand('copy');
  box.remove();
  active?.focus({ preventScroll: true });
  if (ok) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
