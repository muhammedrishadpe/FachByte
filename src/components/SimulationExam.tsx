// Simulation schreiben: eine Aufgabe je Seite, Antworten werden bei jeder Eingabe gespeichert
import { useRef, useState } from 'react';
import type { SimPart, Simulation } from '@/content/types';
import { isAnswered, partKey, partMax, partsOf, taskMax } from '@/lib/simulation';
import { clearAttempt, endOf, setAnswer, simName, submitAttempt, type Attempt } from '@/state/attempt';
import { Clock, useTimeLeft } from './Clock';
import { Html } from './Html';

export function SimulationExam({ sim, attempt }: { sim: Simulation; attempt: Attempt }) {
  const [index, setIndex] = useState(0);
  const [confirm, setConfirm] = useState<'submit' | 'cancel' | null>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const submit = () => {
    submitAttempt(sim);
    window.scrollTo(0, 0);
  };
  const left = useTimeLeft(endOf(attempt), submit);

  const task = sim.tasks[index];
  const parts = partsOf(sim);
  const isOpen = (key: string) => !isAnswered(attempt.answers[key]);
  const open = parts.filter((p) => isOpen(p.key)).length;
  const openTask = (i: number) => {
    setIndex(i);
    window.scrollTo(0, 0);
    top.current?.focus({ preventScroll: true });
  };

  return (
    <section className="band sess">
      <div className="sbar sim-bar">
        <b>{simName(sim)}</b>
        <Clock left={left} />
        <button type="button" className="btn sec sm" onClick={() => setConfirm('submit')}>
          Abgeben
        </button>
        <nav className="sim-tabs" aria-label="Aufgaben">
          {sim.tasks.map((t, i) => {
            const n = t.parts.filter((_, p) => !isOpen(partKey(i, p))).length;
            return (
              <button
                key={i}
                type="button"
                className={n === t.parts.length ? 'full' : ''}
                aria-current={i === index}
                onClick={() => openTask(i)}
              >
                <span className="sim-word">Aufgabe</span> {i + 1}
                <span>
                  {n} / {t.parts.length}
                </span>
              </button>
            );
          })}
        </nav>
        {confirm && (
          <div className="confirm" role="alertdialog" aria-label={confirm === 'submit' ? 'Abgeben' : 'Abbrechen'}>
            <span>
              {confirm === 'submit'
                ? `${open ? `${open} Teilaufgaben sind noch leer. ` : ''}Wirklich abgeben?`
                : 'Simulation abbrechen? Alle Antworten werden gelöscht.'}
            </span>
            <button type="button" className="btn sm" onClick={confirm === 'submit' ? submit : clearAttempt}>
              {confirm === 'submit' ? 'Ja, abgeben' : 'Ja, abbrechen'}
            </button>
            <button type="button" className="btn sec sm" onClick={() => setConfirm(null)}>
              Weiter schreiben
            </button>
          </div>
        )}
      </div>

      <div className="stage sim-task">
        <Html as="p" className="sim-scenario" html={sim.scenario} />
        <h1 ref={top} tabIndex={-1}>
          Aufgabe {index + 1}: {task.title}
        </h1>
        <p className="meta">{taskMax(task)} Punkte</p>
        <Html as="div" className="body" html={task.intro} />
        {task.parts.map((part, p) => (
          <PartInput key={partKey(index, p)} id={partKey(index, p)} part={part} attempt={attempt} />
        ))}
      </div>

      <div className="row">
        {index > 0 && (
          <button type="button" className="btn sec" onClick={() => openTask(index - 1)}>
            Aufgabe {index}
          </button>
        )}
        {index < sim.tasks.length - 1 ? (
          <button type="button" className="btn" onClick={() => openTask(index + 1)}>
            Weiter zu Aufgabe {index + 2}
          </button>
        ) : (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setConfirm('submit');
              window.scrollTo(0, 0);
            }}
          >
            Prüfung abgeben
          </button>
        )}
        <button
          type="button"
          className="linkbtn"
          onClick={() => {
            setConfirm('cancel');
            window.scrollTo(0, 0);
          }}
        >
          Simulation abbrechen
        </button>
      </div>
    </section>
  );
}

function PartInput({ id, part, attempt }: { id: string; part: SimPart; attempt: Attempt }) {
  const answer = attempt.answers[id];
  const max = partMax(part);
  return (
    <div className="sim-part">
      <div className="sim-q" id={`q-${id}`}>
        <b>{id.slice(1)})</b>
        <Html as="div" html={part.q} />
        <span className="sim-pts">{max} P.</span>
      </div>
      <textarea
        rows={part.num ? 3 : Math.min(8, max + 2)}
        maxLength={5000}
        aria-label={`${part.num ? 'Rechenweg' : 'Antwort'} zu ${id}`}
        aria-describedby={`q-${id}`}
        placeholder={part.num ? 'Rechenweg (hier oder auf Papier)' : 'Deine Antwort'}
        value={answer?.text ?? ''}
        onChange={(e) => setAnswer(id, { text: e.target.value })}
      />
      {part.num && (
        <div className="numrow">
          <input
            className="num"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            maxLength={40}
            aria-label={`Ergebnis zu ${id}`}
            placeholder="Ergebnis"
            value={answer?.value ?? ''}
            onChange={(e) => setAnswer(id, { value: e.target.value })}
          />
          {part.num.unit && <span className="unit">{part.num.unit}</span>}
        </div>
      )}
    </div>
  );
}
