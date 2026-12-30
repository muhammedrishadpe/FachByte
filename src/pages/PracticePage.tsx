// Üben: Auswahl der Übungsart. Geübt wird nur, was in abgeschlossenen Lektionen gelernt wurde.
import { Link } from 'react-router';
import { PracticeIcon } from '@/components/Icons';
import { useStartPractice } from '@/components/useStartPractice';
import { allItems, dueItems, isLearned, laterList, scoreOf } from '@/state/selectors';
import type { PracticeMode } from '@/state/session';
import { useData } from '@/state/store';
import { weeklyReview } from '@/state/weekly';

export function PracticePage() {
  const data = useData();
  const startPractice = useStartPractice();
  const learned = allItems().filter((i) => isLearned(data, i));
  const { open } = weeklyReview(data);
  const questions = learned.filter((i) => i.kind === 'q');
  const tiles: { mode: PracticeMode; title: string; text: string; count: number }[] = [
    {
      mode: 'due',
      title: 'Fällige Wiederholungen',
      text: 'Karten und Aufgaben, die heute dran sind',
      count: dueItems(data).length,
    },
    {
      mode: 'mix',
      title: 'Aufgabenmix',
      text: '10 gemischte Aufgaben, schwache Themen häufiger',
      count: questions.length,
    },
    {
      mode: 'cards',
      title: 'Karteikarten',
      text: 'Für jeden Tag: einzelne Begriffe und Formeln',
      count: learned.filter((i) => i.kind === 'c').length,
    },
    {
      mode: 'calc',
      title: 'Rechentrainer',
      text: 'Übertragung, Strom, Kosten, Angebote, Netzplan',
      count: questions.filter((q) => q.kind === 'q' && q.type === 'num').length,
    },
    {
      mode: 'weak',
      title: 'Schwächen trainieren',
      text: 'Nur Aufgaben unter 80 % richtig',
      count: questions.filter((q) => (scoreOf(data, q.key) ?? 1) < 0.8).length,
    },
  ];
  return (
    <section className="band">
      <h1>Üben</h1>
      <p className="lead">
        Geübt wird nur, was du schon gelernt hast. Falsche Antworten kommen bald wieder, richtige in größer werdenden
        Abständen.
      </p>
      <div className="tiles">
        {tiles.map((t) => (
          <button key={t.mode} type="button" className="tile" disabled={!t.count} onClick={() => startPractice(t.mode)}>
            <PracticeIcon mode={t.mode} />
            <b>{t.title}</b>
            <span>{t.text}</span>
            <span className="n">{t.count} verfügbar</span>
          </button>
        ))}
        <Link className="tile" to="/wiederholungstag">
          <PracticeIcon mode="weekly" />
          <b>Wiederholungstag</b>
          <span>Einmal pro Woche: alle gelernten Lektionen mit Zusammenfassung</span>
          <span className="n">
            {open.length
              ? `${open.length} ${open.length === 1 ? 'Lektion' : 'Lektionen'} offen`
              : 'Tag und Erinnerung einstellen'}
          </span>
        </Link>
        <Link className="tile" to="/merkliste">
          <PracticeIcon mode="later" />
          <b>Merkliste</b>
          <span>Was du für später vorgemerkt hast</span>
          <span className="n">{laterList(data).count} vorgemerkt</span>
        </Link>
      </div>
      {!questions.length && (
        <p className="muted">Schließe zuerst eine Lektion ab, dann erscheinen hier die passenden Aufgaben.</p>
      )}
    </section>
  );
}
