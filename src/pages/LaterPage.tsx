// Merkliste: alles, was für später vorgemerkt ist. Bleibt hier, bis es verstanden ist.
import { useRef } from 'react';
import { Link } from 'react-router';
import { Bookmark } from '@/components/Icons';
import { useStartPractice } from '@/components/useStartPractice';
import { toggleLater } from '@/state/actions';
import { laterList } from '@/state/selectors';
import { useData } from '@/state/store';

/** Aufgabentext ohne Formatierung, für die kurze Vorschau. Der Inhalt stammt aus den eigenen Lerninhalten. */
function plainText(html: string): string {
  const spaced = html.replace(/<(?=\/?(p|br|pre|div|table|tr|td|th|ul|ol|li)\b)/g, ' <');
  return new DOMParser().parseFromString(spaced, 'text/html').body.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

export function LaterPage() {
  const { lessons, calcs, items, count } = laterList(useData());
  const startPractice = useStartPractice();
  const heading = useRef<HTMLHeadingElement>(null);
  const remove = (key: string) => {
    toggleLater(key);
    // der Knopf verschwindet mit dem Eintrag, der Fokus braucht einen neuen Platz
    heading.current?.focus({ preventScroll: true });
  };

  return (
    <section className="band">
      <Link className="back" to="/ueben">
        ← Üben
      </Link>
      <h1 ref={heading} tabIndex={-1}>
        Merkliste
      </h1>
      <p className="lead">
        Hier steht, was du später noch einmal lernen willst. Ein Eintrag bleibt, bis du ihn als verstanden markierst.
      </p>
      {!count && (
        <p className="later-empty">
          <Bookmark filled={false} />
          <span>
            Noch nichts vorgemerkt. Tippe in einer Lektion, Rechenart oder Aufgabe auf <b>Für später merken</b>, wenn
            etwas gerade nicht passt.
          </span>
        </p>
      )}
      {lessons.length > 0 && (
        <>
          <h2>Lektionen</h2>
          <ul className="later-list">
            {lessons.map(({ key, fk, lesson }) => (
              <Entry key={key} onRemove={() => remove(key)} title={lesson.title}>
                <Link to={`/lernen/${fk.id}/${lesson.id}`}>{lesson.title}</Link>
                <span>
                  {fk.nr} {fk.title} · ca. {lesson.min} min
                </span>
              </Entry>
            ))}
          </ul>
        </>
      )}
      {calcs.length > 0 && (
        <>
          <h2>Rechenarten</h2>
          <ul className="later-list">
            {calcs.map(({ key, calc }) => (
              <Entry key={key} onRemove={() => remove(key)} title={calc.title}>
                <Link to={`/rechnen/${calc.id}`}>{calc.title}</Link>
                <span>{calc.short}</span>
              </Entry>
            ))}
          </ul>
        </>
      )}
      {items.length > 0 && (
        <>
          <div className="later-head">
            <h2>Aufgaben und Karteikarten</h2>
            <button type="button" className="btn" onClick={() => startPractice('later')}>
              {items.length === 1 ? 'Jetzt üben' : `Alle ${items.length} üben`}
            </button>
          </div>
          <ul className="later-list">
            {items.map((i) => {
              const title = plainText(i.kind === 'q' ? i.q : i.f);
              return (
                <Entry key={i.key} onRemove={() => remove(i.key)} title={title}>
                  <p>{title}</p>
                  <span>
                    {i.kind === 'q' ? 'Aufgabe' : 'Karteikarte'} · Themenkreis {i.fk.slice(2)}.{i.tk}
                  </span>
                </Entry>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

function Entry({ title, onRemove, children }: { title: string; onRemove(): void; children: React.ReactNode }) {
  return (
    <li>
      <div className="le-main">{children}</div>
      <button type="button" className="btn sec sm" aria-label={`Verstanden: ${title}`} onClick={onRemove}>
        Verstanden
      </button>
    </li>
  );
}
