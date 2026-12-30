// Wiederholungstag: einmal pro Woche alles Gelernte auffrischen, mit Erinnerung im eigenen Kalender
import { Link } from 'react-router';
import { Bar } from '@/components/Bar';
import { RecapPoints } from '@/components/RecapPoints';
import { useStartPractice } from '@/components/useStartPractice';
import { recapOf } from '@/content/recap';
import { weeklyIcs } from '@/lib/calendar';
import { formatLong, isIsoDate, today, WEEKDAYS } from '@/lib/dates';
import { saveReview } from '@/state/actions';
import { settingsOf } from '@/state/selectors';
import { useData } from '@/state/store';
import { REVIEW_OFF } from '@/state/types';
import { weeklyItems, weeklyMinutes, weeklyReview, type WeeklyReview } from '@/state/weekly';

/** Montag zuerst, wie im Kalender üblich */
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const lessonCount = (n: number) => `${n} ${n === 1 ? 'Lektion' : 'Lektionen'}`;

export function WeeklyPage() {
  const data = useData();
  const startPractice = useStartPractice();
  const week = weeklyReview(data);
  const { learned, round, open } = week;
  const minutes = weeklyMinutes(weeklyItems(data));

  return (
    <>
      <section className="band">
        <Link className="back" to="/ueben">
          ← Üben
        </Link>
        <h1>Wiederholungstag</h1>
        <p className="lead">
          Einmal pro Woche gehst du alle Lektionen durch, die du abgeschlossen hast, eine nach der anderen.
        </p>
        <ol className="weekly-steps">
          <li>
            <b>Erinnern:</b> Du beantwortest eine Aufgabe oder Karte aus der Lektion, ohne vorher nachzulesen.
          </li>
          <li>
            <b>Schnell durchgehen:</b> Du deckst alle Themen der Lektion nacheinander auf und vergleichst, was du noch
            wusstest.
          </li>
          <li>
            <b>Festigen:</b> Was falsch war, übst du am Ende noch einmal.
          </li>
        </ol>
        <p className="muted">
          So bleibt mehr hängen als beim bloßen Durchlesen. Die Karteikarten unter „Üben“ sind für jeden Tag: kurze
          Fragen zu einzelnen Begriffen und Formeln.
        </p>
        {!learned.length ? (
          <p className="muted">Schließe zuerst eine Lektion ab. Danach startet hier deine Wiederholung.</p>
        ) : (
          <div className="weekly-now">
            <h2>{headline(week)}</h2>
            {round.length > 0 && (
              <>
                <Bar value={(round.length - open.length) / round.length} label="Fortschritt am Wiederholungstag" />
                <p className="muted">
                  {round.length - open.length} von {lessonCount(round.length)} wiederholt
                </p>
              </>
            )}
            <div className="row">
              <button
                type="button"
                className={`btn ${open.length ? '' : 'sec'}`}
                onClick={() => startPractice('weekly')}
              >
                {open.length
                  ? open.length < round.length
                    ? 'Weiter wiederholen'
                    : 'Jetzt wiederholen'
                  : 'Alles noch einmal wiederholen'}
              </button>
              <span className="muted">ca. {minutes} Minuten, Pause jederzeit möglich</span>
            </div>
          </div>
        )}
      </section>
      <Reminder week={week} exam={settingsOf(data).date} />
      {learned.length > 0 && (
        <section className="band">
          <h2>Alle Themen zum Nachlesen</h2>
          <p className="muted">
            Alle Lektionen, die du abgeschlossen hast. Am meisten bringt das Nachlesen nach der Wiederholung.
          </p>
          <ul className="weekly-list">
            {learned.map(({ fk, lesson, revised, inRound }) => (
              <li key={`${fk.id}:${lesson.id}`}>
                <details>
                  <summary>
                    <span className="nr">{fk.nr}</span>
                    <span className="wl-title">{lesson.title}</span>
                    {inRound && (
                      <span className={`wl-state ${revised ? 'ok' : ''}`}>{revised ? 'wiederholt' : 'offen'}</span>
                    )}
                  </summary>
                  <div className="wl-body">
                    {lesson.sections.map((s, i) => (
                      <div key={s.h}>
                        <h3>{s.h}</h3>
                        <RecapPoints points={recapOf(`${fk.id}:${lesson.id}`)[i]} />
                      </div>
                    ))}
                    <Link className="inline-link" to={`/lernen/${fk.id}/${lesson.id}`}>
                      Ganze Lektion ansehen
                    </Link>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function headline({ day, isToday, round, open, next }: WeeklyReview): string {
  if (day === REVIEW_OFF) return 'Der Wiederholungstag ist ausgeschaltet';
  if (!round.length) return `Dein nächster Wiederholungstag: ${formatLong(next)}`;
  if (!open.length) return `Geschafft! Weiter geht es am ${formatLong(next)}`;
  return isToday ? 'Heute ist Wiederholungstag' : `Noch offen vom letzten ${WEEKDAYS[day]}`;
}

function Reminder({ week, exam }: { week: WeeklyReview; exam: string | null }) {
  const { day, time } = week;
  const off = day === REVIEW_OFF;
  // Heute nur, wenn die Uhrzeit noch bevorsteht. Sonst würde der erste Termin in der Vergangenheit liegen.
  const now = new Date();
  const later = time > `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const first = week.isToday && later ? today() : week.next;
  const beforeExam = !isIsoDate(exam) || first < exam;

  const saveEvent = () => {
    const ics = weeklyIcs({
      first,
      time,
      exam,
      title: 'FachByte: Wiederholungstag',
      text: 'Heute alle gelernten Lektionen auffrischen.',
      url: `${location.origin}${location.pathname}#/wiederholungstag`,
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'fachbyte-wiederholungstag.ics';
    a.click();
    // Handys fragen vor dem Laden nach, deshalb nicht sofort freigeben
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
  };

  return (
    <section className="band">
      <h2>Tag und Erinnerung</h2>
      <div className="fields set">
        <label>
          Wochentag
          <select name="review-day" value={day} onChange={(e) => saveReview({ day: Number(e.target.value), time })}>
            {DAY_ORDER.map((d) => (
              <option key={d} value={d}>
                {WEEKDAYS[d]}
              </option>
            ))}
            <option value={REVIEW_OFF}>ausgeschaltet</option>
          </select>
        </label>
        {!off && (
          <label>
            Uhrzeit der Erinnerung
            <input
              type="time"
              name="review-time"
              required
              value={time}
              onChange={(e) => e.target.value && saveReview({ day, time: e.target.value })}
            />
          </label>
        )}
      </div>
      {!off &&
        (beforeExam ? (
          <>
            <div className="row">
              <button type="button" className="btn sec" onClick={saveEvent}>
                Erinnerung in den Kalender
              </button>
            </div>
            <p className="muted weekly-hint">
              Öffne die Datei und bestätige den Termin. Dein Kalender erinnert dich dann jede Woche, auch wenn FachByte
              geschlossen ist{exam ? ', bis zu deiner Prüfung' : ''}. Änderst du später Tag oder Uhrzeit, lösche den
              alten Termin und füge ihn neu hinzu.
            </p>
          </>
        ) : (
          <p className="muted">Vor deiner Prüfung liegt kein weiterer Wiederholungstag.</p>
        ))}
    </section>
  );
}
