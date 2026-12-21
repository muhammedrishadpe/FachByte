// Lerninhalt eines Abschnitts. Platzhalter <div class="widget" data-w="name"></div> werden durch
// die passende React-Komponente ersetzt, der Rest ist HTML aus der Inhaltsdatei.
import { Fragment } from 'react';
import { WIDGETS } from '@/widgets';
import { Html } from './Html';

const PLACEHOLDER = /<div class="widget" data-w="(\w+)"><\/div>/g;

export function LessonBody({ html }: { html: string }) {
  const parts = html.split(PLACEHOLDER); // abwechselnd: HTML, Widget-Name, HTML, …
  return (
    <div className="body">
      {parts.map((part, i) => {
        if (i % 2 === 0) return part.trim() ? <Html key={i} as="div" html={part} /> : null;
        const Widget = WIDGETS[part];
        return (
          <Fragment key={i}>
            <div className="widget">{Widget ? <Widget /> : null}</div>
          </Fragment>
        );
      })}
    </div>
  );
}
