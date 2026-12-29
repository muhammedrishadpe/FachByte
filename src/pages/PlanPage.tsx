// Lernplan: Einstellungen mit Live-Berechnung, Zeitplan je Fragenkomplex und Woche für Woche
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Bits } from '@/components/Bits';
import { FkIcon } from '@/components/FkIcon';
import { PlanSummary, SettingsFields } from '@/components/SettingsForm';
import { FRAGENKOMPLEXE } from '@/content/catalog';
import { formatShort, today, WEEKDAYS } from '@/lib/dates';
import { formatHours } from '@/lib/numbers';
import { STUDY_FACTOR } from '@/lib/plan';
import { saveSettings } from '@/state/actions';
import { nextLesson, openMinutes, planFor, settingsError, settingsOf, type Settings } from '@/state/selectors';
import { useData } from '@/state/store';
import { REVIEW_OFF } from '@/state/types';
import { weeklyReview } from '@/state/weekly';

export function PlanPage() {
  const data = useData();
  // Nur was hier gerade getippt wird und noch ungültig ist. Sonst gilt immer der gespeicherte Stand,
  // damit eine Änderung von einem anderen Gerät ankommt und nicht wieder überschrieben wird.
  const [draft, setDraft] = useState<Settings | null>(null);
  const [savedAt, setSavedAt] = useState(0);
  const value = draft ?? settingsOf(data);
  const error = settingsError(value);

  const change = (next: Settings) => {
    if (settingsError(next)) return setDraft(next);
    setDraft(null);
    saveSettings(next);
    setSavedAt(Date.now());
  };

  useEffect(() => {
    if (!savedAt) return;
    const id = setTimeout(() => setSavedAt(0), 1500);
    return () => clearTimeout(id);
  }, [savedAt]);

  const plan = error ? null : planFor(data, value);
  const left = openMinutes(data);
  const next = nextLesson(data);
  const t = today();
  const review = weeklyReview(data);
  return (
    <>
      <section className="band">
        <h1>Dein Lernplan</h1>
        <p className="lead">
          Stelle ein, wann deine Prüfung ist und wie viel Zeit du hast. Der Plan rechnet sofort neu und passt sich jeden
          Tag an deinen Fortschritt an.
        </p>
        <form noValidate onSubmit={(e) => e.preventDefault()}>
          <SettingsFields value={value} onChange={change} />
        </form>
        <div aria-live="polite">
          <PlanSummary settings={value} />
        </div>
        <p className="muted" aria-live="polite">
          {savedAt ? 'Gespeichert.' : ''}
        </p>
      </section>
      {plan && (
        <>
          <section className="band">
            <h2>Fragenkomplexe</h2>
            <div className="fkplan">
              {FRAGENKOMPLEXE.map((f) => {
                const span = plan.spans[f.id];
                return (
                  <div key={f.id} className="fkp">
                    <FkIcon fk={f.id} hue={f.hue} size="sm" />
                    <span className="nm">
                      <b>
                        <span className="nr">{f.nr}</span> {f.title}
                      </b>
                      <span>
                        {span
                          ? `${formatShort(span.from)} bis ${formatShort(span.to)} · noch ca. ${formatHours(Math.round(left[f.id] * STUDY_FACTOR))} Std.`
                          : 'erledigt'}
                      </span>
                    </span>
                    <Bits data={data} fk={f} next={next?.fk.id === f.id ? next.lesson.id : undefined} />
                  </div>
                );
              })}
            </div>
          </section>
          <section className="band">
            <h2>Woche für Woche</h2>
            <p>
              {review.day === REVIEW_OFF ? (
                'Dein Wiederholungstag ist ausgeschaltet.'
              ) : (
                <>
                  Jeden <b>{WEEKDAYS[review.day]}</b> wiederholst du alles, was du schon gelernt hast.
                </>
              )}{' '}
              <Link className="linkbtn" to="/wiederholungstag">
                Tag und Erinnerung einstellen
              </Link>
            </p>
            <ol className="weeks">
              {plan.weeks.map((w) => {
                const cur = t >= w.from && t <= w.to;
                return (
                  <li key={w.from} className={`${cur ? 'cur' : w.to < t ? 'past' : ''} ${w.fks.length ? '' : 'rev'}`}>
                    <span className="wd">
                      {formatShort(w.from)} bis {formatShort(w.to)}
                      {cur && ' · diese Woche'}
                    </span>
                    <b>{w.text}</b>
                  </li>
                );
              })}
            </ol>
          </section>
        </>
      )}
    </>
  );
}
