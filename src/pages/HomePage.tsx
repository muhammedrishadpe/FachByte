// Startseite: Countdown zur Prüfung, was heute dran ist, Fortschritt, Stärken und Schwächen
import { Link, useNavigate } from 'react-router';
import { Bits } from '@/components/Bits';
import { Bar } from '@/components/Bar';
import { Countdown } from '@/components/Countdown';
import { HeroArt, Ring, WeekChart } from '@/components/Dashboard';
import { FkIcon } from '@/components/FkIcon';
import { TopicList } from '@/components/TopicList';
import { FRAGENKOMPLEXE, readyFks } from '@/content/catalog';
import { formatDate, formatLong, formatShort, today, WEEKDAYS } from '@/lib/dates';
import { isLearnDay } from '@/lib/plan';
import { streak, XP } from '@/lib/progress';
import {
  catalogScore,
  dueItems,
  fkProgress,
  isLessonDone,
  laterList,
  nextLesson,
  planFor,
  settingsOf,
  topicStats,
} from '@/state/selectors';
import { buildSession, useSession, type PracticeMode } from '@/state/session';
import { useData, useStore } from '@/state/store';
import { useUi } from '@/state/ui';
import { weeklyReview, type WeeklyReview } from '@/state/weekly';

/** Übung starten und zur Übungsseite wechseln */
export function useStartPractice() {
  const navigate = useNavigate();
  return (mode: PracticeMode, fk?: string, lesson?: string) => {
    const session = buildSession(mode, fk, lesson);
    if (!session)
      return useStore
        .getState()
        .toast(mode === 'due' ? 'Gerade ist nichts fällig.' : 'Schließe zuerst eine Lektion ab.');
    useSession.setState({ session });
    navigate('/ueben/sitzung');
  };
}

export function HomePage() {
  const data = useData();
  const startPractice = useStartPractice();
  const settings = settingsOf(data);
  const plan = planFor(data, settings);
  const t = today();
  const due = dueItems(data).length;
  const later = laterList(data).count;
  const next = nextLesson(data);
  const review = weeklyReview(data);
  // Am Wiederholungstag selbst ist die Wiederholung der nächste Schritt, später wird sie nur nachgeholt
  const reviewFirst = review.isToday && review.open.length > 0;
  const week =
    plan.weeks.find((w) => t >= w.from && t <= w.to) ??
    (plan.weeks[0] && t < plan.weeks[0].from ? plan.weeks[0] : null);
  const xpToday = data.xpDay[t] ?? 0;
  const days = streak(data.days);
  const tried = topicStats(data)
    .filter((x) => x.value !== null)
    .sort((a, b) => a.value! - b.value!);
  const weak = tried.slice(0, 3);
  const strong = tried
    .slice(-3)
    .reverse()
    .filter((x) => x.value! >= 0.8);
  const editSettings = () => useUi.getState().openDialog('settings');
  const lessons = readyFks().flatMap((f) => f.data.lessons.map((l) => isLessonDone(data, f.id, l.id)));
  const lessonsDone = lessons.filter(Boolean).length;
  const score = catalogScore(data);
  const status = (p: number, ready: boolean) =>
    !ready ? ['soon', 'bald'] : p >= 1 ? ['done', 'erledigt'] : p > 0 ? ['run', 'läuft'] : ['open', 'offen'];

  return (
    <>
      <section className="band hero">
        <div className="count">
          <HeroArt />
          {settings.date ? (
            <>
              <Countdown exam={settings.date} />
              <p className="when">
                {formatLong(settings.date)}{' '}
                <button type="button" className="linkbtn" onClick={editSettings}>
                  ändern
                </button>
              </p>
              <p className="sub">
                {settings.date <= t ? (
                  settings.date === t ? (
                    'Heute ist deine Prüfung. Viel Erfolg!'
                  ) : (
                    'Dieser Termin ist vorbei. Trage deinen neuen Prüfungstermin ein, dann plant die App neu.'
                  )
                ) : plan.status === 'done' ? (
                  'Alle Themen gelernt. Jetzt wiederholen und Prüfungen simulieren.'
                ) : settings.start > t ? (
                  `Dein Lernstart ist am ${formatDate(settings.start)}. Bis dahin kannst du schon reinschauen.`
                ) : (
                  <>
                    {isLearnDay(t, settings.days) ? (
                      <>
                        Heute: ca. <b>{plan.minutesPerDay} Minuten</b> lernen.
                      </>
                    ) : (
                      'Heute ist laut deinem Plan ein freier Tag.'
                    )}{' '}
                    Fertig mit allen Themen am {formatDate(plan.finish)}.
                    {plan.status !== 'ok' && (
                      <>
                        {' '}
                        <Link className="linkbtn" to="/plan">
                          Achtung: Zeit wird knapp, Plan ansehen
                        </Link>
                      </>
                    )}
                  </>
                )}
              </p>
              {week && (
                <div className="week">
                  <span>
                    Diese Woche · {formatShort(week.from)} bis {formatShort(week.to)}
                  </span>
                  <b>{week.text}</b>
                  <Link className="linkbtn" to="/plan">
                    ganzen Lernplan ansehen
                  </Link>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="cap">Trage dein Prüfungsdatum ein. Dann berechnet die App deinen Lernplan.</div>
              <div className="row">
                <button type="button" className="btn" onClick={editSettings}>
                  Prüfungsdatum eintragen
                </button>
              </div>
            </>
          )}
        </div>
        <div className="todo">
          <h2>Heute</h2>
          {reviewFirst && <WeeklyTask week={review} main />}
          {next ? (
            <Link className={`task ${reviewFirst ? '' : 'main'}`} to={`/lernen/${next.fk.id}/${next.lesson.id}`}>
              <span className="k">
                Weiterlernen · {next.fk.nr} {next.fk.title}
              </span>
              <b>{next.lesson.title}</b>
              <span className="m">ca. {next.lesson.min} Minuten</span>
              {!reviewFirst && <GoArrow />}
            </Link>
          ) : (
            <div className="task">
              <b>Alle verfügbaren Lektionen erledigt.</b>
              <span className="m">Übe und wiederhole, bis neue Inhalte da sind.</span>
            </div>
          )}
          {review.open.length > 0 && !reviewFirst && <WeeklyTask week={review} />}
          <button type="button" className="task" disabled={!due} onClick={() => startPractice('due')}>
            <span className="k">Wiederholen</span>
            <b>{due ? `${due} fällig` : 'Nichts fällig'}</b>
            <span className="m">
              {due ? 'Kurz bevor du es vergisst' : 'Neue Wiederholungen entstehen, wenn du Lektionen abschließt'}
            </span>
          </button>
          {later > 0 && (
            <Link className="task" to="/merkliste">
              <span className="k">Merkliste</span>
              <b>{later} vorgemerkt</b>
              <span className="m">Noch einmal lernen, wenn du Zeit hast</span>
            </Link>
          )}
          <div className="goal">
            <div className="gl">
              <span>Tagesziel</span>
              <span>
                {xpToday} / {XP.dailyGoal} XP
              </span>
            </div>
            <Bar value={xpToday / XP.dailyGoal} label="Tagesziel" />
            <div className="gl">
              <span>Lernserie</span>
              <span>
                {days} {days === 1 ? 'Tag' : 'Tage'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <h2>Dein Weg durch den Prüfungskatalog</h2>
        <p className="muted board-note">
          Jedes Feld ist eine Lektion. {lessonsDone} von {lessons.length} hast du geschafft.
        </p>
        <div className="board">
          {FRAGENKOMPLEXE.map((f) => {
            const [key, label] = status(fkProgress(data, f.id), !!f.data);
            return (
              <Link key={f.id} className="lane" to={f.data ? `/lernen/${f.id}` : '/lernen'}>
                <FkIcon fk={f.id} hue={f.hue} size="sm" />
                <span className="nm">
                  <span className="nr">{f.nr}</span> {f.title}
                </span>
                <Bits data={data} fk={f} next={next?.fk.id === f.id ? next.lesson.id : undefined} />
                <span className={`st st-${key}`}>{label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="band dash">
        <Ring
          value={score.max ? score.earned / score.max : 0}
          label="Gesamtpunkte"
          sub={`${score.earned.toLocaleString('de-DE')} von ${score.max.toLocaleString('de-DE')} Punkten`}
        />
        <WeekChart data={data} />
      </section>

      <section className="band two">
        <div>
          <h2>Schwächen</h2>
          {weak.length ? (
            <>
              <TopicList topics={weak} />
              <button type="button" className="btn sec" onClick={() => startPractice('weak')}>
                Schwächen trainieren
              </button>
            </>
          ) : (
            <p className="muted">Sobald du Aufgaben gelöst hast, siehst du hier deine schwächsten Themen.</p>
          )}
        </div>
        <div>
          <h2>Stärken</h2>
          {strong.length ? (
            <TopicList topics={strong} />
          ) : (
            <p className="muted">Ein Thema gilt als stark ab 80 % richtig in den letzten Versuchen.</p>
          )}
        </div>
      </section>
    </>
  );
}

const GoArrow = () => (
  <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function WeeklyTask({ week, main = false }: { week: WeeklyReview; main?: boolean }) {
  const n = week.open.length;
  return (
    <Link className={`task ${main ? 'main' : ''}`} to="/wiederholungstag">
      <span className="k">{main ? 'Heute ist Wiederholungstag' : `Wiederholungstag vom ${WEEKDAYS[week.day]}`}</span>
      <b>{main ? 'Alles Gelernte auffrischen' : 'Jetzt nachholen'}</b>
      <span className="m">
        {n} {n === 1 ? 'Lektion' : 'Lektionen'} offen
      </span>
      {main && <GoArrow />}
    </Link>
  );
}
